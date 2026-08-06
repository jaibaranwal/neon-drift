(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function Qm(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Cu={exports:{}},zo={},Ru={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function Mv(){if(Op)return ft;Op=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.iterator;function x(U){return U===null||typeof U!="object"?null:(U=_&&U[_]||U["@@iterator"],typeof U=="function"?U:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function y(U,re,Ie){this.props=U,this.context=re,this.refs=T,this.updater=Ie||S}y.prototype.isReactComponent={},y.prototype.setState=function(U,re){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,re,"setState")},y.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function g(){}g.prototype=y.prototype;function I(U,re,Ie){this.props=U,this.context=re,this.refs=T,this.updater=Ie||S}var D=I.prototype=new g;D.constructor=I,E(D,y.prototype),D.isPureReactComponent=!0;var P=Array.isArray,W=Object.prototype.hasOwnProperty,O={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function j(U,re,Ie){var J,fe={},Ee=null,xe=null;if(re!=null)for(J in re.ref!==void 0&&(xe=re.ref),re.key!==void 0&&(Ee=""+re.key),re)W.call(re,J)&&!F.hasOwnProperty(J)&&(fe[J]=re[J]);var Te=arguments.length-2;if(Te===1)fe.children=Ie;else if(1<Te){for(var Ue=Array(Te),Qe=0;Qe<Te;Qe++)Ue[Qe]=arguments[Qe+2];fe.children=Ue}if(U&&U.defaultProps)for(J in Te=U.defaultProps,Te)fe[J]===void 0&&(fe[J]=Te[J]);return{$$typeof:s,type:U,key:Ee,ref:xe,props:fe,_owner:O.current}}function b(U,re){return{$$typeof:s,type:U.type,key:re,ref:U.ref,props:U.props,_owner:U._owner}}function R(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function B(U){var re={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Ie){return re[Ie]})}var ie=/\/+/g;function Z(U,re){return typeof U=="object"&&U!==null&&U.key!=null?B(""+U.key):re.toString(36)}function le(U,re,Ie,J,fe){var Ee=typeof U;(Ee==="undefined"||Ee==="boolean")&&(U=null);var xe=!1;if(U===null)xe=!0;else switch(Ee){case"string":case"number":xe=!0;break;case"object":switch(U.$$typeof){case s:case e:xe=!0}}if(xe)return xe=U,fe=fe(xe),U=J===""?"."+Z(xe,0):J,P(fe)?(Ie="",U!=null&&(Ie=U.replace(ie,"$&/")+"/"),le(fe,re,Ie,"",function(Qe){return Qe})):fe!=null&&(R(fe)&&(fe=b(fe,Ie+(!fe.key||xe&&xe.key===fe.key?"":(""+fe.key).replace(ie,"$&/")+"/")+U)),re.push(fe)),1;if(xe=0,J=J===""?".":J+":",P(U))for(var Te=0;Te<U.length;Te++){Ee=U[Te];var Ue=J+Z(Ee,Te);xe+=le(Ee,re,Ie,Ue,fe)}else if(Ue=x(U),typeof Ue=="function")for(U=Ue.call(U),Te=0;!(Ee=U.next()).done;)Ee=Ee.value,Ue=J+Z(Ee,Te++),xe+=le(Ee,re,Ie,Ue,fe);else if(Ee==="object")throw re=String(U),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return xe}function de(U,re,Ie){if(U==null)return U;var J=[],fe=0;return le(U,J,"","",function(Ee){return re.call(Ie,Ee,fe++)}),J}function ae(U){if(U._status===-1){var re=U._result;re=re(),re.then(function(Ie){(U._status===0||U._status===-1)&&(U._status=1,U._result=Ie)},function(Ie){(U._status===0||U._status===-1)&&(U._status=2,U._result=Ie)}),U._status===-1&&(U._status=0,U._result=re)}if(U._status===1)return U._result.default;throw U._result}var ue={current:null},V={transition:null},ce={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:V,ReactCurrentOwner:O};function oe(){throw Error("act(...) is not supported in production builds of React.")}return ft.Children={map:de,forEach:function(U,re,Ie){de(U,function(){re.apply(this,arguments)},Ie)},count:function(U){var re=0;return de(U,function(){re++}),re},toArray:function(U){return de(U,function(re){return re})||[]},only:function(U){if(!R(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},ft.Component=y,ft.Fragment=t,ft.Profiler=a,ft.PureComponent=I,ft.StrictMode=r,ft.Suspense=h,ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,ft.act=oe,ft.cloneElement=function(U,re,Ie){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var J=E({},U.props),fe=U.key,Ee=U.ref,xe=U._owner;if(re!=null){if(re.ref!==void 0&&(Ee=re.ref,xe=O.current),re.key!==void 0&&(fe=""+re.key),U.type&&U.type.defaultProps)var Te=U.type.defaultProps;for(Ue in re)W.call(re,Ue)&&!F.hasOwnProperty(Ue)&&(J[Ue]=re[Ue]===void 0&&Te!==void 0?Te[Ue]:re[Ue])}var Ue=arguments.length-2;if(Ue===1)J.children=Ie;else if(1<Ue){Te=Array(Ue);for(var Qe=0;Qe<Ue;Qe++)Te[Qe]=arguments[Qe+2];J.children=Te}return{$$typeof:s,type:U.type,key:fe,ref:Ee,props:J,_owner:xe}},ft.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},ft.createElement=j,ft.createFactory=function(U){var re=j.bind(null,U);return re.type=U,re},ft.createRef=function(){return{current:null}},ft.forwardRef=function(U){return{$$typeof:d,render:U}},ft.isValidElement=R,ft.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:ae}},ft.memo=function(U,re){return{$$typeof:m,type:U,compare:re===void 0?null:re}},ft.startTransition=function(U){var re=V.transition;V.transition={};try{U()}finally{V.transition=re}},ft.unstable_act=oe,ft.useCallback=function(U,re){return ue.current.useCallback(U,re)},ft.useContext=function(U){return ue.current.useContext(U)},ft.useDebugValue=function(){},ft.useDeferredValue=function(U){return ue.current.useDeferredValue(U)},ft.useEffect=function(U,re){return ue.current.useEffect(U,re)},ft.useId=function(){return ue.current.useId()},ft.useImperativeHandle=function(U,re,Ie){return ue.current.useImperativeHandle(U,re,Ie)},ft.useInsertionEffect=function(U,re){return ue.current.useInsertionEffect(U,re)},ft.useLayoutEffect=function(U,re){return ue.current.useLayoutEffect(U,re)},ft.useMemo=function(U,re){return ue.current.useMemo(U,re)},ft.useReducer=function(U,re,Ie){return ue.current.useReducer(U,re,Ie)},ft.useRef=function(U){return ue.current.useRef(U)},ft.useState=function(U){return ue.current.useState(U)},ft.useSyncExternalStore=function(U,re,Ie){return ue.current.useSyncExternalStore(U,re,Ie)},ft.useTransition=function(){return ue.current.useTransition()},ft.version="18.3.1",ft}var kp;function $d(){return kp||(kp=1,Ru.exports=Mv()),Ru.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function Ev(){if(Bp)return zo;Bp=1;var s=$d(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var v,_={},x=null,S=null;m!==void 0&&(x=""+m),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(S=h.ref);for(v in h)r.call(h,v)&&!l.hasOwnProperty(v)&&(_[v]=h[v]);if(d&&d.defaultProps)for(v in h=d.defaultProps,h)_[v]===void 0&&(_[v]=h[v]);return{$$typeof:e,type:d,key:x,ref:S,props:_,_owner:a.current}}return zo.Fragment=t,zo.jsx=u,zo.jsxs=u,zo}var zp;function wv(){return zp||(zp=1,Cu.exports=Ev()),Cu.exports}var A=wv(),ll={},bu={exports:{}},Un={},Pu={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vp;function Tv(){return Vp||(Vp=1,(function(s){function e(V,ce){var oe=V.length;V.push(ce);e:for(;0<oe;){var U=oe-1>>>1,re=V[U];if(0<a(re,ce))V[U]=ce,V[oe]=re,oe=U;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var ce=V[0],oe=V.pop();if(oe!==ce){V[0]=oe;e:for(var U=0,re=V.length,Ie=re>>>1;U<Ie;){var J=2*(U+1)-1,fe=V[J],Ee=J+1,xe=V[Ee];if(0>a(fe,oe))Ee<re&&0>a(xe,fe)?(V[U]=xe,V[Ee]=oe,U=Ee):(V[U]=fe,V[J]=oe,U=J);else if(Ee<re&&0>a(xe,oe))V[U]=xe,V[Ee]=oe,U=Ee;else break e}}return ce}function a(V,ce){var oe=V.sortIndex-ce.sortIndex;return oe!==0?oe:V.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],m=[],v=1,_=null,x=3,S=!1,E=!1,T=!1,y=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(V){for(var ce=t(m);ce!==null;){if(ce.callback===null)r(m);else if(ce.startTime<=V)r(m),ce.sortIndex=ce.expirationTime,e(h,ce);else break;ce=t(m)}}function P(V){if(T=!1,D(V),!E)if(t(h)!==null)E=!0,ae(W);else{var ce=t(m);ce!==null&&ue(P,ce.startTime-V)}}function W(V,ce){E=!1,T&&(T=!1,g(j),j=-1),S=!0;var oe=x;try{for(D(ce),_=t(h);_!==null&&(!(_.expirationTime>ce)||V&&!B());){var U=_.callback;if(typeof U=="function"){_.callback=null,x=_.priorityLevel;var re=U(_.expirationTime<=ce);ce=s.unstable_now(),typeof re=="function"?_.callback=re:_===t(h)&&r(h),D(ce)}else r(h);_=t(h)}if(_!==null)var Ie=!0;else{var J=t(m);J!==null&&ue(P,J.startTime-ce),Ie=!1}return Ie}finally{_=null,x=oe,S=!1}}var O=!1,F=null,j=-1,b=5,R=-1;function B(){return!(s.unstable_now()-R<b)}function ie(){if(F!==null){var V=s.unstable_now();R=V;var ce=!0;try{ce=F(!0,V)}finally{ce?Z():(O=!1,F=null)}}else O=!1}var Z;if(typeof I=="function")Z=function(){I(ie)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,de=le.port2;le.port1.onmessage=ie,Z=function(){de.postMessage(null)}}else Z=function(){y(ie,0)};function ae(V){F=V,O||(O=!0,Z())}function ue(V,ce){j=y(function(){V(s.unstable_now())},ce)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,ae(W))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(V){switch(x){case 1:case 2:case 3:var ce=3;break;default:ce=x}var oe=x;x=ce;try{return V()}finally{x=oe}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,ce){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var oe=x;x=V;try{return ce()}finally{x=oe}},s.unstable_scheduleCallback=function(V,ce,oe){var U=s.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?U+oe:U):oe=U,V){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=oe+re,V={id:v++,callback:ce,priorityLevel:V,startTime:oe,expirationTime:re,sortIndex:-1},oe>U?(V.sortIndex=oe,e(m,V),t(h)===null&&V===t(m)&&(T?(g(j),j=-1):T=!0,ue(P,oe-U))):(V.sortIndex=re,e(h,V),E||S||(E=!0,ae(W))),V},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(V){var ce=x;return function(){var oe=x;x=ce;try{return V.apply(this,arguments)}finally{x=oe}}}})(Nu)),Nu}var Gp;function Av(){return Gp||(Gp=1,Pu.exports=Tv()),Pu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hp;function Cv(){if(Hp)return Un;Hp=1;var s=$d(),e=Av();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},_={};function x(n){return h.call(_,n)?!0:h.call(v,n)?!1:m.test(n)?_[n]=!0:(v[n]=!0,!1)}function S(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||S(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,o,c,f,p,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(g,I);y[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(g,I);y[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(g,I);y[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,i,o,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,f,c)&&(o=null),c||f===null?x(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):f.mustUseProperty?n[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,c=f.attributeNamespace,o===null?n.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,W=Symbol.for("react.element"),O=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),B=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),V=Symbol.iterator;function ce(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var oe=Object.assign,U;function re(n){if(U===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var Ie=!1;function J(n,i){if(!n||Ie)return"";Ie=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ee){var c=ee}Reflect.construct(n,[],i)}else{try{i.call()}catch(ee){c=ee}n.call(i.prototype)}else{try{throw Error()}catch(ee){c=ee}n()}}catch(ee){if(ee&&c&&typeof ee.stack=="string"){for(var f=ee.stack.split(`
`),p=c.stack.split(`
`),M=f.length-1,L=p.length-1;1<=M&&0<=L&&f[M]!==p[L];)L--;for(;1<=M&&0<=L;M--,L--)if(f[M]!==p[L]){if(M!==1||L!==1)do if(M--,L--,0>L||f[M]!==p[L]){var k=`
`+f[M].replace(" at new "," at ");return n.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",n.displayName)),k}while(1<=M&&0<=L);break}}}finally{Ie=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?re(n):""}function fe(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case F:return"Fragment";case O:return"Portal";case b:return"Profiler";case j:return"StrictMode";case Z:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case ie:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===j?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Te(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(n){var i=Ue(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,p=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){c=""+M,p.call(this,M)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(M){c=""+M},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Rt(n){n._valueTracker||(n._valueTracker=Qe(n))}function gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Ue(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function Lt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function z(n,i){var o=i.checked;return oe({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function Sn(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Te(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ht(n,i){i=i.checked,i!=null&&D(n,"checked",i,!1)}function ut(n,i){ht(n,i);var o=Te(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ct(n,i.type,o):i.hasOwnProperty("defaultValue")&&Ct(n,i.type,Te(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ye(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Ct(n,i,o){(i!=="number"||Lt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var je=Array.isArray;function N(n,i,o,c){if(n=n.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<n.length;o++)f=i.hasOwnProperty("$"+n[o].value),n[o].selected!==f&&(n[o].selected=f),f&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Te(o),i=null,f=0;f<n.length;f++){if(n[f].value===o){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function w(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return oe({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(je(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Te(o)}}function me(n,i){var o=Te(i.value),c=Te(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function ve(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function he(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function He(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?he(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ae,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ae.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ct(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function $e(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function Je(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,f=$e(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,f):n[o]=f}}var ze=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dt(n,i){if(i){if(ze[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function it(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var At=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ce=null,se=null,pe=null;function Ne(n){if(n=To(n)){if(typeof Ce!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ea(i),Ce(n.stateNode,n.type,i))}}function Pe(n){se?pe?pe.push(n):pe=[n]:se=n}function rt(){if(se){var n=se,i=pe;if(pe=se=null,Ne(n),i)for(n=0;n<i.length;n++)Ne(i[n])}}function It(n,i){return n(i)}function Qt(){}var xt=!1;function bn(n,i,o){if(xt)return n(i,o);xt=!0;try{return It(n,i,o)}finally{xt=!1,(se!==null||pe!==null)&&(Qt(),rt())}}function Mn(n,i){var o=n.stateNode;if(o===null)return null;var c=Ea(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var ss=!1;if(d)try{var Xi={};Object.defineProperty(Xi,"passive",{get:function(){ss=!0}}),window.addEventListener("test",Xi,Xi),window.removeEventListener("test",Xi,Xi)}catch{ss=!1}function wi(n,i,o,c,f,p,M,L,k){var ee=Array.prototype.slice.call(arguments,3);try{i.apply(o,ee)}catch(_e){this.onError(_e)}}var Ti=!1,Cr=null,Rr=!1,Yi=null,na={onError:function(n){Ti=!0,Cr=n}};function os(n,i,o,c,f,p,M,L,k){Ti=!1,Cr=null,wi.apply(na,arguments)}function ia(n,i,o,c,f,p,M,L,k){if(os.apply(this,arguments),Ti){if(Ti){var ee=Cr;Ti=!1,Cr=null}else throw Error(t(198));Rr||(Rr=!0,Yi=ee)}}function mi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function ra(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function sa(n){if(mi(n)!==n)throw Error(t(188))}function Kl(n){var i=n.alternate;if(!i){if(i=mi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var f=o.return;if(f===null)break;var p=f.alternate;if(p===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===o)return sa(f),n;if(p===c)return sa(f),i;p=p.sibling}throw Error(t(188))}if(o.return!==c.return)o=f,c=p;else{for(var M=!1,L=f.child;L;){if(L===o){M=!0,o=f,c=p;break}if(L===c){M=!0,c=f,o=p;break}L=L.sibling}if(!M){for(L=p.child;L;){if(L===o){M=!0,o=p,c=f;break}if(L===c){M=!0,c=p,o=f;break}L=L.sibling}if(!M)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function oa(n){return n=Kl(n),n!==null?aa(n):null}function aa(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=aa(n);if(i!==null)return i;n=n.sibling}return null}var C=e.unstable_scheduleCallback,Y=e.unstable_cancelCallback,te=e.unstable_shouldYield,ne=e.unstable_requestPaint,G=e.unstable_now,Se=e.unstable_getCurrentPriorityLevel,Re=e.unstable_ImmediatePriority,De=e.unstable_UserBlockingPriority,Oe=e.unstable_NormalPriority,et=e.unstable_LowPriority,tt=e.unstable_IdlePriority,Xe=null,st=null;function St(n){if(st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(Xe,n,void 0,(n.current.flags&128)===128)}catch{}}var Mt=Math.clz32?Math.clz32:qe,Ot=Math.log,_t=Math.LN2;function qe(n){return n>>>=0,n===0?32:31-(Ot(n)/_t|0)|0}var Gt=64,vt=4194304;function ln(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ti(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,f=n.suspendedLanes,p=n.pingedLanes,M=o&268435455;if(M!==0){var L=M&~f;L!==0?c=ln(L):(p&=M,p!==0&&(c=ln(p)))}else M=o&~f,M!==0?c=ln(M):p!==0&&(c=ln(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-Mt(i),f=1<<o,c|=n[o],i&=~f;return c}function En(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function br(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,p=n.pendingLanes;0<p;){var M=31-Mt(p),L=1<<M,k=f[M];k===-1?((L&o)===0||(L&c)!==0)&&(f[M]=En(L,i)):k<=i&&(n.expiredLanes|=L),p&=~L}}function bt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function wn(){var n=Gt;return Gt<<=1,(Gt&4194240)===0&&(Gt=64),n}function hn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Yt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Mt(i),n[i]=o}function pn(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var f=31-Mt(o),p=1<<f;i[f]=0,c[f]=-1,n[f]=-1,o&=~p}}function Pr(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-Mt(o),f=1<<c;f&i|n[c]&i&&(n[c]|=i),o&=~f}}var pt=0;function mf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var gf,Zl,vf,_f,xf,Ql=!1,la=[],qi=null,$i=null,Ki=null,lo=new Map,co=new Map,Zi=[],Wg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function yf(n,i){switch(n){case"focusin":case"focusout":qi=null;break;case"dragenter":case"dragleave":$i=null;break;case"mouseover":case"mouseout":Ki=null;break;case"pointerover":case"pointerout":lo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":co.delete(i.pointerId)}}function uo(n,i,o,c,f,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:p,targetContainers:[f]},i!==null&&(i=To(i),i!==null&&Zl(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function jg(n,i,o,c,f){switch(i){case"focusin":return qi=uo(qi,n,i,o,c,f),!0;case"dragenter":return $i=uo($i,n,i,o,c,f),!0;case"mouseover":return Ki=uo(Ki,n,i,o,c,f),!0;case"pointerover":var p=f.pointerId;return lo.set(p,uo(lo.get(p)||null,n,i,o,c,f)),!0;case"gotpointercapture":return p=f.pointerId,co.set(p,uo(co.get(p)||null,n,i,o,c,f)),!0}return!1}function Sf(n){var i=Nr(n.target);if(i!==null){var o=mi(i);if(o!==null){if(i=o.tag,i===13){if(i=ra(o),i!==null){n.blockedOn=i,xf(n.priority,function(){vf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ca(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);At=c,o.target.dispatchEvent(c),At=null}else return i=To(o),i!==null&&Zl(i),n.blockedOn=o,!1;i.shift()}return!0}function Mf(n,i,o){ca(n)&&o.delete(i)}function Xg(){Ql=!1,qi!==null&&ca(qi)&&(qi=null),$i!==null&&ca($i)&&($i=null),Ki!==null&&ca(Ki)&&(Ki=null),lo.forEach(Mf),co.forEach(Mf)}function fo(n,i){n.blockedOn===i&&(n.blockedOn=null,Ql||(Ql=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Xg)))}function ho(n){function i(f){return fo(f,n)}if(0<la.length){fo(la[0],n);for(var o=1;o<la.length;o++){var c=la[o];c.blockedOn===n&&(c.blockedOn=null)}}for(qi!==null&&fo(qi,n),$i!==null&&fo($i,n),Ki!==null&&fo(Ki,n),lo.forEach(i),co.forEach(i),o=0;o<Zi.length;o++)c=Zi[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<Zi.length&&(o=Zi[0],o.blockedOn===null);)Sf(o),o.blockedOn===null&&Zi.shift()}var as=P.ReactCurrentBatchConfig,ua=!0;function Yg(n,i,o,c){var f=pt,p=as.transition;as.transition=null;try{pt=1,Jl(n,i,o,c)}finally{pt=f,as.transition=p}}function qg(n,i,o,c){var f=pt,p=as.transition;as.transition=null;try{pt=4,Jl(n,i,o,c)}finally{pt=f,as.transition=p}}function Jl(n,i,o,c){if(ua){var f=ec(n,i,o,c);if(f===null)vc(n,i,c,da,o),yf(n,c);else if(jg(f,n,i,o,c))c.stopPropagation();else if(yf(n,c),i&4&&-1<Wg.indexOf(n)){for(;f!==null;){var p=To(f);if(p!==null&&gf(p),p=ec(n,i,o,c),p===null&&vc(n,i,c,da,o),p===f)break;f=p}f!==null&&c.stopPropagation()}else vc(n,i,c,null,o)}}var da=null;function ec(n,i,o,c){if(da=null,n=X(c),n=Nr(n),n!==null)if(i=mi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=ra(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return da=n,null}function Ef(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Se()){case Re:return 1;case De:return 4;case Oe:case et:return 16;case tt:return 536870912;default:return 16}default:return 16}}var Qi=null,tc=null,fa=null;function wf(){if(fa)return fa;var n,i=tc,o=i.length,c,f="value"in Qi?Qi.value:Qi.textContent,p=f.length;for(n=0;n<o&&i[n]===f[n];n++);var M=o-n;for(c=1;c<=M&&i[o-c]===f[p-c];c++);return fa=f.slice(n,1<c?1-c:void 0)}function ha(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function pa(){return!0}function Tf(){return!1}function Bn(n){function i(o,c,f,p,M){this._reactName=o,this._targetInst=f,this.type=c,this.nativeEvent=p,this.target=M,this.currentTarget=null;for(var L in n)n.hasOwnProperty(L)&&(o=n[L],this[L]=o?o(p):p[L]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?pa:Tf,this.isPropagationStopped=Tf,this}return oe(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=pa)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=pa)},persist:function(){},isPersistent:pa}),i}var ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=Bn(ls),po=oe({},ls,{view:0,detail:0}),$g=Bn(po),ic,rc,mo,ma=oe({},po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:oc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==mo&&(mo&&n.type==="mousemove"?(ic=n.screenX-mo.screenX,rc=n.screenY-mo.screenY):rc=ic=0,mo=n),ic)},movementY:function(n){return"movementY"in n?n.movementY:rc}}),Af=Bn(ma),Kg=oe({},ma,{dataTransfer:0}),Zg=Bn(Kg),Qg=oe({},po,{relatedTarget:0}),sc=Bn(Qg),Jg=oe({},ls,{animationName:0,elapsedTime:0,pseudoElement:0}),e0=Bn(Jg),t0=oe({},ls,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),n0=Bn(t0),i0=oe({},ls,{data:0}),Cf=Bn(i0),r0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},s0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},o0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function a0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=o0[n])?!!i[n]:!1}function oc(){return a0}var l0=oe({},po,{key:function(n){if(n.key){var i=r0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ha(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?s0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:oc,charCode:function(n){return n.type==="keypress"?ha(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ha(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),c0=Bn(l0),u0=oe({},ma,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rf=Bn(u0),d0=oe({},po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:oc}),f0=Bn(d0),h0=oe({},ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),p0=Bn(h0),m0=oe({},ma,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),g0=Bn(m0),v0=[9,13,27,32],ac=d&&"CompositionEvent"in window,go=null;d&&"documentMode"in document&&(go=document.documentMode);var _0=d&&"TextEvent"in window&&!go,bf=d&&(!ac||go&&8<go&&11>=go),Pf=" ",Nf=!1;function Lf(n,i){switch(n){case"keyup":return v0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Df(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var cs=!1;function x0(n,i){switch(n){case"compositionend":return Df(i);case"keypress":return i.which!==32?null:(Nf=!0,Pf);case"textInput":return n=i.data,n===Pf&&Nf?null:n;default:return null}}function y0(n,i){if(cs)return n==="compositionend"||!ac&&Lf(n,i)?(n=wf(),fa=tc=Qi=null,cs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return bf&&i.locale!=="ko"?null:i.data;default:return null}}var S0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function If(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!S0[n.type]:i==="textarea"}function Uf(n,i,o,c){Pe(c),i=ya(i,"onChange"),0<i.length&&(o=new nc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var vo=null,_o=null;function M0(n){Jf(n,0)}function ga(n){var i=ps(n);if(gt(i))return n}function E0(n,i){if(n==="change")return i}var Ff=!1;if(d){var lc;if(d){var cc="oninput"in document;if(!cc){var Of=document.createElement("div");Of.setAttribute("oninput","return;"),cc=typeof Of.oninput=="function"}lc=cc}else lc=!1;Ff=lc&&(!document.documentMode||9<document.documentMode)}function kf(){vo&&(vo.detachEvent("onpropertychange",Bf),_o=vo=null)}function Bf(n){if(n.propertyName==="value"&&ga(_o)){var i=[];Uf(i,_o,n,X(n)),bn(M0,i)}}function w0(n,i,o){n==="focusin"?(kf(),vo=i,_o=o,vo.attachEvent("onpropertychange",Bf)):n==="focusout"&&kf()}function T0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ga(_o)}function A0(n,i){if(n==="click")return ga(i)}function C0(n,i){if(n==="input"||n==="change")return ga(i)}function R0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ni=typeof Object.is=="function"?Object.is:R0;function xo(n,i){if(ni(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!h.call(i,f)||!ni(n[f],i[f]))return!1}return!0}function zf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Vf(n,i){var o=zf(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=zf(o)}}function Gf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Gf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Hf(){for(var n=window,i=Lt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Lt(n.document)}return i}function uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function b0(n){var i=Hf(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Gf(o.ownerDocument.documentElement,o)){if(c!==null&&uc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=o.textContent.length,p=Math.min(c.start,f);c=c.end===void 0?p:Math.min(c.end,f),!n.extend&&p>c&&(f=c,c=p,p=f),f=Vf(o,p);var M=Vf(o,c);f&&M&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==M.node||n.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),p>c?(n.addRange(i),n.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var P0=d&&"documentMode"in document&&11>=document.documentMode,us=null,dc=null,yo=null,fc=!1;function Wf(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;fc||us==null||us!==Lt(c)||(c=us,"selectionStart"in c&&uc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),yo&&xo(yo,c)||(yo=c,c=ya(dc,"onSelect"),0<c.length&&(i=new nc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=us)))}function va(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var ds={animationend:va("Animation","AnimationEnd"),animationiteration:va("Animation","AnimationIteration"),animationstart:va("Animation","AnimationStart"),transitionend:va("Transition","TransitionEnd")},hc={},jf={};d&&(jf=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function _a(n){if(hc[n])return hc[n];if(!ds[n])return n;var i=ds[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in jf)return hc[n]=i[o];return n}var Xf=_a("animationend"),Yf=_a("animationiteration"),qf=_a("animationstart"),$f=_a("transitionend"),Kf=new Map,Zf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ji(n,i){Kf.set(n,i),l(i,[n])}for(var pc=0;pc<Zf.length;pc++){var mc=Zf[pc],N0=mc.toLowerCase(),L0=mc[0].toUpperCase()+mc.slice(1);Ji(N0,"on"+L0)}Ji(Xf,"onAnimationEnd"),Ji(Yf,"onAnimationIteration"),Ji(qf,"onAnimationStart"),Ji("dblclick","onDoubleClick"),Ji("focusin","onFocus"),Ji("focusout","onBlur"),Ji($f,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var So="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),D0=new Set("cancel close invalid load scroll toggle".split(" ").concat(So));function Qf(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,ia(c,i,void 0,n),n.currentTarget=null}function Jf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],f=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var M=c.length-1;0<=M;M--){var L=c[M],k=L.instance,ee=L.currentTarget;if(L=L.listener,k!==p&&f.isPropagationStopped())break e;Qf(f,L,ee),p=k}else for(M=0;M<c.length;M++){if(L=c[M],k=L.instance,ee=L.currentTarget,L=L.listener,k!==p&&f.isPropagationStopped())break e;Qf(f,L,ee),p=k}}}if(Rr)throw n=Yi,Rr=!1,Yi=null,n}function Ut(n,i){var o=i[Ec];o===void 0&&(o=i[Ec]=new Set);var c=n+"__bubble";o.has(c)||(eh(i,n,2,!1),o.add(c))}function gc(n,i,o){var c=0;i&&(c|=4),eh(o,n,c,i)}var xa="_reactListening"+Math.random().toString(36).slice(2);function Mo(n){if(!n[xa]){n[xa]=!0,r.forEach(function(o){o!=="selectionchange"&&(D0.has(o)||gc(o,!1,n),gc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[xa]||(i[xa]=!0,gc("selectionchange",!1,i))}}function eh(n,i,o,c){switch(Ef(i)){case 1:var f=Yg;break;case 4:f=qg;break;default:f=Jl}o=f.bind(null,i,o,n),f=void 0,!ss||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,o,{capture:!0,passive:f}):n.addEventListener(i,o,!0):f!==void 0?n.addEventListener(i,o,{passive:f}):n.addEventListener(i,o,!1)}function vc(n,i,o,c,f){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var L=c.stateNode.containerInfo;if(L===f||L.nodeType===8&&L.parentNode===f)break;if(M===4)for(M=c.return;M!==null;){var k=M.tag;if((k===3||k===4)&&(k=M.stateNode.containerInfo,k===f||k.nodeType===8&&k.parentNode===f))return;M=M.return}for(;L!==null;){if(M=Nr(L),M===null)return;if(k=M.tag,k===5||k===6){c=p=M;continue e}L=L.parentNode}}c=c.return}bn(function(){var ee=p,_e=X(o),ye=[];e:{var ge=Kf.get(n);if(ge!==void 0){var Le=nc,Ve=n;switch(n){case"keypress":if(ha(o)===0)break e;case"keydown":case"keyup":Le=c0;break;case"focusin":Ve="focus",Le=sc;break;case"focusout":Ve="blur",Le=sc;break;case"beforeblur":case"afterblur":Le=sc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Le=Af;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Le=Zg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Le=f0;break;case Xf:case Yf:case qf:Le=e0;break;case $f:Le=p0;break;case"scroll":Le=$g;break;case"wheel":Le=g0;break;case"copy":case"cut":case"paste":Le=n0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Le=Rf}var Ge=(i&4)!==0,qt=!Ge&&n==="scroll",$=Ge?ge!==null?ge+"Capture":null:ge;Ge=[];for(var H=ee,K;H!==null;){K=H;var we=K.stateNode;if(K.tag===5&&we!==null&&(K=we,$!==null&&(we=Mn(H,$),we!=null&&Ge.push(Eo(H,we,K)))),qt)break;H=H.return}0<Ge.length&&(ge=new Le(ge,Ve,null,o,_e),ye.push({event:ge,listeners:Ge}))}}if((i&7)===0){e:{if(ge=n==="mouseover"||n==="pointerover",Le=n==="mouseout"||n==="pointerout",ge&&o!==At&&(Ve=o.relatedTarget||o.fromElement)&&(Nr(Ve)||Ve[Ai]))break e;if((Le||ge)&&(ge=_e.window===_e?_e:(ge=_e.ownerDocument)?ge.defaultView||ge.parentWindow:window,Le?(Ve=o.relatedTarget||o.toElement,Le=ee,Ve=Ve?Nr(Ve):null,Ve!==null&&(qt=mi(Ve),Ve!==qt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(Le=null,Ve=ee),Le!==Ve)){if(Ge=Af,we="onMouseLeave",$="onMouseEnter",H="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=Rf,we="onPointerLeave",$="onPointerEnter",H="pointer"),qt=Le==null?ge:ps(Le),K=Ve==null?ge:ps(Ve),ge=new Ge(we,H+"leave",Le,o,_e),ge.target=qt,ge.relatedTarget=K,we=null,Nr(_e)===ee&&(Ge=new Ge($,H+"enter",Ve,o,_e),Ge.target=K,Ge.relatedTarget=qt,we=Ge),qt=we,Le&&Ve)t:{for(Ge=Le,$=Ve,H=0,K=Ge;K;K=fs(K))H++;for(K=0,we=$;we;we=fs(we))K++;for(;0<H-K;)Ge=fs(Ge),H--;for(;0<K-H;)$=fs($),K--;for(;H--;){if(Ge===$||$!==null&&Ge===$.alternate)break t;Ge=fs(Ge),$=fs($)}Ge=null}else Ge=null;Le!==null&&th(ye,ge,Le,Ge,!1),Ve!==null&&qt!==null&&th(ye,qt,Ve,Ge,!0)}}e:{if(ge=ee?ps(ee):window,Le=ge.nodeName&&ge.nodeName.toLowerCase(),Le==="select"||Le==="input"&&ge.type==="file")var We=E0;else if(If(ge))if(Ff)We=C0;else{We=T0;var Ke=w0}else(Le=ge.nodeName)&&Le.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(We=A0);if(We&&(We=We(n,ee))){Uf(ye,We,o,_e);break e}Ke&&Ke(n,ge,ee),n==="focusout"&&(Ke=ge._wrapperState)&&Ke.controlled&&ge.type==="number"&&Ct(ge,"number",ge.value)}switch(Ke=ee?ps(ee):window,n){case"focusin":(If(Ke)||Ke.contentEditable==="true")&&(us=Ke,dc=ee,yo=null);break;case"focusout":yo=dc=us=null;break;case"mousedown":fc=!0;break;case"contextmenu":case"mouseup":case"dragend":fc=!1,Wf(ye,o,_e);break;case"selectionchange":if(P0)break;case"keydown":case"keyup":Wf(ye,o,_e)}var Ze;if(ac)e:{switch(n){case"compositionstart":var nt="onCompositionStart";break e;case"compositionend":nt="onCompositionEnd";break e;case"compositionupdate":nt="onCompositionUpdate";break e}nt=void 0}else cs?Lf(n,o)&&(nt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(nt="onCompositionStart");nt&&(bf&&o.locale!=="ko"&&(cs||nt!=="onCompositionStart"?nt==="onCompositionEnd"&&cs&&(Ze=wf()):(Qi=_e,tc="value"in Qi?Qi.value:Qi.textContent,cs=!0)),Ke=ya(ee,nt),0<Ke.length&&(nt=new Cf(nt,n,null,o,_e),ye.push({event:nt,listeners:Ke}),Ze?nt.data=Ze:(Ze=Df(o),Ze!==null&&(nt.data=Ze)))),(Ze=_0?x0(n,o):y0(n,o))&&(ee=ya(ee,"onBeforeInput"),0<ee.length&&(_e=new Cf("onBeforeInput","beforeinput",null,o,_e),ye.push({event:_e,listeners:ee}),_e.data=Ze))}Jf(ye,i)})}function Eo(n,i,o){return{instance:n,listener:i,currentTarget:o}}function ya(n,i){for(var o=i+"Capture",c=[];n!==null;){var f=n,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=Mn(n,o),p!=null&&c.unshift(Eo(n,p,f)),p=Mn(n,i),p!=null&&c.push(Eo(n,p,f))),n=n.return}return c}function fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function th(n,i,o,c,f){for(var p=i._reactName,M=[];o!==null&&o!==c;){var L=o,k=L.alternate,ee=L.stateNode;if(k!==null&&k===c)break;L.tag===5&&ee!==null&&(L=ee,f?(k=Mn(o,p),k!=null&&M.unshift(Eo(o,k,L))):f||(k=Mn(o,p),k!=null&&M.push(Eo(o,k,L)))),o=o.return}M.length!==0&&n.push({event:i,listeners:M})}var I0=/\r\n?/g,U0=/\u0000|\uFFFD/g;function nh(n){return(typeof n=="string"?n:""+n).replace(I0,`
`).replace(U0,"")}function Sa(n,i,o){if(i=nh(i),nh(n)!==i&&o)throw Error(t(425))}function Ma(){}var _c=null,xc=null;function yc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Sc=typeof setTimeout=="function"?setTimeout:void 0,F0=typeof clearTimeout=="function"?clearTimeout:void 0,ih=typeof Promise=="function"?Promise:void 0,O0=typeof queueMicrotask=="function"?queueMicrotask:typeof ih<"u"?function(n){return ih.resolve(null).then(n).catch(k0)}:Sc;function k0(n){setTimeout(function(){throw n})}function Mc(n,i){var o=i,c=0;do{var f=o.nextSibling;if(n.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(c===0){n.removeChild(f),ho(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=f}while(o);ho(i)}function er(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function rh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var hs=Math.random().toString(36).slice(2),gi="__reactFiber$"+hs,wo="__reactProps$"+hs,Ai="__reactContainer$"+hs,Ec="__reactEvents$"+hs,B0="__reactListeners$"+hs,z0="__reactHandles$"+hs;function Nr(n){var i=n[gi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ai]||o[gi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=rh(n);n!==null;){if(o=n[gi])return o;n=rh(n)}return i}n=o,o=n.parentNode}return null}function To(n){return n=n[gi]||n[Ai],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ps(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ea(n){return n[wo]||null}var wc=[],ms=-1;function tr(n){return{current:n}}function Ft(n){0>ms||(n.current=wc[ms],wc[ms]=null,ms--)}function Dt(n,i){ms++,wc[ms]=n.current,n.current=i}var nr={},mn=tr(nr),Pn=tr(!1),Lr=nr;function gs(n,i){var o=n.type.contextTypes;if(!o)return nr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in o)f[p]=i[p];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Nn(n){return n=n.childContextTypes,n!=null}function wa(){Ft(Pn),Ft(mn)}function sh(n,i,o){if(mn.current!==nr)throw Error(t(168));Dt(mn,i),Dt(Pn,o)}function oh(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,xe(n)||"Unknown",f));return oe({},o,c)}function Ta(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||nr,Lr=mn.current,Dt(mn,n),Dt(Pn,Pn.current),!0}function ah(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=oh(n,i,Lr),c.__reactInternalMemoizedMergedChildContext=n,Ft(Pn),Ft(mn),Dt(mn,n)):Ft(Pn),Dt(Pn,o)}var Ci=null,Aa=!1,Tc=!1;function lh(n){Ci===null?Ci=[n]:Ci.push(n)}function V0(n){Aa=!0,lh(n)}function ir(){if(!Tc&&Ci!==null){Tc=!0;var n=0,i=pt;try{var o=Ci;for(pt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Ci=null,Aa=!1}catch(f){throw Ci!==null&&(Ci=Ci.slice(n+1)),C(Re,ir),f}finally{pt=i,Tc=!1}}return null}var vs=[],_s=0,Ca=null,Ra=0,jn=[],Xn=0,Dr=null,Ri=1,bi="";function Ir(n,i){vs[_s++]=Ra,vs[_s++]=Ca,Ca=n,Ra=i}function ch(n,i,o){jn[Xn++]=Ri,jn[Xn++]=bi,jn[Xn++]=Dr,Dr=n;var c=Ri;n=bi;var f=32-Mt(c)-1;c&=~(1<<f),o+=1;var p=32-Mt(i)+f;if(30<p){var M=f-f%5;p=(c&(1<<M)-1).toString(32),c>>=M,f-=M,Ri=1<<32-Mt(i)+f|o<<f|c,bi=p+n}else Ri=1<<p|o<<f|c,bi=n}function Ac(n){n.return!==null&&(Ir(n,1),ch(n,1,0))}function Cc(n){for(;n===Ca;)Ca=vs[--_s],vs[_s]=null,Ra=vs[--_s],vs[_s]=null;for(;n===Dr;)Dr=jn[--Xn],jn[Xn]=null,bi=jn[--Xn],jn[Xn]=null,Ri=jn[--Xn],jn[Xn]=null}var zn=null,Vn=null,kt=!1,ii=null;function uh(n,i){var o=Kn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function dh(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,zn=n,Vn=er(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,zn=n,Vn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Dr!==null?{id:Ri,overflow:bi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Kn(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,zn=n,Vn=null,!0):!1;default:return!1}}function Rc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function bc(n){if(kt){var i=Vn;if(i){var o=i;if(!dh(n,i)){if(Rc(n))throw Error(t(418));i=er(o.nextSibling);var c=zn;i&&dh(n,i)?uh(c,o):(n.flags=n.flags&-4097|2,kt=!1,zn=n)}}else{if(Rc(n))throw Error(t(418));n.flags=n.flags&-4097|2,kt=!1,zn=n}}}function fh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;zn=n}function ba(n){if(n!==zn)return!1;if(!kt)return fh(n),kt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!yc(n.type,n.memoizedProps)),i&&(i=Vn)){if(Rc(n))throw hh(),Error(t(418));for(;i;)uh(n,i),i=er(i.nextSibling)}if(fh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Vn=er(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Vn=null}}else Vn=zn?er(n.stateNode.nextSibling):null;return!0}function hh(){for(var n=Vn;n;)n=er(n.nextSibling)}function xs(){Vn=zn=null,kt=!1}function Pc(n){ii===null?ii=[n]:ii.push(n)}var G0=P.ReactCurrentBatchConfig;function Ao(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var f=c,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(M){var L=f.refs;M===null?delete L[p]:L[p]=M},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Pa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function ph(n){var i=n._init;return i(n._payload)}function mh(n){function i($,H){if(n){var K=$.deletions;K===null?($.deletions=[H],$.flags|=16):K.push(H)}}function o($,H){if(!n)return null;for(;H!==null;)i($,H),H=H.sibling;return null}function c($,H){for($=new Map;H!==null;)H.key!==null?$.set(H.key,H):$.set(H.index,H),H=H.sibling;return $}function f($,H){return $=dr($,H),$.index=0,$.sibling=null,$}function p($,H,K){return $.index=K,n?(K=$.alternate,K!==null?(K=K.index,K<H?($.flags|=2,H):K):($.flags|=2,H)):($.flags|=1048576,H)}function M($){return n&&$.alternate===null&&($.flags|=2),$}function L($,H,K,we){return H===null||H.tag!==6?(H=Su(K,$.mode,we),H.return=$,H):(H=f(H,K),H.return=$,H)}function k($,H,K,we){var We=K.type;return We===F?_e($,H,K.props.children,we,K.key):H!==null&&(H.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ae&&ph(We)===H.type)?(we=f(H,K.props),we.ref=Ao($,H,K),we.return=$,we):(we=el(K.type,K.key,K.props,null,$.mode,we),we.ref=Ao($,H,K),we.return=$,we)}function ee($,H,K,we){return H===null||H.tag!==4||H.stateNode.containerInfo!==K.containerInfo||H.stateNode.implementation!==K.implementation?(H=Mu(K,$.mode,we),H.return=$,H):(H=f(H,K.children||[]),H.return=$,H)}function _e($,H,K,we,We){return H===null||H.tag!==7?(H=Gr(K,$.mode,we,We),H.return=$,H):(H=f(H,K),H.return=$,H)}function ye($,H,K){if(typeof H=="string"&&H!==""||typeof H=="number")return H=Su(""+H,$.mode,K),H.return=$,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case W:return K=el(H.type,H.key,H.props,null,$.mode,K),K.ref=Ao($,null,H),K.return=$,K;case O:return H=Mu(H,$.mode,K),H.return=$,H;case ae:var we=H._init;return ye($,we(H._payload),K)}if(je(H)||ce(H))return H=Gr(H,$.mode,K,null),H.return=$,H;Pa($,H)}return null}function ge($,H,K,we){var We=H!==null?H.key:null;if(typeof K=="string"&&K!==""||typeof K=="number")return We!==null?null:L($,H,""+K,we);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case W:return K.key===We?k($,H,K,we):null;case O:return K.key===We?ee($,H,K,we):null;case ae:return We=K._init,ge($,H,We(K._payload),we)}if(je(K)||ce(K))return We!==null?null:_e($,H,K,we,null);Pa($,K)}return null}function Le($,H,K,we,We){if(typeof we=="string"&&we!==""||typeof we=="number")return $=$.get(K)||null,L(H,$,""+we,We);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case W:return $=$.get(we.key===null?K:we.key)||null,k(H,$,we,We);case O:return $=$.get(we.key===null?K:we.key)||null,ee(H,$,we,We);case ae:var Ke=we._init;return Le($,H,K,Ke(we._payload),We)}if(je(we)||ce(we))return $=$.get(K)||null,_e(H,$,we,We,null);Pa(H,we)}return null}function Ve($,H,K,we){for(var We=null,Ke=null,Ze=H,nt=H=0,on=null;Ze!==null&&nt<K.length;nt++){Ze.index>nt?(on=Ze,Ze=null):on=Ze.sibling;var Et=ge($,Ze,K[nt],we);if(Et===null){Ze===null&&(Ze=on);break}n&&Ze&&Et.alternate===null&&i($,Ze),H=p(Et,H,nt),Ke===null?We=Et:Ke.sibling=Et,Ke=Et,Ze=on}if(nt===K.length)return o($,Ze),kt&&Ir($,nt),We;if(Ze===null){for(;nt<K.length;nt++)Ze=ye($,K[nt],we),Ze!==null&&(H=p(Ze,H,nt),Ke===null?We=Ze:Ke.sibling=Ze,Ke=Ze);return kt&&Ir($,nt),We}for(Ze=c($,Ze);nt<K.length;nt++)on=Le(Ze,$,nt,K[nt],we),on!==null&&(n&&on.alternate!==null&&Ze.delete(on.key===null?nt:on.key),H=p(on,H,nt),Ke===null?We=on:Ke.sibling=on,Ke=on);return n&&Ze.forEach(function(fr){return i($,fr)}),kt&&Ir($,nt),We}function Ge($,H,K,we){var We=ce(K);if(typeof We!="function")throw Error(t(150));if(K=We.call(K),K==null)throw Error(t(151));for(var Ke=We=null,Ze=H,nt=H=0,on=null,Et=K.next();Ze!==null&&!Et.done;nt++,Et=K.next()){Ze.index>nt?(on=Ze,Ze=null):on=Ze.sibling;var fr=ge($,Ze,Et.value,we);if(fr===null){Ze===null&&(Ze=on);break}n&&Ze&&fr.alternate===null&&i($,Ze),H=p(fr,H,nt),Ke===null?We=fr:Ke.sibling=fr,Ke=fr,Ze=on}if(Et.done)return o($,Ze),kt&&Ir($,nt),We;if(Ze===null){for(;!Et.done;nt++,Et=K.next())Et=ye($,Et.value,we),Et!==null&&(H=p(Et,H,nt),Ke===null?We=Et:Ke.sibling=Et,Ke=Et);return kt&&Ir($,nt),We}for(Ze=c($,Ze);!Et.done;nt++,Et=K.next())Et=Le(Ze,$,nt,Et.value,we),Et!==null&&(n&&Et.alternate!==null&&Ze.delete(Et.key===null?nt:Et.key),H=p(Et,H,nt),Ke===null?We=Et:Ke.sibling=Et,Ke=Et);return n&&Ze.forEach(function(Sv){return i($,Sv)}),kt&&Ir($,nt),We}function qt($,H,K,we){if(typeof K=="object"&&K!==null&&K.type===F&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case W:e:{for(var We=K.key,Ke=H;Ke!==null;){if(Ke.key===We){if(We=K.type,We===F){if(Ke.tag===7){o($,Ke.sibling),H=f(Ke,K.props.children),H.return=$,$=H;break e}}else if(Ke.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ae&&ph(We)===Ke.type){o($,Ke.sibling),H=f(Ke,K.props),H.ref=Ao($,Ke,K),H.return=$,$=H;break e}o($,Ke);break}else i($,Ke);Ke=Ke.sibling}K.type===F?(H=Gr(K.props.children,$.mode,we,K.key),H.return=$,$=H):(we=el(K.type,K.key,K.props,null,$.mode,we),we.ref=Ao($,H,K),we.return=$,$=we)}return M($);case O:e:{for(Ke=K.key;H!==null;){if(H.key===Ke)if(H.tag===4&&H.stateNode.containerInfo===K.containerInfo&&H.stateNode.implementation===K.implementation){o($,H.sibling),H=f(H,K.children||[]),H.return=$,$=H;break e}else{o($,H);break}else i($,H);H=H.sibling}H=Mu(K,$.mode,we),H.return=$,$=H}return M($);case ae:return Ke=K._init,qt($,H,Ke(K._payload),we)}if(je(K))return Ve($,H,K,we);if(ce(K))return Ge($,H,K,we);Pa($,K)}return typeof K=="string"&&K!==""||typeof K=="number"?(K=""+K,H!==null&&H.tag===6?(o($,H.sibling),H=f(H,K),H.return=$,$=H):(o($,H),H=Su(K,$.mode,we),H.return=$,$=H),M($)):o($,H)}return qt}var ys=mh(!0),gh=mh(!1),Na=tr(null),La=null,Ss=null,Nc=null;function Lc(){Nc=Ss=La=null}function Dc(n){var i=Na.current;Ft(Na),n._currentValue=i}function Ic(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function Ms(n,i){La=n,Nc=Ss=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Ln=!0),n.firstContext=null)}function Yn(n){var i=n._currentValue;if(Nc!==n)if(n={context:n,memoizedValue:i,next:null},Ss===null){if(La===null)throw Error(t(308));Ss=n,La.dependencies={lanes:0,firstContext:n}}else Ss=Ss.next=n;return i}var Ur=null;function Uc(n){Ur===null?Ur=[n]:Ur.push(n)}function vh(n,i,o,c){var f=i.interleaved;return f===null?(o.next=o,Uc(i)):(o.next=f.next,f.next=o),i.interleaved=o,Pi(n,c)}function Pi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var rr=!1;function Fc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _h(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ni(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function sr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(yt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Pi(n,o)}return f=c.interleaved,f===null?(i.next=i,Uc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Pi(n,o)}function Da(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Pr(n,o)}}function xh(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,p=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};p===null?f=p=M:p=p.next=M,o=o.next}while(o!==null);p===null?f=p=i:p=p.next=i}else f=p=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Ia(n,i,o,c){var f=n.updateQueue;rr=!1;var p=f.firstBaseUpdate,M=f.lastBaseUpdate,L=f.shared.pending;if(L!==null){f.shared.pending=null;var k=L,ee=k.next;k.next=null,M===null?p=ee:M.next=ee,M=k;var _e=n.alternate;_e!==null&&(_e=_e.updateQueue,L=_e.lastBaseUpdate,L!==M&&(L===null?_e.firstBaseUpdate=ee:L.next=ee,_e.lastBaseUpdate=k))}if(p!==null){var ye=f.baseState;M=0,_e=ee=k=null,L=p;do{var ge=L.lane,Le=L.eventTime;if((c&ge)===ge){_e!==null&&(_e=_e.next={eventTime:Le,lane:0,tag:L.tag,payload:L.payload,callback:L.callback,next:null});e:{var Ve=n,Ge=L;switch(ge=i,Le=o,Ge.tag){case 1:if(Ve=Ge.payload,typeof Ve=="function"){ye=Ve.call(Le,ye,ge);break e}ye=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=Ge.payload,ge=typeof Ve=="function"?Ve.call(Le,ye,ge):Ve,ge==null)break e;ye=oe({},ye,ge);break e;case 2:rr=!0}}L.callback!==null&&L.lane!==0&&(n.flags|=64,ge=f.effects,ge===null?f.effects=[L]:ge.push(L))}else Le={eventTime:Le,lane:ge,tag:L.tag,payload:L.payload,callback:L.callback,next:null},_e===null?(ee=_e=Le,k=ye):_e=_e.next=Le,M|=ge;if(L=L.next,L===null){if(L=f.shared.pending,L===null)break;ge=L,L=ge.next,ge.next=null,f.lastBaseUpdate=ge,f.shared.pending=null}}while(!0);if(_e===null&&(k=ye),f.baseState=k,f.firstBaseUpdate=ee,f.lastBaseUpdate=_e,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);kr|=M,n.lanes=M,n.memoizedState=ye}}function yh(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=o,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Co={},vi=tr(Co),Ro=tr(Co),bo=tr(Co);function Fr(n){if(n===Co)throw Error(t(174));return n}function Oc(n,i){switch(Dt(bo,i),Dt(Ro,n),Dt(vi,Co),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:He(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=He(i,n)}Ft(vi),Dt(vi,i)}function Es(){Ft(vi),Ft(Ro),Ft(bo)}function Sh(n){Fr(bo.current);var i=Fr(vi.current),o=He(i,n.type);i!==o&&(Dt(Ro,n),Dt(vi,o))}function kc(n){Ro.current===n&&(Ft(vi),Ft(Ro))}var Bt=tr(0);function Ua(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Bc=[];function zc(){for(var n=0;n<Bc.length;n++)Bc[n]._workInProgressVersionPrimary=null;Bc.length=0}var Fa=P.ReactCurrentDispatcher,Vc=P.ReactCurrentBatchConfig,Or=0,zt=null,Jt=null,rn=null,Oa=!1,Po=!1,No=0,H0=0;function gn(){throw Error(t(321))}function Gc(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!ni(n[o],i[o]))return!1;return!0}function Hc(n,i,o,c,f,p){if(Or=p,zt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Fa.current=n===null||n.memoizedState===null?Y0:q0,n=o(c,f),Po){p=0;do{if(Po=!1,No=0,25<=p)throw Error(t(301));p+=1,rn=Jt=null,i.updateQueue=null,Fa.current=$0,n=o(c,f)}while(Po)}if(Fa.current=za,i=Jt!==null&&Jt.next!==null,Or=0,rn=Jt=zt=null,Oa=!1,i)throw Error(t(300));return n}function Wc(){var n=No!==0;return No=0,n}function _i(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?zt.memoizedState=rn=n:rn=rn.next=n,rn}function qn(){if(Jt===null){var n=zt.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var i=rn===null?zt.memoizedState:rn.next;if(i!==null)rn=i,Jt=n;else{if(n===null)throw Error(t(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},rn===null?zt.memoizedState=rn=n:rn=rn.next=n}return rn}function Lo(n,i){return typeof i=="function"?i(n):i}function jc(n){var i=qn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=Jt,f=c.baseQueue,p=o.pending;if(p!==null){if(f!==null){var M=f.next;f.next=p.next,p.next=M}c.baseQueue=f=p,o.pending=null}if(f!==null){p=f.next,c=c.baseState;var L=M=null,k=null,ee=p;do{var _e=ee.lane;if((Or&_e)===_e)k!==null&&(k=k.next={lane:0,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),c=ee.hasEagerState?ee.eagerState:n(c,ee.action);else{var ye={lane:_e,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null};k===null?(L=k=ye,M=c):k=k.next=ye,zt.lanes|=_e,kr|=_e}ee=ee.next}while(ee!==null&&ee!==p);k===null?M=c:k.next=L,ni(c,i.memoizedState)||(Ln=!0),i.memoizedState=c,i.baseState=M,i.baseQueue=k,o.lastRenderedState=c}if(n=o.interleaved,n!==null){f=n;do p=f.lane,zt.lanes|=p,kr|=p,f=f.next;while(f!==n)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Xc(n){var i=qn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,f=o.pending,p=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do p=n(p,M.action),M=M.next;while(M!==f);ni(p,i.memoizedState)||(Ln=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),o.lastRenderedState=p}return[p,c]}function Mh(){}function Eh(n,i){var o=zt,c=qn(),f=i(),p=!ni(c.memoizedState,f);if(p&&(c.memoizedState=f,Ln=!0),c=c.queue,Yc(Ah.bind(null,o,c,n),[n]),c.getSnapshot!==i||p||rn!==null&&rn.memoizedState.tag&1){if(o.flags|=2048,Do(9,Th.bind(null,o,c,f,i),void 0,null),sn===null)throw Error(t(349));(Or&30)!==0||wh(o,i,f)}return f}function wh(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=zt.updateQueue,i===null?(i={lastEffect:null,stores:null},zt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function Th(n,i,o,c){i.value=o,i.getSnapshot=c,Ch(i)&&Rh(n)}function Ah(n,i,o){return o(function(){Ch(i)&&Rh(n)})}function Ch(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!ni(n,o)}catch{return!0}}function Rh(n){var i=Pi(n,1);i!==null&&ai(i,n,1,-1)}function bh(n){var i=_i();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:n},i.queue=n,n=n.dispatch=X0.bind(null,zt,n),[i.memoizedState,n]}function Do(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=zt.updateQueue,i===null?(i={lastEffect:null,stores:null},zt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function Ph(){return qn().memoizedState}function ka(n,i,o,c){var f=_i();zt.flags|=n,f.memoizedState=Do(1|i,o,void 0,c===void 0?null:c)}function Ba(n,i,o,c){var f=qn();c=c===void 0?null:c;var p=void 0;if(Jt!==null){var M=Jt.memoizedState;if(p=M.destroy,c!==null&&Gc(c,M.deps)){f.memoizedState=Do(i,o,p,c);return}}zt.flags|=n,f.memoizedState=Do(1|i,o,p,c)}function Nh(n,i){return ka(8390656,8,n,i)}function Yc(n,i){return Ba(2048,8,n,i)}function Lh(n,i){return Ba(4,2,n,i)}function Dh(n,i){return Ba(4,4,n,i)}function Ih(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Uh(n,i,o){return o=o!=null?o.concat([n]):null,Ba(4,4,Ih.bind(null,i,n),o)}function qc(){}function Fh(n,i){var o=qn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Gc(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Oh(n,i){var o=qn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Gc(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function kh(n,i,o){return(Or&21)===0?(n.baseState&&(n.baseState=!1,Ln=!0),n.memoizedState=o):(ni(o,i)||(o=wn(),zt.lanes|=o,kr|=o,n.baseState=!0),i)}function W0(n,i){var o=pt;pt=o!==0&&4>o?o:4,n(!0);var c=Vc.transition;Vc.transition={};try{n(!1),i()}finally{pt=o,Vc.transition=c}}function Bh(){return qn().memoizedState}function j0(n,i,o){var c=cr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},zh(n))Vh(i,o);else if(o=vh(n,i,o,c),o!==null){var f=An();ai(o,n,c,f),Gh(o,i,c)}}function X0(n,i,o){var c=cr(n),f={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(zh(n))Vh(i,f);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var M=i.lastRenderedState,L=p(M,o);if(f.hasEagerState=!0,f.eagerState=L,ni(L,M)){var k=i.interleaved;k===null?(f.next=f,Uc(i)):(f.next=k.next,k.next=f),i.interleaved=f;return}}catch{}finally{}o=vh(n,i,f,c),o!==null&&(f=An(),ai(o,n,c,f),Gh(o,i,c))}}function zh(n){var i=n.alternate;return n===zt||i!==null&&i===zt}function Vh(n,i){Po=Oa=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Gh(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Pr(n,o)}}var za={readContext:Yn,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},Y0={readContext:Yn,useCallback:function(n,i){return _i().memoizedState=[n,i===void 0?null:i],n},useContext:Yn,useEffect:Nh,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,ka(4194308,4,Ih.bind(null,i,n),o)},useLayoutEffect:function(n,i){return ka(4194308,4,n,i)},useInsertionEffect:function(n,i){return ka(4,2,n,i)},useMemo:function(n,i){var o=_i();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=_i();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=j0.bind(null,zt,n),[c.memoizedState,n]},useRef:function(n){var i=_i();return n={current:n},i.memoizedState=n},useState:bh,useDebugValue:qc,useDeferredValue:function(n){return _i().memoizedState=n},useTransition:function(){var n=bh(!1),i=n[0];return n=W0.bind(null,n[1]),_i().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=zt,f=_i();if(kt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),sn===null)throw Error(t(349));(Or&30)!==0||wh(c,i,o)}f.memoizedState=o;var p={value:o,getSnapshot:i};return f.queue=p,Nh(Ah.bind(null,c,p,n),[n]),c.flags|=2048,Do(9,Th.bind(null,c,p,o,i),void 0,null),o},useId:function(){var n=_i(),i=sn.identifierPrefix;if(kt){var o=bi,c=Ri;o=(c&~(1<<32-Mt(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=No++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=H0++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},q0={readContext:Yn,useCallback:Fh,useContext:Yn,useEffect:Yc,useImperativeHandle:Uh,useInsertionEffect:Lh,useLayoutEffect:Dh,useMemo:Oh,useReducer:jc,useRef:Ph,useState:function(){return jc(Lo)},useDebugValue:qc,useDeferredValue:function(n){var i=qn();return kh(i,Jt.memoizedState,n)},useTransition:function(){var n=jc(Lo)[0],i=qn().memoizedState;return[n,i]},useMutableSource:Mh,useSyncExternalStore:Eh,useId:Bh,unstable_isNewReconciler:!1},$0={readContext:Yn,useCallback:Fh,useContext:Yn,useEffect:Yc,useImperativeHandle:Uh,useInsertionEffect:Lh,useLayoutEffect:Dh,useMemo:Oh,useReducer:Xc,useRef:Ph,useState:function(){return Xc(Lo)},useDebugValue:qc,useDeferredValue:function(n){var i=qn();return Jt===null?i.memoizedState=n:kh(i,Jt.memoizedState,n)},useTransition:function(){var n=Xc(Lo)[0],i=qn().memoizedState;return[n,i]},useMutableSource:Mh,useSyncExternalStore:Eh,useId:Bh,unstable_isNewReconciler:!1};function ri(n,i){if(n&&n.defaultProps){i=oe({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function $c(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:oe({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Va={isMounted:function(n){return(n=n._reactInternals)?mi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=An(),f=cr(n),p=Ni(c,f);p.payload=i,o!=null&&(p.callback=o),i=sr(n,p,f),i!==null&&(ai(i,n,f,c),Da(i,n,f))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=An(),f=cr(n),p=Ni(c,f);p.tag=1,p.payload=i,o!=null&&(p.callback=o),i=sr(n,p,f),i!==null&&(ai(i,n,f,c),Da(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=An(),c=cr(n),f=Ni(o,c);f.tag=2,i!=null&&(f.callback=i),i=sr(n,f,c),i!==null&&(ai(i,n,c,o),Da(i,n,c))}};function Hh(n,i,o,c,f,p,M){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,p,M):i.prototype&&i.prototype.isPureReactComponent?!xo(o,c)||!xo(f,p):!0}function Wh(n,i,o){var c=!1,f=nr,p=i.contextType;return typeof p=="object"&&p!==null?p=Yn(p):(f=Nn(i)?Lr:mn.current,c=i.contextTypes,p=(c=c!=null)?gs(n,f):nr),i=new i(o,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Va,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=p),i}function jh(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Va.enqueueReplaceState(i,i.state,null)}function Kc(n,i,o,c){var f=n.stateNode;f.props=o,f.state=n.memoizedState,f.refs={},Fc(n);var p=i.contextType;typeof p=="object"&&p!==null?f.context=Yn(p):(p=Nn(i)?Lr:mn.current,f.context=gs(n,p)),f.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&($c(n,i,p,o),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Va.enqueueReplaceState(f,f.state,null),Ia(n,o,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function ws(n,i){try{var o="",c=i;do o+=fe(c),c=c.return;while(c);var f=o}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:f,digest:null}}function Zc(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Qc(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var K0=typeof WeakMap=="function"?WeakMap:Map;function Xh(n,i,o){o=Ni(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){qa||(qa=!0,hu=c),Qc(n,i)},o}function Yh(n,i,o){o=Ni(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;o.payload=function(){return c(f)},o.callback=function(){Qc(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(o.callback=function(){Qc(n,i),typeof c!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),o}function qh(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new K0;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(f.add(o),n=uv.bind(null,n,i,o),i.then(n,n))}function $h(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Kh(n,i,o,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Ni(-1,1),i.tag=2,sr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Z0=P.ReactCurrentOwner,Ln=!1;function Tn(n,i,o,c){i.child=n===null?gh(i,null,o,c):ys(i,n.child,o,c)}function Zh(n,i,o,c,f){o=o.render;var p=i.ref;return Ms(i,f),c=Hc(n,i,o,c,p,f),o=Wc(),n!==null&&!Ln?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Li(n,i,f)):(kt&&o&&Ac(i),i.flags|=1,Tn(n,i,c,f),i.child)}function Qh(n,i,o,c,f){if(n===null){var p=o.type;return typeof p=="function"&&!yu(p)&&p.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=p,Jh(n,i,p,c,f)):(n=el(o.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&f)===0){var M=p.memoizedProps;if(o=o.compare,o=o!==null?o:xo,o(M,c)&&n.ref===i.ref)return Li(n,i,f)}return i.flags|=1,n=dr(p,c),n.ref=i.ref,n.return=i,i.child=n}function Jh(n,i,o,c,f){if(n!==null){var p=n.memoizedProps;if(xo(p,c)&&n.ref===i.ref)if(Ln=!1,i.pendingProps=c=p,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Ln=!0);else return i.lanes=n.lanes,Li(n,i,f)}return Jc(n,i,o,c,f)}function ep(n,i,o){var c=i.pendingProps,f=c.children,p=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(As,Gn),Gn|=o;else{if((o&1073741824)===0)return n=p!==null?p.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Dt(As,Gn),Gn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:o,Dt(As,Gn),Gn|=c}else p!==null?(c=p.baseLanes|o,i.memoizedState=null):c=o,Dt(As,Gn),Gn|=c;return Tn(n,i,f,o),i.child}function tp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Jc(n,i,o,c,f){var p=Nn(o)?Lr:mn.current;return p=gs(i,p),Ms(i,f),o=Hc(n,i,o,c,p,f),c=Wc(),n!==null&&!Ln?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Li(n,i,f)):(kt&&c&&Ac(i),i.flags|=1,Tn(n,i,o,f),i.child)}function np(n,i,o,c,f){if(Nn(o)){var p=!0;Ta(i)}else p=!1;if(Ms(i,f),i.stateNode===null)Ha(n,i),Wh(i,o,c),Kc(i,o,c,f),c=!0;else if(n===null){var M=i.stateNode,L=i.memoizedProps;M.props=L;var k=M.context,ee=o.contextType;typeof ee=="object"&&ee!==null?ee=Yn(ee):(ee=Nn(o)?Lr:mn.current,ee=gs(i,ee));var _e=o.getDerivedStateFromProps,ye=typeof _e=="function"||typeof M.getSnapshotBeforeUpdate=="function";ye||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(L!==c||k!==ee)&&jh(i,M,c,ee),rr=!1;var ge=i.memoizedState;M.state=ge,Ia(i,c,M,f),k=i.memoizedState,L!==c||ge!==k||Pn.current||rr?(typeof _e=="function"&&($c(i,o,_e,c),k=i.memoizedState),(L=rr||Hh(i,o,L,c,ge,k,ee))?(ye||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=k),M.props=c,M.state=k,M.context=ee,c=L):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{M=i.stateNode,_h(n,i),L=i.memoizedProps,ee=i.type===i.elementType?L:ri(i.type,L),M.props=ee,ye=i.pendingProps,ge=M.context,k=o.contextType,typeof k=="object"&&k!==null?k=Yn(k):(k=Nn(o)?Lr:mn.current,k=gs(i,k));var Le=o.getDerivedStateFromProps;(_e=typeof Le=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(L!==ye||ge!==k)&&jh(i,M,c,k),rr=!1,ge=i.memoizedState,M.state=ge,Ia(i,c,M,f);var Ve=i.memoizedState;L!==ye||ge!==Ve||Pn.current||rr?(typeof Le=="function"&&($c(i,o,Le,c),Ve=i.memoizedState),(ee=rr||Hh(i,o,ee,c,ge,Ve,k)||!1)?(_e||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(c,Ve,k),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(c,Ve,k)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),M.props=c,M.state=Ve,M.context=k,c=ee):(typeof M.componentDidUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),c=!1)}return eu(n,i,o,c,p,f)}function eu(n,i,o,c,f,p){tp(n,i);var M=(i.flags&128)!==0;if(!c&&!M)return f&&ah(i,o,!1),Li(n,i,p);c=i.stateNode,Z0.current=i;var L=M&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&M?(i.child=ys(i,n.child,null,p),i.child=ys(i,null,L,p)):Tn(n,i,L,p),i.memoizedState=c.state,f&&ah(i,o,!0),i.child}function ip(n){var i=n.stateNode;i.pendingContext?sh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&sh(n,i.context,!1),Oc(n,i.containerInfo)}function rp(n,i,o,c,f){return xs(),Pc(f),i.flags|=256,Tn(n,i,o,c),i.child}var tu={dehydrated:null,treeContext:null,retryLane:0};function nu(n){return{baseLanes:n,cachePool:null,transitions:null}}function sp(n,i,o){var c=i.pendingProps,f=Bt.current,p=!1,M=(i.flags&128)!==0,L;if((L=M)||(L=n!==null&&n.memoizedState===null?!1:(f&2)!==0),L?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Dt(Bt,f&1),n===null)return bc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=c.children,n=c.fallback,p?(c=i.mode,p=i.child,M={mode:"hidden",children:M},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=M):p=tl(M,c,0,null),n=Gr(n,c,o,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=nu(o),i.memoizedState=tu,n):iu(i,M));if(f=n.memoizedState,f!==null&&(L=f.dehydrated,L!==null))return Q0(n,i,M,c,L,f,o);if(p){p=c.fallback,M=i.mode,f=n.child,L=f.sibling;var k={mode:"hidden",children:c.children};return(M&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=k,i.deletions=null):(c=dr(f,k),c.subtreeFlags=f.subtreeFlags&14680064),L!==null?p=dr(L,p):(p=Gr(p,M,o,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,M=n.child.memoizedState,M=M===null?nu(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},p.memoizedState=M,p.childLanes=n.childLanes&~o,i.memoizedState=tu,c}return p=n.child,n=p.sibling,c=dr(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function iu(n,i){return i=tl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Ga(n,i,o,c){return c!==null&&Pc(c),ys(i,n.child,null,o),n=iu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Q0(n,i,o,c,f,p,M){if(o)return i.flags&256?(i.flags&=-257,c=Zc(Error(t(422))),Ga(n,i,M,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=c.fallback,f=i.mode,c=tl({mode:"visible",children:c.children},f,0,null),p=Gr(p,f,M,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&ys(i,n.child,null,M),i.child.memoizedState=nu(M),i.memoizedState=tu,p);if((i.mode&1)===0)return Ga(n,i,M,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var L=c.dgst;return c=L,p=Error(t(419)),c=Zc(p,c,void 0),Ga(n,i,M,c)}if(L=(M&n.childLanes)!==0,Ln||L){if(c=sn,c!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|M))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Pi(n,f),ai(c,n,f,-1))}return xu(),c=Zc(Error(t(421))),Ga(n,i,M,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=dv.bind(null,n),f._reactRetry=i,null):(n=p.treeContext,Vn=er(f.nextSibling),zn=i,kt=!0,ii=null,n!==null&&(jn[Xn++]=Ri,jn[Xn++]=bi,jn[Xn++]=Dr,Ri=n.id,bi=n.overflow,Dr=i),i=iu(i,c.children),i.flags|=4096,i)}function op(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Ic(n.return,i,o)}function ru(n,i,o,c,f){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=o,p.tailMode=f)}function ap(n,i,o){var c=i.pendingProps,f=c.revealOrder,p=c.tail;if(Tn(n,i,c.children,o),c=Bt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&op(n,o,i);else if(n.tag===19)op(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Dt(Bt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)n=o.alternate,n!==null&&Ua(n)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),ru(i,!1,f,o,p);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Ua(n)===null){i.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}ru(i,!0,o,null,p);break;case"together":ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ha(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Li(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),kr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=dr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=dr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function J0(n,i,o){switch(i.tag){case 3:ip(i),xs();break;case 5:Sh(i);break;case 1:Nn(i.type)&&Ta(i);break;case 4:Oc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Dt(Na,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Dt(Bt,Bt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?sp(n,i,o):(Dt(Bt,Bt.current&1),n=Li(n,i,o),n!==null?n.sibling:null);Dt(Bt,Bt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return ap(n,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Dt(Bt,Bt.current),c)break;return null;case 22:case 23:return i.lanes=0,ep(n,i,o)}return Li(n,i,o)}var lp,su,cp,up;lp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},su=function(){},cp=function(n,i,o,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Fr(vi.current);var p=null;switch(o){case"input":f=z(n,f),c=z(n,c),p=[];break;case"select":f=oe({},f,{value:void 0}),c=oe({},c,{value:void 0}),p=[];break;case"textarea":f=w(n,f),c=w(n,c),p=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ma)}dt(o,c);var M;o=null;for(ee in f)if(!c.hasOwnProperty(ee)&&f.hasOwnProperty(ee)&&f[ee]!=null)if(ee==="style"){var L=f[ee];for(M in L)L.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else ee!=="dangerouslySetInnerHTML"&&ee!=="children"&&ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&ee!=="autoFocus"&&(a.hasOwnProperty(ee)?p||(p=[]):(p=p||[]).push(ee,null));for(ee in c){var k=c[ee];if(L=f?.[ee],c.hasOwnProperty(ee)&&k!==L&&(k!=null||L!=null))if(ee==="style")if(L){for(M in L)!L.hasOwnProperty(M)||k&&k.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in k)k.hasOwnProperty(M)&&L[M]!==k[M]&&(o||(o={}),o[M]=k[M])}else o||(p||(p=[]),p.push(ee,o)),o=k;else ee==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,L=L?L.__html:void 0,k!=null&&L!==k&&(p=p||[]).push(ee,k)):ee==="children"?typeof k!="string"&&typeof k!="number"||(p=p||[]).push(ee,""+k):ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&(a.hasOwnProperty(ee)?(k!=null&&ee==="onScroll"&&Ut("scroll",n),p||L===k||(p=[])):(p=p||[]).push(ee,k))}o&&(p=p||[]).push("style",o);var ee=p;(i.updateQueue=ee)&&(i.flags|=4)}},up=function(n,i,o,c){o!==c&&(i.flags|=4)};function Io(n,i){if(!kt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function vn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function ev(n,i,o){var c=i.pendingProps;switch(Cc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(i),null;case 1:return Nn(i.type)&&wa(),vn(i),null;case 3:return c=i.stateNode,Es(),Ft(Pn),Ft(mn),zc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(ba(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ii!==null&&(gu(ii),ii=null))),su(n,i),vn(i),null;case 5:kc(i);var f=Fr(bo.current);if(o=i.type,n!==null&&i.stateNode!=null)cp(n,i,o,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return vn(i),null}if(n=Fr(vi.current),ba(i)){c=i.stateNode,o=i.type;var p=i.memoizedProps;switch(c[gi]=i,c[wo]=p,n=(i.mode&1)!==0,o){case"dialog":Ut("cancel",c),Ut("close",c);break;case"iframe":case"object":case"embed":Ut("load",c);break;case"video":case"audio":for(f=0;f<So.length;f++)Ut(So[f],c);break;case"source":Ut("error",c);break;case"img":case"image":case"link":Ut("error",c),Ut("load",c);break;case"details":Ut("toggle",c);break;case"input":Sn(c,p),Ut("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},Ut("invalid",c);break;case"textarea":Q(c,p),Ut("invalid",c)}dt(o,p),f=null;for(var M in p)if(p.hasOwnProperty(M)){var L=p[M];M==="children"?typeof L=="string"?c.textContent!==L&&(p.suppressHydrationWarning!==!0&&Sa(c.textContent,L,n),f=["children",L]):typeof L=="number"&&c.textContent!==""+L&&(p.suppressHydrationWarning!==!0&&Sa(c.textContent,L,n),f=["children",""+L]):a.hasOwnProperty(M)&&L!=null&&M==="onScroll"&&Ut("scroll",c)}switch(o){case"input":Rt(c),Ye(c,p,!0);break;case"textarea":Rt(c),ve(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=Ma)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=he(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=M.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=M.createElement(o,{is:c.is}):(n=M.createElement(o),o==="select"&&(M=n,c.multiple?M.multiple=!0:c.size&&(M.size=c.size))):n=M.createElementNS(n,o),n[gi]=i,n[wo]=c,lp(n,i,!1,!1),i.stateNode=n;e:{switch(M=it(o,c),o){case"dialog":Ut("cancel",n),Ut("close",n),f=c;break;case"iframe":case"object":case"embed":Ut("load",n),f=c;break;case"video":case"audio":for(f=0;f<So.length;f++)Ut(So[f],n);f=c;break;case"source":Ut("error",n),f=c;break;case"img":case"image":case"link":Ut("error",n),Ut("load",n),f=c;break;case"details":Ut("toggle",n),f=c;break;case"input":Sn(n,c),f=z(n,c),Ut("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=oe({},c,{value:void 0}),Ut("invalid",n);break;case"textarea":Q(n,c),f=w(n,c),Ut("invalid",n);break;default:f=c}dt(o,f),L=f;for(p in L)if(L.hasOwnProperty(p)){var k=L[p];p==="style"?Je(n,k):p==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&Fe(n,k)):p==="children"?typeof k=="string"?(o!=="textarea"||k!=="")&&ct(n,k):typeof k=="number"&&ct(n,""+k):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(a.hasOwnProperty(p)?k!=null&&p==="onScroll"&&Ut("scroll",n):k!=null&&D(n,p,k,M))}switch(o){case"input":Rt(n),Ye(n,c,!1);break;case"textarea":Rt(n),ve(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Te(c.value));break;case"select":n.multiple=!!c.multiple,p=c.value,p!=null?N(n,!!c.multiple,p,!1):c.defaultValue!=null&&N(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Ma)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return vn(i),null;case 6:if(n&&i.stateNode!=null)up(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Fr(bo.current),Fr(vi.current),ba(i)){if(c=i.stateNode,o=i.memoizedProps,c[gi]=i,(p=c.nodeValue!==o)&&(n=zn,n!==null))switch(n.tag){case 3:Sa(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Sa(c.nodeValue,o,(n.mode&1)!==0)}p&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[gi]=i,i.stateNode=c}return vn(i),null;case 13:if(Ft(Bt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(kt&&Vn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)hh(),xs(),i.flags|=98560,p=!1;else if(p=ba(i),c!==null&&c.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[gi]=i}else xs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;vn(i),p=!1}else ii!==null&&(gu(ii),ii=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Bt.current&1)!==0?en===0&&(en=3):xu())),i.updateQueue!==null&&(i.flags|=4),vn(i),null);case 4:return Es(),su(n,i),n===null&&Mo(i.stateNode.containerInfo),vn(i),null;case 10:return Dc(i.type._context),vn(i),null;case 17:return Nn(i.type)&&wa(),vn(i),null;case 19:if(Ft(Bt),p=i.memoizedState,p===null)return vn(i),null;if(c=(i.flags&128)!==0,M=p.rendering,M===null)if(c)Io(p,!1);else{if(en!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(M=Ua(n),M!==null){for(i.flags|=128,Io(p,!1),c=M.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)p=o,n=c,p.flags&=14680066,M=p.alternate,M===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=M.childLanes,p.lanes=M.lanes,p.child=M.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=M.memoizedProps,p.memoizedState=M.memoizedState,p.updateQueue=M.updateQueue,p.type=M.type,n=M.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Dt(Bt,Bt.current&1|2),i.child}n=n.sibling}p.tail!==null&&G()>Cs&&(i.flags|=128,c=!0,Io(p,!1),i.lanes=4194304)}else{if(!c)if(n=Ua(M),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Io(p,!0),p.tail===null&&p.tailMode==="hidden"&&!M.alternate&&!kt)return vn(i),null}else 2*G()-p.renderingStartTime>Cs&&o!==1073741824&&(i.flags|=128,c=!0,Io(p,!1),i.lanes=4194304);p.isBackwards?(M.sibling=i.child,i.child=M):(o=p.last,o!==null?o.sibling=M:i.child=M,p.last=M)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=G(),i.sibling=null,o=Bt.current,Dt(Bt,c?o&1|2:o&1),i):(vn(i),null);case 22:case 23:return _u(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Gn&1073741824)!==0&&(vn(i),i.subtreeFlags&6&&(i.flags|=8192)):vn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function tv(n,i){switch(Cc(i),i.tag){case 1:return Nn(i.type)&&wa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Es(),Ft(Pn),Ft(mn),zc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return kc(i),null;case 13:if(Ft(Bt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));xs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ft(Bt),null;case 4:return Es(),null;case 10:return Dc(i.type._context),null;case 22:case 23:return _u(),null;case 24:return null;default:return null}}var Wa=!1,_n=!1,nv=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Ts(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Ht(n,i,c)}else o.current=null}function ou(n,i,o){try{o()}catch(c){Ht(n,i,c)}}var dp=!1;function iv(n,i){if(_c=ua,n=Hf(),uc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{o.nodeType,p.nodeType}catch{o=null;break e}var M=0,L=-1,k=-1,ee=0,_e=0,ye=n,ge=null;t:for(;;){for(var Le;ye!==o||f!==0&&ye.nodeType!==3||(L=M+f),ye!==p||c!==0&&ye.nodeType!==3||(k=M+c),ye.nodeType===3&&(M+=ye.nodeValue.length),(Le=ye.firstChild)!==null;)ge=ye,ye=Le;for(;;){if(ye===n)break t;if(ge===o&&++ee===f&&(L=M),ge===p&&++_e===c&&(k=M),(Le=ye.nextSibling)!==null)break;ye=ge,ge=ye.parentNode}ye=Le}o=L===-1||k===-1?null:{start:L,end:k}}else o=null}o=o||{start:0,end:0}}else o=null;for(xc={focusedElem:n,selectionRange:o},ua=!1,ke=i;ke!==null;)if(i=ke,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,ke=n;else for(;ke!==null;){i=ke;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var Ge=Ve.memoizedProps,qt=Ve.memoizedState,$=i.stateNode,H=$.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:ri(i.type,Ge),qt);$.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var K=i.stateNode.containerInfo;K.nodeType===1?K.textContent="":K.nodeType===9&&K.documentElement&&K.removeChild(K.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Ht(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,ke=n;break}ke=i.return}return Ve=dp,dp=!1,Ve}function Uo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var p=f.destroy;f.destroy=void 0,p!==void 0&&ou(i,o,p)}f=f.next}while(f!==c)}}function ja(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function au(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function fp(n){var i=n.alternate;i!==null&&(n.alternate=null,fp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[gi],delete i[wo],delete i[Ec],delete i[B0],delete i[z0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function hp(n){return n.tag===5||n.tag===3||n.tag===4}function pp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||hp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function lu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Ma));else if(c!==4&&(n=n.child,n!==null))for(lu(n,i,o),n=n.sibling;n!==null;)lu(n,i,o),n=n.sibling}function cu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(cu(n,i,o),n=n.sibling;n!==null;)cu(n,i,o),n=n.sibling}var cn=null,si=!1;function or(n,i,o){for(o=o.child;o!==null;)mp(n,i,o),o=o.sibling}function mp(n,i,o){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(Xe,o)}catch{}switch(o.tag){case 5:_n||Ts(o,i);case 6:var c=cn,f=si;cn=null,or(n,i,o),cn=c,si=f,cn!==null&&(si?(n=cn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):cn.removeChild(o.stateNode));break;case 18:cn!==null&&(si?(n=cn,o=o.stateNode,n.nodeType===8?Mc(n.parentNode,o):n.nodeType===1&&Mc(n,o),ho(n)):Mc(cn,o.stateNode));break;case 4:c=cn,f=si,cn=o.stateNode.containerInfo,si=!0,or(n,i,o),cn=c,si=f;break;case 0:case 11:case 14:case 15:if(!_n&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var p=f,M=p.destroy;p=p.tag,M!==void 0&&((p&2)!==0||(p&4)!==0)&&ou(o,i,M),f=f.next}while(f!==c)}or(n,i,o);break;case 1:if(!_n&&(Ts(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(L){Ht(o,i,L)}or(n,i,o);break;case 21:or(n,i,o);break;case 22:o.mode&1?(_n=(c=_n)||o.memoizedState!==null,or(n,i,o),_n=c):or(n,i,o);break;default:or(n,i,o)}}function gp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new nv),i.forEach(function(c){var f=fv.bind(null,n,c);o.has(c)||(o.add(c),c.then(f,f))})}}function oi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c];try{var p=n,M=i,L=M;e:for(;L!==null;){switch(L.tag){case 5:cn=L.stateNode,si=!1;break e;case 3:cn=L.stateNode.containerInfo,si=!0;break e;case 4:cn=L.stateNode.containerInfo,si=!0;break e}L=L.return}if(cn===null)throw Error(t(160));mp(p,M,f),cn=null,si=!1;var k=f.alternate;k!==null&&(k.return=null),f.return=null}catch(ee){Ht(f,i,ee)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)vp(i,n),i=i.sibling}function vp(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(oi(i,n),xi(n),c&4){try{Uo(3,n,n.return),ja(3,n)}catch(Ge){Ht(n,n.return,Ge)}try{Uo(5,n,n.return)}catch(Ge){Ht(n,n.return,Ge)}}break;case 1:oi(i,n),xi(n),c&512&&o!==null&&Ts(o,o.return);break;case 5:if(oi(i,n),xi(n),c&512&&o!==null&&Ts(o,o.return),n.flags&32){var f=n.stateNode;try{ct(f,"")}catch(Ge){Ht(n,n.return,Ge)}}if(c&4&&(f=n.stateNode,f!=null)){var p=n.memoizedProps,M=o!==null?o.memoizedProps:p,L=n.type,k=n.updateQueue;if(n.updateQueue=null,k!==null)try{L==="input"&&p.type==="radio"&&p.name!=null&&ht(f,p),it(L,M);var ee=it(L,p);for(M=0;M<k.length;M+=2){var _e=k[M],ye=k[M+1];_e==="style"?Je(f,ye):_e==="dangerouslySetInnerHTML"?Fe(f,ye):_e==="children"?ct(f,ye):D(f,_e,ye,ee)}switch(L){case"input":ut(f,p);break;case"textarea":me(f,p);break;case"select":var ge=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Le=p.value;Le!=null?N(f,!!p.multiple,Le,!1):ge!==!!p.multiple&&(p.defaultValue!=null?N(f,!!p.multiple,p.defaultValue,!0):N(f,!!p.multiple,p.multiple?[]:"",!1))}f[wo]=p}catch(Ge){Ht(n,n.return,Ge)}}break;case 6:if(oi(i,n),xi(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,p=n.memoizedProps;try{f.nodeValue=p}catch(Ge){Ht(n,n.return,Ge)}}break;case 3:if(oi(i,n),xi(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{ho(i.containerInfo)}catch(Ge){Ht(n,n.return,Ge)}break;case 4:oi(i,n),xi(n);break;case 13:oi(i,n),xi(n),f=n.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(fu=G())),c&4&&gp(n);break;case 22:if(_e=o!==null&&o.memoizedState!==null,n.mode&1?(_n=(ee=_n)||_e,oi(i,n),_n=ee):oi(i,n),xi(n),c&8192){if(ee=n.memoizedState!==null,(n.stateNode.isHidden=ee)&&!_e&&(n.mode&1)!==0)for(ke=n,_e=n.child;_e!==null;){for(ye=ke=_e;ke!==null;){switch(ge=ke,Le=ge.child,ge.tag){case 0:case 11:case 14:case 15:Uo(4,ge,ge.return);break;case 1:Ts(ge,ge.return);var Ve=ge.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=ge,o=ge.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(Ge){Ht(c,o,Ge)}}break;case 5:Ts(ge,ge.return);break;case 22:if(ge.memoizedState!==null){yp(ye);continue}}Le!==null?(Le.return=ge,ke=Le):yp(ye)}_e=_e.sibling}e:for(_e=null,ye=n;;){if(ye.tag===5){if(_e===null){_e=ye;try{f=ye.stateNode,ee?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(L=ye.stateNode,k=ye.memoizedProps.style,M=k!=null&&k.hasOwnProperty("display")?k.display:null,L.style.display=$e("display",M))}catch(Ge){Ht(n,n.return,Ge)}}}else if(ye.tag===6){if(_e===null)try{ye.stateNode.nodeValue=ee?"":ye.memoizedProps}catch(Ge){Ht(n,n.return,Ge)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===n)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===n)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===n)break e;_e===ye&&(_e=null),ye=ye.return}_e===ye&&(_e=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:oi(i,n),xi(n),c&4&&gp(n);break;case 21:break;default:oi(i,n),xi(n)}}function xi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(hp(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ct(f,""),c.flags&=-33);var p=pp(n);cu(n,p,f);break;case 3:case 4:var M=c.stateNode.containerInfo,L=pp(n);lu(n,L,M);break;default:throw Error(t(161))}}catch(k){Ht(n,n.return,k)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function rv(n,i,o){ke=n,_p(n)}function _p(n,i,o){for(var c=(n.mode&1)!==0;ke!==null;){var f=ke,p=f.child;if(f.tag===22&&c){var M=f.memoizedState!==null||Wa;if(!M){var L=f.alternate,k=L!==null&&L.memoizedState!==null||_n;L=Wa;var ee=_n;if(Wa=M,(_n=k)&&!ee)for(ke=f;ke!==null;)M=ke,k=M.child,M.tag===22&&M.memoizedState!==null?Sp(f):k!==null?(k.return=M,ke=k):Sp(f);for(;p!==null;)ke=p,_p(p),p=p.sibling;ke=f,Wa=L,_n=ee}xp(n)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,ke=p):xp(n)}}function xp(n){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:_n||ja(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!_n)if(o===null)c.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:ri(i.type,o.memoizedProps);c.componentDidUpdate(f,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&yh(i,p,c);break;case 3:var M=i.updateQueue;if(M!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}yh(i,M,o)}break;case 5:var L=i.stateNode;if(o===null&&i.flags&4){o=L;var k=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&o.focus();break;case"img":k.src&&(o.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ee=i.alternate;if(ee!==null){var _e=ee.memoizedState;if(_e!==null){var ye=_e.dehydrated;ye!==null&&ho(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}_n||i.flags&512&&au(i)}catch(ge){Ht(i,i.return,ge)}}if(i===n){ke=null;break}if(o=i.sibling,o!==null){o.return=i.return,ke=o;break}ke=i.return}}function yp(n){for(;ke!==null;){var i=ke;if(i===n){ke=null;break}var o=i.sibling;if(o!==null){o.return=i.return,ke=o;break}ke=i.return}}function Sp(n){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{ja(4,i)}catch(k){Ht(i,o,k)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(k){Ht(i,f,k)}}var p=i.return;try{au(i)}catch(k){Ht(i,p,k)}break;case 5:var M=i.return;try{au(i)}catch(k){Ht(i,M,k)}}}catch(k){Ht(i,i.return,k)}if(i===n){ke=null;break}var L=i.sibling;if(L!==null){L.return=i.return,ke=L;break}ke=i.return}}var sv=Math.ceil,Xa=P.ReactCurrentDispatcher,uu=P.ReactCurrentOwner,$n=P.ReactCurrentBatchConfig,yt=0,sn=null,$t=null,un=0,Gn=0,As=tr(0),en=0,Fo=null,kr=0,Ya=0,du=0,Oo=null,Dn=null,fu=0,Cs=1/0,Di=null,qa=!1,hu=null,ar=null,$a=!1,lr=null,Ka=0,ko=0,pu=null,Za=-1,Qa=0;function An(){return(yt&6)!==0?G():Za!==-1?Za:Za=G()}function cr(n){return(n.mode&1)===0?1:(yt&2)!==0&&un!==0?un&-un:G0.transition!==null?(Qa===0&&(Qa=wn()),Qa):(n=pt,n!==0||(n=window.event,n=n===void 0?16:Ef(n.type)),n)}function ai(n,i,o,c){if(50<ko)throw ko=0,pu=null,Error(t(185));Yt(n,o,c),((yt&2)===0||n!==sn)&&(n===sn&&((yt&2)===0&&(Ya|=o),en===4&&ur(n,un)),In(n,c),o===1&&yt===0&&(i.mode&1)===0&&(Cs=G()+500,Aa&&ir()))}function In(n,i){var o=n.callbackNode;br(n,i);var c=ti(n,n===sn?un:0);if(c===0)o!==null&&Y(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&Y(o),i===1)n.tag===0?V0(Ep.bind(null,n)):lh(Ep.bind(null,n)),O0(function(){(yt&6)===0&&ir()}),o=null;else{switch(mf(c)){case 1:o=Re;break;case 4:o=De;break;case 16:o=Oe;break;case 536870912:o=tt;break;default:o=Oe}o=Np(o,Mp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Mp(n,i){if(Za=-1,Qa=0,(yt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Rs()&&n.callbackNode!==o)return null;var c=ti(n,n===sn?un:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Ja(n,c);else{i=c;var f=yt;yt|=2;var p=Tp();(sn!==n||un!==i)&&(Di=null,Cs=G()+500,zr(n,i));do try{lv();break}catch(L){wp(n,L)}while(!0);Lc(),Xa.current=p,yt=f,$t!==null?i=0:(sn=null,un=0,i=en)}if(i!==0){if(i===2&&(f=bt(n),f!==0&&(c=f,i=mu(n,f))),i===1)throw o=Fo,zr(n,0),ur(n,c),In(n,G()),o;if(i===6)ur(n,c);else{if(f=n.current.alternate,(c&30)===0&&!ov(f)&&(i=Ja(n,c),i===2&&(p=bt(n),p!==0&&(c=p,i=mu(n,p))),i===1))throw o=Fo,zr(n,0),ur(n,c),In(n,G()),o;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Vr(n,Dn,Di);break;case 3:if(ur(n,c),(c&130023424)===c&&(i=fu+500-G(),10<i)){if(ti(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){An(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Sc(Vr.bind(null,n,Dn,Di),i);break}Vr(n,Dn,Di);break;case 4:if(ur(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var M=31-Mt(c);p=1<<M,M=i[M],M>f&&(f=M),c&=~p}if(c=f,c=G()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*sv(c/1960))-c,10<c){n.timeoutHandle=Sc(Vr.bind(null,n,Dn,Di),c);break}Vr(n,Dn,Di);break;case 5:Vr(n,Dn,Di);break;default:throw Error(t(329))}}}return In(n,G()),n.callbackNode===o?Mp.bind(null,n):null}function mu(n,i){var o=Oo;return n.current.memoizedState.isDehydrated&&(zr(n,i).flags|=256),n=Ja(n,i),n!==2&&(i=Dn,Dn=o,i!==null&&gu(i)),n}function gu(n){Dn===null?Dn=n:Dn.push.apply(Dn,n)}function ov(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var f=o[c],p=f.getSnapshot;f=f.value;try{if(!ni(p(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ur(n,i){for(i&=~du,i&=~Ya,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-Mt(i),c=1<<o;n[o]=-1,i&=~c}}function Ep(n){if((yt&6)!==0)throw Error(t(327));Rs();var i=ti(n,0);if((i&1)===0)return In(n,G()),null;var o=Ja(n,i);if(n.tag!==0&&o===2){var c=bt(n);c!==0&&(i=c,o=mu(n,c))}if(o===1)throw o=Fo,zr(n,0),ur(n,i),In(n,G()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Vr(n,Dn,Di),In(n,G()),null}function vu(n,i){var o=yt;yt|=1;try{return n(i)}finally{yt=o,yt===0&&(Cs=G()+500,Aa&&ir())}}function Br(n){lr!==null&&lr.tag===0&&(yt&6)===0&&Rs();var i=yt;yt|=1;var o=$n.transition,c=pt;try{if($n.transition=null,pt=1,n)return n()}finally{pt=c,$n.transition=o,yt=i,(yt&6)===0&&ir()}}function _u(){Gn=As.current,Ft(As)}function zr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,F0(o)),$t!==null)for(o=$t.return;o!==null;){var c=o;switch(Cc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&wa();break;case 3:Es(),Ft(Pn),Ft(mn),zc();break;case 5:kc(c);break;case 4:Es();break;case 13:Ft(Bt);break;case 19:Ft(Bt);break;case 10:Dc(c.type._context);break;case 22:case 23:_u()}o=o.return}if(sn=n,$t=n=dr(n.current,null),un=Gn=i,en=0,Fo=null,du=Ya=kr=0,Dn=Oo=null,Ur!==null){for(i=0;i<Ur.length;i++)if(o=Ur[i],c=o.interleaved,c!==null){o.interleaved=null;var f=c.next,p=o.pending;if(p!==null){var M=p.next;p.next=f,c.next=M}o.pending=c}Ur=null}return n}function wp(n,i){do{var o=$t;try{if(Lc(),Fa.current=za,Oa){for(var c=zt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Oa=!1}if(Or=0,rn=Jt=zt=null,Po=!1,No=0,uu.current=null,o===null||o.return===null){en=1,Fo=i,$t=null;break}e:{var p=n,M=o.return,L=o,k=i;if(i=un,L.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var ee=k,_e=L,ye=_e.tag;if((_e.mode&1)===0&&(ye===0||ye===11||ye===15)){var ge=_e.alternate;ge?(_e.updateQueue=ge.updateQueue,_e.memoizedState=ge.memoizedState,_e.lanes=ge.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Le=$h(M);if(Le!==null){Le.flags&=-257,Kh(Le,M,L,p,i),Le.mode&1&&qh(p,ee,i),i=Le,k=ee;var Ve=i.updateQueue;if(Ve===null){var Ge=new Set;Ge.add(k),i.updateQueue=Ge}else Ve.add(k);break e}else{if((i&1)===0){qh(p,ee,i),xu();break e}k=Error(t(426))}}else if(kt&&L.mode&1){var qt=$h(M);if(qt!==null){(qt.flags&65536)===0&&(qt.flags|=256),Kh(qt,M,L,p,i),Pc(ws(k,L));break e}}p=k=ws(k,L),en!==4&&(en=2),Oo===null?Oo=[p]:Oo.push(p),p=M;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var $=Xh(p,k,i);xh(p,$);break e;case 1:L=k;var H=p.type,K=p.stateNode;if((p.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||K!==null&&typeof K.componentDidCatch=="function"&&(ar===null||!ar.has(K)))){p.flags|=65536,i&=-i,p.lanes|=i;var we=Yh(p,L,i);xh(p,we);break e}}p=p.return}while(p!==null)}Cp(o)}catch(We){i=We,$t===o&&o!==null&&($t=o=o.return);continue}break}while(!0)}function Tp(){var n=Xa.current;return Xa.current=za,n===null?za:n}function xu(){(en===0||en===3||en===2)&&(en=4),sn===null||(kr&268435455)===0&&(Ya&268435455)===0||ur(sn,un)}function Ja(n,i){var o=yt;yt|=2;var c=Tp();(sn!==n||un!==i)&&(Di=null,zr(n,i));do try{av();break}catch(f){wp(n,f)}while(!0);if(Lc(),yt=o,Xa.current=c,$t!==null)throw Error(t(261));return sn=null,un=0,en}function av(){for(;$t!==null;)Ap($t)}function lv(){for(;$t!==null&&!te();)Ap($t)}function Ap(n){var i=Pp(n.alternate,n,Gn);n.memoizedProps=n.pendingProps,i===null?Cp(n):$t=i,uu.current=null}function Cp(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=ev(o,i,Gn),o!==null){$t=o;return}}else{if(o=tv(o,i),o!==null){o.flags&=32767,$t=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,$t=null;return}}if(i=i.sibling,i!==null){$t=i;return}$t=i=n}while(i!==null);en===0&&(en=5)}function Vr(n,i,o){var c=pt,f=$n.transition;try{$n.transition=null,pt=1,cv(n,i,o,c)}finally{$n.transition=f,pt=c}return null}function cv(n,i,o,c){do Rs();while(lr!==null);if((yt&6)!==0)throw Error(t(327));o=n.finishedWork;var f=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=o.lanes|o.childLanes;if(pn(n,p),n===sn&&($t=sn=null,un=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||$a||($a=!0,Np(Oe,function(){return Rs(),null})),p=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||p){p=$n.transition,$n.transition=null;var M=pt;pt=1;var L=yt;yt|=4,uu.current=null,iv(n,o),vp(o,n),b0(xc),ua=!!_c,xc=_c=null,n.current=o,rv(o),ne(),yt=L,pt=M,$n.transition=p}else n.current=o;if($a&&($a=!1,lr=n,Ka=f),p=n.pendingLanes,p===0&&(ar=null),St(o.stateNode),In(n,G()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)f=i[o],c(f.value,{componentStack:f.stack,digest:f.digest});if(qa)throw qa=!1,n=hu,hu=null,n;return(Ka&1)!==0&&n.tag!==0&&Rs(),p=n.pendingLanes,(p&1)!==0?n===pu?ko++:(ko=0,pu=n):ko=0,ir(),null}function Rs(){if(lr!==null){var n=mf(Ka),i=$n.transition,o=pt;try{if($n.transition=null,pt=16>n?16:n,lr===null)var c=!1;else{if(n=lr,lr=null,Ka=0,(yt&6)!==0)throw Error(t(331));var f=yt;for(yt|=4,ke=n.current;ke!==null;){var p=ke,M=p.child;if((ke.flags&16)!==0){var L=p.deletions;if(L!==null){for(var k=0;k<L.length;k++){var ee=L[k];for(ke=ee;ke!==null;){var _e=ke;switch(_e.tag){case 0:case 11:case 15:Uo(8,_e,p)}var ye=_e.child;if(ye!==null)ye.return=_e,ke=ye;else for(;ke!==null;){_e=ke;var ge=_e.sibling,Le=_e.return;if(fp(_e),_e===ee){ke=null;break}if(ge!==null){ge.return=Le,ke=ge;break}ke=Le}}}var Ve=p.alternate;if(Ve!==null){var Ge=Ve.child;if(Ge!==null){Ve.child=null;do{var qt=Ge.sibling;Ge.sibling=null,Ge=qt}while(Ge!==null)}}ke=p}}if((p.subtreeFlags&2064)!==0&&M!==null)M.return=p,ke=M;else e:for(;ke!==null;){if(p=ke,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Uo(9,p,p.return)}var $=p.sibling;if($!==null){$.return=p.return,ke=$;break e}ke=p.return}}var H=n.current;for(ke=H;ke!==null;){M=ke;var K=M.child;if((M.subtreeFlags&2064)!==0&&K!==null)K.return=M,ke=K;else e:for(M=H;ke!==null;){if(L=ke,(L.flags&2048)!==0)try{switch(L.tag){case 0:case 11:case 15:ja(9,L)}}catch(We){Ht(L,L.return,We)}if(L===M){ke=null;break e}var we=L.sibling;if(we!==null){we.return=L.return,ke=we;break e}ke=L.return}}if(yt=f,ir(),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(Xe,n)}catch{}c=!0}return c}finally{pt=o,$n.transition=i}}return!1}function Rp(n,i,o){i=ws(o,i),i=Xh(n,i,1),n=sr(n,i,1),i=An(),n!==null&&(Yt(n,1,i),In(n,i))}function Ht(n,i,o){if(n.tag===3)Rp(n,n,o);else for(;i!==null;){if(i.tag===3){Rp(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ar===null||!ar.has(c))){n=ws(o,n),n=Yh(i,n,1),i=sr(i,n,1),n=An(),i!==null&&(Yt(i,1,n),In(i,n));break}}i=i.return}}function uv(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=An(),n.pingedLanes|=n.suspendedLanes&o,sn===n&&(un&o)===o&&(en===4||en===3&&(un&130023424)===un&&500>G()-fu?zr(n,0):du|=o),In(n,i)}function bp(n,i){i===0&&((n.mode&1)===0?i=1:(i=vt,vt<<=1,(vt&130023424)===0&&(vt=4194304)));var o=An();n=Pi(n,i),n!==null&&(Yt(n,i,o),In(n,o))}function dv(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),bp(n,o)}function fv(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),bp(n,o)}var Pp;Pp=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Pn.current)Ln=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return Ln=!1,J0(n,i,o);Ln=(n.flags&131072)!==0}else Ln=!1,kt&&(i.flags&1048576)!==0&&ch(i,Ra,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ha(n,i),n=i.pendingProps;var f=gs(i,mn.current);Ms(i,o),f=Hc(null,i,c,n,f,o);var p=Wc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Nn(c)?(p=!0,Ta(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Fc(i),f.updater=Va,i.stateNode=f,f._reactInternals=i,Kc(i,c,n,o),i=eu(null,i,c,!0,p,o)):(i.tag=0,kt&&p&&Ac(i),Tn(null,i,f,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Ha(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=pv(c),n=ri(c,n),f){case 0:i=Jc(null,i,c,n,o);break e;case 1:i=np(null,i,c,n,o);break e;case 11:i=Zh(null,i,c,n,o);break e;case 14:i=Qh(null,i,c,ri(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),Jc(n,i,c,f,o);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),np(n,i,c,f,o);case 3:e:{if(ip(i),n===null)throw Error(t(387));c=i.pendingProps,p=i.memoizedState,f=p.element,_h(n,i),Ia(i,c,null,o);var M=i.memoizedState;if(c=M.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=ws(Error(t(423)),i),i=rp(n,i,c,o,f);break e}else if(c!==f){f=ws(Error(t(424)),i),i=rp(n,i,c,o,f);break e}else for(Vn=er(i.stateNode.containerInfo.firstChild),zn=i,kt=!0,ii=null,o=gh(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(xs(),c===f){i=Li(n,i,o);break e}Tn(n,i,c,o)}i=i.child}return i;case 5:return Sh(i),n===null&&bc(i),c=i.type,f=i.pendingProps,p=n!==null?n.memoizedProps:null,M=f.children,yc(c,f)?M=null:p!==null&&yc(c,p)&&(i.flags|=32),tp(n,i),Tn(n,i,M,o),i.child;case 6:return n===null&&bc(i),null;case 13:return sp(n,i,o);case 4:return Oc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ys(i,null,c,o):Tn(n,i,c,o),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),Zh(n,i,c,f,o);case 7:return Tn(n,i,i.pendingProps,o),i.child;case 8:return Tn(n,i,i.pendingProps.children,o),i.child;case 12:return Tn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,p=i.memoizedProps,M=f.value,Dt(Na,c._currentValue),c._currentValue=M,p!==null)if(ni(p.value,M)){if(p.children===f.children&&!Pn.current){i=Li(n,i,o);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var L=p.dependencies;if(L!==null){M=p.child;for(var k=L.firstContext;k!==null;){if(k.context===c){if(p.tag===1){k=Ni(-1,o&-o),k.tag=2;var ee=p.updateQueue;if(ee!==null){ee=ee.shared;var _e=ee.pending;_e===null?k.next=k:(k.next=_e.next,_e.next=k),ee.pending=k}}p.lanes|=o,k=p.alternate,k!==null&&(k.lanes|=o),Ic(p.return,o,i),L.lanes|=o;break}k=k.next}}else if(p.tag===10)M=p.type===i.type?null:p.child;else if(p.tag===18){if(M=p.return,M===null)throw Error(t(341));M.lanes|=o,L=M.alternate,L!==null&&(L.lanes|=o),Ic(M,o,i),M=p.sibling}else M=p.child;if(M!==null)M.return=p;else for(M=p;M!==null;){if(M===i){M=null;break}if(p=M.sibling,p!==null){p.return=M.return,M=p;break}M=M.return}p=M}Tn(n,i,f.children,o),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Ms(i,o),f=Yn(f),c=c(f),i.flags|=1,Tn(n,i,c,o),i.child;case 14:return c=i.type,f=ri(c,i.pendingProps),f=ri(c.type,f),Qh(n,i,c,f,o);case 15:return Jh(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ri(c,f),Ha(n,i),i.tag=1,Nn(c)?(n=!0,Ta(i)):n=!1,Ms(i,o),Wh(i,c,f),Kc(i,c,f,o),eu(null,i,c,!0,n,o);case 19:return ap(n,i,o);case 22:return ep(n,i,o)}throw Error(t(156,i.tag))};function Np(n,i){return C(n,i)}function hv(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(n,i,o,c){return new hv(n,i,o,c)}function yu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function pv(n){if(typeof n=="function")return yu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===de)return 14}return 2}function dr(n,i){var o=n.alternate;return o===null?(o=Kn(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function el(n,i,o,c,f,p){var M=2;if(c=n,typeof n=="function")yu(n)&&(M=1);else if(typeof n=="string")M=5;else e:switch(n){case F:return Gr(o.children,f,p,i);case j:M=8,f|=8;break;case b:return n=Kn(12,o,i,f|2),n.elementType=b,n.lanes=p,n;case Z:return n=Kn(13,o,i,f),n.elementType=Z,n.lanes=p,n;case le:return n=Kn(19,o,i,f),n.elementType=le,n.lanes=p,n;case ue:return tl(o,f,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:M=10;break e;case B:M=9;break e;case ie:M=11;break e;case de:M=14;break e;case ae:M=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Kn(M,o,i,f),i.elementType=n,i.type=c,i.lanes=p,i}function Gr(n,i,o,c){return n=Kn(7,n,c,i),n.lanes=o,n}function tl(n,i,o,c){return n=Kn(22,n,c,i),n.elementType=ue,n.lanes=o,n.stateNode={isHidden:!1},n}function Su(n,i,o){return n=Kn(6,n,null,i),n.lanes=o,n}function Mu(n,i,o){return i=Kn(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function mv(n,i,o,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=hn(0),this.expirationTimes=hn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Eu(n,i,o,c,f,p,M,L,k){return n=new mv(n,i,o,L,k),i===1?(i=1,p===!0&&(i|=8)):i=0,p=Kn(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fc(p),n}function gv(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Lp(n){if(!n)return nr;n=n._reactInternals;e:{if(mi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Nn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Nn(o))return oh(n,o,i)}return i}function Dp(n,i,o,c,f,p,M,L,k){return n=Eu(o,c,!0,n,f,p,M,L,k),n.context=Lp(null),o=n.current,c=An(),f=cr(o),p=Ni(c,f),p.callback=i??null,sr(o,p,f),n.current.lanes=f,Yt(n,f,c),In(n,c),n}function nl(n,i,o,c){var f=i.current,p=An(),M=cr(f);return o=Lp(o),i.context===null?i.context=o:i.pendingContext=o,i=Ni(p,M),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=sr(f,i,M),n!==null&&(ai(n,f,M,p),Da(n,f,M)),M}function il(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Ip(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function wu(n,i){Ip(n,i),(n=n.alternate)&&Ip(n,i)}function vv(){return null}var Up=typeof reportError=="function"?reportError:function(n){console.error(n)};function Tu(n){this._internalRoot=n}rl.prototype.render=Tu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));nl(n,i,null,null)},rl.prototype.unmount=Tu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Br(function(){nl(null,n,null,null)}),i[Ai]=null}};function rl(n){this._internalRoot=n}rl.prototype.unstable_scheduleHydration=function(n){if(n){var i=_f();n={blockedOn:null,target:n,priority:i};for(var o=0;o<Zi.length&&i!==0&&i<Zi[o].priority;o++);Zi.splice(o,0,n),o===0&&Sf(n)}};function Au(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function sl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Fp(){}function _v(n,i,o,c,f){if(f){if(typeof c=="function"){var p=c;c=function(){var ee=il(M);p.call(ee)}}var M=Dp(i,c,n,0,null,!1,!1,"",Fp);return n._reactRootContainer=M,n[Ai]=M.current,Mo(n.nodeType===8?n.parentNode:n),Br(),M}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var L=c;c=function(){var ee=il(k);L.call(ee)}}var k=Eu(n,0,!1,null,null,!1,!1,"",Fp);return n._reactRootContainer=k,n[Ai]=k.current,Mo(n.nodeType===8?n.parentNode:n),Br(function(){nl(i,k,o,c)}),k}function ol(n,i,o,c,f){var p=o._reactRootContainer;if(p){var M=p;if(typeof f=="function"){var L=f;f=function(){var k=il(M);L.call(k)}}nl(i,M,n,f)}else M=_v(o,i,n,f,c);return il(M)}gf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=ln(i.pendingLanes);o!==0&&(Pr(i,o|1),In(i,G()),(yt&6)===0&&(Cs=G()+500,ir()))}break;case 13:Br(function(){var c=Pi(n,1);if(c!==null){var f=An();ai(c,n,1,f)}}),wu(n,1)}},Zl=function(n){if(n.tag===13){var i=Pi(n,134217728);if(i!==null){var o=An();ai(i,n,134217728,o)}wu(n,134217728)}},vf=function(n){if(n.tag===13){var i=cr(n),o=Pi(n,i);if(o!==null){var c=An();ai(o,n,i,c)}wu(n,i)}},_f=function(){return pt},xf=function(n,i){var o=pt;try{return pt=n,i()}finally{pt=o}},Ce=function(n,i,o){switch(i){case"input":if(ut(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var f=Ea(c);if(!f)throw Error(t(90));gt(c),ut(c,f)}}}break;case"textarea":me(n,o);break;case"select":i=o.value,i!=null&&N(n,!!o.multiple,i,!1)}},It=vu,Qt=Br;var xv={usingClientEntryPoint:!1,Events:[To,ps,Ea,Pe,rt,vu]},Bo={findFiberByHostInstance:Nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yv={bundleType:Bo.bundleType,version:Bo.version,rendererPackageName:Bo.rendererPackageName,rendererConfig:Bo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=oa(n),n===null?null:n.stateNode},findFiberByHostInstance:Bo.findFiberByHostInstance||vv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Xe=al.inject(yv),st=al}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xv,Un.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Au(i))throw Error(t(200));return gv(n,i,null,o)},Un.createRoot=function(n,i){if(!Au(n))throw Error(t(299));var o=!1,c="",f=Up;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Eu(n,1,!1,null,null,o,!1,c,f),n[Ai]=i.current,Mo(n.nodeType===8?n.parentNode:n),new Tu(i)},Un.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=oa(i),n=n===null?null:n.stateNode,n},Un.flushSync=function(n){return Br(n)},Un.hydrate=function(n,i,o){if(!sl(i))throw Error(t(200));return ol(null,n,i,!0,o)},Un.hydrateRoot=function(n,i,o){if(!Au(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,f=!1,p="",M=Up;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),i=Dp(i,null,n,1,o??null,f,!1,p,M),n[Ai]=i.current,Mo(n),c)for(n=0;n<c.length;n++)o=c[n],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new rl(i)},Un.render=function(n,i,o){if(!sl(i))throw Error(t(200));return ol(null,n,i,!1,o)},Un.unmountComponentAtNode=function(n){if(!sl(n))throw Error(t(40));return n._reactRootContainer?(Br(function(){ol(null,null,n,!1,function(){n._reactRootContainer=null,n[Ai]=null})}),!0):!1},Un.unstable_batchedUpdates=vu,Un.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!sl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return ol(n,i,o,!1,c)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var Wp;function Rv(){if(Wp)return bu.exports;Wp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),bu.exports=Cv(),bu.exports}var jp;function bv(){if(jp)return ll;jp=1;var s=Rv();return ll.createRoot=s.createRoot,ll.hydrateRoot=s.hydrateRoot,ll}var Pv=bv();const Nv=Qm(Pv);var Xs=$d();const jt=Qm(Xs),Xp=s=>{let e;const t=new Set,r=(m,v)=>{const _=typeof m=="function"?m(e):m;if(!Object.is(_,e)){const x=e;e=v??(typeof _!="object"||_===null)?_:Object.assign({},e,_),t.forEach(S=>S(e,x))}},a=()=>e,d={setState:r,getState:a,getInitialState:()=>h,subscribe:m=>(t.add(m),()=>t.delete(m))},h=e=s(r,a,d);return d},Lv=(s=>s?Xp(s):Xp),Dv=s=>s;function Iv(s,e=Dv){const t=jt.useSyncExternalStore(s.subscribe,jt.useCallback(()=>e(s.getState()),[s,e]),jt.useCallback(()=>e(s.getInitialState()),[s,e]));return jt.useDebugValue(t),t}const Yp=s=>{const e=Lv(s),t=r=>Iv(e,r);return Object.assign(t,e),t},Uv=(s=>s?Yp(s):Yp);class Fv{prefix;constructor(e="neon_drift_"){this.prefix=e}async get(e){try{const t=this.prefix+e,r=localStorage.getItem(t);return r?JSON.parse(r):null}catch(t){return console.warn(`[LocalStorageAdapter] Failed to get key "${e}"`,t),null}}async set(e,t){try{const r=this.prefix+e;localStorage.setItem(r,JSON.stringify(t))}catch(r){console.warn(`[LocalStorageAdapter] Failed to set key "${e}"`,r)}}async remove(e){try{const t=this.prefix+e;localStorage.removeItem(t)}catch(t){console.warn(`[LocalStorageAdapter] Failed to remove key "${e}"`,t)}}async clear(){try{const e=[];for(let t=0;t<localStorage.length;t++){const r=localStorage.key(t);r&&r.startsWith(this.prefix)&&e.push(r)}e.forEach(t=>localStorage.removeItem(t))}catch(e){console.warn("[LocalStorageAdapter] Failed to clear items",e)}}}const Zr={coins:500,unlockedVehicles:["cyber_rider"],selectedVehicleId:"cyber_rider",unlockedTracks:["neon_highway"],selectedTrackId:"neon_highway",highScores:{ENDLESS:0,TIME_TRIAL:0,DAILY_CHALLENGE:0},achievements:{},dailyChallenge:{lastCompletedDate:"",highScore:0},settings:{masterVolume:.8,sfxVolume:.8,musicVolume:.7,graphicsQuality:"high",bloomEnabled:!0,particlesEnabled:!0,motionBlurEnabled:!0,screenShakeEnabled:!0,touchControlsEnabled:"ontouchstart"in window||navigator.maxTouchPoints>0}};class Yo{adapter;static STORAGE_KEY="player_progress";constructor(e=new Fv){this.adapter=e}async loadProgress(){const e=await this.adapter.get(Yo.STORAGE_KEY);return e?{...Zr,...e,highScores:{...Zr.highScores,...e.highScores},settings:{...Zr.settings,...e.settings},dailyChallenge:{...Zr.dailyChallenge,...e.dailyChallenge}}:Zr}async saveProgress(e){await this.adapter.set(Yo.STORAGE_KEY,e)}async resetProgress(){await this.adapter.remove(Yo.STORAGE_KEY)}}const hr=new Yo,ns=[{id:"cyber_rider",name:"CYBER RIDER",description:"Balanced cyberpunk starter vehicle with steady handling.",price:0,stats:{topSpeed:45,acceleration:20,handling:1.5,driftFactor:1.2,boostPower:1.2},visuals:{bodyColor:"#00f3ff",glowColor:"#00f3ff",wheelColor:"#ffffff"}},{id:"synth_blade",name:"SYNTH BLADE",description:"Lightweight agility racer engineered for long continuous drifts.",price:150,stats:{topSpeed:48,acceleration:24,handling:1.8,driftFactor:1.6,boostPower:1.3},visuals:{bodyColor:"#ff007f",glowColor:"#ff007f",wheelColor:"#ff007f"}},{id:"apex_vector",name:"APEX VECTOR",description:"Aerodynamic wedge design built for extreme top speeds.",price:350,stats:{topSpeed:56,acceleration:22,handling:1.3,driftFactor:1.1,boostPower:1.5},visuals:{bodyColor:"#9d4edd",glowColor:"#9d4edd",wheelColor:"#00f3ff"}},{id:"quantum_phantom",name:"QUANTUM PHANTOM",description:"Futuristic phantom car with magnetic precision steering.",price:600,stats:{topSpeed:52,acceleration:26,handling:2.1,driftFactor:1.4,boostPower:1.4},visuals:{bodyColor:"#00ffcc",glowColor:"#00ffcc",wheelColor:"#9d4edd"}},{id:"hyperion_gt",name:"HYPERION GT",description:"Flagship supercar equipped with hyper-thruster nitro boost.",price:1e3,stats:{topSpeed:62,acceleration:28,handling:1.9,driftFactor:1.5,boostPower:1.8},visuals:{bodyColor:"#ffaa00",glowColor:"#ffaa00",wheelColor:"#ffffff"}}],Ov=[{id:"neon_highway",name:"NEON CITY HIGHWAY",description:"Classic cyberpunk metropolis highway lined with glowing neon arches.",difficulty:"EASY",roadWidth:14,environment:{fogColor:"#050512",skyColor:"#0c0721",gridColor:"#00f3ff",buildingColors:["#00f3ff","#9d4edd"]}},{id:"cyber_grid",name:"CYBER GRID APEX",description:"High-speed synthetic virtual matrix with shifting laser light barriers.",difficulty:"MEDIUM",roadWidth:13,environment:{fogColor:"#0a001a",skyColor:"#12002b",gridColor:"#ff007f",buildingColors:["#ff007f","#00f3ff"]}},{id:"outrun_sunset",name:"OUTRUN SUNSET DRIVE",description:"Vibrant synthwave coastal boulevard with glowing retro sun horizon.",difficulty:"HARD",roadWidth:12,environment:{fogColor:"#1a051d",skyColor:"#2b0731",gridColor:"#ffaa00",buildingColors:["#ffaa00","#ff007f"]}},{id:"techno_tunnel",name:"DARK TECHNO TUNNEL",description:"Underground subterranean raceway with dense dynamic traffic.",difficulty:"EXPERT",roadWidth:11,environment:{fogColor:"#030308",skyColor:"#050510",gridColor:"#00ffcc",buildingColors:["#00ffcc","#9d4edd"]}}],ld=[{id:"first_drift",title:"FIRST DRIFT",description:"Score over 1,000 drift points in a single run.",rewardCoins:50},{id:"drift_legend",title:"DRIFT LEGEND",description:"Reach a 10x drift combo multiplier.",rewardCoins:150},{id:"coin_collector",title:"COIN COLLECTOR",description:"Gather 100 coins in total.",rewardCoins:100},{id:"cyber_garage",title:"CYBER GARAGE",description:"Unlock all 5 futuristic vehicles.",rewardCoins:300},{id:"daily_champion",title:"DAILY CHAMPION",description:"Complete a Daily Challenge mode run.",rewardCoins:200}],kn=Uv((s,e)=>({currentScreen:"LOADING",gameMode:"ENDLESS",selectedVehicleId:"cyber_rider",selectedTrackId:"neon_highway",progress:Zr,leaderboard:[{id:"1",playerName:"CYBER_VIPER",score:125e3,mode:"ENDLESS",vehicleId:"hyperion_gt",maxCombo:10,date:"2026-08-05"},{id:"2",playerName:"SYNTH_GHOST",score:84e3,mode:"ENDLESS",vehicleId:"synth_blade",maxCombo:8,date:"2026-08-04"},{id:"3",playerName:"NEON_DRIFTER",score:45e3,mode:"ENDLESS",vehicleId:"cyber_rider",maxCombo:6,date:"2026-08-03"}],recentAchievement:null,liveScore:0,liveMultiplier:1,liveSpeedKmh:0,liveNitro:100,liveCoins:0,lastRunSummary:null,setScreen:t=>s({currentScreen:t}),setGameMode:t=>s({gameMode:t}),selectVehicle:t=>{s({selectedVehicleId:t});const r=e().progress;hr.saveProgress({...r,selectedVehicleId:t})},selectTrack:t=>{s({selectedTrackId:t});const r=e().progress;hr.saveProgress({...r,selectedTrackId:t})},initSaveData:async()=>{const t=await hr.loadProgress();s({progress:t,selectedVehicleId:t.selectedVehicleId,selectedTrackId:t.selectedTrackId,currentScreen:"MENU"})},buyVehicle:async t=>{const{progress:r}=e(),a=ns.find(l=>l.id===t);if(!a)return!1;if(r.coins>=a.price&&!r.unlockedVehicles.includes(t)){const l=[...r.unlockedVehicles,t],u={...r,coins:r.coins-a.price,unlockedVehicles:l,selectedVehicleId:t};return s({progress:u,selectedVehicleId:t}),await hr.saveProgress(u),l.length>=ns.length&&e().triggerAchievement("cyber_garage"),!0}return!1},updateSettings:t=>{const r=e().progress,a={...r,settings:{...r.settings,...t}};s({progress:a}),hr.saveProgress(a)},updateLiveTelemetry:(t,r,a,l)=>{s({liveScore:t,liveMultiplier:r,liveSpeedKmh:a,liveNitro:l}),t>=1e3&&e().triggerAchievement("first_drift"),r>=10&&e().triggerAchievement("drift_legend")},addRunCoins:t=>{s(r=>({liveCoins:r.liveCoins+t}))},finishRun:async(t,r,a)=>{const{progress:l,gameMode:u,selectedVehicleId:d,leaderboard:h}=e(),m=l.highScores[u]||0,v=t>m,_={...l.highScores,[u]:Math.max(m,t)},x=l.coins+r,S={...l,coins:x,highScores:_};if(u==="DAILY_CHALLENGE"){const y=new Date().toISOString().split("T")[0];S.dailyChallenge={lastCompletedDate:y,highScore:Math.max(l.dailyChallenge.highScore,t)},e().triggerAchievement("daily_champion")}x>=100&&e().triggerAchievement("coin_collector");const E={id:Date.now().toString(),playerName:"PLAYER_1",score:t,mode:u,vehicleId:d,maxCombo:a,date:new Date().toISOString().split("T")[0]},T=[...h,E].sort((y,g)=>g.score-y.score).slice(0,10);s({progress:S,leaderboard:T,lastRunSummary:{score:t,coins:r,maxCombo:a,isNewHighScore:v},currentScreen:"GAME_OVER"}),await hr.saveProgress(S)},triggerAchievement:t=>{const{progress:r}=e();if(!r.achievements[t]?.unlocked){const a=ld.find(d=>d.id===t),l=a?a.rewardCoins:50,u={...r,coins:r.coins+l,achievements:{...r.achievements,[t]:{unlocked:!0,unlockedAt:new Date().toISOString()}}};s({progress:u,recentAchievement:a?a.title:t}),hr.saveProgress(u)}},dismissAchievementPopup:()=>s({recentAchievement:null}),resetAllProgress:async()=>{await hr.resetProgress(),s({progress:Zr,selectedVehicleId:"cyber_rider",selectedTrackId:"neon_highway"})}}));class kv{x=0;y=0;z=0;vx=0;vz=0;rotationY=0;speed=0;driftAngle=0;isDrifting=!1;nitroGauge=100;isNitroActive=!1;currentScore=0;comboMultiplier=1;continuousDriftTime=0;coinsCollected=0;config;roadWidth=14;constructor(e){this.config=e}reset(e=0,t=0){this.x=e,this.y=0,this.z=t,this.vx=0,this.vz=0,this.rotationY=0,this.speed=0,this.driftAngle=0,this.isDrifting=!1,this.nitroGauge=100,this.isNitroActive=!1,this.currentScore=0,this.comboMultiplier=1,this.continuousDriftTime=0,this.coinsCollected=0}update(e,t){const r=this.config.stats;t.nitro&&this.nitroGauge>0?(this.isNitroActive=!0,this.nitroGauge=Math.max(0,this.nitroGauge-35*e)):this.isNitroActive=!1;const a=this.isNitroActive?1.5*r.boostPower:1,l=r.topSpeed*a;let u=0;t.throttle>0?u=r.acceleration*t.throttle*a:t.brake>0?u=-r.acceleration*1.2*t.brake:u=-this.speed*.5,this.speed=Math.max(0,Math.min(l,this.speed+u*e));const d=Math.min(1,this.speed/(r.topSpeed*.3)),h=t.steering,m=h*r.handling*2.2*d;this.rotationY+=m*e;const v=Math.atan2(this.vx,this.vz);let _=Math.abs(this.rotationY-v);for(;_>Math.PI;)_-=Math.PI*2;_=Math.abs(_);const x=t.handbrake,S=this.speed>r.topSpeed*.4&&Math.abs(h)>.6;(x||S)&&this.speed>5?(this.isDrifting=!0,this.driftAngle=Math.min(1.2,Math.max(this.driftAngle+2.5*e,_+.3))):this.isDrifting&&(this.driftAngle-=2*e,this.driftAngle<=.05&&(this.driftAngle=0,this.isDrifting=!1));const E=this.isDrifting?.3/r.driftFactor:.92,T=Math.sin(this.rotationY)*this.speed,y=Math.cos(this.rotationY)*this.speed;this.vx=this.vx*(1-E*e*5)+T*(E*e*5),this.vz=this.vz*(1-E*e*5)+y*(E*e*5),this.x+=this.vx*e,this.z+=this.vz*e;const g=this.roadWidth/2-1.2;if(Math.abs(this.x)>g&&(this.x=Math.sign(this.x)*g,this.vx*=-.3,this.speed*=.6,this.breakCombo()),this.isDrifting&&this.speed>8){this.continuousDriftTime+=e,this.comboMultiplier=Math.min(10,1+Math.floor(this.continuousDriftTime*1.5));const I=Math.floor(this.speed*(1+this.driftAngle)*15*this.comboMultiplier);this.currentScore+=Math.floor(I*e),this.nitroGauge=Math.min(100,this.nitroGauge+15*e)}else this.continuousDriftTime=0;return{sequence:t.sequence,timestamp:t.timestamp,position:{x:this.x,y:this.y,z:this.z},velocity:{x:this.vx,y:0,z:this.vz},rotationY:this.rotationY,driftAngle:this.driftAngle,speed:this.speed,isDrifting:this.isDrifting,nitroGauge:this.nitroGauge,score:this.currentScore,multiplier:this.comboMultiplier}}breakCombo(){this.comboMultiplier=1,this.continuousDriftTime=0}addCoins(e){this.coinsCollected+=e}}class Jm{keys={};touchSteer=0;touchThrottle=0;touchBrake=0;touchHandbrake=!1;touchNitro=!1;sequenceNumber=0;constructor(){typeof window<"u"&&(window.addEventListener("keydown",e=>this.onKeyDown(e)),window.addEventListener("keyup",e=>this.onKeyUp(e)))}onKeyDown(e){this.keys[e.code]=!0}onKeyUp(e){this.keys[e.code]=!1}setTouchSteer(e){this.touchSteer=Math.max(-1,Math.min(1,e))}setTouchThrottle(e){this.touchThrottle=Math.max(0,Math.min(1,e))}setTouchBrake(e){this.touchBrake=Math.max(0,Math.min(1,e))}setTouchHandbrake(e){this.touchHandbrake=e}setTouchNitro(e){this.touchNitro=e}getCurrentFrame(){this.sequenceNumber++;let e=0;(this.keys.KeyA||this.keys.ArrowLeft)&&(e-=1),(this.keys.KeyD||this.keys.ArrowRight)&&(e+=1);let t=0;(this.keys.KeyW||this.keys.ArrowUp)&&(t=1);let r=0;(this.keys.KeyS||this.keys.ArrowDown)&&(r=1);const a=!!(this.keys.Space||this.touchHandbrake),l=!!(this.keys.ShiftLeft||this.keys.ShiftRight||this.touchNitro);return this.touchSteer!==0&&(e=this.touchSteer),this.touchThrottle>0&&(t=this.touchThrottle),this.touchBrake>0&&(r=this.touchBrake),{sequence:this.sequenceNumber,timestamp:performance.now(),steering:e,throttle:t,brake:r,handbrake:a,nitro:l}}isPausePressed(){return!!(this.keys.Escape||this.keys.KeyP)}destroy(){typeof window<"u"&&(window.removeEventListener("keydown",e=>this.onKeyDown(e)),window.removeEventListener("keyup",e=>this.onKeyUp(e)))}}const pr=new Jm;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kd="171",Bv=0,qp=1,zv=2,eg=1,Vv=2,Bi=3,Tr=0,Fn=1,zi=2,Er=0,Ys=1,$p=2,Kp=3,Zp=4,Gv=5,Qr=100,Hv=101,Wv=102,jv=103,Xv=104,Yv=200,qv=201,$v=202,Kv=203,cd=204,ud=205,Zv=206,Qv=207,Jv=208,e_=209,t_=210,n_=211,i_=212,r_=213,s_=214,dd=0,fd=1,hd=2,Ks=3,pd=4,md=5,gd=6,vd=7,tg=0,o_=1,a_=2,wr=0,l_=1,c_=2,u_=3,ng=4,d_=5,f_=6,h_=7,ig=300,Zs=301,Qs=302,_d=303,xd=304,Wl=306,yd=1e3,es=1001,Sd=1002,pi=1003,p_=1004,cl=1005,Si=1006,Lu=1007,ts=1008,ji=1009,rg=1010,sg=1011,Ko=1012,Zd=1013,is=1014,Vi=1015,Qo=1016,Qd=1017,Jd=1018,Js=1020,og=35902,ag=1021,lg=1022,hi=1023,cg=1024,ug=1025,qs=1026,eo=1027,dg=1028,ef=1029,fg=1030,tf=1031,nf=1033,Ll=33776,Dl=33777,Il=33778,Ul=33779,Md=35840,Ed=35841,wd=35842,Td=35843,Ad=36196,Cd=37492,Rd=37496,bd=37808,Pd=37809,Nd=37810,Ld=37811,Dd=37812,Id=37813,Ud=37814,Fd=37815,Od=37816,kd=37817,Bd=37818,zd=37819,Vd=37820,Gd=37821,Fl=36492,Hd=36494,Wd=36495,hg=36283,jd=36284,Xd=36285,Yd=36286,m_=3200,g_=3201,pg=0,v_=1,Sr="",Qn="srgb",to="srgb-linear",kl="linear",Pt="srgb",bs=7680,Qp=519,__=512,x_=513,y_=514,mg=515,S_=516,M_=517,E_=518,w_=519,Jp=35044,em="300 es",Gi=2e3,Bl=2001;class io{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tm=1234567;const qo=Math.PI/180,Zo=180/Math.PI;function ro(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function rf(s,e){return(s%e+e)%e}function T_(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function A_(s,e,t){return s!==e?(t-s)/(e-s):0}function $o(s,e,t){return(1-t)*s+t*e}function C_(s,e,t,r){return $o(s,e,1-Math.exp(-t*r))}function R_(s,e=1){return e-Math.abs(rf(s,e*2)-e)}function b_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function P_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function N_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function L_(s,e){return s+Math.random()*(e-s)}function D_(s){return s*(.5-Math.random())}function I_(s){s!==void 0&&(tm=s);let e=tm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U_(s){return s*qo}function F_(s){return s*Zo}function O_(s){return(s&s-1)===0&&s!==0}function k_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function B_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function z_(s,e,t,r,a){const l=Math.cos,u=Math.sin,d=l(t/2),h=u(t/2),m=l((e+r)/2),v=u((e+r)/2),_=l((e-r)/2),x=u((e-r)/2),S=l((r-e)/2),E=u((r-e)/2);switch(a){case"XYX":s.set(d*v,h*_,h*x,d*m);break;case"YZY":s.set(h*x,d*v,h*_,d*m);break;case"ZXZ":s.set(h*_,h*x,d*v,d*m);break;case"XZX":s.set(d*v,h*E,h*S,d*m);break;case"YXY":s.set(h*S,d*v,h*E,d*m);break;case"ZYZ":s.set(h*E,h*S,d*v,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Hs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const V_={DEG2RAD:qo,RAD2DEG:Zo,generateUUID:ro,clamp:mt,euclideanModulo:rf,mapLinear:T_,inverseLerp:A_,lerp:$o,damp:C_,pingpong:R_,smoothstep:b_,smootherstep:P_,randInt:N_,randFloat:L_,randFloatSpread:D_,seededRandom:I_,degToRad:U_,radToDeg:F_,isPowerOfTwo:O_,ceilPowerOfTwo:k_,floorPowerOfTwo:B_,setQuaternionFromProperEuler:z_,normalize:Cn,denormalize:Hs};class Tt{constructor(e=0,t=0){Tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,r,a,l,u,d,h,m){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,h,m)}set(e,t,r,a,l,u,d,h,m){const v=this.elements;return v[0]=e,v[1]=a,v[2]=d,v[3]=t,v[4]=l,v[5]=h,v[6]=r,v[7]=u,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],m=r[1],v=r[4],_=r[7],x=r[2],S=r[5],E=r[8],T=a[0],y=a[3],g=a[6],I=a[1],D=a[4],P=a[7],W=a[2],O=a[5],F=a[8];return l[0]=u*T+d*I+h*W,l[3]=u*y+d*D+h*O,l[6]=u*g+d*P+h*F,l[1]=m*T+v*I+_*W,l[4]=m*y+v*D+_*O,l[7]=m*g+v*P+_*F,l[2]=x*T+S*I+E*W,l[5]=x*y+S*D+E*O,l[8]=x*g+S*P+E*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],v=e[8];return t*u*v-t*d*m-r*l*v+r*d*h+a*l*m-a*u*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],v=e[8],_=v*u-d*m,x=d*h-v*l,S=m*l-u*h,E=t*_+r*x+a*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(a*m-v*r)*T,e[2]=(d*r-a*u)*T,e[3]=x*T,e[4]=(v*t-a*h)*T,e[5]=(a*l-d*t)*T,e[6]=S*T,e[7]=(r*h-m*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const h=Math.cos(l),m=Math.sin(l);return this.set(r*h,r*m,-r*(h*u+m*d)+u+e,-a*m,a*h,-a*(-m*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Du.makeScale(e,t)),this}rotate(e){return this.premultiply(Du.makeRotation(-e)),this}translate(e,t){return this.premultiply(Du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Du=new ot;function gg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function G_(){const s=zl("canvas");return s.style.display="block",s}const nm={};function Ws(s){s in nm||(nm[s]=!0,console.warn(s))}function H_(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function W_(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function j_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const im=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X_(){const s={enabled:!0,workingColorSpace:to,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Pt&&(a.r=Hi(a.r),a.g=Hi(a.g),a.b=Hi(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Pt&&(a.r=$s(a.r),a.g=$s(a.g),a.b=$s(a.b))),a},fromWorkingColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},toWorkingColorSpace:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Sr?kl:this.spaces[a].transfer},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[to]:{primaries:e,whitePoint:r,transfer:kl,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:r,transfer:Pt,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),s}const wt=X_();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ps;class Y_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=zl("canvas")),Ps.width=e.width,Ps.height=e.height;const r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Hi(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Hi(t[r]/255)*255):t[r]=Hi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let q_=0;class vg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=ro(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(Iu(a[u].image)):l.push(Iu(a[u]))}else l=Iu(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Iu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Y_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $_=0;class On extends io{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=es,a=es,l=Si,u=ts,d=hi,h=ji,m=On.DEFAULT_ANISOTROPY,v=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=ro(),this.name="",this.source=new vg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ig)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yd:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yd:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=ig;On.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,r=0,a=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,m=h[0],v=h[4],_=h[8],x=h[1],S=h[5],E=h[9],T=h[2],y=h[6],g=h[10];if(Math.abs(v-x)<.01&&Math.abs(_-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+T)<.1&&Math.abs(E+y)<.1&&Math.abs(m+S+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(m+1)/2,P=(S+1)/2,W=(g+1)/2,O=(v+x)/4,F=(_+T)/4,j=(E+y)/4;return D>P&&D>W?D<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(D),a=O/r,l=F/r):P>W?P<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(P),r=O/a,l=j/a):W<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(W),r=F/l,a=j/l),this.set(r,a,l,t),this}let I=Math.sqrt((y-E)*(y-E)+(_-T)*(_-T)+(x-v)*(x-v));return Math.abs(I)<.001&&(I=1),this.x=(y-E)/I,this.y=(_-T)/I,this.z=(x-v)/I,this.w=Math.acos((m+S+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class K_ extends io{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new On(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new vg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends K_{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class _g extends On{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=pi,this.minFilter=pi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Z_ extends On{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=pi,this.minFilter=pi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jo{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let h=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];const x=l[u+0],S=l[u+1],E=l[u+2],T=l[u+3];if(d===0){e[t+0]=h,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(d===1){e[t+0]=x,e[t+1]=S,e[t+2]=E,e[t+3]=T;return}if(_!==T||h!==x||m!==S||v!==E){let y=1-d;const g=h*x+m*S+v*E+_*T,I=g>=0?1:-1,D=1-g*g;if(D>Number.EPSILON){const W=Math.sqrt(D),O=Math.atan2(W,g*I);y=Math.sin(y*O)/W,d=Math.sin(d*O)/W}const P=d*I;if(h=h*y+x*P,m=m*y+S*P,v=v*y+E*P,_=_*y+T*P,y===1-d){const W=1/Math.sqrt(h*h+m*m+v*v+_*_);h*=W,m*=W,v*=W,_*=W}}e[t]=h,e[t+1]=m,e[t+2]=v,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],h=r[a+1],m=r[a+2],v=r[a+3],_=l[u],x=l[u+1],S=l[u+2],E=l[u+3];return e[t]=d*E+v*_+h*S-m*x,e[t+1]=h*E+v*x+m*_-d*S,e[t+2]=m*E+v*S+d*x-h*_,e[t+3]=v*E-d*_-h*x-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(r/2),v=d(a/2),_=d(l/2),x=h(r/2),S=h(a/2),E=h(l/2);switch(u){case"XYZ":this._x=x*v*_+m*S*E,this._y=m*S*_-x*v*E,this._z=m*v*E+x*S*_,this._w=m*v*_-x*S*E;break;case"YXZ":this._x=x*v*_+m*S*E,this._y=m*S*_-x*v*E,this._z=m*v*E-x*S*_,this._w=m*v*_+x*S*E;break;case"ZXY":this._x=x*v*_-m*S*E,this._y=m*S*_+x*v*E,this._z=m*v*E+x*S*_,this._w=m*v*_-x*S*E;break;case"ZYX":this._x=x*v*_-m*S*E,this._y=m*S*_+x*v*E,this._z=m*v*E-x*S*_,this._w=m*v*_+x*S*E;break;case"YZX":this._x=x*v*_+m*S*E,this._y=m*S*_+x*v*E,this._z=m*v*E-x*S*_,this._w=m*v*_-x*S*E;break;case"XZY":this._x=x*v*_-m*S*E,this._y=m*S*_-x*v*E,this._z=m*v*E+x*S*_,this._w=m*v*_+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],h=t[9],m=t[2],v=t[6],_=t[10],x=r+d+_;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(v-h)*S,this._y=(l-m)*S,this._z=(u-a)*S}else if(r>d&&r>_){const S=2*Math.sqrt(1+r-d-_);this._w=(v-h)/S,this._x=.25*S,this._y=(a+u)/S,this._z=(l+m)/S}else if(d>_){const S=2*Math.sqrt(1+d-r-_);this._w=(l-m)/S,this._x=(a+u)/S,this._y=.25*S,this._z=(h+v)/S}else{const S=2*Math.sqrt(1+_-r-d);this._w=(u-a)/S,this._x=(l+m)/S,this._y=(h+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,h=t._y,m=t._z,v=t._w;return this._x=r*v+u*d+a*m-l*h,this._y=a*v+u*h+l*d-r*m,this._z=l*v+u*m+r*h-a*d,this._w=u*v-r*d-a*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*a+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const m=Math.sqrt(h),v=Math.atan2(m,d),_=Math.sin((1-t)*v)/m,x=Math.sin(t*v)/m;return this._w=u*_+this._w*x,this._x=r*_+this._x*x,this._y=a*_+this._y*x,this._z=l*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*a-d*r),v=2*(d*t-l*a),_=2*(l*r-u*t);return this.x=t+h*m+u*_-d*v,this.y=r+h*v+d*m-l*_,this.z=a+h*_+l*v-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=a*h-l*d,this.y=l*u-r*h,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Uu.copy(this).projectOnVector(e),this.sub(Uu)}reflect(e){return this.sub(Uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uu=new q,sm=new Jo;class ea{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,li):li.fromBufferAttribute(l,u),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ul.copy(r.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),dl.subVectors(this.max,Vo),Ns.subVectors(e.a,Vo),Ls.subVectors(e.b,Vo),Ds.subVectors(e.c,Vo),mr.subVectors(Ls,Ns),gr.subVectors(Ds,Ls),Hr.subVectors(Ns,Ds);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Hr.z,Hr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Hr.z,0,-Hr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Hr.y,Hr.x,0];return!Fu(t,Ns,Ls,Ds,dl)||(t=[1,0,0,0,1,0,0,0,1],!Fu(t,Ns,Ls,Ds,dl))?!1:(fl.crossVectors(mr,gr),t=[fl.x,fl.y,fl.z],Fu(t,Ns,Ls,Ds,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ii=[new q,new q,new q,new q,new q,new q,new q,new q],li=new q,ul=new ea,Ns=new q,Ls=new q,Ds=new q,mr=new q,gr=new q,Hr=new q,Vo=new q,dl=new q,fl=new q,Wr=new q;function Fu(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Wr.fromArray(s,l);const d=a.x*Math.abs(Wr.x)+a.y*Math.abs(Wr.y)+a.z*Math.abs(Wr.z),h=e.dot(Wr),m=t.dot(Wr),v=r.dot(Wr);if(Math.max(-Math.max(h,m,v),Math.min(h,m,v))>d)return!1}return!0}const Q_=new ea,Go=new q,Ou=new q;class jl{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Q_.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);const t=Go.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Go,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Ou)),this.expandByPoint(Go.copy(e.center).sub(Ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ui=new q,ku=new q,hl=new q,vr=new q,Bu=new q,pl=new q,zu=new q;class xg{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){ku.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(ku);const l=e.distanceTo(t)*.5,u=-this.direction.dot(hl),d=vr.dot(this.direction),h=-vr.dot(hl),m=vr.lengthSq(),v=Math.abs(1-u*u);let _,x,S,E;if(v>0)if(_=u*h-d,x=u*d-h,E=l*v,_>=0)if(x>=-E)if(x<=E){const T=1/v;_*=T,x*=T,S=_*(_+u*x+2*d)+x*(u*_+x+2*h)+m}else x=l,_=Math.max(0,-(u*x+d)),S=-_*_+x*(x+2*h)+m;else x=-l,_=Math.max(0,-(u*x+d)),S=-_*_+x*(x+2*h)+m;else x<=-E?(_=Math.max(0,-(-u*l+d)),x=_>0?-l:Math.min(Math.max(-l,-h),l),S=-_*_+x*(x+2*h)+m):x<=E?(_=0,x=Math.min(Math.max(-l,-h),l),S=x*(x+2*h)+m):(_=Math.max(0,-(u*l+d)),x=_>0?l:Math.min(Math.max(-l,-h),l),S=-_*_+x*(x+2*h)+m);else x=u>0?-l:l,_=Math.max(0,-(u*x+d)),S=-_*_+x*(x+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(ku).addScaledVector(hl,x),S}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);const r=Ui.dot(this.direction),a=Ui.dot(Ui)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,h;const m=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return m>=0?(r=(e.min.x-x.x)*m,a=(e.max.x-x.x)*m):(r=(e.max.x-x.x)*m,a=(e.min.x-x.x)*m),v>=0?(l=(e.min.y-x.y)*v,u=(e.max.y-x.y)*v):(l=(e.max.y-x.y)*v,u=(e.min.y-x.y)*v),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),_>=0?(d=(e.min.z-x.z)*_,h=(e.max.z-x.z)*_):(d=(e.max.z-x.z)*_,h=(e.min.z-x.z)*_),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,r,a,l){Bu.subVectors(t,e),pl.subVectors(r,e),zu.crossVectors(Bu,pl);let u=this.direction.dot(zu),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;vr.subVectors(this.origin,e);const h=d*this.direction.dot(pl.crossVectors(vr,pl));if(h<0)return null;const m=d*this.direction.dot(Bu.cross(vr));if(m<0||h+m>u)return null;const v=-d*vr.dot(zu);return v<0?null:this.at(v/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,t,r,a,l,u,d,h,m,v,_,x,S,E,T,y){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,h,m,v,_,x,S,E,T,y)}set(e,t,r,a,l,u,d,h,m,v,_,x,S,E,T,y){const g=this.elements;return g[0]=e,g[4]=t,g[8]=r,g[12]=a,g[1]=l,g[5]=u,g[9]=d,g[13]=h,g[2]=m,g[6]=v,g[10]=_,g[14]=x,g[3]=S,g[7]=E,g[11]=T,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Is.setFromMatrixColumn(e,0).length(),l=1/Is.setFromMatrixColumn(e,1).length(),u=1/Is.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(a),m=Math.sin(a),v=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const x=u*v,S=u*_,E=d*v,T=d*_;t[0]=h*v,t[4]=-h*_,t[8]=m,t[1]=S+E*m,t[5]=x-T*m,t[9]=-d*h,t[2]=T-x*m,t[6]=E+S*m,t[10]=u*h}else if(e.order==="YXZ"){const x=h*v,S=h*_,E=m*v,T=m*_;t[0]=x+T*d,t[4]=E*d-S,t[8]=u*m,t[1]=u*_,t[5]=u*v,t[9]=-d,t[2]=S*d-E,t[6]=T+x*d,t[10]=u*h}else if(e.order==="ZXY"){const x=h*v,S=h*_,E=m*v,T=m*_;t[0]=x-T*d,t[4]=-u*_,t[8]=E+S*d,t[1]=S+E*d,t[5]=u*v,t[9]=T-x*d,t[2]=-u*m,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const x=u*v,S=u*_,E=d*v,T=d*_;t[0]=h*v,t[4]=E*m-S,t[8]=x*m+T,t[1]=h*_,t[5]=T*m+x,t[9]=S*m-E,t[2]=-m,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const x=u*h,S=u*m,E=d*h,T=d*m;t[0]=h*v,t[4]=T-x*_,t[8]=E*_+S,t[1]=_,t[5]=u*v,t[9]=-d*v,t[2]=-m*v,t[6]=S*_+E,t[10]=x-T*_}else if(e.order==="XZY"){const x=u*h,S=u*m,E=d*h,T=d*m;t[0]=h*v,t[4]=-_,t[8]=m*v,t[1]=x*_+T,t[5]=u*v,t[9]=S*_-E,t[2]=E*_-S,t[6]=d*v,t[10]=T*_+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J_,e,ex)}lookAt(e,t,r){const a=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),_r.crossVectors(r,Hn),_r.lengthSq()===0&&(Math.abs(r.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),_r.crossVectors(r,Hn)),_r.normalize(),ml.crossVectors(Hn,_r),a[0]=_r.x,a[4]=ml.x,a[8]=Hn.x,a[1]=_r.y,a[5]=ml.y,a[9]=Hn.y,a[2]=_r.z,a[6]=ml.z,a[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],m=r[12],v=r[1],_=r[5],x=r[9],S=r[13],E=r[2],T=r[6],y=r[10],g=r[14],I=r[3],D=r[7],P=r[11],W=r[15],O=a[0],F=a[4],j=a[8],b=a[12],R=a[1],B=a[5],ie=a[9],Z=a[13],le=a[2],de=a[6],ae=a[10],ue=a[14],V=a[3],ce=a[7],oe=a[11],U=a[15];return l[0]=u*O+d*R+h*le+m*V,l[4]=u*F+d*B+h*de+m*ce,l[8]=u*j+d*ie+h*ae+m*oe,l[12]=u*b+d*Z+h*ue+m*U,l[1]=v*O+_*R+x*le+S*V,l[5]=v*F+_*B+x*de+S*ce,l[9]=v*j+_*ie+x*ae+S*oe,l[13]=v*b+_*Z+x*ue+S*U,l[2]=E*O+T*R+y*le+g*V,l[6]=E*F+T*B+y*de+g*ce,l[10]=E*j+T*ie+y*ae+g*oe,l[14]=E*b+T*Z+y*ue+g*U,l[3]=I*O+D*R+P*le+W*V,l[7]=I*F+D*B+P*de+W*ce,l[11]=I*j+D*ie+P*ae+W*oe,l[15]=I*b+D*Z+P*ue+W*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],h=e[9],m=e[13],v=e[2],_=e[6],x=e[10],S=e[14],E=e[3],T=e[7],y=e[11],g=e[15];return E*(+l*h*_-a*m*_-l*d*x+r*m*x+a*d*S-r*h*S)+T*(+t*h*S-t*m*x+l*u*x-a*u*S+a*m*v-l*h*v)+y*(+t*m*_-t*d*S-l*u*_+r*u*S+l*d*v-r*m*v)+g*(-a*d*v-t*h*_+t*d*x+a*u*_-r*u*x+r*h*v)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],v=e[8],_=e[9],x=e[10],S=e[11],E=e[12],T=e[13],y=e[14],g=e[15],I=_*y*m-T*x*m+T*h*S-d*y*S-_*h*g+d*x*g,D=E*x*m-v*y*m-E*h*S+u*y*S+v*h*g-u*x*g,P=v*T*m-E*_*m+E*d*S-u*T*S-v*d*g+u*_*g,W=E*_*h-v*T*h-E*d*x+u*T*x+v*d*y-u*_*y,O=t*I+r*D+a*P+l*W;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/O;return e[0]=I*F,e[1]=(T*x*l-_*y*l-T*a*S+r*y*S+_*a*g-r*x*g)*F,e[2]=(d*y*l-T*h*l+T*a*m-r*y*m-d*a*g+r*h*g)*F,e[3]=(_*h*l-d*x*l-_*a*m+r*x*m+d*a*S-r*h*S)*F,e[4]=D*F,e[5]=(v*y*l-E*x*l+E*a*S-t*y*S-v*a*g+t*x*g)*F,e[6]=(E*h*l-u*y*l-E*a*m+t*y*m+u*a*g-t*h*g)*F,e[7]=(u*x*l-v*h*l+v*a*m-t*x*m-u*a*S+t*h*S)*F,e[8]=P*F,e[9]=(E*_*l-v*T*l-E*r*S+t*T*S+v*r*g-t*_*g)*F,e[10]=(u*T*l-E*d*l+E*r*m-t*T*m-u*r*g+t*d*g)*F,e[11]=(v*d*l-u*_*l-v*r*m+t*_*m+u*r*S-t*d*S)*F,e[12]=W*F,e[13]=(v*T*a-E*_*a+E*r*x-t*T*x-v*r*y+t*_*y)*F,e[14]=(E*d*a-u*T*a-E*r*h+t*T*h+u*r*y-t*d*y)*F,e[15]=(u*_*a-v*d*a+v*r*h-t*_*h-u*r*x+t*d*x)*F,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,m=l*u,v=l*d;return this.set(m*u+r,m*d-a*h,m*h+a*d,0,m*d+a*h,v*d+r,v*h-a*u,0,m*h-a*d,v*h+a*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,m=l+l,v=u+u,_=d+d,x=l*m,S=l*v,E=l*_,T=u*v,y=u*_,g=d*_,I=h*m,D=h*v,P=h*_,W=r.x,O=r.y,F=r.z;return a[0]=(1-(T+g))*W,a[1]=(S+P)*W,a[2]=(E-D)*W,a[3]=0,a[4]=(S-P)*O,a[5]=(1-(x+g))*O,a[6]=(y+I)*O,a[7]=0,a[8]=(E+D)*F,a[9]=(y-I)*F,a[10]=(1-(x+T))*F,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Is.set(a[0],a[1],a[2]).length();const u=Is.set(a[4],a[5],a[6]).length(),d=Is.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],ci.copy(this);const m=1/l,v=1/u,_=1/d;return ci.elements[0]*=m,ci.elements[1]*=m,ci.elements[2]*=m,ci.elements[4]*=v,ci.elements[5]*=v,ci.elements[6]*=v,ci.elements[8]*=_,ci.elements[9]*=_,ci.elements[10]*=_,t.setFromRotationMatrix(ci),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Gi){const h=this.elements,m=2*l/(t-e),v=2*l/(r-a),_=(t+e)/(t-e),x=(r+a)/(r-a);let S,E;if(d===Gi)S=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===Bl)S=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=v,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Gi){const h=this.elements,m=1/(t-e),v=1/(r-a),_=1/(u-l),x=(t+e)*m,S=(r+a)*v;let E,T;if(d===Gi)E=(u+l)*_,T=-2*_;else if(d===Bl)E=l*_,T=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-x,h[1]=0,h[5]=2*v,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=T,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Is=new q,ci=new Vt,J_=new q(0,0,0),ex=new q(1,1,1),_r=new q,ml=new q,Hn=new q,om=new Vt,am=new Jo;class Ei{constructor(e=0,t=0,r=0,a=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],h=a[1],m=a[5],v=a[9],_=a[2],x=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(mt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-mt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(om,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return am.setFromEuler(this),this.setFromQuaternion(am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class yg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tx=0;const lm=new q,Us=new Jo,Fi=new Vt,gl=new q,Ho=new q,nx=new q,ix=new Jo,cm=new q(1,0,0),um=new q(0,1,0),dm=new q(0,0,1),fm={type:"added"},rx={type:"removed"},Fs={type:"childadded",child:null},Vu={type:"childremoved",child:null};class fn extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new q,t=new Ei,r=new Jo,a=new q(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ot}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(dm,e)}translateOnAxis(e,t){return lm.copy(e).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?gl.copy(e):gl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ho,gl,this.up):Fi.lookAt(gl,Ho,this.up),this.quaternion.setFromRotationMatrix(Fi),a&&(Fi.extractRotation(a.matrixWorld),Us.setFromRotationMatrix(Fi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rx),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,ix,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,v=h.length;m<v;m++){const _=h[m];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),v=u(e.images),_=u(e.shapes),x=u(e.skeletons),S=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=a,r;function u(d){const h=[];for(const m in d){const v=d[m];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}fn.DEFAULT_UP=new q(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new q,Oi=new q,Gu=new q,ki=new q,Os=new q,ks=new q,hm=new q,Hu=new q,Wu=new q,ju=new q,Xu=new Xt,Yu=new Xt,qu=new Xt;class di{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),ui.subVectors(e,t),a.cross(ui);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){ui.subVectors(a,t),Oi.subVectors(r,t),Gu.subVectors(e,t);const u=ui.dot(ui),d=ui.dot(Oi),h=ui.dot(Gu),m=Oi.dot(Oi),v=Oi.dot(Gu),_=u*m-d*d;if(_===0)return l.set(0,0,0),null;const x=1/_,S=(m*h-d*v)*x,E=(u*v-d*h)*x;return l.set(1-S-E,E,S)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,r,a,l,u,d,h){return this.getBarycoord(e,t,r,a,ki)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,ki.x),h.addScaledVector(u,ki.y),h.addScaledVector(d,ki.z),h)}static getInterpolatedAttribute(e,t,r,a,l,u){return Xu.setScalar(0),Yu.setScalar(0),qu.setScalar(0),Xu.fromBufferAttribute(e,t),Yu.fromBufferAttribute(e,r),qu.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Xu,l.x),u.addScaledVector(Yu,l.y),u.addScaledVector(qu,l.z),u}static isFrontFacing(e,t,r,a){return ui.subVectors(r,t),Oi.subVectors(e,t),ui.cross(Oi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ui.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return di.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;Os.subVectors(a,r),ks.subVectors(l,r),Hu.subVectors(e,r);const h=Os.dot(Hu),m=ks.dot(Hu);if(h<=0&&m<=0)return t.copy(r);Wu.subVectors(e,a);const v=Os.dot(Wu),_=ks.dot(Wu);if(v>=0&&_<=v)return t.copy(a);const x=h*_-v*m;if(x<=0&&h>=0&&v<=0)return u=h/(h-v),t.copy(r).addScaledVector(Os,u);ju.subVectors(e,l);const S=Os.dot(ju),E=ks.dot(ju);if(E>=0&&S<=E)return t.copy(l);const T=S*m-h*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),t.copy(r).addScaledVector(ks,d);const y=v*E-S*_;if(y<=0&&_-v>=0&&S-E>=0)return hm.subVectors(l,a),d=(_-v)/(_-v+(S-E)),t.copy(a).addScaledVector(hm,d);const g=1/(y+T+x);return u=T*g,d=x*g,t.copy(r).addScaledVector(Os,u).addScaledVector(ks,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function $u(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class at{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=wt.workingColorSpace){return this.r=e,this.g=t,this.b=r,wt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=wt.workingColorSpace){if(e=rf(e,1),t=mt(t,0,1),r=mt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=$u(u,l,e+1/3),this.g=$u(u,l,e),this.b=$u(u,l,e-1/3)}return wt.toWorkingColorSpace(this,a),this}setStyle(e,t=Qn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qn){const r=Sg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return wt.fromWorkingColorSpace(yn.copy(this),e),Math.round(mt(yn.r*255,0,255))*65536+Math.round(mt(yn.g*255,0,255))*256+Math.round(mt(yn.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(yn.copy(this),t);const r=yn.r,a=yn.g,l=yn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let h,m;const v=(d+u)/2;if(d===u)h=0,m=0;else{const _=u-d;switch(m=v<=.5?_/(u+d):_/(2-u-d),u){case r:h=(a-l)/_+(a<l?6:0);break;case a:h=(l-r)/_+2;break;case l:h=(r-a)/_+4;break}h/=6}return e.h=h,e.s=m,e.l=v,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Qn){wt.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,r=yn.g,a=yn.b;return e!==Qn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(vl);const r=$o(xr.h,vl.h,t),a=$o(xr.s,vl.s,t),l=$o(xr.l,vl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new at;at.NAMES=Sg;let sx=0;class so extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=Ys,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=ud,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(r.blending=this.blending),this.side!==Tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==cd&&(r.blendSrc=this.blendSrc),this.blendDst!==ud&&(r.blendDst=this.blendDst),this.blendEquation!==Qr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wi extends so{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=tg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kt=new q,_l=new Tt;class Mi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Jp,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Hs(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Cn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array),a=Cn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array),a=Cn(a,this.array),l=Cn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jp&&(e.usage=this.usage),e}}class Mg extends Mi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Eg extends Mi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Zt extends Mi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let ox=0;const Zn=new Vt,Ku=new fn,Bs=new q,Wn=new ea,Wo=new ea,an=new q;class ei extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gg(e)?Eg:Mg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ot().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,r){return Zn.makeTranslation(e,t,r),this.applyMatrix4(Zn),this}scale(e,t,r){return Zn.makeScale(e,t,r),this.applyMatrix4(Zn),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Zt(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Wn.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Wo.setFromBufferAttribute(d),this.morphTargetsRelative?(an.addVectors(Wn.min,Wo.min),Wn.expandByPoint(an),an.addVectors(Wn.max,Wo.max),Wn.expandByPoint(an)):(Wn.expandByPoint(Wo.min),Wn.expandByPoint(Wo.max))}Wn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)an.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(an));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)an.fromBufferAttribute(d,m),h&&(Bs.fromBufferAttribute(e,m),an.add(Bs)),a=Math.max(a,r.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let j=0;j<r.count;j++)d[j]=new q,h[j]=new q;const m=new q,v=new q,_=new q,x=new Tt,S=new Tt,E=new Tt,T=new q,y=new q;function g(j,b,R){m.fromBufferAttribute(r,j),v.fromBufferAttribute(r,b),_.fromBufferAttribute(r,R),x.fromBufferAttribute(l,j),S.fromBufferAttribute(l,b),E.fromBufferAttribute(l,R),v.sub(m),_.sub(m),S.sub(x),E.sub(x);const B=1/(S.x*E.y-E.x*S.y);isFinite(B)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(_,-S.y).multiplyScalar(B),y.copy(_).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(B),d[j].add(T),d[b].add(T),d[R].add(T),h[j].add(y),h[b].add(y),h[R].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let j=0,b=I.length;j<b;++j){const R=I[j],B=R.start,ie=R.count;for(let Z=B,le=B+ie;Z<le;Z+=3)g(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}const D=new q,P=new q,W=new q,O=new q;function F(j){W.fromBufferAttribute(a,j),O.copy(W);const b=d[j];D.copy(b),D.sub(W.multiplyScalar(W.dot(b))).normalize(),P.crossVectors(O,b);const B=P.dot(h[j])<0?-1:1;u.setXYZW(j,D.x,D.y,D.z,B)}for(let j=0,b=I.length;j<b;++j){const R=I[j],B=R.start,ie=R.count;for(let Z=B,le=B+ie;Z<le;Z+=3)F(e.getX(Z+0)),F(e.getX(Z+1)),F(e.getX(Z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const a=new q,l=new q,u=new q,d=new q,h=new q,m=new q,v=new q,_=new q;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),T=e.getX(x+1),y=e.getX(x+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,y),v.subVectors(u,l),_.subVectors(a,l),v.cross(_),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,y),d.add(v),h.add(v),m.add(v),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,S=t.count;x<S;x+=3)a.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),v.subVectors(u,l),_.subVectors(a,l),v.cross(_),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(d,h){const m=d.array,v=d.itemSize,_=d.normalized,x=new m.constructor(h.length*v);let S=0,E=0;for(let T=0,y=h.length;T<y;T++){d.isInterleavedBufferAttribute?S=h[T]*d.data.stride+d.offset:S=h[T]*v;for(let g=0;g<v;g++)x[E++]=m[S++]}return new Mi(x,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ei,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],m=e(h,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let v=0,_=m.length;v<_;v++){const x=m[v],S=e(x,r);h.push(S)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],v=[];for(let _=0,x=m.length;_<x;_++){const S=m[_];v.push(S.toJSON(e.data))}v.length>0&&(a[h]=v,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const m in a){const v=a[m];this.setAttribute(m,v.clone(t))}const l=e.morphAttributes;for(const m in l){const v=[],_=l[m];for(let x=0,S=_.length;x<S;x++)v.push(_[x].clone(t));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,v=u.length;m<v;m++){const _=u[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pm=new Vt,jr=new xg,xl=new jl,mm=new q,yl=new q,Sl=new q,Ml=new q,Zu=new q,El=new q,gm=new q,wl=new q;class Wt extends fn{constructor(e=new ei,t=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){El.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const v=d[h],_=l[h];v!==0&&(Zu.fromBufferAttribute(_,e),u?El.addScaledVector(Zu,v):El.addScaledVector(Zu.sub(t),v))}t.add(El)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),xl.copy(r.boundingSphere),xl.applyMatrix4(l),jr.copy(e.ray).recast(e.near),!(xl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(xl,mm)===null||jr.origin.distanceToSquared(mm)>(e.far-e.near)**2))&&(pm.copy(l).invert(),jr.copy(e.ray).applyMatrix4(pm),!(r.boundingBox!==null&&jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,v=l.attributes.uv1,_=l.attributes.normal,x=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,T=x.length;E<T;E++){const y=x[E],g=u[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let P=I,W=D;P<W;P+=3){const O=d.getX(P),F=d.getX(P+1),j=d.getX(P+2);a=Tl(this,g,e,r,m,v,_,O,F,j),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let y=E,g=T;y<g;y+=3){const I=d.getX(y),D=d.getX(y+1),P=d.getX(y+2);a=Tl(this,u,e,r,m,v,_,I,D,P),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,T=x.length;E<T;E++){const y=x[E],g=u[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let P=I,W=D;P<W;P+=3){const O=P,F=P+1,j=P+2;a=Tl(this,g,e,r,m,v,_,O,F,j),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),T=Math.min(h.count,S.start+S.count);for(let y=E,g=T;y<g;y+=3){const I=y,D=y+1,P=y+2;a=Tl(this,u,e,r,m,v,_,I,D,P),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}}function ax(s,e,t,r,a,l,u,d){let h;if(e.side===Fn?h=r.intersectTriangle(u,l,a,!0,d):h=r.intersectTriangle(a,l,u,e.side===Tr,d),h===null)return null;wl.copy(d),wl.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(wl);return m<t.near||m>t.far?null:{distance:m,point:wl.clone(),object:s}}function Tl(s,e,t,r,a,l,u,d,h,m){s.getVertexPosition(d,yl),s.getVertexPosition(h,Sl),s.getVertexPosition(m,Ml);const v=ax(s,e,t,r,yl,Sl,Ml,gm);if(v){const _=new q;di.getBarycoord(gm,yl,Sl,Ml,_),a&&(v.uv=di.getInterpolatedAttribute(a,d,h,m,_,new Tt)),l&&(v.uv1=di.getInterpolatedAttribute(l,d,h,m,_,new Tt)),u&&(v.normal=di.getInterpolatedAttribute(u,d,h,m,_,new q),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:h,c:m,normal:new q,materialIndex:0};di.getNormal(yl,Sl,Ml,x.normal),v.face=x,v.barycoord=_}return v}class fi extends ei{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const h=[],m=[],v=[],_=[];let x=0,S=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,a,u,2),E("x","z","y",1,-1,e,r,-t,a,u,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(_,2));function E(T,y,g,I,D,P,W,O,F,j,b){const R=P/F,B=W/j,ie=P/2,Z=W/2,le=O/2,de=F+1,ae=j+1;let ue=0,V=0;const ce=new q;for(let oe=0;oe<ae;oe++){const U=oe*B-Z;for(let re=0;re<de;re++){const Ie=re*R-ie;ce[T]=Ie*I,ce[y]=U*D,ce[g]=le,m.push(ce.x,ce.y,ce.z),ce[T]=0,ce[y]=0,ce[g]=O>0?1:-1,v.push(ce.x,ce.y,ce.z),_.push(re/F),_.push(1-oe/j),ue+=1}}for(let oe=0;oe<j;oe++)for(let U=0;U<F;U++){const re=x+U+de*oe,Ie=x+U+de*(oe+1),J=x+(U+1)+de*(oe+1),fe=x+(U+1)+de*oe;h.push(re,Ie,fe),h.push(Ie,J,fe),V+=6}d.addGroup(S,V,b),S+=V,x+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function no(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Rn(s){const e={};for(let t=0;t<s.length;t++){const r=no(s[t]);for(const a in r)e[a]=r[a]}return e}function lx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function wg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const cx={clone:no,merge:Rn};var ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ar extends so{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=lx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Tg extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yr=new q,vm=new Tt,_m=new Tt;class Jn extends Tg{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,vm,_m),t.subVectors(_m,vm)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qo*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;l+=u.offsetX*a/h,t-=u.offsetY*r/m,a*=u.width/h,r*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zs=-90,Vs=1;class fx extends fn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Jn(zs,Vs,e,t);a.layers=this.layers,this.add(a);const l=new Jn(zs,Vs,e,t);l.layers=this.layers,this.add(l);const u=new Jn(zs,Vs,e,t);u.layers=this.layers,this.add(u);const d=new Jn(zs,Vs,e,t);d.layers=this.layers,this.add(d);const h=new Jn(zs,Vs,e,t);h.layers=this.layers,this.add(h);const m=new Jn(zs,Vs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,h]=t;for(const m of t)this.remove(m);if(e===Gi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Bl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,m,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,h),e.setRenderTarget(r,4,a),e.render(t,m),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,a),e.render(t,v),e.setRenderTarget(_,x,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Ag extends On{constructor(e,t,r,a,l,u,d,h,m,v){e=e!==void 0?e:[],t=t!==void 0?t:Zs,super(e,t,r,a,l,u,d,h,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hx extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Ag(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new fi(5,5,5),l=new Ar({name:"CubemapFromEquirect",uniforms:no(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Fn,blending:Er});l.uniforms.tEquirect.value=t;const u=new Wt(a,l),d=t.minFilter;return t.minFilter===ts&&(t.minFilter=Si),new fx(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}class sf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(e),this.density=t}clone(){return new sf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class px extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Qu=new q,mx=new q,gx=new ot;class $r{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Qu.subVectors(r,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Qu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||gx.getNormalMatrix(e),a=this.coplanarPoint(Qu).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new jl,Al=new q;class of{constructor(e=new $r,t=new $r,r=new $r,a=new $r,l=new $r,u=new $r){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Gi){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],h=a[3],m=a[4],v=a[5],_=a[6],x=a[7],S=a[8],E=a[9],T=a[10],y=a[11],g=a[12],I=a[13],D=a[14],P=a[15];if(r[0].setComponents(h-l,x-m,y-S,P-g).normalize(),r[1].setComponents(h+l,x+m,y+S,P+g).normalize(),r[2].setComponents(h+u,x+v,y+E,P+I).normalize(),r[3].setComponents(h-u,x-v,y-E,P-I).normalize(),r[4].setComponents(h-d,x-_,y-T,P-D).normalize(),t===Gi)r[5].setComponents(h+d,x+_,y+T,P+D).normalize();else if(t===Bl)r[5].setComponents(d,_,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Al.x=a.normal.x>0?e.max.x:e.min.x,Al.y=a.normal.y>0?e.max.y:e.min.y,Al.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cg extends so{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vl=new q,Gl=new q,xm=new Vt,jo=new xg,Cl=new jl,Ju=new q,ym=new q;class vx extends fn{constructor(e=new ei,t=new Cg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)Vl.fromBufferAttribute(t,a-1),Gl.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=Vl.distanceTo(Gl);e.setAttribute("lineDistance",new Zt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Cl.copy(r.boundingSphere),Cl.applyMatrix4(a),Cl.radius+=l,e.ray.intersectsSphere(Cl)===!1)return;xm.copy(a).invert(),jo.copy(e.ray).applyMatrix4(xm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,m=this.isLineSegments?2:1,v=r.index,x=r.attributes.position;if(v!==null){const S=Math.max(0,u.start),E=Math.min(v.count,u.start+u.count);for(let T=S,y=E-1;T<y;T+=m){const g=v.getX(T),I=v.getX(T+1),D=Rl(this,e,jo,h,g,I);D&&t.push(D)}if(this.isLineLoop){const T=v.getX(E-1),y=v.getX(S),g=Rl(this,e,jo,h,T,y);g&&t.push(g)}}else{const S=Math.max(0,u.start),E=Math.min(x.count,u.start+u.count);for(let T=S,y=E-1;T<y;T+=m){const g=Rl(this,e,jo,h,T,T+1);g&&t.push(g)}if(this.isLineLoop){const T=Rl(this,e,jo,h,E-1,S);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Rl(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(Vl.fromBufferAttribute(u,a),Gl.fromBufferAttribute(u,l),t.distanceSqToSegment(Vl,Gl,Ju,ym)>r)return;Ju.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ju);if(!(h<e.near||h>e.far))return{distance:h,point:ym.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Sm=new q,Mm=new q;class _x extends vx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Sm.fromBufferAttribute(t,a),Mm.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Sm.distanceTo(Mm);e.setAttribute("lineDistance",new Zt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mr extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Rg extends On{constructor(e,t,r,a,l,u,d,h,m,v=qs){if(v!==qs&&v!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===qs&&(r=is),r===void 0&&v===eo&&(r=Js),super(null,a,l,u,d,h,v,r,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:pi,this.minFilter=h!==void 0?h:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xl extends ei{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const m=this;a=Math.floor(a),l=Math.floor(l);const v=[],_=[],x=[],S=[];let E=0;const T=[],y=r/2;let g=0;I(),u===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(v),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(S,2));function I(){const P=new q,W=new q;let O=0;const F=(t-e)/r;for(let j=0;j<=l;j++){const b=[],R=j/l,B=R*(t-e)+e;for(let ie=0;ie<=a;ie++){const Z=ie/a,le=Z*h+d,de=Math.sin(le),ae=Math.cos(le);W.x=B*de,W.y=-R*r+y,W.z=B*ae,_.push(W.x,W.y,W.z),P.set(de,F,ae).normalize(),x.push(P.x,P.y,P.z),S.push(Z,1-R),b.push(E++)}T.push(b)}for(let j=0;j<a;j++)for(let b=0;b<l;b++){const R=T[b][j],B=T[b+1][j],ie=T[b+1][j+1],Z=T[b][j+1];(e>0||b!==0)&&(v.push(R,B,Z),O+=3),(t>0||b!==l-1)&&(v.push(B,ie,Z),O+=3)}m.addGroup(g,O,0),g+=O}function D(P){const W=E,O=new Tt,F=new q;let j=0;const b=P===!0?e:t,R=P===!0?1:-1;for(let ie=1;ie<=a;ie++)_.push(0,y*R,0),x.push(0,R,0),S.push(.5,.5),E++;const B=E;for(let ie=0;ie<=a;ie++){const le=ie/a*h+d,de=Math.cos(le),ae=Math.sin(le);F.x=b*ae,F.y=y*R,F.z=b*de,_.push(F.x,F.y,F.z),x.push(0,R,0),O.x=de*.5+.5,O.y=ae*.5*R+.5,S.push(O.x,O.y),E++}for(let ie=0;ie<a;ie++){const Z=W+ie,le=B+ie;P===!0?v.push(le,le+1,Z):v.push(le+1,le,Z),j+=3}m.addGroup(g,j,P===!0?1:2),g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class af extends Xl{constructor(e=1,t=1,r=32,a=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,r,a,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new af(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oo extends ei{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(a),m=d+1,v=h+1,_=e/d,x=t/h,S=[],E=[],T=[],y=[];for(let g=0;g<v;g++){const I=g*x-u;for(let D=0;D<m;D++){const P=D*_-l;E.push(P,-I,0),T.push(0,0,1),y.push(D/d),y.push(1-g/h)}}for(let g=0;g<h;g++)for(let I=0;I<d;I++){const D=I+m*g,P=I+m*(g+1),W=I+1+m*(g+1),O=I+1+m*g;S.push(D,P,O),S.push(P,W,O)}this.setIndex(S),this.setAttribute("position",new Zt(E,3)),this.setAttribute("normal",new Zt(T,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.width,e.height,e.widthSegments,e.heightSegments)}}class lf extends ei{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let m=0;const v=[],_=new q,x=new q,S=[],E=[],T=[],y=[];for(let g=0;g<=r;g++){const I=[],D=g/r;let P=0;g===0&&u===0?P=.5/t:g===r&&h===Math.PI&&(P=-.5/t);for(let W=0;W<=t;W++){const O=W/t;_.x=-e*Math.cos(a+O*l)*Math.sin(u+D*d),_.y=e*Math.cos(u+D*d),_.z=e*Math.sin(a+O*l)*Math.sin(u+D*d),E.push(_.x,_.y,_.z),x.copy(_).normalize(),T.push(x.x,x.y,x.z),y.push(O+P,1-D),I.push(m++)}v.push(I)}for(let g=0;g<r;g++)for(let I=0;I<t;I++){const D=v[g][I+1],P=v[g][I],W=v[g+1][I],O=v[g+1][I+1];(g!==0||u>0)&&S.push(D,P,O),(g!==r-1||h<Math.PI)&&S.push(P,W,O)}this.setIndex(S),this.setAttribute("position",new Zt(E,3)),this.setAttribute("normal",new Zt(T,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cf extends ei{constructor(e=1,t=.4,r=12,a=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:a,arc:l},r=Math.floor(r),a=Math.floor(a);const u=[],d=[],h=[],m=[],v=new q,_=new q,x=new q;for(let S=0;S<=r;S++)for(let E=0;E<=a;E++){const T=E/a*l,y=S/r*Math.PI*2;_.x=(e+t*Math.cos(y))*Math.cos(T),_.y=(e+t*Math.cos(y))*Math.sin(T),_.z=t*Math.sin(y),d.push(_.x,_.y,_.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),x.subVectors(_,v).normalize(),h.push(x.x,x.y,x.z),m.push(E/a),m.push(S/r)}for(let S=1;S<=r;S++)for(let E=1;E<=a;E++){const T=(a+1)*S+E-1,y=(a+1)*(S-1)+E-1,g=(a+1)*(S-1)+E,I=(a+1)*S+E;u.push(T,y,I),u.push(y,g,I)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Hl extends so{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pg,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xx extends Hl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yx extends so{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sx extends so{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bg extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const ed=new Vt,Em=new q,wm=new q;class Mx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new of,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Em.setFromMatrixPosition(e.matrixWorld),t.position.copy(Em),wm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wm),t.updateMatrixWorld(),ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Pg extends Tg{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=v*this.view.offsetY,h=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ex extends Mx{constructor(){super(new Pg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tm extends bg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Ex}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class wx extends bg{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Tx extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ax extends _x{constructor(e=10,t=10,r=4473924,a=8947848){r=new at(r),a=new at(a);const l=t/2,u=e/t,d=e/2,h=[],m=[];for(let x=0,S=0,E=-d;x<=t;x++,E+=u){h.push(-d,0,E,d,0,E),h.push(E,0,-d,E,0,d);const T=x===l?r:a;T.toArray(m,S),S+=3,T.toArray(m,S),S+=3,T.toArray(m,S),S+=3,T.toArray(m,S),S+=3}const v=new ei;v.setAttribute("position",new Zt(h,3)),v.setAttribute("color",new Zt(m,3));const _=new Cg({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Am(s,e,t,r){const a=Cx(r);switch(t){case ag:return s*e;case cg:return s*e;case ug:return s*e*2;case dg:return s*e/a.components*a.byteLength;case ef:return s*e/a.components*a.byteLength;case fg:return s*e*2/a.components*a.byteLength;case tf:return s*e*2/a.components*a.byteLength;case lg:return s*e*3/a.components*a.byteLength;case hi:return s*e*4/a.components*a.byteLength;case nf:return s*e*4/a.components*a.byteLength;case Ll:case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Il:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ed:case Td:return Math.max(s,16)*Math.max(e,8)/4;case Md:case wd:return Math.max(s,8)*Math.max(e,8)/2;case Ad:case Cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case zd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Hd:case Wd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hg:case jd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Xd:case Yd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cx(s){switch(s){case ji:case rg:return{byteLength:1,components:1};case Ko:case sg:case Qo:return{byteLength:2,components:1};case Qd:case Jd:return{byteLength:2,components:4};case is:case Zd:case Vi:return{byteLength:4,components:1};case og:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kd);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ng(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Rx(s){const e=new WeakMap;function t(d,h){const m=d.array,v=d.usage,_=m.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,m,v),d.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,h,m){const v=h.array,_=h.updateRanges;if(s.bindBuffer(m,d),_.length===0)s.bufferSubData(m,0,v);else{_.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<_.length;S++){const E=_[x],T=_[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,_[x]=T)}_.length=x+1;for(let S=0,E=_.length;S<E;S++){const T=_[S];s.bufferSubData(m,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,h),m.version=d.version}}return{get:a,remove:l,update:u}}var bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gx=`#ifdef USE_IRIDESCENCE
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
#endif`,Hx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qx=`#define PI 3.141592653589793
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
} // validated`,Jx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ey=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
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
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,My=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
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
#endif`,Cy=`struct PhysicalMaterial {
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
}`,Ry=`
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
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
#endif`,Qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hS=`float getShadowMask() {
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
}`,pS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,_S=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,ES=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bS=`uniform sampler2D t2D;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,LS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`#include <common>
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
}`,US=`#if DEPTH_PACKING == 3200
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
}`,FS=`#define DISTANCE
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
}`,OS=`#define DISTANCE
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`uniform float scale;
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
}`,VS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,HS=`uniform vec3 diffuse;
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
}`,WS=`#define LAMBERT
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
}`,jS=`#define LAMBERT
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
}`,XS=`#define MATCAP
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
}`,YS=`#define MATCAP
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
}`,qS=`#define NORMAL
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
}`,$S=`#define NORMAL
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
}`,KS=`#define PHONG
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
}`,ZS=`#define PHONG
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
}`,QS=`#define STANDARD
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
}`,JS=`#define STANDARD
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
}`,eM=`#define TOON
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
}`,tM=`#define TOON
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
}`,nM=`uniform float size;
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
}`,iM=`uniform vec3 diffuse;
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
}`,rM=`#include <common>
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
}`,sM=`uniform vec3 color;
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
}`,oM=`uniform float rotation;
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
}`,aM=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:bx,alphahash_pars_fragment:Px,alphamap_fragment:Nx,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Ix,aomap_fragment:Ux,aomap_pars_fragment:Fx,batching_pars_vertex:Ox,batching_vertex:kx,begin_vertex:Bx,beginnormal_vertex:zx,bsdfs:Vx,iridescence_fragment:Gx,bumpmap_pars_fragment:Hx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:Yx,color_fragment:qx,color_pars_fragment:$x,color_pars_vertex:Kx,color_vertex:Zx,common:Qx,cube_uv_reflection_fragment:Jx,defaultnormal_vertex:ey,displacementmap_pars_vertex:ty,displacementmap_vertex:ny,emissivemap_fragment:iy,emissivemap_pars_fragment:ry,colorspace_fragment:sy,colorspace_pars_fragment:oy,envmap_fragment:ay,envmap_common_pars_fragment:ly,envmap_pars_fragment:cy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:Sy,envmap_vertex:dy,fog_vertex:fy,fog_pars_vertex:hy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:vy,lights_lambert_fragment:_y,lights_lambert_pars_fragment:xy,lights_pars_begin:yy,lights_toon_fragment:My,lights_toon_pars_fragment:Ey,lights_phong_fragment:wy,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ay,lights_physical_pars_fragment:Cy,lights_fragment_begin:Ry,lights_fragment_maps:by,lights_fragment_end:Py,logdepthbuf_fragment:Ny,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Iy,map_fragment:Uy,map_pars_fragment:Fy,map_particle_fragment:Oy,map_particle_pars_fragment:ky,metalnessmap_fragment:By,metalnessmap_pars_fragment:zy,morphinstance_vertex:Vy,morphcolor_vertex:Gy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Wy,morphtarget_vertex:jy,normal_fragment_begin:Xy,normal_fragment_maps:Yy,normal_pars_fragment:qy,normal_pars_vertex:$y,normal_vertex:Ky,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:Qy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:eS,iridescence_pars_fragment:tS,opaque_fragment:nS,packing:iS,premultiplied_alpha_fragment:rS,project_vertex:sS,dithering_fragment:oS,dithering_pars_fragment:aS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:cS,shadowmap_pars_fragment:uS,shadowmap_pars_vertex:dS,shadowmap_vertex:fS,shadowmask_pars_fragment:hS,skinbase_vertex:pS,skinning_pars_vertex:mS,skinning_vertex:gS,skinnormal_vertex:vS,specularmap_fragment:_S,specularmap_pars_fragment:xS,tonemapping_fragment:yS,tonemapping_pars_fragment:SS,transmission_fragment:MS,transmission_pars_fragment:ES,uv_pars_fragment:wS,uv_pars_vertex:TS,uv_vertex:AS,worldpos_vertex:CS,background_vert:RS,background_frag:bS,backgroundCube_vert:PS,backgroundCube_frag:NS,cube_vert:LS,cube_frag:DS,depth_vert:IS,depth_frag:US,distanceRGBA_vert:FS,distanceRGBA_frag:OS,equirect_vert:kS,equirect_frag:BS,linedashed_vert:zS,linedashed_frag:VS,meshbasic_vert:GS,meshbasic_frag:HS,meshlambert_vert:WS,meshlambert_frag:jS,meshmatcap_vert:XS,meshmatcap_frag:YS,meshnormal_vert:qS,meshnormal_frag:$S,meshphong_vert:KS,meshphong_frag:ZS,meshphysical_vert:QS,meshphysical_frag:JS,meshtoon_vert:eM,meshtoon_frag:tM,points_vert:nM,points_frag:iM,shadow_vert:rM,shadow_frag:sM,sprite_vert:oM,sprite_frag:aM},be={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},yi={basic:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new at(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Rn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Rn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new at(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Rn([be.points,be.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Rn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Rn([be.common,be.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Rn([be.sprite,be.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Rn([be.common,be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Rn([be.lights,be.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};yi.physical={uniforms:Rn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const bl={r:0,b:0,g:0},Yr=new Ei,lM=new Vt;function cM(s,e,t,r,a,l,u){const d=new at(0);let h=l===!0?0:1,m,v,_=null,x=0,S=null;function E(D){let P=D.isScene===!0?D.background:null;return P&&P.isTexture&&(P=(D.backgroundBlurriness>0?t:e).get(P)),P}function T(D){let P=!1;const W=E(D);W===null?g(d,h):W&&W.isColor&&(g(W,1),P=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(D,P){const W=E(P);W&&(W.isCubeTexture||W.mapping===Wl)?(v===void 0&&(v=new Wt(new fi(1,1,1),new Ar({name:"BackgroundCubeMaterial",uniforms:no(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(O,F,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(v)),Yr.copy(P.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,W.isCubeTexture&&W.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),v.material.uniforms.envMap.value=W,v.material.uniforms.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(lM.makeRotationFromEuler(Yr)),v.material.toneMapped=wt.getTransfer(W.colorSpace)!==Pt,(_!==W||x!==W.version||S!==s.toneMapping)&&(v.material.needsUpdate=!0,_=W,x=W.version,S=s.toneMapping),v.layers.enableAll(),D.unshift(v,v.geometry,v.material,0,0,null)):W&&W.isTexture&&(m===void 0&&(m=new Wt(new oo(2,2),new Ar({name:"BackgroundMaterial",uniforms:no(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=W,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=wt.getTransfer(W.colorSpace)!==Pt,W.matrixAutoUpdate===!0&&W.updateMatrix(),m.material.uniforms.uvTransform.value.copy(W.matrix),(_!==W||x!==W.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,_=W,x=W.version,S=s.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null))}function g(D,P){D.getRGB(bl,wg(s)),r.buffers.color.setClear(bl.r,bl.g,bl.b,P,u)}function I(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),m!==void 0&&(m.geometry.dispose(),m.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(D,P=1){d.set(D),h=P,g(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,g(d,h)},render:T,addToRenderList:y,dispose:I}}function uM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,u=!1;function d(R,B,ie,Z,le){let de=!1;const ae=_(Z,ie,B);l!==ae&&(l=ae,m(l.object)),de=S(R,Z,ie,le),de&&E(R,Z,ie,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,P(R,B,ie,Z),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function h(){return s.createVertexArray()}function m(R){return s.bindVertexArray(R)}function v(R){return s.deleteVertexArray(R)}function _(R,B,ie){const Z=ie.wireframe===!0;let le=r[R.id];le===void 0&&(le={},r[R.id]=le);let de=le[B.id];de===void 0&&(de={},le[B.id]=de);let ae=de[Z];return ae===void 0&&(ae=x(h()),de[Z]=ae),ae}function x(R){const B=[],ie=[],Z=[];for(let le=0;le<t;le++)B[le]=0,ie[le]=0,Z[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ie,attributeDivisors:Z,object:R,attributes:{},index:null}}function S(R,B,ie,Z){const le=l.attributes,de=B.attributes;let ae=0;const ue=ie.getAttributes();for(const V in ue)if(ue[V].location>=0){const oe=le[V];let U=de[V];if(U===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(U=R.instanceColor)),oe===void 0||oe.attribute!==U||U&&oe.data!==U.data)return!0;ae++}return l.attributesNum!==ae||l.index!==Z}function E(R,B,ie,Z){const le={},de=B.attributes;let ae=0;const ue=ie.getAttributes();for(const V in ue)if(ue[V].location>=0){let oe=de[V];oe===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));const U={};U.attribute=oe,oe&&oe.data&&(U.data=oe.data),le[V]=U,ae++}l.attributes=le,l.attributesNum=ae,l.index=Z}function T(){const R=l.newAttributes;for(let B=0,ie=R.length;B<ie;B++)R[B]=0}function y(R){g(R,0)}function g(R,B){const ie=l.newAttributes,Z=l.enabledAttributes,le=l.attributeDivisors;ie[R]=1,Z[R]===0&&(s.enableVertexAttribArray(R),Z[R]=1),le[R]!==B&&(s.vertexAttribDivisor(R,B),le[R]=B)}function I(){const R=l.newAttributes,B=l.enabledAttributes;for(let ie=0,Z=B.length;ie<Z;ie++)B[ie]!==R[ie]&&(s.disableVertexAttribArray(ie),B[ie]=0)}function D(R,B,ie,Z,le,de,ae){ae===!0?s.vertexAttribIPointer(R,B,ie,le,de):s.vertexAttribPointer(R,B,ie,Z,le,de)}function P(R,B,ie,Z){T();const le=Z.attributes,de=ie.getAttributes(),ae=B.defaultAttributeValues;for(const ue in de){const V=de[ue];if(V.location>=0){let ce=le[ue];if(ce===void 0&&(ue==="instanceMatrix"&&R.instanceMatrix&&(ce=R.instanceMatrix),ue==="instanceColor"&&R.instanceColor&&(ce=R.instanceColor)),ce!==void 0){const oe=ce.normalized,U=ce.itemSize,re=e.get(ce);if(re===void 0)continue;const Ie=re.buffer,J=re.type,fe=re.bytesPerElement,Ee=J===s.INT||J===s.UNSIGNED_INT||ce.gpuType===Zd;if(ce.isInterleavedBufferAttribute){const xe=ce.data,Te=xe.stride,Ue=ce.offset;if(xe.isInstancedInterleavedBuffer){for(let Qe=0;Qe<V.locationSize;Qe++)g(V.location+Qe,xe.meshPerAttribute);R.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Qe=0;Qe<V.locationSize;Qe++)y(V.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let Qe=0;Qe<V.locationSize;Qe++)D(V.location+Qe,U/V.locationSize,J,oe,Te*fe,(Ue+U/V.locationSize*Qe)*fe,Ee)}else{if(ce.isInstancedBufferAttribute){for(let xe=0;xe<V.locationSize;xe++)g(V.location+xe,ce.meshPerAttribute);R.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let xe=0;xe<V.locationSize;xe++)y(V.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let xe=0;xe<V.locationSize;xe++)D(V.location+xe,U/V.locationSize,J,oe,U*fe,U/V.locationSize*xe*fe,Ee)}}else if(ae!==void 0){const oe=ae[ue];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(V.location,oe);break;case 3:s.vertexAttrib3fv(V.location,oe);break;case 4:s.vertexAttrib4fv(V.location,oe);break;default:s.vertexAttrib1fv(V.location,oe)}}}}I()}function W(){j();for(const R in r){const B=r[R];for(const ie in B){const Z=B[ie];for(const le in Z)v(Z[le].object),delete Z[le];delete B[ie]}delete r[R]}}function O(R){if(r[R.id]===void 0)return;const B=r[R.id];for(const ie in B){const Z=B[ie];for(const le in Z)v(Z[le].object),delete Z[le];delete B[ie]}delete r[R.id]}function F(R){for(const B in r){const ie=r[B];if(ie[R.id]===void 0)continue;const Z=ie[R.id];for(const le in Z)v(Z[le].object),delete Z[le];delete ie[R.id]}}function j(){b(),u=!0,l!==a&&(l=a,m(l.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:j,resetDefaultState:b,dispose:W,releaseStatesOfGeometry:O,releaseStatesOfProgram:F,initAttributes:T,enableAttribute:y,disableUnusedAttributes:I}}function dM(s,e,t){let r;function a(m){r=m}function l(m,v){s.drawArrays(r,m,v),t.update(v,r,1)}function u(m,v,_){_!==0&&(s.drawArraysInstanced(r,m,v,_),t.update(v,r,_))}function d(m,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,_);let S=0;for(let E=0;E<_;E++)S+=v[E];t.update(S,r,1)}function h(m,v,_,x){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)u(m[E],v[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,v,0,x,0,_);let E=0;for(let T=0;T<_;T++)E+=v[T]*x[T];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function fM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(F){return!(F!==hi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(F){const j=F===Qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ji&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Vi&&!j)}function h(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const v=h(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const _=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),W=E>0,O=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:P,vertexTextures:W,maxSamples:O}}function hM(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new $r,d=new ot,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const S=_.length!==0||x||r!==0||a;return a=x,r=_.length,S},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,x){t=v(_,x,0)},this.setState=function(_,x,S){const E=_.clippingPlanes,T=_.clipIntersection,y=_.clipShadows,g=s.get(_);if(!a||E===null||E.length===0||l&&!y)l?v(null):m();else{const I=l?0:r,D=I*4;let P=g.clippingState||null;h.value=P,P=v(E,x,D,S);for(let W=0;W!==D;++W)P[W]=t[W];g.clippingState=P,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=I}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,x,S,E){const T=_!==null?_.length:0;let y=null;if(T!==0){if(y=h.value,E!==!0||y===null){const g=S+T*4,I=x.matrixWorldInverse;d.getNormalMatrix(I),(y===null||y.length<g)&&(y=new Float32Array(g));for(let D=0,P=S;D!==T;++D,P+=4)u.copy(_[D]).applyMatrix4(I,d),u.normal.toArray(y,P),y[P+3]=u.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function pM(s){let e=new WeakMap;function t(u,d){return d===_d?u.mapping=Zs:d===xd&&(u.mapping=Qs),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===_d||d===xd)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new hx(h.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",a),t(m.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const js=4,Cm=[.125,.215,.35,.446,.526,.582],Jr=20,td=new Pg,Rm=new at;let nd=null,id=0,rd=0,sd=!1;const Kr=(1+Math.sqrt(5))/2,Gs=1/Kr,bm=[new q(-Kr,Gs,0),new q(Kr,Gs,0),new q(-Gs,0,Kr),new q(Gs,0,Kr),new q(0,Kr,-Gs),new q(0,Kr,Gs),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class Pm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nd,id,rd),this._renderer.xr.enabled=sd,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Qo,format:hi,colorSpace:to,depthBuffer:!1},a=Nm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mM(l)),this._blurMaterial=gM(l,e,t)}return a}_compileMaterial(e){const t=new Wt(this._lodPlanes[0],e);this._renderer.compile(t,td)}_sceneToCubeUV(e,t,r,a){const d=new Jn(90,1,t,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,x=v.toneMapping;v.getClearColor(Rm),v.toneMapping=wr,v.autoClear=!1;const S=new Wi({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),E=new Wt(new fi,S);let T=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,T=!0):(S.color.copy(Rm),T=!0);for(let g=0;g<6;g++){const I=g%3;I===0?(d.up.set(0,h[g],0),d.lookAt(m[g],0,0)):I===1?(d.up.set(0,0,h[g]),d.lookAt(0,m[g],0)):(d.up.set(0,h[g],0),d.lookAt(0,0,m[g]));const D=this._cubeSize;Pl(a,I*D,g>2?D:0,D,D),v.setRenderTarget(a),T&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=x,v.autoClear=_,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Zs||e.mapping===Qs;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lm());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Wt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Pl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,td)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=bm[(a-l-1)%bm.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new Wt(this._lodPlanes[a],m),x=m.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Jr-1),T=l/E,y=isFinite(l)?1+Math.floor(v*T):Jr;y>Jr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Jr}`);const g=[];let I=0;for(let F=0;F<Jr;++F){const j=F/T,b=Math.exp(-j*j/2);g.push(b),F===0?I+=b:F<y&&(I+=2*b)}for(let F=0;F<g.length;F++)g[F]=g[F]/I;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:D}=this;x.dTheta.value=E,x.mipInt.value=D-r;const P=this._sizeLods[a],W=3*P*(a>D-js?a-D+js:0),O=4*(this._cubeSize-P);Pl(t,W,O,3*P,2*P),h.setRenderTarget(t),h.render(_,td)}}function mM(s){const e=[],t=[],r=[];let a=s;const l=s-js+1+Cm.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let h=1/d;u>s-js?h=Cm[u-s+js-1]:u===0&&(h=0),r.push(h);const m=1/(d-2),v=-m,_=1+m,x=[v,v,_,v,_,_,v,v,_,_,v,_],S=6,E=6,T=3,y=2,g=1,I=new Float32Array(T*E*S),D=new Float32Array(y*E*S),P=new Float32Array(g*E*S);for(let O=0;O<S;O++){const F=O%3*2/3-1,j=O>2?0:-1,b=[F,j,0,F+2/3,j,0,F+2/3,j+1,0,F,j,0,F+2/3,j+1,0,F,j+1,0];I.set(b,T*E*O),D.set(x,y*E*O);const R=[O,O,O,O,O,O];P.set(R,g*E*O)}const W=new ei;W.setAttribute("position",new Mi(I,T)),W.setAttribute("uv",new Mi(D,y)),W.setAttribute("faceIndex",new Mi(P,g)),e.push(W),a>js&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Nm(s,e,t){const r=new rs(s,e,t);return r.texture.mapping=Wl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Pl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function gM(s,e,t){const r=new Float32Array(Jr),a=new q(0,1,0);return new Ar({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Lm(){return new Ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Dm(){return new Ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function vM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,m=h===_d||h===xd,v=h===Zs||h===Qs;if(m||v){let _=e.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new Pm(s)),_=m?t.fromEquirectangular(d,_):t.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&a(S)?(t===null&&(t=new Pm(s)),_=m?t.fromEquirectangular(d):t.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",l),_.texture):null}}}return d}function a(d){let h=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function _M(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Ws("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function xM(s,e,t,r){const a={},l=new WeakMap;function u(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",u),delete a[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(_,x){return a[x.id]===!0||(x.addEventListener("dispose",u),a[x.id]=!0,t.memory.geometries++),x}function h(_){const x=_.attributes;for(const S in x)e.update(x[S],s.ARRAY_BUFFER)}function m(_){const x=[],S=_.index,E=_.attributes.position;let T=0;if(S!==null){const I=S.array;T=S.version;for(let D=0,P=I.length;D<P;D+=3){const W=I[D+0],O=I[D+1],F=I[D+2];x.push(W,O,O,F,F,W)}}else if(E!==void 0){const I=E.array;T=E.version;for(let D=0,P=I.length/3-1;D<P;D+=3){const W=D+0,O=D+1,F=D+2;x.push(W,O,O,F,F,W)}}else return;const y=new(gg(x)?Eg:Mg)(x,1);y.version=T;const g=l.get(_);g&&e.remove(g),l.set(_,y)}function v(_){const x=l.get(_);if(x){const S=_.index;S!==null&&x.version<S.version&&m(_)}else m(_);return l.get(_)}return{get:d,update:h,getWireframeAttribute:v}}function yM(s,e,t){let r;function a(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function h(x,S){s.drawElements(r,S,l,x*u),t.update(S,r,1)}function m(x,S,E){E!==0&&(s.drawElementsInstanced(r,S,l,x*u,E),t.update(S,r,E))}function v(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,E);let y=0;for(let g=0;g<E;g++)y+=S[g];t.update(y,r,1)}function _(x,S,E,T){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)m(x[g]/u,S[g],T[g]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,T,0,E);let g=0;for(let I=0;I<E;I++)g+=S[I]*T[I];t.update(g,r,1)}}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function SM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function MM(s,e,t){const r=new WeakMap,a=new Xt;function l(u,d,h){const m=u.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let x=r.get(d);if(x===void 0||x.count!==_){let R=function(){j.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var S=R;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let P=0;E===!0&&(P=1),T===!0&&(P=2),y===!0&&(P=3);let W=d.attributes.position.count*P,O=1;W>e.maxTextureSize&&(O=Math.ceil(W/e.maxTextureSize),W=e.maxTextureSize);const F=new Float32Array(W*O*4*_),j=new _g(F,W,O,_);j.type=Vi,j.needsUpdate=!0;const b=P*4;for(let B=0;B<_;B++){const ie=g[B],Z=I[B],le=D[B],de=W*O*4*B;for(let ae=0;ae<ie.count;ae++){const ue=ae*b;E===!0&&(a.fromBufferAttribute(ie,ae),F[de+ue+0]=a.x,F[de+ue+1]=a.y,F[de+ue+2]=a.z,F[de+ue+3]=0),T===!0&&(a.fromBufferAttribute(Z,ae),F[de+ue+4]=a.x,F[de+ue+5]=a.y,F[de+ue+6]=a.z,F[de+ue+7]=0),y===!0&&(a.fromBufferAttribute(le,ae),F[de+ue+8]=a.x,F[de+ue+9]=a.y,F[de+ue+10]=a.z,F[de+ue+11]=le.itemSize===4?a.w:1)}}x={count:_,texture:j,size:new Tt(W,O)},r.set(d,x),d.addEventListener("dispose",R)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const T=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function EM(s,e,t,r){let a=new WeakMap;function l(h){const m=r.render.frame,v=h.geometry,_=e.get(h,v);if(a.get(_)!==m&&(e.update(_),a.set(_,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const x=h.skeleton;a.get(x)!==m&&(x.update(),a.set(x,m))}return _}function u(){a=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}const Lg=new On,Im=new Rg(1,1),Dg=new _g,Ig=new Z_,Ug=new Ag,Um=[],Fm=[],Om=new Float32Array(16),km=new Float32Array(9),Bm=new Float32Array(4);function ao(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Um[a];if(l===void 0&&(l=new Float32Array(a),Um[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Yl(s,e){let t=Fm[e];t===void 0&&(t=new Int32Array(e),Fm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function wM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function TM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function AM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function CM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function RM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;Bm.set(r),s.uniformMatrix2fv(this.addr,!1,Bm),nn(t,r)}}function bM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;km.set(r),s.uniformMatrix3fv(this.addr,!1,km),nn(t,r)}}function PM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;Om.set(r),s.uniformMatrix4fv(this.addr,!1,Om),nn(t,r)}}function NM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function LM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function DM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function IM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function UM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function FM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function OM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function kM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function BM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Im.compareFunction=mg,l=Im):l=Lg,t.setTexture2D(e||l,a)}function zM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||Ig,a)}function VM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||Ug,a)}function GM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||Dg,a)}function HM(s){switch(s){case 5126:return wM;case 35664:return TM;case 35665:return AM;case 35666:return CM;case 35674:return RM;case 35675:return bM;case 35676:return PM;case 5124:case 35670:return NM;case 35667:case 35671:return LM;case 35668:case 35672:return DM;case 35669:case 35673:return IM;case 5125:return UM;case 36294:return FM;case 36295:return OM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return GM}}function WM(s,e){s.uniform1fv(this.addr,e)}function jM(s,e){const t=ao(e,this.size,2);s.uniform2fv(this.addr,t)}function XM(s,e){const t=ao(e,this.size,3);s.uniform3fv(this.addr,t)}function YM(s,e){const t=ao(e,this.size,4);s.uniform4fv(this.addr,t)}function qM(s,e){const t=ao(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $M(s,e){const t=ao(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function KM(s,e){const t=ao(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ZM(s,e){s.uniform1iv(this.addr,e)}function QM(s,e){s.uniform2iv(this.addr,e)}function JM(s,e){s.uniform3iv(this.addr,e)}function eE(s,e){s.uniform4iv(this.addr,e)}function tE(s,e){s.uniform1uiv(this.addr,e)}function nE(s,e){s.uniform2uiv(this.addr,e)}function iE(s,e){s.uniform3uiv(this.addr,e)}function rE(s,e){s.uniform4uiv(this.addr,e)}function sE(s,e,t){const r=this.cache,a=e.length,l=Yl(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||Lg,l[u])}function oE(s,e,t){const r=this.cache,a=e.length,l=Yl(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||Ig,l[u])}function aE(s,e,t){const r=this.cache,a=e.length,l=Yl(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||Ug,l[u])}function lE(s,e,t){const r=this.cache,a=e.length,l=Yl(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||Dg,l[u])}function cE(s){switch(s){case 5126:return WM;case 35664:return jM;case 35665:return XM;case 35666:return YM;case 35674:return qM;case 35675:return $M;case 35676:return KM;case 5124:case 35670:return ZM;case 35667:case 35671:return QM;case 35668:case 35672:return JM;case 35669:case 35673:return eE;case 5125:return tE;case 36294:return nE;case 36295:return iE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return sE;case 35679:case 36299:case 36307:return oE;case 35680:case 36300:case 36308:case 36293:return aE;case 36289:case 36303:case 36311:case 36292:return lE}}class uE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=HM(t.type)}}class dE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cE(t.type)}}class fE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const od=/(\w+)(\])?(\[|\.)?/g;function zm(s,e){s.seq.push(e),s.map[e.id]=e}function hE(s,e,t){const r=s.name,a=r.length;for(od.lastIndex=0;;){const l=od.exec(r),u=od.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===a){zm(t,m===void 0?new uE(d,s,e):new dE(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new fE(d),zm(t,_)),t=_}}}class Ol{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);hE(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function Vm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const pE=37297;let mE=0;function gE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Gm=new ot;function vE(s){wt._getMatrix(Gm,wt.workingColorSpace,s);const e=`mat3( ${Gm.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(s)){case kl:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+gE(s.getShaderSource(e),u)}else return a}function _E(s,e){const t=vE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xE(s,e){let t;switch(e){case l_:t="Linear";break;case c_:t="Reinhard";break;case u_:t="Cineon";break;case ng:t="ACESFilmic";break;case f_:t="AgX";break;case h_:t="Neutral";break;case d_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nl=new q;function yE(){wt.getLuminanceCoefficients(Nl);const s=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function ME(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function EE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Xo(s){return s!==""}function Wm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wE=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(s){return s.replace(wE,AE)}const TE=new Map;function AE(s,e){let t=lt[e];if(t===void 0){const r=TE.get(e);if(r!==void 0)t=lt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return qd(t)}const CE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xm(s){return s.replace(CE,RE)}function RE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Ym(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function bE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===eg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function PE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zs:case Qs:e="ENVMAP_TYPE_CUBE";break;case Wl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function NE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function LE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case tg:e="ENVMAP_BLENDING_MULTIPLY";break;case o_:e="ENVMAP_BLENDING_MIX";break;case a_:e="ENVMAP_BLENDING_ADD";break}return e}function DE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function IE(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=bE(t),m=PE(t),v=NE(t),_=LE(t),x=DE(t),S=SE(t),E=ME(l),T=a.createProgram();let y,g,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Xo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Xo).join(`
`),g.length>0&&(g+=`
`)):(y=[Ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),g=[Ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?lt.tonemapping_pars_fragment:"",t.toneMapping!==wr?xE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,_E("linearToOutputTexel",t.outputColorSpace),yE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),u=qd(u),u=Wm(u,t),u=jm(u,t),d=qd(d),d=Wm(d,t),d=jm(d,t),u=Xm(u),d=Xm(d),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===em?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const D=I+y+u,P=I+g+d,W=Vm(a,a.VERTEX_SHADER,D),O=Vm(a,a.FRAGMENT_SHADER,P);a.attachShader(T,W),a.attachShader(T,O),t.index0AttributeName!==void 0?a.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(T,0,"position"),a.linkProgram(T);function F(B){if(s.debug.checkShaderErrors){const ie=a.getProgramInfoLog(T).trim(),Z=a.getShaderInfoLog(W).trim(),le=a.getShaderInfoLog(O).trim();let de=!0,ae=!0;if(a.getProgramParameter(T,a.LINK_STATUS)===!1)if(de=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,T,W,O);else{const ue=Hm(a,W,"vertex"),V=Hm(a,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(T,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ie+`
`+ue+`
`+V)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(Z===""||le==="")&&(ae=!1);ae&&(B.diagnostics={runnable:de,programLog:ie,vertexShader:{log:Z,prefix:y},fragmentShader:{log:le,prefix:g}})}a.deleteShader(W),a.deleteShader(O),j=new Ol(a,T),b=EE(a,T)}let j;this.getUniforms=function(){return j===void 0&&F(this),j};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(T,pE)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mE++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=W,this.fragmentShader=O,this}let UE=0;class FE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new OE(e),t.set(e,r)),r}}class OE{constructor(e){this.id=UE++,this.code=e,this.usedTimes=0}}function kE(s,e,t,r,a,l,u){const d=new yg,h=new FE,m=new Set,v=[],_=a.logarithmicDepthBuffer,x=a.vertexTextures;let S=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return m.add(b),b===0?"uv":`uv${b}`}function y(b,R,B,ie,Z){const le=ie.fog,de=Z.geometry,ae=b.isMeshStandardMaterial?ie.environment:null,ue=(b.isMeshStandardMaterial?t:e).get(b.envMap||ae),V=ue&&ue.mapping===Wl?ue.image.height:null,ce=E[b.type];b.precision!==null&&(S=a.getMaxPrecision(b.precision),S!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",S,"instead."));const oe=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,U=oe!==void 0?oe.length:0;let re=0;de.morphAttributes.position!==void 0&&(re=1),de.morphAttributes.normal!==void 0&&(re=2),de.morphAttributes.color!==void 0&&(re=3);let Ie,J,fe,Ee;if(ce){const xt=yi[ce];Ie=xt.vertexShader,J=xt.fragmentShader}else Ie=b.vertexShader,J=b.fragmentShader,h.update(b),fe=h.getVertexShaderID(b),Ee=h.getFragmentShaderID(b);const xe=s.getRenderTarget(),Te=s.state.buffers.depth.getReversed(),Ue=Z.isInstancedMesh===!0,Qe=Z.isBatchedMesh===!0,Rt=!!b.map,gt=!!b.matcap,Lt=!!ue,z=!!b.aoMap,Sn=!!b.lightMap,ht=!!b.bumpMap,ut=!!b.normalMap,Ye=!!b.displacementMap,Ct=!!b.emissiveMap,je=!!b.metalnessMap,N=!!b.roughnessMap,w=b.anisotropy>0,Q=b.clearcoat>0,me=b.dispersion>0,ve=b.iridescence>0,he=b.sheen>0,He=b.transmission>0,Ae=w&&!!b.anisotropyMap,Fe=Q&&!!b.clearcoatMap,ct=Q&&!!b.clearcoatNormalMap,Me=Q&&!!b.clearcoatRoughnessMap,Be=ve&&!!b.iridescenceMap,$e=ve&&!!b.iridescenceThicknessMap,Je=he&&!!b.sheenColorMap,ze=he&&!!b.sheenRoughnessMap,dt=!!b.specularMap,it=!!b.specularColorMap,At=!!b.specularIntensityMap,X=He&&!!b.transmissionMap,Ce=He&&!!b.thicknessMap,se=!!b.gradientMap,pe=!!b.alphaMap,Ne=b.alphaTest>0,Pe=!!b.alphaHash,rt=!!b.extensions;let It=wr;b.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(It=s.toneMapping);const Qt={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:Ie,fragmentShader:J,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:S,batching:Qe,batchingColor:Qe&&Z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&Z.instanceColor!==null,instancingMorph:Ue&&Z.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:to,alphaToCoverage:!!b.alphaToCoverage,map:Rt,matcap:gt,envMap:Lt,envMapMode:Lt&&ue.mapping,envMapCubeUVHeight:V,aoMap:z,lightMap:Sn,bumpMap:ht,normalMap:ut,displacementMap:x&&Ye,emissiveMap:Ct,normalMapObjectSpace:ut&&b.normalMapType===v_,normalMapTangentSpace:ut&&b.normalMapType===pg,metalnessMap:je,roughnessMap:N,anisotropy:w,anisotropyMap:Ae,clearcoat:Q,clearcoatMap:Fe,clearcoatNormalMap:ct,clearcoatRoughnessMap:Me,dispersion:me,iridescence:ve,iridescenceMap:Be,iridescenceThicknessMap:$e,sheen:he,sheenColorMap:Je,sheenRoughnessMap:ze,specularMap:dt,specularColorMap:it,specularIntensityMap:At,transmission:He,transmissionMap:X,thicknessMap:Ce,gradientMap:se,opaque:b.transparent===!1&&b.blending===Ys&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ne,alphaHash:Pe,combine:b.combine,mapUv:Rt&&T(b.map.channel),aoMapUv:z&&T(b.aoMap.channel),lightMapUv:Sn&&T(b.lightMap.channel),bumpMapUv:ht&&T(b.bumpMap.channel),normalMapUv:ut&&T(b.normalMap.channel),displacementMapUv:Ye&&T(b.displacementMap.channel),emissiveMapUv:Ct&&T(b.emissiveMap.channel),metalnessMapUv:je&&T(b.metalnessMap.channel),roughnessMapUv:N&&T(b.roughnessMap.channel),anisotropyMapUv:Ae&&T(b.anisotropyMap.channel),clearcoatMapUv:Fe&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:ze&&T(b.sheenRoughnessMap.channel),specularMapUv:dt&&T(b.specularMap.channel),specularColorMapUv:it&&T(b.specularColorMap.channel),specularIntensityMapUv:At&&T(b.specularIntensityMap.channel),transmissionMapUv:X&&T(b.transmissionMap.channel),thicknessMapUv:Ce&&T(b.thicknessMap.channel),alphaMapUv:pe&&T(b.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(ut||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!de.attributes.uv&&(Rt||pe),fog:!!le,useFog:b.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Te,skinning:Z.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:re,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:Rt&&b.map.isVideoTexture===!0&&wt.getTransfer(b.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ct&&b.emissiveMap.isVideoTexture===!0&&wt.getTransfer(b.emissiveMap.colorSpace)===Pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zi,flipSided:b.side===Fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:rt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&b.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qt.vertexUv1s=m.has(1),Qt.vertexUv2s=m.has(2),Qt.vertexUv3s=m.has(3),m.clear(),Qt}function g(b){const R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(const B in b.defines)R.push(B),R.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(I(R,b),D(R,b),R.push(s.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function I(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapCubeUVHeight),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.morphAttributeCount),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function D(b,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),b.push(d.mask)}function P(b){const R=E[b.type];let B;if(R){const ie=yi[R];B=cx.clone(ie.uniforms)}else B=b.uniforms;return B}function W(b,R){let B;for(let ie=0,Z=v.length;ie<Z;ie++){const le=v[ie];if(le.cacheKey===R){B=le,++B.usedTimes;break}}return B===void 0&&(B=new IE(s,R,b,l),v.push(B)),B}function O(b){if(--b.usedTimes===0){const R=v.indexOf(b);v[R]=v[v.length-1],v.pop(),b.destroy()}}function F(b){h.remove(b)}function j(){h.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:P,acquireProgram:W,releaseProgram:O,releaseShaderCache:F,programs:v,dispose:j}}function BE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function zE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $m(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(_,x,S,E,T,y){let g=s[e];return g===void 0?(g={id:_.id,object:_,geometry:x,material:S,groupOrder:E,renderOrder:_.renderOrder,z:T,group:y},s[e]=g):(g.id=_.id,g.object=_,g.geometry=x,g.material=S,g.groupOrder=E,g.renderOrder=_.renderOrder,g.z=T,g.group=y),e++,g}function d(_,x,S,E,T,y){const g=u(_,x,S,E,T,y);S.transmission>0?r.push(g):S.transparent===!0?a.push(g):t.push(g)}function h(_,x,S,E,T,y){const g=u(_,x,S,E,T,y);S.transmission>0?r.unshift(g):S.transparent===!0?a.unshift(g):t.unshift(g)}function m(_,x){t.length>1&&t.sort(_||zE),r.length>1&&r.sort(x||qm),a.length>1&&a.sort(x||qm)}function v(){for(let _=e,x=s.length;_<x;_++){const S=s[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:h,finish:v,sort:m}}function VE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new $m,s.set(r,[u])):a>=l.length?(u=new $m,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function GE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new at};break;case"SpotLight":t={position:new q,direction:new q,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function HE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let WE=0;function jE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function XE(s){const e=new GE,t=HE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new q);const a=new q,l=new Vt,u=new Vt;function d(m){let v=0,_=0,x=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let S=0,E=0,T=0,y=0,g=0,I=0,D=0,P=0,W=0,O=0,F=0;m.sort(jE);for(let b=0,R=m.length;b<R;b++){const B=m[b],ie=B.color,Z=B.intensity,le=B.distance,de=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=ie.r*Z,_+=ie.g*Z,x+=ie.b*Z;else if(B.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(B.sh.coefficients[ae],Z);F++}else if(B.isDirectionalLight){const ae=e.get(B);if(ae.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ue=B.shadow,V=t.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=de,r.directionalShadowMatrix[S]=B.shadow.matrix,I++}r.directional[S]=ae,S++}else if(B.isSpotLight){const ae=e.get(B);ae.position.setFromMatrixPosition(B.matrixWorld),ae.color.copy(ie).multiplyScalar(Z),ae.distance=le,ae.coneCos=Math.cos(B.angle),ae.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ae.decay=B.decay,r.spot[T]=ae;const ue=B.shadow;if(B.map&&(r.spotLightMap[W]=B.map,W++,ue.updateMatrices(B),B.castShadow&&O++),r.spotLightMatrix[T]=ue.matrix,B.castShadow){const V=t.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.spotShadow[T]=V,r.spotShadowMap[T]=de,P++}T++}else if(B.isRectAreaLight){const ae=e.get(B);ae.color.copy(ie).multiplyScalar(Z),ae.halfWidth.set(B.width*.5,0,0),ae.halfHeight.set(0,B.height*.5,0),r.rectArea[y]=ae,y++}else if(B.isPointLight){const ae=e.get(B);if(ae.color.copy(B.color).multiplyScalar(B.intensity),ae.distance=B.distance,ae.decay=B.decay,B.castShadow){const ue=B.shadow,V=t.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,V.shadowCameraNear=ue.camera.near,V.shadowCameraFar=ue.camera.far,r.pointShadow[E]=V,r.pointShadowMap[E]=de,r.pointShadowMatrix[E]=B.shadow.matrix,D++}r.point[E]=ae,E++}else if(B.isHemisphereLight){const ae=e.get(B);ae.skyColor.copy(B.color).multiplyScalar(Z),ae.groundColor.copy(B.groundColor).multiplyScalar(Z),r.hemi[g]=ae,g++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=be.LTC_FLOAT_1,r.rectAreaLTC2=be.LTC_FLOAT_2):(r.rectAreaLTC1=be.LTC_HALF_1,r.rectAreaLTC2=be.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=x;const j=r.hash;(j.directionalLength!==S||j.pointLength!==E||j.spotLength!==T||j.rectAreaLength!==y||j.hemiLength!==g||j.numDirectionalShadows!==I||j.numPointShadows!==D||j.numSpotShadows!==P||j.numSpotMaps!==W||j.numLightProbes!==F)&&(r.directional.length=S,r.spot.length=T,r.rectArea.length=y,r.point.length=E,r.hemi.length=g,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=P+W-O,r.spotLightMap.length=W,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=F,j.directionalLength=S,j.pointLength=E,j.spotLength=T,j.rectAreaLength=y,j.hemiLength=g,j.numDirectionalShadows=I,j.numPointShadows=D,j.numSpotShadows=P,j.numSpotMaps=W,j.numLightProbes=F,r.version=WE++)}function h(m,v){let _=0,x=0,S=0,E=0,T=0;const y=v.matrixWorldInverse;for(let g=0,I=m.length;g<I;g++){const D=m[g];if(D.isDirectionalLight){const P=r.directional[_];P.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(y),_++}else if(D.isSpotLight){const P=r.spot[S];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(y),S++}else if(D.isRectAreaLight){const P=r.rectArea[E];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),u.identity(),l.copy(D.matrixWorld),l.premultiply(y),u.extractRotation(l),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),E++}else if(D.isPointLight){const P=r.point[x];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),x++}else if(D.isHemisphereLight){const P=r.hemi[T];P.direction.setFromMatrixPosition(D.matrixWorld),P.direction.transformDirection(y),T++}}}return{setup:d,setupView:h,state:r}}function Km(s){const e=new XE(s),t=[],r=[];function a(v){m.camera=v,t.length=0,r.length=0}function l(v){t.push(v)}function u(v){r.push(v)}function d(){e.setup(t)}function h(v){e.setupView(t,v)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function YE(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new Km(s),e.set(a,[d])):l>=u.length?(d=new Km(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const qE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$E=`uniform sampler2D shadow_pass;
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
}`;function KE(s,e,t){let r=new of;const a=new Tt,l=new Tt,u=new Xt,d=new yx({depthPacking:g_}),h=new Sx,m={},v=t.maxTextureSize,_={[Tr]:Fn,[Fn]:Tr,[zi]:zi},x=new Ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:qE,fragmentShader:$E}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new ei;E.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Wt(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eg;let g=this.type;this.render=function(O,F,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;const b=s.getRenderTarget(),R=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(Er),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const Z=g!==Bi&&this.type===Bi,le=g===Bi&&this.type!==Bi;for(let de=0,ae=O.length;de<ae;de++){const ue=O[de],V=ue.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ce=V.getFrameExtents();if(a.multiply(ce),l.copy(V.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(l.x=Math.floor(v/ce.x),a.x=l.x*ce.x,V.mapSize.x=l.x),a.y>v&&(l.y=Math.floor(v/ce.y),a.y=l.y*ce.y,V.mapSize.y=l.y)),V.map===null||Z===!0||le===!0){const U=this.type!==Bi?{minFilter:pi,magFilter:pi}:{};V.map!==null&&V.map.dispose(),V.map=new rs(a.x,a.y,U),V.map.texture.name=ue.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const oe=V.getViewportCount();for(let U=0;U<oe;U++){const re=V.getViewport(U);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),ie.viewport(u),V.updateMatrices(ue,U),r=V.getFrustum(),P(F,j,V.camera,ue,this.type)}V.isPointLightShadow!==!0&&this.type===Bi&&I(V,j),V.needsUpdate=!1}g=this.type,y.needsUpdate=!1,s.setRenderTarget(b,R,B)};function I(O,F){const j=e.update(T);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,S.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new rs(a.x,a.y)),x.uniforms.shadow_pass.value=O.map.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(F,null,j,x,T,null),S.uniforms.shadow_pass.value=O.mapPass.texture,S.uniforms.resolution.value=O.mapSize,S.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(F,null,j,S,T,null)}function D(O,F,j,b){let R=null;const B=j.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(B!==void 0)R=B;else if(R=j.isPointLight===!0?h:d,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const ie=R.uuid,Z=F.uuid;let le=m[ie];le===void 0&&(le={},m[ie]=le);let de=le[Z];de===void 0&&(de=R.clone(),le[Z]=de,F.addEventListener("dispose",W)),R=de}if(R.visible=F.visible,R.wireframe=F.wireframe,b===Bi?R.side=F.shadowSide!==null?F.shadowSide:F.side:R.side=F.shadowSide!==null?F.shadowSide:_[F.side],R.alphaMap=F.alphaMap,R.alphaTest=F.alphaTest,R.map=F.map,R.clipShadows=F.clipShadows,R.clippingPlanes=F.clippingPlanes,R.clipIntersection=F.clipIntersection,R.displacementMap=F.displacementMap,R.displacementScale=F.displacementScale,R.displacementBias=F.displacementBias,R.wireframeLinewidth=F.wireframeLinewidth,R.linewidth=F.linewidth,j.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ie=s.properties.get(R);ie.light=j}return R}function P(O,F,j,b,R){if(O.visible===!1)return;if(O.layers.test(F.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&R===Bi)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,O.matrixWorld);const Z=e.update(O),le=O.material;if(Array.isArray(le)){const de=Z.groups;for(let ae=0,ue=de.length;ae<ue;ae++){const V=de[ae],ce=le[V.materialIndex];if(ce&&ce.visible){const oe=D(O,ce,b,R);O.onBeforeShadow(s,O,F,j,Z,oe,V),s.renderBufferDirect(j,null,Z,oe,O,V),O.onAfterShadow(s,O,F,j,Z,oe,V)}}}else if(le.visible){const de=D(O,le,b,R);O.onBeforeShadow(s,O,F,j,Z,de,null),s.renderBufferDirect(j,null,Z,de,O,null),O.onAfterShadow(s,O,F,j,Z,de,null)}}const ie=O.children;for(let Z=0,le=ie.length;Z<le;Z++)P(ie[Z],F,j,b,R)}function W(O){O.target.removeEventListener("dispose",W);for(const j in m){const b=m[j],R=O.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}const ZE={[dd]:fd,[hd]:gd,[pd]:vd,[Ks]:md,[fd]:dd,[gd]:hd,[vd]:pd,[md]:Ks};function QE(s,e){function t(){let X=!1;const Ce=new Xt;let se=null;const pe=new Xt(0,0,0,0);return{setMask:function(Ne){se!==Ne&&!X&&(s.colorMask(Ne,Ne,Ne,Ne),se=Ne)},setLocked:function(Ne){X=Ne},setClear:function(Ne,Pe,rt,It,Qt){Qt===!0&&(Ne*=It,Pe*=It,rt*=It),Ce.set(Ne,Pe,rt,It),pe.equals(Ce)===!1&&(s.clearColor(Ne,Pe,rt,It),pe.copy(Ce))},reset:function(){X=!1,se=null,pe.set(-1,0,0,0)}}}function r(){let X=!1,Ce=!1,se=null,pe=null,Ne=null;return{setReversed:function(Pe){if(Ce!==Pe){const rt=e.get("EXT_clip_control");Ce?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);const It=Ne;Ne=null,this.setClear(It)}Ce=Pe},getReversed:function(){return Ce},setTest:function(Pe){Pe?xe(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(Pe){se!==Pe&&!X&&(s.depthMask(Pe),se=Pe)},setFunc:function(Pe){if(Ce&&(Pe=ZE[Pe]),pe!==Pe){switch(Pe){case dd:s.depthFunc(s.NEVER);break;case fd:s.depthFunc(s.ALWAYS);break;case hd:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case pd:s.depthFunc(s.EQUAL);break;case md:s.depthFunc(s.GEQUAL);break;case gd:s.depthFunc(s.GREATER);break;case vd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Pe}},setLocked:function(Pe){X=Pe},setClear:function(Pe){Ne!==Pe&&(Ce&&(Pe=1-Pe),s.clearDepth(Pe),Ne=Pe)},reset:function(){X=!1,se=null,pe=null,Ne=null,Ce=!1}}}function a(){let X=!1,Ce=null,se=null,pe=null,Ne=null,Pe=null,rt=null,It=null,Qt=null;return{setTest:function(xt){X||(xt?xe(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(xt){Ce!==xt&&!X&&(s.stencilMask(xt),Ce=xt)},setFunc:function(xt,bn,Mn){(se!==xt||pe!==bn||Ne!==Mn)&&(s.stencilFunc(xt,bn,Mn),se=xt,pe=bn,Ne=Mn)},setOp:function(xt,bn,Mn){(Pe!==xt||rt!==bn||It!==Mn)&&(s.stencilOp(xt,bn,Mn),Pe=xt,rt=bn,It=Mn)},setLocked:function(xt){X=xt},setClear:function(xt){Qt!==xt&&(s.clearStencil(xt),Qt=xt)},reset:function(){X=!1,Ce=null,se=null,pe=null,Ne=null,Pe=null,rt=null,It=null,Qt=null}}}const l=new t,u=new r,d=new a,h=new WeakMap,m=new WeakMap;let v={},_={},x=new WeakMap,S=[],E=null,T=!1,y=null,g=null,I=null,D=null,P=null,W=null,O=null,F=new at(0,0,0),j=0,b=!1,R=null,B=null,ie=null,Z=null,le=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,ue=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(V)[1]),ae=ue>=1):V.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ae=ue>=2);let ce=null,oe={};const U=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),Ie=new Xt().fromArray(U),J=new Xt().fromArray(re);function fe(X,Ce,se,pe){const Ne=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(X,Pe),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<se;rt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(Ce+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return Pe}const Ee={};Ee[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),xe(s.DEPTH_TEST),u.setFunc(Ks),ht(!1),ut(qp),xe(s.CULL_FACE),z(Er);function xe(X){v[X]!==!0&&(s.enable(X),v[X]=!0)}function Te(X){v[X]!==!1&&(s.disable(X),v[X]=!1)}function Ue(X,Ce){return _[X]!==Ce?(s.bindFramebuffer(X,Ce),_[X]=Ce,X===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Ce),X===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Qe(X,Ce){let se=S,pe=!1;if(X){se=x.get(Ce),se===void 0&&(se=[],x.set(Ce,se));const Ne=X.textures;if(se.length!==Ne.length||se[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,rt=Ne.length;Pe<rt;Pe++)se[Pe]=s.COLOR_ATTACHMENT0+Pe;se.length=Ne.length,pe=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,pe=!0);pe&&s.drawBuffers(se)}function Rt(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const gt={[Qr]:s.FUNC_ADD,[Hv]:s.FUNC_SUBTRACT,[Wv]:s.FUNC_REVERSE_SUBTRACT};gt[jv]=s.MIN,gt[Xv]=s.MAX;const Lt={[Yv]:s.ZERO,[qv]:s.ONE,[$v]:s.SRC_COLOR,[cd]:s.SRC_ALPHA,[t_]:s.SRC_ALPHA_SATURATE,[Jv]:s.DST_COLOR,[Zv]:s.DST_ALPHA,[Kv]:s.ONE_MINUS_SRC_COLOR,[ud]:s.ONE_MINUS_SRC_ALPHA,[e_]:s.ONE_MINUS_DST_COLOR,[Qv]:s.ONE_MINUS_DST_ALPHA,[n_]:s.CONSTANT_COLOR,[i_]:s.ONE_MINUS_CONSTANT_COLOR,[r_]:s.CONSTANT_ALPHA,[s_]:s.ONE_MINUS_CONSTANT_ALPHA};function z(X,Ce,se,pe,Ne,Pe,rt,It,Qt,xt){if(X===Er){T===!0&&(Te(s.BLEND),T=!1);return}if(T===!1&&(xe(s.BLEND),T=!0),X!==Gv){if(X!==y||xt!==b){if((g!==Qr||P!==Qr)&&(s.blendEquation(s.FUNC_ADD),g=Qr,P=Qr),xt)switch(X){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $p:s.blendFunc(s.ONE,s.ONE);break;case Kp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $p:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Kp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}I=null,D=null,W=null,O=null,F.set(0,0,0),j=0,y=X,b=xt}return}Ne=Ne||Ce,Pe=Pe||se,rt=rt||pe,(Ce!==g||Ne!==P)&&(s.blendEquationSeparate(gt[Ce],gt[Ne]),g=Ce,P=Ne),(se!==I||pe!==D||Pe!==W||rt!==O)&&(s.blendFuncSeparate(Lt[se],Lt[pe],Lt[Pe],Lt[rt]),I=se,D=pe,W=Pe,O=rt),(It.equals(F)===!1||Qt!==j)&&(s.blendColor(It.r,It.g,It.b,Qt),F.copy(It),j=Qt),y=X,b=!1}function Sn(X,Ce){X.side===zi?Te(s.CULL_FACE):xe(s.CULL_FACE);let se=X.side===Fn;Ce&&(se=!se),ht(se),X.blending===Ys&&X.transparent===!1?z(Er):z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),l.setMask(X.colorWrite);const pe=X.stencilWrite;d.setTest(pe),pe&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ct(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(X){R!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),R=X)}function ut(X){X!==Bv?(xe(s.CULL_FACE),X!==B&&(X===qp?s.cullFace(s.BACK):X===zv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),B=X}function Ye(X){X!==ie&&(ae&&s.lineWidth(X),ie=X)}function Ct(X,Ce,se){X?(xe(s.POLYGON_OFFSET_FILL),(Z!==Ce||le!==se)&&(s.polygonOffset(Ce,se),Z=Ce,le=se)):Te(s.POLYGON_OFFSET_FILL)}function je(X){X?xe(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function N(X){X===void 0&&(X=s.TEXTURE0+de-1),ce!==X&&(s.activeTexture(X),ce=X)}function w(X,Ce,se){se===void 0&&(ce===null?se=s.TEXTURE0+de-1:se=ce);let pe=oe[se];pe===void 0&&(pe={type:void 0,texture:void 0},oe[se]=pe),(pe.type!==X||pe.texture!==Ce)&&(ce!==se&&(s.activeTexture(se),ce=se),s.bindTexture(X,Ce||Ee[X]),pe.type=X,pe.texture=Ce)}function Q(){const X=oe[ce];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function He(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $e(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(X){Ie.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Ie.copy(X))}function ze(X){J.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function dt(X,Ce){let se=m.get(Ce);se===void 0&&(se=new WeakMap,m.set(Ce,se));let pe=se.get(X);pe===void 0&&(pe=s.getUniformBlockIndex(Ce,X.name),se.set(X,pe))}function it(X,Ce){const pe=m.get(Ce).get(X);h.get(Ce)!==pe&&(s.uniformBlockBinding(Ce,pe,X.__bindingPointIndex),h.set(Ce,pe))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},ce=null,oe={},_={},x=new WeakMap,S=[],E=null,T=!1,y=null,g=null,I=null,D=null,P=null,W=null,O=null,F=new at(0,0,0),j=0,b=!1,R=null,B=null,ie=null,Z=null,le=null,Ie.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:xe,disable:Te,bindFramebuffer:Ue,drawBuffers:Qe,useProgram:Rt,setBlending:z,setMaterial:Sn,setFlipSided:ht,setCullFace:ut,setLineWidth:Ye,setPolygonOffset:Ct,setScissorTest:je,activeTexture:N,bindTexture:w,unbindTexture:Q,compressedTexImage2D:me,compressedTexImage3D:ve,texImage2D:Be,texImage3D:$e,updateUBOMapping:dt,uniformBlockBinding:it,texStorage2D:ct,texStorage3D:Me,texSubImage2D:he,texSubImage3D:He,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Fe,scissor:Je,viewport:ze,reset:At}}function JE(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Tt,v=new WeakMap;let _;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,w){return S?new OffscreenCanvas(N,w):zl("canvas")}function T(N,w,Q){let me=1;const ve=je(N);if((ve.width>Q||ve.height>Q)&&(me=Q/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const he=Math.floor(me*ve.width),He=Math.floor(me*ve.height);_===void 0&&(_=E(he,He));const Ae=w?E(he,He):_;return Ae.width=he,Ae.height=He,Ae.getContext("2d").drawImage(N,0,0,he,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+he+"x"+He+")."),Ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),N;return N}function y(N){return N.generateMipmaps}function g(N){s.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(N,w,Q,me,ve=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let he=w;if(w===s.RED&&(Q===s.FLOAT&&(he=s.R32F),Q===s.HALF_FLOAT&&(he=s.R16F),Q===s.UNSIGNED_BYTE&&(he=s.R8)),w===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.R8UI),Q===s.UNSIGNED_SHORT&&(he=s.R16UI),Q===s.UNSIGNED_INT&&(he=s.R32UI),Q===s.BYTE&&(he=s.R8I),Q===s.SHORT&&(he=s.R16I),Q===s.INT&&(he=s.R32I)),w===s.RG&&(Q===s.FLOAT&&(he=s.RG32F),Q===s.HALF_FLOAT&&(he=s.RG16F),Q===s.UNSIGNED_BYTE&&(he=s.RG8)),w===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RG8UI),Q===s.UNSIGNED_SHORT&&(he=s.RG16UI),Q===s.UNSIGNED_INT&&(he=s.RG32UI),Q===s.BYTE&&(he=s.RG8I),Q===s.SHORT&&(he=s.RG16I),Q===s.INT&&(he=s.RG32I)),w===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(he=s.RGB16UI),Q===s.UNSIGNED_INT&&(he=s.RGB32UI),Q===s.BYTE&&(he=s.RGB8I),Q===s.SHORT&&(he=s.RGB16I),Q===s.INT&&(he=s.RGB32I)),w===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),Q===s.UNSIGNED_INT&&(he=s.RGBA32UI),Q===s.BYTE&&(he=s.RGBA8I),Q===s.SHORT&&(he=s.RGBA16I),Q===s.INT&&(he=s.RGBA32I)),w===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),w===s.RGBA){const He=ve?kl:wt.getTransfer(me);Q===s.FLOAT&&(he=s.RGBA32F),Q===s.HALF_FLOAT&&(he=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(he=He===Pt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function P(N,w){let Q;return N?w===null||w===is||w===Js?Q=s.DEPTH24_STENCIL8:w===Vi?Q=s.DEPTH32F_STENCIL8:w===Ko&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===is||w===Js?Q=s.DEPTH_COMPONENT24:w===Vi?Q=s.DEPTH_COMPONENT32F:w===Ko&&(Q=s.DEPTH_COMPONENT16),Q}function W(N,w){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==pi&&N.minFilter!==Si?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function O(N){const w=N.target;w.removeEventListener("dispose",O),j(w),w.isVideoTexture&&v.delete(w)}function F(N){const w=N.target;w.removeEventListener("dispose",F),R(w)}function j(N){const w=r.get(N);if(w.__webglInit===void 0)return;const Q=N.source,me=x.get(Q);if(me){const ve=me[w.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&b(N),Object.keys(me).length===0&&x.delete(Q)}r.remove(N)}function b(N){const w=r.get(N);s.deleteTexture(w.__webglTexture);const Q=N.source,me=x.get(Q);delete me[w.__cacheKey],u.memory.textures--}function R(N){const w=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let ve=0;ve<w.__webglFramebuffer[me].length;ve++)s.deleteFramebuffer(w.__webglFramebuffer[me][ve]);else s.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)s.deleteFramebuffer(w.__webglFramebuffer[me]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Q=N.textures;for(let me=0,ve=Q.length;me<ve;me++){const he=r.get(Q[me]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),u.memory.textures--),r.remove(Q[me])}r.remove(N)}let B=0;function ie(){B=0}function Z(){const N=B;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),B+=1,N}function le(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function de(N,w){const Q=r.get(N);if(N.isVideoTexture&&Ye(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const me=N.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,N,w);return}}t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+w)}function ae(N,w){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){J(Q,N,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+w)}function ue(N,w){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){J(Q,N,w);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+w)}function V(N,w){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){fe(Q,N,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+w)}const ce={[yd]:s.REPEAT,[es]:s.CLAMP_TO_EDGE,[Sd]:s.MIRRORED_REPEAT},oe={[pi]:s.NEAREST,[p_]:s.NEAREST_MIPMAP_NEAREST,[cl]:s.NEAREST_MIPMAP_LINEAR,[Si]:s.LINEAR,[Lu]:s.LINEAR_MIPMAP_NEAREST,[ts]:s.LINEAR_MIPMAP_LINEAR},U={[__]:s.NEVER,[w_]:s.ALWAYS,[x_]:s.LESS,[mg]:s.LEQUAL,[y_]:s.EQUAL,[E_]:s.GEQUAL,[S_]:s.GREATER,[M_]:s.NOTEQUAL};function re(N,w){if(w.type===Vi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Si||w.magFilter===Lu||w.magFilter===cl||w.magFilter===ts||w.minFilter===Si||w.minFilter===Lu||w.minFilter===cl||w.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ce[w.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ce[w.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ce[w.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,oe[w.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,oe[w.minFilter]),w.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,U[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pi||w.minFilter!==cl&&w.minFilter!==ts||w.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(N,w){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",O));const me=w.source;let ve=x.get(me);ve===void 0&&(ve={},x.set(me,ve));const he=le(w);if(he!==N.__cacheKey){ve[he]===void 0&&(ve[he]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),ve[he].usedTimes++;const He=ve[N.__cacheKey];He!==void 0&&(ve[N.__cacheKey].usedTimes--,He.usedTimes===0&&b(w)),N.__cacheKey=he,N.__webglTexture=ve[he].texture}return Q}function J(N,w,Q){let me=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=s.TEXTURE_3D);const ve=Ie(N,w),he=w.source;t.bindTexture(me,N.__webglTexture,s.TEXTURE0+Q);const He=r.get(he);if(he.version!==He.__version||ve===!0){t.activeTexture(s.TEXTURE0+Q);const Ae=wt.getPrimaries(wt.workingColorSpace),Fe=w.colorSpace===Sr?null:wt.getPrimaries(w.colorSpace),ct=w.colorSpace===Sr||Ae===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Me=T(w.image,!1,a.maxTextureSize);Me=Ct(w,Me);const Be=l.convert(w.format,w.colorSpace),$e=l.convert(w.type);let Je=D(w.internalFormat,Be,$e,w.colorSpace,w.isVideoTexture);re(me,w);let ze;const dt=w.mipmaps,it=w.isVideoTexture!==!0,At=He.__version===void 0||ve===!0,X=he.dataReady,Ce=W(w,Me);if(w.isDepthTexture)Je=P(w.format===eo,w.type),At&&(it?t.texStorage2D(s.TEXTURE_2D,1,Je,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,Je,Me.width,Me.height,0,Be,$e,null));else if(w.isDataTexture)if(dt.length>0){it&&At&&t.texStorage2D(s.TEXTURE_2D,Ce,Je,dt[0].width,dt[0].height);for(let se=0,pe=dt.length;se<pe;se++)ze=dt[se],it?X&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ze.width,ze.height,Be,$e,ze.data):t.texImage2D(s.TEXTURE_2D,se,Je,ze.width,ze.height,0,Be,$e,ze.data);w.generateMipmaps=!1}else it?(At&&t.texStorage2D(s.TEXTURE_2D,Ce,Je,Me.width,Me.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,Be,$e,Me.data)):t.texImage2D(s.TEXTURE_2D,0,Je,Me.width,Me.height,0,Be,$e,Me.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){it&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Je,dt[0].width,dt[0].height,Me.depth);for(let se=0,pe=dt.length;se<pe;se++)if(ze=dt[se],w.format!==hi)if(Be!==null)if(it){if(X)if(w.layerUpdates.size>0){const Ne=Am(ze.width,ze.height,w.format,w.type);for(const Pe of w.layerUpdates){const rt=ze.data.subarray(Pe*Ne/ze.data.BYTES_PER_ELEMENT,(Pe+1)*Ne/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,Pe,ze.width,ze.height,1,Be,rt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,ze.width,ze.height,Me.depth,Be,ze.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,Je,ze.width,ze.height,Me.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,ze.width,ze.height,Me.depth,Be,$e,ze.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,Je,ze.width,ze.height,Me.depth,0,Be,$e,ze.data)}else{it&&At&&t.texStorage2D(s.TEXTURE_2D,Ce,Je,dt[0].width,dt[0].height);for(let se=0,pe=dt.length;se<pe;se++)ze=dt[se],w.format!==hi?Be!==null?it?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,ze.width,ze.height,Be,ze.data):t.compressedTexImage2D(s.TEXTURE_2D,se,Je,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?X&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ze.width,ze.height,Be,$e,ze.data):t.texImage2D(s.TEXTURE_2D,se,Je,ze.width,ze.height,0,Be,$e,ze.data)}else if(w.isDataArrayTexture)if(it){if(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Je,Me.width,Me.height,Me.depth),X)if(w.layerUpdates.size>0){const se=Am(Me.width,Me.height,w.format,w.type);for(const pe of w.layerUpdates){const Ne=Me.data.subarray(pe*se/Me.data.BYTES_PER_ELEMENT,(pe+1)*se/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Me.width,Me.height,1,Be,$e,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Be,$e,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Je,Me.width,Me.height,Me.depth,0,Be,$e,Me.data);else if(w.isData3DTexture)it?(At&&t.texStorage3D(s.TEXTURE_3D,Ce,Je,Me.width,Me.height,Me.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Be,$e,Me.data)):t.texImage3D(s.TEXTURE_3D,0,Je,Me.width,Me.height,Me.depth,0,Be,$e,Me.data);else if(w.isFramebufferTexture){if(At)if(it)t.texStorage2D(s.TEXTURE_2D,Ce,Je,Me.width,Me.height);else{let se=Me.width,pe=Me.height;for(let Ne=0;Ne<Ce;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,Je,se,pe,0,Be,$e,null),se>>=1,pe>>=1}}else if(dt.length>0){if(it&&At){const se=je(dt[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Je,se.width,se.height)}for(let se=0,pe=dt.length;se<pe;se++)ze=dt[se],it?X&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Be,$e,ze):t.texImage2D(s.TEXTURE_2D,se,Je,Be,$e,ze);w.generateMipmaps=!1}else if(it){if(At){const se=je(Me);t.texStorage2D(s.TEXTURE_2D,Ce,Je,se.width,se.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,$e,Me)}else t.texImage2D(s.TEXTURE_2D,0,Je,Be,$e,Me);y(w)&&g(me),He.__version=he.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function fe(N,w,Q){if(w.image.length!==6)return;const me=Ie(N,w),ve=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Q);const he=r.get(ve);if(ve.version!==he.__version||me===!0){t.activeTexture(s.TEXTURE0+Q);const He=wt.getPrimaries(wt.workingColorSpace),Ae=w.colorSpace===Sr?null:wt.getPrimaries(w.colorSpace),Fe=w.colorSpace===Sr||He===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ct=w.isCompressedTexture||w.image[0].isCompressedTexture,Me=w.image[0]&&w.image[0].isDataTexture,Be=[];for(let pe=0;pe<6;pe++)!ct&&!Me?Be[pe]=T(w.image[pe],!0,a.maxCubemapSize):Be[pe]=Me?w.image[pe].image:w.image[pe],Be[pe]=Ct(w,Be[pe]);const $e=Be[0],Je=l.convert(w.format,w.colorSpace),ze=l.convert(w.type),dt=D(w.internalFormat,Je,ze,w.colorSpace),it=w.isVideoTexture!==!0,At=he.__version===void 0||me===!0,X=ve.dataReady;let Ce=W(w,$e);re(s.TEXTURE_CUBE_MAP,w);let se;if(ct){it&&At&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,$e.width,$e.height);for(let pe=0;pe<6;pe++){se=Be[pe].mipmaps;for(let Ne=0;Ne<se.length;Ne++){const Pe=se[Ne];w.format!==hi?Je!==null?it?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,Pe.width,Pe.height,Je,Pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,dt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,Pe.width,Pe.height,Je,ze,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,dt,Pe.width,Pe.height,0,Je,ze,Pe.data)}}}else{if(se=w.mipmaps,it&&At){se.length>0&&Ce++;const pe=je(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){it?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be[pe].width,Be[pe].height,Je,ze,Be[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,Be[pe].width,Be[pe].height,0,Je,ze,Be[pe].data);for(let Ne=0;Ne<se.length;Ne++){const rt=se[Ne].image[pe].image;it?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,rt.width,rt.height,Je,ze,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,dt,rt.width,rt.height,0,Je,ze,rt.data)}}else{it?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Je,ze,Be[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,Je,ze,Be[pe]);for(let Ne=0;Ne<se.length;Ne++){const Pe=se[Ne];it?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,Je,ze,Pe.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,dt,Je,ze,Pe.image[pe])}}}y(w)&&g(s.TEXTURE_CUBE_MAP),he.__version=ve.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ee(N,w,Q,me,ve,he){const He=l.convert(Q.format,Q.colorSpace),Ae=l.convert(Q.type),Fe=D(Q.internalFormat,He,Ae,Q.colorSpace),ct=r.get(w),Me=r.get(Q);if(Me.__renderTarget=w,!ct.__hasExternalTextures){const Be=Math.max(1,w.width>>he),$e=Math.max(1,w.height>>he);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,he,Fe,Be,$e,w.depth,0,He,Ae,null):t.texImage2D(ve,he,Fe,Be,$e,0,He,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),ut(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ve,Me.__webglTexture,0,ht(w)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,ve,Me.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(N,w,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,N),w.depthBuffer){const me=w.depthTexture,ve=me&&me.isDepthTexture?me.type:null,he=P(w.stencilBuffer,ve),He=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=ht(w);ut(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,he,w.width,w.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,he,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,he,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,N)}else{const me=w.textures;for(let ve=0;ve<me.length;ve++){const he=me[ve],He=l.convert(he.format,he.colorSpace),Ae=l.convert(he.type),Fe=D(he.internalFormat,He,Ae,he.colorSpace),ct=ht(w);Q&&ut(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Fe,w.width,w.height):ut(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Fe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(w.depthTexture);me.__renderTarget=w,(!me.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),de(w.depthTexture,0);const ve=me.__webglTexture,he=ht(w);if(w.depthTexture.format===qs)ut(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(w.depthTexture.format===eo)ut(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Ue(N){const w=r.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const me=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){const ve=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),w.__depthDisposeCallback=ve}w.__boundDepthTexture=me}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Te(w.__webglFramebuffer,N)}else if(Q){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=s.createRenderbuffer(),xe(w.__webglDepthbuffer[me],N,!1);else{const ve=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,he)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),xe(w.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(N,w,Q){const me=r.get(N);w!==void 0&&Ee(me.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Ue(N)}function Rt(N){const w=N.texture,Q=r.get(N),me=r.get(w);N.addEventListener("dispose",F);const ve=N.textures,he=N.isWebGLCubeRenderTarget===!0,He=ve.length>1;if(He||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=w.version,u.memory.textures++),he){Q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[Ae]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)Q.__webglFramebuffer[Ae][Fe]=s.createFramebuffer()}else Q.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)Q.__webglFramebuffer[Ae]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(He)for(let Ae=0,Fe=ve.length;Ae<Fe;Ae++){const ct=r.get(ve[Ae]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),u.memory.textures++)}if(N.samples>0&&ut(N)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ve.length;Ae++){const Fe=ve[Ae];Q.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ae]);const ct=l.convert(Fe.format,Fe.colorSpace),Me=l.convert(Fe.type),Be=D(Fe.internalFormat,ct,Me,Fe.colorSpace,N.isXRRenderTarget===!0),$e=ht(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,Be,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),re(s.TEXTURE_CUBE_MAP,w);for(let Ae=0;Ae<6;Ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ee(Q.__webglFramebuffer[Ae][Fe],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe);else Ee(Q.__webglFramebuffer[Ae],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);y(w)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ae=0,Fe=ve.length;Ae<Fe;Ae++){const ct=ve[Ae],Me=r.get(ct);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),re(s.TEXTURE_2D,ct),Ee(Q.__webglFramebuffer,N,ct,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,0),y(ct)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ae=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),re(Ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ee(Q.__webglFramebuffer[Fe],N,w,s.COLOR_ATTACHMENT0,Ae,Fe);else Ee(Q.__webglFramebuffer,N,w,s.COLOR_ATTACHMENT0,Ae,0);y(w)&&g(Ae),t.unbindTexture()}N.depthBuffer&&Ue(N)}function gt(N){const w=N.textures;for(let Q=0,me=w.length;Q<me;Q++){const ve=w[Q];if(y(ve)){const he=I(N),He=r.get(ve).__webglTexture;t.bindTexture(he,He),g(he),t.unbindTexture()}}}const Lt=[],z=[];function Sn(N){if(N.samples>0){if(ut(N)===!1){const w=N.textures,Q=N.width,me=N.height;let ve=s.COLOR_BUFFER_BIT;const he=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=r.get(N),Ae=w.length>1;if(Ae)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[Fe]);const ct=r.get(w[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,Q,me,0,0,Q,me,ve,s.NEAREST),h===!0&&(Lt.length=0,z.length=0,Lt.push(s.COLOR_ATTACHMENT0+Fe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Lt.push(he),z.push(he),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,He.__webglColorRenderbuffer[Fe]);const ct=r.get(w[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,ct,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const w=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ht(N){return Math.min(a.maxSamples,N.samples)}function ut(N){const w=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ye(N){const w=u.render.frame;v.get(N)!==w&&(v.set(N,w),N.update())}function Ct(N,w){const Q=N.colorSpace,me=N.format,ve=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==to&&Q!==Sr&&(wt.getTransfer(Q)===Pt?(me!==hi||ve!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=Z,this.resetTextureUnits=ie,this.setTexture2D=de,this.setTexture2DArray=ae,this.setTexture3D=ue,this.setTextureCube=V,this.rebindTextures=Qe,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ut}function e1(s,e){function t(r,a=Sr){let l;const u=wt.getTransfer(a);if(r===ji)return s.UNSIGNED_BYTE;if(r===Qd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Jd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===og)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===rg)return s.BYTE;if(r===sg)return s.SHORT;if(r===Ko)return s.UNSIGNED_SHORT;if(r===Zd)return s.INT;if(r===is)return s.UNSIGNED_INT;if(r===Vi)return s.FLOAT;if(r===Qo)return s.HALF_FLOAT;if(r===ag)return s.ALPHA;if(r===lg)return s.RGB;if(r===hi)return s.RGBA;if(r===cg)return s.LUMINANCE;if(r===ug)return s.LUMINANCE_ALPHA;if(r===qs)return s.DEPTH_COMPONENT;if(r===eo)return s.DEPTH_STENCIL;if(r===dg)return s.RED;if(r===ef)return s.RED_INTEGER;if(r===fg)return s.RG;if(r===tf)return s.RG_INTEGER;if(r===nf)return s.RGBA_INTEGER;if(r===Ll||r===Dl||r===Il||r===Ul)if(u===Pt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Ll)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Il)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ul)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Ll)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Il)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ul)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Md||r===Ed||r===wd||r===Td)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Md)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ed)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Td)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ad||r===Cd||r===Rd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Ad||r===Cd)return u===Pt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Rd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bd||r===Pd||r===Nd||r===Ld||r===Dd||r===Id||r===Ud||r===Fd||r===Od||r===kd||r===Bd||r===zd||r===Vd||r===Gd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===bd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ld)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Dd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Id)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ud)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Od)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Bd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Gd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fl||r===Hd||r===Wd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Fl)return u===Pt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hg||r===jd||r===Xd||r===Yd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Fl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===jd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Js?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const t1={type:"move"};class ad{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const T of e.hand.values()){const y=t.getJointPose(T,r),g=this._getHandJoint(m,T);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const v=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],x=v.position.distanceTo(_.position),S=.02,E=.005;m.inputState.pinching&&x>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Mr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`;class r1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new On,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Ar({vertexShader:n1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new oo(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s1 extends io{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",h=1,m=null,v=null,_=null,x=null,S=null,E=null;const T=new r1,y=t.getContextAttributes();let g=null,I=null;const D=[],P=[],W=new Tt;let O=null;const F=new Jn;F.viewport=new Xt;const j=new Jn;j.viewport=new Xt;const b=[F,j],R=new Tx;let B=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=D[J];return fe===void 0&&(fe=new ad,D[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=D[J];return fe===void 0&&(fe=new ad,D[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=D[J];return fe===void 0&&(fe=new ad,D[J]=fe),fe.getHandSpace()};function Z(J){const fe=P.indexOf(J.inputSource);if(fe===-1)return;const Ee=D[fe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,m||u),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function le(){a.removeEventListener("select",Z),a.removeEventListener("selectstart",Z),a.removeEventListener("selectend",Z),a.removeEventListener("squeeze",Z),a.removeEventListener("squeezestart",Z),a.removeEventListener("squeezeend",Z),a.removeEventListener("end",le),a.removeEventListener("inputsourceschange",de);for(let J=0;J<D.length;J++){const fe=P[J];fe!==null&&(P[J]=null,D[J].disconnect(fe))}B=null,ie=null,T.reset(),e.setRenderTarget(g),S=null,x=null,_=null,a=null,I=null,Ie.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(W.width,W.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(J){m=J},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(J){if(a=J,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",Z),a.addEventListener("selectstart",Z),a.addEventListener("selectend",Z),a.addEventListener("squeeze",Z),a.addEventListener("squeezestart",Z),a.addEventListener("squeezeend",Z),a.addEventListener("end",le),a.addEventListener("inputsourceschange",de),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(W),a.renderState.layers===void 0){const fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,fe),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new rs(S.framebufferWidth,S.framebufferHeight,{format:hi,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let fe=null,Ee=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=y.stencil?eo:qs,Ee=y.stencil?Js:is);const Te={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};_=new XRWebGLBinding(a,t),x=_.createProjectionLayer(Te),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),I=new rs(x.textureWidth,x.textureHeight,{format:hi,type:ji,depthTexture:new Rg(x.textureWidth,x.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await a.requestReferenceSpace(d),Ie.setContext(a),Ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function de(J){for(let fe=0;fe<J.removed.length;fe++){const Ee=J.removed[fe],xe=P.indexOf(Ee);xe>=0&&(P[xe]=null,D[xe].disconnect(Ee))}for(let fe=0;fe<J.added.length;fe++){const Ee=J.added[fe];let xe=P.indexOf(Ee);if(xe===-1){for(let Ue=0;Ue<D.length;Ue++)if(Ue>=P.length){P.push(Ee),xe=Ue;break}else if(P[Ue]===null){P[Ue]=Ee,xe=Ue;break}if(xe===-1)break}const Te=D[xe];Te&&Te.connect(Ee)}}const ae=new q,ue=new q;function V(J,fe,Ee){ae.setFromMatrixPosition(fe.matrixWorld),ue.setFromMatrixPosition(Ee.matrixWorld);const xe=ae.distanceTo(ue),Te=fe.projectionMatrix.elements,Ue=Ee.projectionMatrix.elements,Qe=Te[14]/(Te[10]-1),Rt=Te[14]/(Te[10]+1),gt=(Te[9]+1)/Te[5],Lt=(Te[9]-1)/Te[5],z=(Te[8]-1)/Te[0],Sn=(Ue[8]+1)/Ue[0],ht=Qe*z,ut=Qe*Sn,Ye=xe/(-z+Sn),Ct=Ye*-z;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ct),J.translateZ(Ye),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const je=Qe+Ye,N=Rt+Ye,w=ht-Ct,Q=ut+(xe-Ct),me=gt*Rt/N*je,ve=Lt*Rt/N*je;J.projectionMatrix.makePerspective(w,Q,me,ve,je,N),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ce(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(a===null)return;let fe=J.near,Ee=J.far;T.texture!==null&&(T.depthNear>0&&(fe=T.depthNear),T.depthFar>0&&(Ee=T.depthFar)),R.near=j.near=F.near=fe,R.far=j.far=F.far=Ee,(B!==R.near||ie!==R.far)&&(a.updateRenderState({depthNear:R.near,depthFar:R.far}),B=R.near,ie=R.far),F.layers.mask=J.layers.mask|2,j.layers.mask=J.layers.mask|4,R.layers.mask=F.layers.mask|j.layers.mask;const xe=J.parent,Te=R.cameras;ce(R,xe);for(let Ue=0;Ue<Te.length;Ue++)ce(Te[Ue],xe);Te.length===2?V(R,F,j):R.projectionMatrix.copy(F.projectionMatrix),oe(J,R,xe)};function oe(J,fe,Ee){Ee===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&S===null))return h},this.setFoveation=function(J){h=J,x!==null&&(x.fixedFoveation=J),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=J)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let U=null;function re(J,fe){if(v=fe.getViewerPose(m||u),E=fe,v!==null){const Ee=v.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let xe=!1;Ee.length!==R.cameras.length&&(R.cameras.length=0,xe=!0);for(let Ue=0;Ue<Ee.length;Ue++){const Qe=Ee[Ue];let Rt=null;if(S!==null)Rt=S.getViewport(Qe);else{const Lt=_.getViewSubImage(x,Qe);Rt=Lt.viewport,Ue===0&&(e.setRenderTargetTextures(I,Lt.colorTexture,x.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(I))}let gt=b[Ue];gt===void 0&&(gt=new Jn,gt.layers.enable(Ue),gt.viewport=new Xt,b[Ue]=gt),gt.matrix.fromArray(Qe.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Qe.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ue===0&&(R.matrix.copy(gt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xe===!0&&R.cameras.push(gt)}const Te=a.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ue=_.getDepthInformation(Ee[0]);Ue&&Ue.isValid&&Ue.texture&&T.init(e,Ue,a.renderState)}}for(let Ee=0;Ee<D.length;Ee++){const xe=P[Ee],Te=D[Ee];xe!==null&&Te!==void 0&&Te.update(xe,fe,m||u)}U&&U(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),E=null}const Ie=new Ng;Ie.setAnimationLoop(re),this.setAnimationLoop=function(J){U=J},this.dispose=function(){}}}const qr=new Ei,o1=new Vt;function a1(s,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,wg(s)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function a(y,g,I,D,P){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(y,g):g.isMeshToonMaterial?(l(y,g),_(y,g)):g.isMeshPhongMaterial?(l(y,g),v(y,g)):g.isMeshStandardMaterial?(l(y,g),x(y,g),g.isMeshPhysicalMaterial&&S(y,g,P)):g.isMeshMatcapMaterial?(l(y,g),E(y,g)):g.isMeshDepthMaterial?l(y,g):g.isMeshDistanceMaterial?(l(y,g),T(y,g)):g.isMeshNormalMaterial?l(y,g):g.isLineBasicMaterial?(u(y,g),g.isLineDashedMaterial&&d(y,g)):g.isPointsMaterial?h(y,g,I,D):g.isSpriteMaterial?m(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Fn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Fn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const I=e.get(g),D=I.envMap,P=I.envMapRotation;D&&(y.envMap.value=D,qr.copy(P),qr.x*=-1,qr.y*=-1,qr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),y.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(qr)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function u(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function d(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function h(y,g,I,D){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*I,y.scale.value=D*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function m(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function v(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function _(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function S(y,g,I){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,g){g.matcap&&(y.matcap.value=g.matcap)}function T(y,g){const I=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function l1(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(I,D){const P=D.program;r.uniformBlockBinding(I,P)}function m(I,D){let P=a[I.id];P===void 0&&(E(I),P=v(I),a[I.id]=P,I.addEventListener("dispose",y));const W=D.program;r.updateUBOMapping(I,W);const O=e.render.frame;l[I.id]!==O&&(x(I),l[I.id]=O)}function v(I){const D=_();I.__bindingPointIndex=D;const P=s.createBuffer(),W=I.__size,O=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,P),s.bufferData(s.UNIFORM_BUFFER,W,O),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,P),P}function _(){for(let I=0;I<d;I++)if(u.indexOf(I)===-1)return u.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){const D=a[I.id],P=I.uniforms,W=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let O=0,F=P.length;O<F;O++){const j=Array.isArray(P[O])?P[O]:[P[O]];for(let b=0,R=j.length;b<R;b++){const B=j[b];if(S(B,O,b,W)===!0){const ie=B.__offset,Z=Array.isArray(B.value)?B.value:[B.value];let le=0;for(let de=0;de<Z.length;de++){const ae=Z[de],ue=T(ae);typeof ae=="number"||typeof ae=="boolean"?(B.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,ie+le,B.__data)):ae.isMatrix3?(B.__data[0]=ae.elements[0],B.__data[1]=ae.elements[1],B.__data[2]=ae.elements[2],B.__data[3]=0,B.__data[4]=ae.elements[3],B.__data[5]=ae.elements[4],B.__data[6]=ae.elements[5],B.__data[7]=0,B.__data[8]=ae.elements[6],B.__data[9]=ae.elements[7],B.__data[10]=ae.elements[8],B.__data[11]=0):(ae.toArray(B.__data,le),le+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ie,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(I,D,P,W){const O=I.value,F=D+"_"+P;if(W[F]===void 0)return typeof O=="number"||typeof O=="boolean"?W[F]=O:W[F]=O.clone(),!0;{const j=W[F];if(typeof O=="number"||typeof O=="boolean"){if(j!==O)return W[F]=O,!0}else if(j.equals(O)===!1)return j.copy(O),!0}return!1}function E(I){const D=I.uniforms;let P=0;const W=16;for(let F=0,j=D.length;F<j;F++){const b=Array.isArray(D[F])?D[F]:[D[F]];for(let R=0,B=b.length;R<B;R++){const ie=b[R],Z=Array.isArray(ie.value)?ie.value:[ie.value];for(let le=0,de=Z.length;le<de;le++){const ae=Z[le],ue=T(ae),V=P%W,ce=V%ue.boundary,oe=V+ce;P+=ce,oe!==0&&W-oe<ue.storage&&(P+=W-oe),ie.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=P,P+=ue.storage}}}const O=P%W;return O>0&&(P+=W-O),I.__size=P,I.__cache={},this}function T(I){const D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=48,D.storage=48):I.isMatrix4?(D.boundary=64,D.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),D}function y(I){const D=I.target;D.removeEventListener("dispose",y);const P=u.indexOf(D.__bindingPointIndex);u.splice(P,1),s.deleteBuffer(a[D.id]),delete a[D.id],delete l[D.id]}function g(){for(const I in a)s.deleteBuffer(a[I]);u=[],a={},l={}}return{bind:h,update:m,dispose:g}}class c1{constructor(e={}){const{canvas:t=G_(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const E=new Uint32Array(4),T=new Int32Array(4);let y=null,g=null;const I=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qn,this.toneMapping=wr,this.toneMappingExposure=1;const P=this;let W=!1,O=0,F=0,j=null,b=-1,R=null;const B=new Xt,ie=new Xt;let Z=null;const le=new at(0);let de=0,ae=t.width,ue=t.height,V=1,ce=null,oe=null;const U=new Xt(0,0,ae,ue),re=new Xt(0,0,ae,ue);let Ie=!1;const J=new of;let fe=!1,Ee=!1;const xe=new Vt,Te=new Vt,Ue=new q,Qe=new Xt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Lt(){return j===null?V:1}let z=r;function Sn(C,Y){return t.getContext(C,Y)}try{const C={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kd}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),z===null){const Y="webgl2";if(z=Sn(Y,C),z===null)throw Sn(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ht,ut,Ye,Ct,je,N,w,Q,me,ve,he,He,Ae,Fe,ct,Me,Be,$e,Je,ze,dt,it,At,X;function Ce(){ht=new _M(z),ht.init(),it=new e1(z,ht),ut=new fM(z,ht,e,it),Ye=new QE(z,ht),ut.reverseDepthBuffer&&x&&Ye.buffers.depth.setReversed(!0),Ct=new SM(z),je=new BE,N=new JE(z,ht,Ye,je,ut,it,Ct),w=new pM(P),Q=new vM(P),me=new Rx(z),At=new uM(z,me),ve=new xM(z,me,Ct,At),he=new EM(z,ve,me,Ct),Je=new MM(z,ut,N),Me=new hM(je),He=new kE(P,w,Q,ht,ut,At,Me),Ae=new a1(P,je),Fe=new VE,ct=new YE(ht),$e=new cM(P,w,Q,Ye,he,S,h),Be=new KE(P,he,ut),X=new l1(z,Ct,ut,Ye),ze=new dM(z,ht,Ct),dt=new yM(z,ht,Ct),Ct.programs=He.programs,P.capabilities=ut,P.extensions=ht,P.properties=je,P.renderLists=Fe,P.shadowMap=Be,P.state=Ye,P.info=Ct}Ce();const se=new s1(P,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(ae,ue,!1))},this.getSize=function(C){return C.set(ae,ue)},this.setSize=function(C,Y,te=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=C,ue=Y,t.width=Math.floor(C*V),t.height=Math.floor(Y*V),te===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(ae*V,ue*V).floor()},this.setDrawingBufferSize=function(C,Y,te){ae=C,ue=Y,V=te,t.width=Math.floor(C*te),t.height=Math.floor(Y*te),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(B)},this.getViewport=function(C){return C.copy(U)},this.setViewport=function(C,Y,te,ne){C.isVector4?U.set(C.x,C.y,C.z,C.w):U.set(C,Y,te,ne),Ye.viewport(B.copy(U).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(re)},this.setScissor=function(C,Y,te,ne){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,Y,te,ne),Ye.scissor(ie.copy(re).multiplyScalar(V).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(C){Ye.setScissorTest(Ie=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(C=!0,Y=!0,te=!0){let ne=0;if(C){let G=!1;if(j!==null){const Se=j.texture.format;G=Se===nf||Se===tf||Se===ef}if(G){const Se=j.texture.type,Re=Se===ji||Se===is||Se===Ko||Se===Js||Se===Qd||Se===Jd,De=$e.getClearColor(),Oe=$e.getClearAlpha(),et=De.r,tt=De.g,Xe=De.b;Re?(E[0]=et,E[1]=tt,E[2]=Xe,E[3]=Oe,z.clearBufferuiv(z.COLOR,0,E)):(T[0]=et,T[1]=tt,T[2]=Xe,T[3]=Oe,z.clearBufferiv(z.COLOR,0,T))}else ne|=z.COLOR_BUFFER_BIT}Y&&(ne|=z.DEPTH_BUFFER_BIT),te&&(ne|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),$e.dispose(),Fe.dispose(),ct.dispose(),je.dispose(),w.dispose(),Q.dispose(),he.dispose(),At.dispose(),X.dispose(),He.dispose(),se.dispose(),se.removeEventListener("sessionstart",ss),se.removeEventListener("sessionend",Xi),wi.stop()};function pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const C=Ct.autoReset,Y=Be.enabled,te=Be.autoUpdate,ne=Be.needsUpdate,G=Be.type;Ce(),Ct.autoReset=C,Be.enabled=Y,Be.autoUpdate=te,Be.needsUpdate=ne,Be.type=G}function Pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){const Y=C.target;Y.removeEventListener("dispose",rt),It(Y)}function It(C){Qt(C),je.remove(C)}function Qt(C){const Y=je.get(C).programs;Y!==void 0&&(Y.forEach(function(te){He.releaseProgram(te)}),C.isShaderMaterial&&He.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,te,ne,G,Se){Y===null&&(Y=Rt);const Re=G.isMesh&&G.matrixWorld.determinant()<0,De=ra(C,Y,te,ne,G);Ye.setMaterial(ne,Re);let Oe=te.index,et=1;if(ne.wireframe===!0){if(Oe=ve.getWireframeAttribute(te),Oe===void 0)return;et=2}const tt=te.drawRange,Xe=te.attributes.position;let st=tt.start*et,St=(tt.start+tt.count)*et;Se!==null&&(st=Math.max(st,Se.start*et),St=Math.min(St,(Se.start+Se.count)*et)),Oe!==null?(st=Math.max(st,0),St=Math.min(St,Oe.count)):Xe!=null&&(st=Math.max(st,0),St=Math.min(St,Xe.count));const Mt=St-st;if(Mt<0||Mt===1/0)return;At.setup(G,ne,De,te,Oe);let Ot,_t=ze;if(Oe!==null&&(Ot=me.get(Oe),_t=dt,_t.setIndex(Ot)),G.isMesh)ne.wireframe===!0?(Ye.setLineWidth(ne.wireframeLinewidth*Lt()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(G.isLine){let qe=ne.linewidth;qe===void 0&&(qe=1),Ye.setLineWidth(qe*Lt()),G.isLineSegments?_t.setMode(z.LINES):G.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else G.isPoints?_t.setMode(z.POINTS):G.isSprite&&_t.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)_t.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const qe=G._multiDrawStarts,Gt=G._multiDrawCounts,vt=G._multiDrawCount,ln=Oe?me.get(Oe).bytesPerElement:1,ti=je.get(ne).currentProgram.getUniforms();for(let En=0;En<vt;En++)ti.setValue(z,"_gl_DrawID",En),_t.render(qe[En]/ln,Gt[En])}else if(G.isInstancedMesh)_t.renderInstances(st,Mt,G.count);else if(te.isInstancedBufferGeometry){const qe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Gt=Math.min(te.instanceCount,qe);_t.renderInstances(st,Mt,Gt)}else _t.render(st,Mt)};function xt(C,Y,te){C.transparent===!0&&C.side===zi&&C.forceSinglePass===!1?(C.side=Fn,C.needsUpdate=!0,os(C,Y,te),C.side=Tr,C.needsUpdate=!0,os(C,Y,te),C.side=zi):os(C,Y,te)}this.compile=function(C,Y,te=null){te===null&&(te=C),g=ct.get(te),g.init(Y),D.push(g),te.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),C!==te&&C.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();const ne=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const Se=G.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){const De=Se[Re];xt(De,te,G),ne.add(De)}else xt(Se,te,G),ne.add(Se)}),D.pop(),g=null,ne},this.compileAsync=function(C,Y,te=null){const ne=this.compile(C,Y,te);return new Promise(G=>{function Se(){if(ne.forEach(function(Re){je.get(Re).currentProgram.isReady()&&ne.delete(Re)}),ne.size===0){G(C);return}setTimeout(Se,10)}ht.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let bn=null;function Mn(C){bn&&bn(C)}function ss(){wi.stop()}function Xi(){wi.start()}const wi=new Ng;wi.setAnimationLoop(Mn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(C){bn=C,se.setAnimationLoop(C),C===null?wi.stop():wi.start()},se.addEventListener("sessionstart",ss),se.addEventListener("sessionend",Xi),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(Y),Y=se.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,Y,j),g=ct.get(C,D.length),g.init(Y),D.push(g),Te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(Te),Ee=this.localClippingEnabled,fe=Me.init(this.clippingPlanes,Ee),y=Fe.get(C,I.length),y.init(),I.push(y),se.enabled===!0&&se.isPresenting===!0){const Se=P.xr.getDepthSensingMesh();Se!==null&&Ti(Se,Y,-1/0,P.sortObjects)}Ti(C,Y,0,P.sortObjects),y.finish(),P.sortObjects===!0&&y.sort(ce,oe),gt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,gt&&$e.addToRenderList(y,C),this.info.render.frame++,fe===!0&&Me.beginShadows();const te=g.state.shadowsArray;Be.render(te,C,Y),fe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=y.opaque,G=y.transmissive;if(g.setupLights(),Y.isArrayCamera){const Se=Y.cameras;if(G.length>0)for(let Re=0,De=Se.length;Re<De;Re++){const Oe=Se[Re];Rr(ne,G,C,Oe)}gt&&$e.render(C);for(let Re=0,De=Se.length;Re<De;Re++){const Oe=Se[Re];Cr(y,C,Oe,Oe.viewport)}}else G.length>0&&Rr(ne,G,C,Y),gt&&$e.render(C),Cr(y,C,Y);j!==null&&(N.updateMultisampleRenderTarget(j),N.updateRenderTargetMipmap(j)),C.isScene===!0&&C.onAfterRender(P,C,Y),At.resetDefaultState(),b=-1,R=null,D.pop(),D.length>0?(g=D[D.length-1],fe===!0&&Me.setGlobalState(P.clippingPlanes,g.state.camera)):g=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function Ti(C,Y,te,ne){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){ne&&Qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);const Re=he.update(C),De=C.material;De.visible&&y.push(C,Re,De,te,Qe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){const Re=he.update(C),De=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qe.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Qe.copy(Re.boundingSphere.center)),Qe.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(De)){const Oe=Re.groups;for(let et=0,tt=Oe.length;et<tt;et++){const Xe=Oe[et],st=De[Xe.materialIndex];st&&st.visible&&y.push(C,Re,st,te,Qe.z,Xe)}}else De.visible&&y.push(C,Re,De,te,Qe.z,null)}}const Se=C.children;for(let Re=0,De=Se.length;Re<De;Re++)Ti(Se[Re],Y,te,ne)}function Cr(C,Y,te,ne){const G=C.opaque,Se=C.transmissive,Re=C.transparent;g.setupLightsView(te),fe===!0&&Me.setGlobalState(P.clippingPlanes,te),ne&&Ye.viewport(B.copy(ne)),G.length>0&&Yi(G,Y,te),Se.length>0&&Yi(Se,Y,te),Re.length>0&&Yi(Re,Y,te),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function Rr(C,Y,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ne.id]===void 0&&(g.state.transmissionRenderTarget[ne.id]=new rs(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Qo:ji,minFilter:ts,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const Se=g.state.transmissionRenderTarget[ne.id],Re=ne.viewport||B;Se.setSize(Re.z,Re.w);const De=P.getRenderTarget();P.setRenderTarget(Se),P.getClearColor(le),de=P.getClearAlpha(),de<1&&P.setClearColor(16777215,.5),P.clear(),gt&&$e.render(te);const Oe=P.toneMapping;P.toneMapping=wr;const et=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),g.setupLightsView(ne),fe===!0&&Me.setGlobalState(P.clippingPlanes,ne),Yi(C,te,ne),N.updateMultisampleRenderTarget(Se),N.updateRenderTargetMipmap(Se),ht.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Xe=0,st=Y.length;Xe<st;Xe++){const St=Y[Xe],Mt=St.object,Ot=St.geometry,_t=St.material,qe=St.group;if(_t.side===zi&&Mt.layers.test(ne.layers)){const Gt=_t.side;_t.side=Fn,_t.needsUpdate=!0,na(Mt,te,ne,Ot,_t,qe),_t.side=Gt,_t.needsUpdate=!0,tt=!0}}tt===!0&&(N.updateMultisampleRenderTarget(Se),N.updateRenderTargetMipmap(Se))}P.setRenderTarget(De),P.setClearColor(le,de),et!==void 0&&(ne.viewport=et),P.toneMapping=Oe}function Yi(C,Y,te){const ne=Y.isScene===!0?Y.overrideMaterial:null;for(let G=0,Se=C.length;G<Se;G++){const Re=C[G],De=Re.object,Oe=Re.geometry,et=ne===null?Re.material:ne,tt=Re.group;De.layers.test(te.layers)&&na(De,Y,te,Oe,et,tt)}}function na(C,Y,te,ne,G,Se){C.onBeforeRender(P,Y,te,ne,G,Se),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(P,Y,te,ne,C,Se),G.transparent===!0&&G.side===zi&&G.forceSinglePass===!1?(G.side=Fn,G.needsUpdate=!0,P.renderBufferDirect(te,Y,ne,G,C,Se),G.side=Tr,G.needsUpdate=!0,P.renderBufferDirect(te,Y,ne,G,C,Se),G.side=zi):P.renderBufferDirect(te,Y,ne,G,C,Se),C.onAfterRender(P,Y,te,ne,G,Se)}function os(C,Y,te){Y.isScene!==!0&&(Y=Rt);const ne=je.get(C),G=g.state.lights,Se=g.state.shadowsArray,Re=G.state.version,De=He.getParameters(C,G.state,Se,Y,te),Oe=He.getProgramCacheKey(De);let et=ne.programs;ne.environment=C.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(C.isMeshStandardMaterial?Q:w).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,et===void 0&&(C.addEventListener("dispose",rt),et=new Map,ne.programs=et);let tt=et.get(Oe);if(tt!==void 0){if(ne.currentProgram===tt&&ne.lightsStateVersion===Re)return mi(C,De),tt}else De.uniforms=He.getUniforms(C),C.onBeforeCompile(De,P),tt=He.acquireProgram(De,Oe),et.set(Oe,tt),ne.uniforms=De.uniforms;const Xe=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=Me.uniform),mi(C,De),ne.needsLights=Kl(C),ne.lightsStateVersion=Re,ne.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),ne.currentProgram=tt,ne.uniformsList=null,tt}function ia(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Ol.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function mi(C,Y){const te=je.get(C);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function ra(C,Y,te,ne,G){Y.isScene!==!0&&(Y=Rt),N.resetTextureUnits();const Se=Y.fog,Re=ne.isMeshStandardMaterial?Y.environment:null,De=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:to,Oe=(ne.isMeshStandardMaterial?Q:w).get(ne.envMap||Re),et=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,tt=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!te.morphAttributes.position,st=!!te.morphAttributes.normal,St=!!te.morphAttributes.color;let Mt=wr;ne.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Mt=P.toneMapping);const Ot=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,_t=Ot!==void 0?Ot.length:0,qe=je.get(ne),Gt=g.state.lights;if(fe===!0&&(Ee===!0||C!==R)){const Yt=C===R&&ne.id===b;Me.setState(ne,C,Yt)}let vt=!1;ne.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Gt.state.version||qe.outputColorSpace!==De||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isBatchedMesh&&qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qe.instancingMorph===!1&&G.morphTexture!==null||qe.envMap!==Oe||ne.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Me.numPlanes||qe.numIntersection!==Me.numIntersection)||qe.vertexAlphas!==et||qe.vertexTangents!==tt||qe.morphTargets!==Xe||qe.morphNormals!==st||qe.morphColors!==St||qe.toneMapping!==Mt||qe.morphTargetsCount!==_t)&&(vt=!0):(vt=!0,qe.__version=ne.version);let ln=qe.currentProgram;vt===!0&&(ln=os(ne,Y,G));let ti=!1,En=!1,br=!1;const bt=ln.getUniforms(),wn=qe.uniforms;if(Ye.useProgram(ln.program)&&(ti=!0,En=!0,br=!0),ne.id!==b&&(b=ne.id,En=!0),ti||R!==C){Ye.buffers.depth.getReversed()?(xe.copy(C.projectionMatrix),W_(xe),j_(xe),bt.setValue(z,"projectionMatrix",xe)):bt.setValue(z,"projectionMatrix",C.projectionMatrix),bt.setValue(z,"viewMatrix",C.matrixWorldInverse);const pn=bt.map.cameraPosition;pn!==void 0&&pn.setValue(z,Ue.setFromMatrixPosition(C.matrixWorld)),ut.logarithmicDepthBuffer&&bt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&bt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,En=!0,br=!0)}if(G.isSkinnedMesh){bt.setOptional(z,G,"bindMatrix"),bt.setOptional(z,G,"bindMatrixInverse");const Yt=G.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),bt.setValue(z,"boneTexture",Yt.boneTexture,N))}G.isBatchedMesh&&(bt.setOptional(z,G,"batchingTexture"),bt.setValue(z,"batchingTexture",G._matricesTexture,N),bt.setOptional(z,G,"batchingIdTexture"),bt.setValue(z,"batchingIdTexture",G._indirectTexture,N),bt.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(z,"batchingColorTexture",G._colorsTexture,N));const hn=te.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Je.update(G,te,ln),(En||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,bt.setValue(z,"receiveShadow",G.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(wn.envMap.value=Oe,wn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(wn.envMapIntensity.value=Y.environmentIntensity),En&&(bt.setValue(z,"toneMappingExposure",P.toneMappingExposure),qe.needsLights&&sa(wn,br),Se&&ne.fog===!0&&Ae.refreshFogUniforms(wn,Se),Ae.refreshMaterialUniforms(wn,ne,V,ue,g.state.transmissionRenderTarget[C.id]),Ol.upload(z,ia(qe),wn,N)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ol.upload(z,ia(qe),wn,N),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&bt.setValue(z,"center",G.center),bt.setValue(z,"modelViewMatrix",G.modelViewMatrix),bt.setValue(z,"normalMatrix",G.normalMatrix),bt.setValue(z,"modelMatrix",G.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Yt=ne.uniformsGroups;for(let pn=0,Pr=Yt.length;pn<Pr;pn++){const pt=Yt[pn];X.update(pt,ln),X.bind(pt,ln)}}return ln}function sa(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Kl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,Y,te){je.get(C.texture).__webglTexture=Y,je.get(C.depthTexture).__webglTexture=te;const ne=je.get(C);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){const te=je.get(C);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,te=0){j=C,O=Y,F=te;let ne=!0,G=null,Se=!1,Re=!1;if(C){const Oe=je.get(C);if(Oe.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(z.FRAMEBUFFER,null),ne=!1;else if(Oe.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(Oe.__hasExternalTextures)N.rebindTextures(C,je.get(C.texture).__webglTexture,je.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xe=C.depthTexture;if(Oe.__boundDepthTexture!==Xe){if(Xe!==null&&je.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const et=C.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Re=!0);const tt=je.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(tt[Y])?G=tt[Y][te]:G=tt[Y],Se=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?G=je.get(C).__webglMultisampledFramebuffer:Array.isArray(tt)?G=tt[te]:G=tt,B.copy(C.viewport),ie.copy(C.scissor),Z=C.scissorTest}else B.copy(U).multiplyScalar(V).floor(),ie.copy(re).multiplyScalar(V).floor(),Z=Ie;if(Ye.bindFramebuffer(z.FRAMEBUFFER,G)&&ne&&Ye.drawBuffers(C,G),Ye.viewport(B),Ye.scissor(ie),Ye.setScissorTest(Z),Se){const Oe=je.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,te)}else if(Re){const Oe=je.get(C.texture),et=Y||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.__webglTexture,te||0,et)}b=-1},this.readRenderTargetPixels=function(C,Y,te,ne,G,Se,Re){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){Ye.bindFramebuffer(z.FRAMEBUFFER,De);try{const Oe=C.texture,et=Oe.format,tt=Oe.type;if(!ut.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-G&&z.readPixels(Y,te,ne,G,it.convert(et),it.convert(tt),Se)}finally{const Oe=j!==null?je.get(j).__webglFramebuffer:null;Ye.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,Y,te,ne,G,Se,Re){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){const Oe=C.texture,et=Oe.format,tt=Oe.type;if(!ut.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-G){Ye.bindFramebuffer(z.FRAMEBUFFER,De);const Xe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(Y,te,ne,G,it.convert(et),it.convert(tt),0);const st=j!==null?je.get(j).__webglFramebuffer:null;Ye.bindFramebuffer(z.FRAMEBUFFER,st);const St=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await H_(z,St,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.deleteBuffer(Xe),z.deleteSync(St),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,te=0){C.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);const ne=Math.pow(2,-te),G=Math.floor(C.image.width*ne),Se=Math.floor(C.image.height*ne),Re=Y!==null?Y.x:0,De=Y!==null?Y.y:0;N.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,te,0,0,Re,De,G,Se),Ye.unbindTexture()};const oa=z.createFramebuffer(),aa=z.createFramebuffer();this.copyTextureToTexture=function(C,Y,te=null,ne=null,G=0,Se=null){C.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,C=arguments[1],Y=arguments[2],Se=arguments[3]||0,te=null),Se===null&&(G!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=G,G=0):Se=0);let Re,De,Oe,et,tt,Xe,st,St,Mt;const Ot=C.isCompressedTexture?C.mipmaps[Se]:C.image;if(te!==null)Re=te.max.x-te.min.x,De=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,et=te.min.x,tt=te.min.y,Xe=te.isBox3?te.min.z:0;else{const hn=Math.pow(2,-G);Re=Math.floor(Ot.width*hn),De=Math.floor(Ot.height*hn),C.isDataArrayTexture?Oe=Ot.depth:C.isData3DTexture?Oe=Math.floor(Ot.depth*hn):Oe=1,et=0,tt=0,Xe=0}ne!==null?(st=ne.x,St=ne.y,Mt=ne.z):(st=0,St=0,Mt=0);const _t=it.convert(Y.format),qe=it.convert(Y.type);let Gt;Y.isData3DTexture?(N.setTexture3D(Y,0),Gt=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(N.setTexture2DArray(Y,0),Gt=z.TEXTURE_2D_ARRAY):(N.setTexture2D(Y,0),Gt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);const vt=z.getParameter(z.UNPACK_ROW_LENGTH),ln=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ti=z.getParameter(z.UNPACK_SKIP_PIXELS),En=z.getParameter(z.UNPACK_SKIP_ROWS),br=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ot.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ot.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,et),z.pixelStorei(z.UNPACK_SKIP_ROWS,tt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xe);const bt=C.isDataArrayTexture||C.isData3DTexture,wn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const hn=je.get(C),Yt=je.get(Y),pn=je.get(hn.__renderTarget),Pr=je.get(Yt.__renderTarget);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pr.__webglFramebuffer);for(let pt=0;pt<Oe;pt++)bt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(C).__webglTexture,G,Xe+pt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(Y).__webglTexture,Se,Mt+pt)),z.blitFramebuffer(et,tt,Re,De,st,St,Re,De,z.DEPTH_BUFFER_BIT,z.NEAREST);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||je.has(C)){const hn=je.get(C),Yt=je.get(Y);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,oa),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,aa);for(let pn=0;pn<Oe;pn++)bt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,hn.__webglTexture,G,Xe+pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,hn.__webglTexture,G),wn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.__webglTexture,Se,Mt+pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Yt.__webglTexture,Se),G!==0?z.blitFramebuffer(et,tt,Re,De,st,St,Re,De,z.COLOR_BUFFER_BIT,z.NEAREST):wn?z.copyTexSubImage3D(Gt,Se,st,St,Mt+pn,et,tt,Re,De):z.copyTexSubImage2D(Gt,Se,st,St,et,tt,Re,De);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else wn?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Gt,Se,st,St,Mt,Re,De,Oe,_t,qe,Ot.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(Gt,Se,st,St,Mt,Re,De,Oe,_t,Ot.data):z.texSubImage3D(Gt,Se,st,St,Mt,Re,De,Oe,_t,qe,Ot):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,st,St,Re,De,_t,qe,Ot.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,st,St,Ot.width,Ot.height,_t,Ot.data):z.texSubImage2D(z.TEXTURE_2D,Se,st,St,Re,De,_t,qe,Ot);z.pixelStorei(z.UNPACK_ROW_LENGTH,vt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ln),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ti),z.pixelStorei(z.UNPACK_SKIP_ROWS,En),z.pixelStorei(z.UNPACK_SKIP_IMAGES,br),Se===0&&Y.generateMipmaps&&z.generateMipmap(Gt),Ye.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,te=null,ne=null,G=0){return C.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,C=arguments[2],Y=arguments[3],G=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,te,ne,G)},this.initRenderTarget=function(C){je.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Ye.unbindTexture()},this.resetState=function(){O=0,F=0,j=null,Ye.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}class u1{static createVehicleMesh(e){const t=new Mr,r=new Hl({color:new at(e.visuals.bodyColor),metalness:.8,roughness:.2}),a=new Wi({color:new at(e.visuals.glowColor)}),l=new xx({color:328976,metalness:.9,roughness:.1,transmission:.6,transparent:!0}),u=new Hl({color:1118485,metalness:.5,roughness:.5}),d=new Wi({color:new at(e.visuals.wheelColor)});let h;e.id==="hyperion_gt"?h=new fi(2.2,.7,4.4):e.id==="apex_vector"?(h=new af(1.4,4.2,4),h.rotateX(Math.PI/2)):h=new fi(2,.8,4);const m=new Wt(h,r);m.position.y=.6,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const v=new fi(1.6,.6,2),_=new Wt(v,l);_.position.set(0,1.1,-.2),t.add(_);const x=new oo(1.8,3.6),S=new Wt(x,a);S.rotation.x=-Math.PI/2,S.position.y=.1,t.add(S);const E=new fi(.5,.15,.1),T=new Wt(E,a);T.position.set(-.7,.6,2.02);const y=T.clone();y.position.x=.7,t.add(T,y);const g=new Wi({color:16711765}),I=new Wt(new fi(1.8,.12,.1),g);return I.position.set(0,.65,-2.02),t.add(I),[[-1.05,.4,1.3],[1.05,.4,1.3],[-1.05,.4,-1.3],[1.05,.4,-1.3]].forEach(([P,W,O])=>{const F=new Mr,j=new Wt(new Xl(.4,.4,.3,16),u);j.rotation.z=Math.PI/2;const b=new Wt(new cf(.25,.05,8,16),d);b.rotation.y=Math.PI/2,F.add(j,b),F.position.set(P,W,O),t.add(F)}),t}}class d1{group;particles=[];smokeMat;nitroMat;sparkMat;sphereGeo;constructor(){this.group=new Mr,this.sphereGeo=new lf(.2,8,8),this.smokeMat=new Wi({color:62463,transparent:!0,opacity:.6}),this.nitroMat=new Wi({color:16711807,transparent:!0,opacity:.9}),this.sparkMat=new Wi({color:16763904,transparent:!0,opacity:1})}getGroup(){return this.group}emitSmoke(e){const t=new Wt(this.sphereGeo,this.smokeMat.clone());t.position.copy(e);const r=.4+Math.random()*.4;t.scale.set(r,r,r),this.group.add(t),this.particles.push({mesh:t,velocity:new q((Math.random()-.5)*1.5,Math.random()*1+.5,(Math.random()-.5)*1.5),life:0,maxLife:.4+Math.random()*.3,startScale:r})}emitNitroFlame(e,t){const r=new Wt(this.sphereGeo,this.nitroMat);r.position.copy(e);const a=.3+Math.random()*.3;r.scale.set(a,a,a);const l=t.clone().negate().multiplyScalar(15).add(new q((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2));this.group.add(r),this.particles.push({mesh:r,velocity:l,life:0,maxLife:.2+Math.random()*.15,startScale:a})}emitSparks(e){for(let t=0;t<8;t++){const r=new Wt(this.sphereGeo,this.sparkMat);r.position.copy(e),r.scale.set(.15,.15,.15),this.group.add(r),this.particles.push({mesh:r,velocity:new q((Math.random()-.5)*10,Math.random()*8+2,(Math.random()-.5)*10),life:0,maxLife:.3,startScale:.15})}}update(e){for(let t=this.particles.length-1;t>=0;t--){const r=this.particles[t];if(r.life+=e,r.life>=r.maxLife){this.group.remove(r.mesh),r.mesh.geometry.dispose(),this.particles.splice(t,1);continue}const a=r.life/r.maxLife;r.mesh.position.addScaledVector(r.velocity,e);const l=r.mesh.material;l&&(l.opacity=(1-a)*.8);const u=r.startScale*(1+a*1.5);r.mesh.scale.set(u,u,u)}}clear(){this.particles.forEach(e=>{this.group.remove(e.mesh)}),this.particles=[]}}class Fg{container=null;scene;camera;renderer=null;vehicleGroup=null;particleSystem;roadGridGroup;baseFOV=65;targetFOV=65;screenShakeIntensity=0;constructor(){this.scene=new px,this.scene.fog=new sf(328978,.015),this.camera=new Jn(this.baseFOV,16/9,.1,1e3),this.particleSystem=new d1,this.scene.add(this.particleSystem.getGroup()),this.roadGridGroup=new Mr,this.scene.add(this.roadGridGroup),this.setupLighting(),this.setupSynthwaveGrid()}init(e){this.container=e;const t=this.container.clientWidth||window.innerWidth,r=this.container.clientHeight||window.innerHeight;this.renderer=new c1({antialias:!0,alpha:!1}),this.renderer.setSize(t,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=ng,this.renderer.toneMappingExposure=1.2,e.appendChild(this.renderer.domElement),this.camera.aspect=t/r,this.camera.updateProjectionMatrix(),window.addEventListener("resize",this.onResize)}onResize=()=>{if(!this.container||!this.renderer)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};setupLighting(){const e=new wx(2232627,1.5);this.scene.add(e);const t=new Tm(16711850,2);t.position.set(0,50,-100),this.scene.add(t);const r=new Tm(62463,1.5);r.position.set(50,30,50),this.scene.add(r)}setupSynthwaveGrid(){const e=new Ax(400,80,62463,10309341);e.position.y=-.05,this.roadGridGroup.add(e);const t=new oo(14,1e3),r=new Hl({color:460564,roughness:.4,metalness:.8}),a=new Wt(t,r);a.rotation.x=-Math.PI/2,a.position.z=450,this.roadGridGroup.add(a);const l=new Wi({color:62463}),u=new fi(.3,.8,1e3),d=new Wt(u,l);d.position.set(-7,.4,450);const h=new Wt(u,l);h.position.set(7,.4,450),this.roadGridGroup.add(d,h)}setVehicle(e){this.vehicleGroup&&this.scene.remove(this.vehicleGroup),this.vehicleGroup=u1.createVehicleMesh(e),this.scene.add(this.vehicleGroup)}triggerScreenShake(e=.5){this.screenShakeIntensity=e}update(e,t){if(this.vehicleGroup){this.vehicleGroup.position.set(e.position.x,e.position.y,e.position.z),this.vehicleGroup.rotation.y=e.rotationY;const h=-e.driftAngle*Math.sign(this.vehicleGroup.rotation.y)*.15;this.vehicleGroup.rotation.z=h}const r=new q(e.position.x,e.position.y,e.position.z);if(e.isDrifting){const h=new q(-.9,.1,-1.2).applyAxisAngle(new q(0,1,0),e.rotationY).add(r),m=new q(.9,.1,-1.2).applyAxisAngle(new q(0,1,0),e.rotationY).add(r);this.particleSystem.emitSmoke(h),this.particleSystem.emitSmoke(m)}if(e.speed>25&&e.nitroGauge>0){const h=new q(0,.4,-2).applyAxisAngle(new q(0,1,0),e.rotationY).add(r),m=new q(Math.sin(e.rotationY),0,Math.cos(e.rotationY));this.particleSystem.emitNitroFlame(h,m)}this.particleSystem.update(t);const a=new q(-Math.sin(e.rotationY)*7.5,3.2,-Math.cos(e.rotationY)*7.5),l=r.clone().add(a);this.camera.position.lerp(l,t*8);const u=r.clone().add(new q(0,1.2,Math.cos(e.rotationY)*10));this.camera.lookAt(u);const d=e.speed/60;this.targetFOV=this.baseFOV+d*15,this.camera.fov=V_.lerp(this.camera.fov,this.targetFOV,t*5),this.camera.updateProjectionMatrix(),this.screenShakeIntensity>0&&(this.camera.position.x+=(Math.random()-.5)*this.screenShakeIntensity,this.camera.position.y+=(Math.random()-.5)*this.screenShakeIntensity,this.screenShakeIntensity=Math.max(0,this.screenShakeIntensity-t*2)),this.renderer&&this.renderer.render(this.scene,this.camera)}destroy(){window.removeEventListener("resize",this.onResize),this.renderer&&this.renderer.domElement.parentElement&&(this.renderer.domElement.parentElement.removeChild(this.renderer.domElement),this.renderer.dispose())}}class f1{ctx=null;isMuted=!1;masterVolume=.8;sfxVolume=.8;musicVolume=.7;masterGain=null;sfxGain=null;musicGain=null;engineOsc=null;engineFilter=null;engineGain=null;driftNoiseNode=null;driftFilter=null;driftGain=null;musicInterval=null;musicStep=0;isMusicPlaying=!1;constructor(){}init(){if(!this.ctx)try{const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(this.masterVolume,this.ctx.currentTime),this.sfxGain.gain.setValueAtTime(this.sfxVolume,this.ctx.currentTime),this.musicGain.gain.setValueAtTime(this.musicVolume,this.ctx.currentTime),this.sfxGain.connect(this.masterGain),this.musicGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.setupEngineSound(),this.setupDriftSound()}catch(e){console.warn("[AudioEngine] Could not initialize Web Audio Context",e)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setVolumes(e,t,r){if(this.masterVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.musicVolume=Math.max(0,Math.min(1,r)),this.ctx&&this.masterGain&&this.sfxGain&&this.musicGain){const a=this.ctx.currentTime;this.masterGain.gain.linearRampToValueAtTime(this.isMuted?0:this.masterVolume,a+.05),this.sfxGain.gain.linearRampToValueAtTime(this.sfxVolume,a+.05),this.musicGain.gain.linearRampToValueAtTime(this.musicVolume,a+.05)}}toggleMute(){return this.isMuted=!this.isMuted,this.setVolumes(this.masterVolume,this.sfxVolume,this.musicVolume),this.isMuted}getMuted(){return this.isMuted}setupEngineSound(){!this.ctx||!this.sfxGain||(this.engineOsc=this.ctx.createOscillator(),this.engineFilter=this.ctx.createBiquadFilter(),this.engineGain=this.ctx.createGain(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.setValueAtTime(60,this.ctx.currentTime),this.engineFilter.type="lowpass",this.engineFilter.frequency.setValueAtTime(300,this.ctx.currentTime),this.engineGain.gain.setValueAtTime(0,this.ctx.currentTime),this.engineOsc.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.sfxGain),this.engineOsc.start())}updateEngine(e,t){if(!this.ctx||!this.engineOsc||!this.engineFilter||!this.engineGain)return;const r=this.ctx.currentTime,a=50+e*220+(t?30:0),l=200+e*1800+(t?400:0),u=.05+e*.2+(t?.1:0);this.engineOsc.frequency.linearRampToValueAtTime(a,r+.05),this.engineFilter.frequency.linearRampToValueAtTime(l,r+.05),this.engineGain.gain.linearRampToValueAtTime(u,r+.05)}setupDriftSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.sampleRate*2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),r=t.getChannelData(0);for(let a=0;a<e;a++)r[a]=Math.random()*2-1;this.driftNoiseNode=this.ctx.createBufferSource(),this.driftNoiseNode.buffer=t,this.driftNoiseNode.loop=!0,this.driftFilter=this.ctx.createBiquadFilter(),this.driftFilter.type="bandpass",this.driftFilter.frequency.setValueAtTime(1200,this.ctx.currentTime),this.driftFilter.Q.setValueAtTime(3,this.ctx.currentTime),this.driftGain=this.ctx.createGain(),this.driftGain.gain.setValueAtTime(0,this.ctx.currentTime),this.driftNoiseNode.connect(this.driftFilter),this.driftFilter.connect(this.driftGain),this.driftGain.connect(this.sfxGain),this.driftNoiseNode.start()}updateDrift(e,t){if(!this.ctx||!this.driftGain||!this.driftFilter)return;const r=this.ctx.currentTime,a=e?Math.min(.35,t*.35):0,l=800+t*1400;this.driftGain.gain.linearRampToValueAtTime(a,r+.05),this.driftFilter.frequency.linearRampToValueAtTime(l,r+.05)}playNitroSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(120,e),t.frequency.exponentialRampToValueAtTime(600,e+.3),r.type="lowpass",r.frequency.setValueAtTime(200,e),r.frequency.exponentialRampToValueAtTime(3e3,e+.3),a.gain.setValueAtTime(.4,e),a.gain.exponentialRampToValueAtTime(.001,e+.6),t.connect(r),r.connect(a),a.connect(this.sfxGain),t.start(e),t.stop(e+.6)}playCoinSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(987.77,e),t.frequency.setValueAtTime(1318.51,e+.08),r.gain.setValueAtTime(.25,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),t.connect(r),r.connect(this.sfxGain),t.start(e),t.stop(e+.25)}playCrashSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(100,e),t.frequency.exponentialRampToValueAtTime(30,e+.4),r.type="lowpass",r.frequency.setValueAtTime(800,e),r.frequency.linearRampToValueAtTime(100,e+.4),a.gain.setValueAtTime(.5,e),a.gain.exponentialRampToValueAtTime(.01,e+.4),t.connect(r),r.connect(a),a.connect(this.sfxGain),t.start(e),t.stop(e+.4)}playAchievementSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((r,a)=>{if(!this.ctx||!this.sfxGain)return;const l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(r,e+a*.07),u.gain.setValueAtTime(.2,e+a*.07),u.gain.exponentialRampToValueAtTime(.001,e+a*.07+.2),l.connect(u),u.connect(this.sfxGain),l.start(e+a*.07),l.stop(e+a*.07+.2)})}startMusic(){if(this.isMusicPlaying)return;this.init(),this.isMusicPlaying=!0,this.musicStep=0;const e=60/125/4*1e3;this.musicInterval=window.setInterval(()=>this.tickMusicStep(),e)}stopMusic(){this.musicInterval&&(clearInterval(this.musicInterval),this.musicInterval=null),this.isMusicPlaying=!1}tickMusicStep(){if(!this.ctx||!this.musicGain||this.isMuted)return;const e=this.ctx.currentTime,t=[110,110,130.81,110,146.83,130.81,110,98],r=[440,523.25,659.25,523.25,783.99,659.25,523.25,440],a=this.musicStep%16;if(a%2===0){const l=t[a/2%t.length],u=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),h=this.ctx.createGain();u.type="sawtooth",u.frequency.setValueAtTime(l,e),d.type="lowpass",d.frequency.setValueAtTime(400,e),d.frequency.exponentialRampToValueAtTime(100,e+.1),h.gain.setValueAtTime(.2,e),h.gain.exponentialRampToValueAtTime(.001,e+.12),u.connect(d),d.connect(h),h.connect(this.musicGain),u.start(e),u.stop(e+.12)}if(a%4===0||a%4===2){const l=r[a%r.length],u=this.ctx.createOscillator(),d=this.ctx.createGain();u.type="sine",u.frequency.setValueAtTime(l,e),d.gain.setValueAtTime(.08,e),d.gain.exponentialRampToValueAtTime(.001,e+.15),u.connect(d),d.connect(this.musicGain),u.start(e),u.stop(e+.15)}if(a%4===0){const l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(150,e),l.frequency.exponentialRampToValueAtTime(35,e+.08),u.gain.setValueAtTime(.4,e),u.gain.exponentialRampToValueAtTime(.001,e+.08),l.connect(u),u.connect(this.musicGain),l.start(e),l.stop(e+.08)}this.musicStep++}}const dn=new f1;class Zm{seed;constructor(e){if(typeof e=="string"){let t=0;for(let r=0;r<e.length;r++)t=Math.imul(31,t)+e.charCodeAt(r)|0;this.seed=t}else this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextRange(e,t){return e+this.next()*(t-e)}nextInt(e,t){return Math.floor(this.nextRange(e,t+1))}}class h1{entities=[];nextSpawnZ=50;rng;idCounter=0;constructor(e=Date.now()){this.rng=new Zm(e)}reset(e=Date.now()){this.entities=[],this.nextSpawnZ=50,this.rng=new Zm(e)}update(e,t){for(this.entities=this.entities.filter(r=>r.z>e-30),this.entities.forEach(r=>{r.type==="TRAFFIC_CAR"&&(r.z+=r.speedZ*t)});this.nextSpawnZ<e+400;)this.spawnChunk(this.nextSpawnZ),this.nextSpawnZ+=this.rng.nextRange(35,60);return this.entities}spawnChunk(e){const t=[-4.5,-1.5,1.5,4.5],r=this.rng.next();if(r<.45){const a=t[this.rng.nextInt(0,t.length-1)];this.entities.push({id:`traffic_${this.idCounter++}`,type:"TRAFFIC_CAR",x:a,y:.6,z:e,width:1.8,depth:3.8,speedZ:this.rng.nextRange(15,28)})}else if(r<.7){const a=t[this.rng.nextInt(0,t.length-1)];this.entities.push({id:`barrier_${this.idCounter++}`,type:"NEON_BARRIER",x:a,y:.5,z:e,width:2.2,depth:1,speedZ:0})}else{const a=t[this.rng.nextInt(0,t.length-1)];for(let l=0;l<5;l++)this.entities.push({id:`coin_${this.idCounter++}`,type:"COIN",x:a,y:.8,z:e+l*4,width:1,depth:1,speedZ:0,collected:!1})}}spawnCheckpoint(e){const t={id:`cp_${this.idCounter++}`,type:"CHECKPOINT",x:0,y:2,z:e,width:14,depth:1,speedZ:0,collected:!1};return this.entities.push(t),t}getEntities(){return this.entities}}class p1{physics;inputManager;renderer;trackSpawner;mode="ENDLESS";callbacks=null;isRunning=!1;isPaused=!1;lastTime=0;timeRemaining=60;maxComboReached=1;constructor(e){this.physics=new kv(e),this.inputManager=new Jm,this.renderer=new Fg,this.trackSpawner=new h1,this.renderer.setVehicle(e)}init(e,t,r){this.mode=t,this.renderer.init(e),this.trackSpawner.reset(r||Date.now()),this.timeRemaining=t==="TIME_TRIAL"?45:0,this.maxComboReached=1,this.physics.reset(0,0),t==="TIME_TRIAL"&&this.trackSpawner.spawnCheckpoint(300)}setCallbacks(e){this.callbacks=e}start(){this.isRunning||(this.isRunning=!0,this.isPaused=!1,this.lastTime=performance.now(),dn.init(),dn.startMusic(),requestAnimationFrame(this.loop))}pause(){this.isPaused=!0,dn.stopMusic()}resume(){this.isRunning&&(this.isPaused=!1,this.lastTime=performance.now(),dn.startMusic(),requestAnimationFrame(this.loop))}stop(){this.isRunning=!1,this.isPaused=!1,dn.stopMusic()}loop=e=>{if(!this.isRunning||this.isPaused)return;const t=Math.min(.05,(e-this.lastTime)/1e3);this.lastTime=e;const r=this.inputManager.getCurrentFrame(),a=this.physics.update(t,r);a.multiplier>this.maxComboReached&&(this.maxComboReached=a.multiplier);const l=a.speed/50;dn.updateEngine(l,r.throttle>0),dn.updateDrift(a.isDrifting,a.driftAngle),r.nitro&&a.nitroGauge>0&&dn.playNitroSound();const u=this.trackSpawner.update(a.position.z,t);if(this.checkCollisions(a,u),this.mode==="TIME_TRIAL"&&(this.timeRemaining-=t,this.timeRemaining<=0)){this.gameOver();return}this.renderer.update(a,t),this.callbacks&&this.callbacks.onScoreUpdate(a.score,a.multiplier,Math.floor(a.speed*3.6),a.nitroGauge),requestAnimationFrame(this.loop)};checkCollisions(e,t){const r=e.position.x,a=e.position.z,l=1.8,u=3.8;for(const d of t){if(d.collected)continue;const h=Math.abs(r-d.x)<(l+d.width)/2,m=Math.abs(a-d.z)<(u+d.depth)/2;if(h&&m){if(d.type==="COIN")d.collected=!0,this.physics.addCoins(1),dn.playCoinSound(),this.callbacks&&this.callbacks.onCoinCollected(this.physics.coinsCollected);else if(d.type==="CHECKPOINT")d.collected=!0,this.timeRemaining+=15,dn.playAchievementSound(),this.callbacks&&this.callbacks.onTimeTrialCheckpoint&&this.callbacks.onTimeTrialCheckpoint(15),this.trackSpawner.spawnCheckpoint(a+450);else if((d.type==="TRAFFIC_CAR"||d.type==="NEON_BARRIER")&&(this.physics.speed*=.3,this.physics.breakCombo(),this.renderer.triggerScreenShake(.8),dn.playCrashSound(),(this.mode==="DAILY_CHALLENGE"||this.mode==="ENDLESS")&&e.speed>35)){this.gameOver();return}}}}gameOver(){this.stop(),dn.playCrashSound(),this.callbacks&&this.callbacks.onGameOver(this.physics.currentScore,this.physics.coinsCollected,this.maxComboReached)}getTimeRemaining(){return Math.max(0,Math.ceil(this.timeRemaining))}destroy(){this.stop(),this.inputManager.destroy(),this.renderer.destroy()}}/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Og=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=Xs.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},h)=>Xs.createElement("svg",{ref:h,...g1,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Og("lucide",a),...d},[...u.map(([m,v])=>Xs.createElement(m,v)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nt=(s,e)=>{const t=Xs.forwardRef(({className:r,...a},l)=>Xs.createElement(v1,{ref:l,iconNode:e,className:Og(`lucide-${m1(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=Nt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=Nt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const df=Nt("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=Nt("Car",[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=Nt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=Nt("CircleCheckBig",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=Nt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=Nt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ql=Nt("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=Nt("Disc",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=Nt("Flag",[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=Nt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=Nt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ff=Nt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=Nt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=Nt("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=Nt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=Nt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=Nt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=Nt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=Nt("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=Nt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ta=Nt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg=Nt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=Nt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=Nt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=Nt("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),L1=()=>{const{currentScreen:s,setScreen:e,progress:t,updateSettings:r}=kn(),[a,l]=jt.useState(dn.getMuted()),u=()=>{const d=dn.toggleMute();l(d),r({masterVolume:d?0:.8})};return s==="PLAYING"||s==="LOADING"?null:A.jsxs("nav",{className:"w-full h-16 px-6 glass-panel fixed top-0 left-0 z-40 flex items-center justify-between border-b border-cyan-500/20",children:[A.jsxs("div",{className:"flex items-center gap-3 cursor-pointer",onClick:()=>e("MENU"),children:[A.jsx("h1",{className:"text-2xl font-extrabold tracking-wider neon-text-cyan font-orbitron",children:"NEON DRIFT"}),A.jsx("span",{className:"text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/40",children:"v1.0"})]}),A.jsxs("div",{className:"flex items-center gap-6",children:[A.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono",children:[A.jsx(ql,{className:"w-4 h-4 text-amber-400 animate-pulse"}),A.jsx("span",{className:"font-bold text-sm",children:t.coins})]}),s!=="MENU"&&A.jsx("button",{onClick:()=>e("MENU"),className:"p-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-800/40 text-cyan-400 border border-cyan-500/30 transition-all duration-200",title:"Main Menu",children:A.jsx(ff,{className:"w-5 h-5"})}),A.jsx("button",{onClick:u,className:"p-2 rounded-lg bg-purple-950/40 hover:bg-purple-800/40 text-purple-400 border border-purple-500/30 transition-all duration-200",title:"Toggle Audio",children:a?A.jsx(P1,{className:"w-5 h-5 text-red-400"}):A.jsx(Hg,{className:"w-5 h-5"})}),A.jsx("button",{onClick:()=>e("SETTINGS"),className:"p-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-800/40 text-cyan-400 border border-cyan-500/30 transition-all duration-200",title:"Settings",children:A.jsx(hf,{className:"w-5 h-5"})})]})]})},D1=()=>{const{recentAchievement:s,dismissAchievementPopup:e}=kn();return jt.useEffect(()=>{if(s){const t=setTimeout(()=>{e()},4e3);return()=>clearTimeout(t)}},[s,e]),s?A.jsx("div",{className:"fixed bottom-6 right-6 z-50 animate-bounce",children:A.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 glass-panel rounded-xl neon-border-cyan bg-cyan-950/90 text-white shadow-2xl",children:[A.jsx("div",{className:"p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40",children:A.jsx(ta,{className:"w-6 h-6 animate-pulse"})}),A.jsxs("div",{children:[A.jsx("p",{className:"text-xs uppercase tracking-widest text-cyan-400 font-mono",children:"Achievement Unlocked!"}),A.jsx("h4",{className:"text-sm font-bold font-orbitron text-white",children:s})]}),A.jsx("button",{onClick:e,className:"ml-2 text-gray-400 hover:text-white transition-colors",children:A.jsx(N1,{className:"w-4 h-4"})})]})}):null},I1=()=>{const[s,e]=jt.useState(0),[t,r]=jt.useState(!1),[a,l]=jt.useState(!1),u=x=>{e(x),pr.setTouchSteer(x),pr.setTouchThrottle(1)},d=()=>{e(0),pr.setTouchSteer(0),pr.setTouchThrottle(0)},h=()=>{r(!0),pr.setTouchHandbrake(!0)},m=()=>{r(!1),pr.setTouchHandbrake(!1)},v=()=>{l(!0),pr.setTouchNitro(!0)},_=()=>{l(!1),pr.setTouchNitro(!1)};return A.jsxs("div",{className:"fixed inset-0 pointer-events-none z-30 flex items-end justify-between p-6 select-none",children:[A.jsxs("div",{className:"flex gap-4 pointer-events-auto",children:[A.jsx("button",{onTouchStart:()=>u(-1),onTouchEnd:d,onMouseDown:()=>u(-1),onMouseUp:d,className:`w-20 h-20 rounded-2xl glass-panel border border-cyan-500/40 flex items-center justify-center text-3xl font-extrabold font-orbitron transition-all ${s===-1?"bg-cyan-500/40 scale-95 shadow-[0_0_20px_#00f3ff]":"bg-cyan-950/30 text-cyan-300"}`,children:"<"}),A.jsx("button",{onTouchStart:()=>u(1),onTouchEnd:d,onMouseDown:()=>u(1),onMouseUp:d,className:`w-20 h-20 rounded-2xl glass-panel border border-cyan-500/40 flex items-center justify-center text-3xl font-extrabold font-orbitron transition-all ${s===1?"bg-cyan-500/40 scale-95 shadow-[0_0_20px_#00f3ff]":"bg-cyan-950/30 text-cyan-300"}`,children:">"})]}),A.jsxs("div",{className:"flex gap-4 pointer-events-auto",children:[A.jsxs("button",{onTouchStart:h,onTouchEnd:m,onMouseDown:h,onMouseUp:m,className:`w-20 h-20 rounded-2xl glass-panel border border-pink-500/40 flex flex-col items-center justify-center text-pink-300 transition-all ${t?"bg-pink-500/40 scale-95 shadow-[0_0_20px_#ff007f]":"bg-pink-950/30"}`,children:[A.jsx(zg,{className:"w-7 h-7 mb-0.5"}),A.jsx("span",{className:"text-[10px] font-bold font-orbitron",children:"DRIFT"})]}),A.jsxs("button",{onTouchStart:v,onTouchEnd:_,onMouseDown:v,onMouseUp:_,className:`w-20 h-20 rounded-2xl glass-panel border border-amber-500/40 flex flex-col items-center justify-center text-amber-300 transition-all ${a?"bg-amber-500/40 scale-95 shadow-[0_0_20px_#ffaa00]":"bg-amber-950/30"}`,children:[A.jsx(pf,{className:"w-7 h-7 mb-0.5 animate-pulse"}),A.jsx("span",{className:"text-[10px] font-bold font-orbitron",children:"NITRO"})]})]})]})},U1=()=>{const{initSaveData:s}=kn(),[e,t]=jt.useState(0);return jt.useEffect(()=>{const r=setInterval(()=>{t(a=>a>=100?(clearInterval(r),s(),100):a+5)},40);return()=>clearInterval(r)},[s]),A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-black to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 text-center space-y-4",children:[A.jsx("h1",{className:"text-6xl font-black tracking-widest neon-text-cyan font-orbitron animate-pulse",children:"NEON DRIFT"}),A.jsx("p",{className:"text-sm text-cyan-300/80 tracking-widest font-mono uppercase",children:"Initializing Synthwave Physics Engine..."}),A.jsx("div",{className:"w-80 h-3 glass-panel rounded-full overflow-hidden p-0.5 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,243,255,0.3)] mx-auto mt-8",children:A.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full transition-all duration-75 shadow-[0_0_10px_#00f3ff]",style:{width:`${e}%`}})}),A.jsxs("div",{className:"flex justify-between w-80 text-xs font-mono text-cyan-400/60 mx-auto pt-1",children:[A.jsx("span",{children:"SYSTEM READY"}),A.jsxs("span",{children:[e,"%"]})]})]})]})},F1=()=>{const{setScreen:s,setGameMode:e}=kn(),t=r=>{e(r),s("MAP_SELECT")};return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-purple-950/20 to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 text-center mb-8",children:[A.jsx("h1",{className:"text-6xl md:text-7xl font-black tracking-widest neon-text-cyan font-orbitron drop-shadow-2xl",children:"NEON DRIFT"}),A.jsx("p",{className:"text-cyan-300/80 font-mono tracking-widest text-sm uppercase mt-2",children:"CYBERPUNK ARCADE DRIFT SIMULATOR"})]}),A.jsxs("div",{className:"z-10 flex flex-col gap-4 w-80 md:w-96",children:[A.jsx("button",{onClick:()=>t("ENDLESS"),className:"group relative px-6 py-4 rounded-xl glass-panel neon-border-cyan hover:bg-cyan-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,243,255,0.2)]",children:A.jsxs("div",{className:"flex items-center gap-3",children:[A.jsx("div",{className:"p-2 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all",children:A.jsx($l,{className:"w-6 h-6 fill-current"})}),A.jsxs("div",{className:"text-left",children:[A.jsx("span",{className:"block text-lg font-bold font-orbitron text-white",children:"ENDLESS DRIFT"}),A.jsx("span",{className:"text-xs text-cyan-300/70 font-mono",children:"Endless raceway with increasing heat"})]})]})}),A.jsx("button",{onClick:()=>t("TIME_TRIAL"),className:"group relative px-6 py-4 rounded-xl glass-panel neon-border-purple hover:bg-purple-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(157,78,221,0.2)]",children:A.jsxs("div",{className:"flex items-center gap-3",children:[A.jsx("div",{className:"p-2 rounded-lg bg-purple-500/20 text-purple-400 group-hover:bg-purple-400 group-hover:text-black transition-all",children:A.jsx(Bg,{className:"w-6 h-6"})}),A.jsxs("div",{className:"text-left",children:[A.jsx("span",{className:"block text-lg font-bold font-orbitron text-white",children:"TIME TRIAL"}),A.jsx("span",{className:"text-xs text-purple-300/70 font-mono",children:"Checkpoint racing against the clock"})]})]})}),A.jsx("button",{onClick:()=>t("DAILY_CHALLENGE"),className:"group relative px-6 py-4 rounded-xl glass-panel neon-border-pink hover:bg-pink-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,0,127,0.2)]",children:A.jsxs("div",{className:"flex items-center gap-3",children:[A.jsx("div",{className:"p-2 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-400 group-hover:text-black transition-all",children:A.jsx(df,{className:"w-6 h-6"})}),A.jsxs("div",{className:"text-left",children:[A.jsx("span",{className:"block text-lg font-bold font-orbitron text-white",children:"DAILY CHALLENGE"}),A.jsx("span",{className:"text-xs text-pink-300/70 font-mono",children:"Today's seeded track & rewards"})]})]})}),A.jsxs("div",{className:"grid grid-cols-3 gap-3 mt-4",children:[A.jsxs("button",{onClick:()=>s("GARAGE"),className:"p-3 glass-panel rounded-xl border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 flex flex-col items-center gap-1.5 transition-all hover:scale-105",children:[A.jsx(x1,{className:"w-5 h-5"}),A.jsx("span",{className:"text-xs font-bold font-orbitron",children:"GARAGE"})]}),A.jsxs("button",{onClick:()=>s("LEADERBOARD"),className:"p-3 glass-panel rounded-xl border border-purple-500/30 hover:bg-purple-500/20 text-purple-400 flex flex-col items-center gap-1.5 transition-all hover:scale-105",children:[A.jsx(ta,{className:"w-5 h-5"}),A.jsx("span",{className:"text-xs font-bold font-orbitron",children:"SCORES"})]}),A.jsxs("button",{onClick:()=>s("ACHIEVEMENTS"),className:"p-3 glass-panel rounded-xl border border-amber-500/30 hover:bg-amber-500/20 text-amber-400 flex flex-col items-center gap-1.5 transition-all hover:scale-105",children:[A.jsx(kg,{className:"w-5 h-5"}),A.jsx("span",{className:"text-xs font-bold font-orbitron",children:"BADGES"})]})]})]})]})},O1=()=>{const{progress:s,selectedVehicleId:e,selectVehicle:t,buyVehicle:r}=kn(),[a,l]=jt.useState(e),u=jt.useRef(null),d=jt.useRef(null),h=ns.find(x=>x.id===a)||ns[0],m=s.unlockedVehicles.includes(h.id),v=e===h.id;jt.useEffect(()=>{if(u.current&&!d.current){const x=new Fg;x.init(u.current),x.setVehicle(h),d.current=x}return()=>{d.current&&(d.current.destroy(),d.current=null)}},[]),jt.useEffect(()=>{d.current&&d.current.setVehicle(h)},[h]);const _=async()=>{m?t(h.id):await r(h.id)};return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col md:flex-row items-center justify-between relative overflow-hidden pt-16 p-6",children:[A.jsxs("div",{className:"w-full md:w-3/5 h-64 md:h-full relative rounded-2xl overflow-hidden glass-panel border border-cyan-500/30",children:[A.jsx("div",{ref:u,className:"w-full h-full"}),A.jsx("div",{className:"absolute top-4 left-4 font-orbitron text-xl font-bold text-cyan-400 tracking-wider",children:h.name})]}),A.jsxs("div",{className:"w-full md:w-2/5 h-full flex flex-col justify-between gap-4 p-4 glass-panel rounded-2xl border border-purple-500/30 ml-0 md:ml-4",children:[A.jsxs("div",{children:[A.jsx("h3",{className:"text-xs uppercase tracking-widest text-purple-400 font-mono mb-3",children:"SELECT VEHICLE"}),A.jsx("div",{className:"grid grid-cols-5 gap-2",children:ns.map(x=>{const S=s.unlockedVehicles.includes(x.id),E=x.id===a;return A.jsxs("button",{onClick:()=>l(x.id),className:`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${E?"border-cyan-400 bg-cyan-500/20 shadow-[0_0_15px_#00f3ff]":S?"border-purple-500/40 bg-purple-950/20 hover:border-purple-400":"border-gray-800 bg-gray-900/40 opacity-60"}`,children:[A.jsx("span",{className:"text-[10px] font-bold font-orbitron truncate w-full text-center",children:x.name.split(" ")[0]}),!S&&A.jsx(Vg,{className:"w-3 h-3 text-amber-400 mt-1"})]},x.id)})})]}),A.jsxs("div",{className:"space-y-3 font-mono text-sm",children:[A.jsx("p",{className:"text-xs text-gray-400 italic mb-2",children:h.description}),A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between text-xs text-cyan-300 mb-1",children:[A.jsxs("span",{className:"flex items-center gap-1.5",children:[A.jsx(T1,{className:"w-3.5 h-3.5"})," TOP SPEED"]}),A.jsxs("span",{children:[h.stats.topSpeed*4," km/h"]})]}),A.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-cyan-500/30",children:A.jsx("div",{className:"h-full bg-cyan-400",style:{width:`${h.stats.topSpeed/65*100}%`}})})]}),A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between text-xs text-purple-300 mb-1",children:[A.jsxs("span",{className:"flex items-center gap-1.5",children:[A.jsx(pf,{className:"w-3.5 h-3.5"})," ACCELERATION"]}),A.jsxs("span",{children:[h.stats.acceleration," m/s²"]})]}),A.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-purple-500/30",children:A.jsx("div",{className:"h-full bg-purple-400",style:{width:`${h.stats.acceleration/30*100}%`}})})]}),A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between text-xs text-pink-300 mb-1",children:[A.jsxs("span",{className:"flex items-center gap-1.5",children:[A.jsx(zg,{className:"w-3.5 h-3.5"})," DRIFT FACTOR"]}),A.jsxs("span",{children:[h.stats.driftFactor,"x"]})]}),A.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-pink-500/30",children:A.jsx("div",{className:"h-full bg-pink-400",style:{width:`${h.stats.driftFactor/2*100}%`}})})]}),A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between text-xs text-amber-300 mb-1",children:[A.jsxs("span",{className:"flex items-center gap-1.5",children:[A.jsx(R1,{className:"w-3.5 h-3.5"})," BOOST POWER"]}),A.jsxs("span",{children:[h.stats.boostPower,"x"]})]}),A.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-amber-500/30",children:A.jsx("div",{className:"h-full bg-amber-400",style:{width:`${h.stats.boostPower/2*100}%`}})})]})]}),A.jsx("button",{onClick:_,disabled:v||!m&&s.coins<h.price,className:`w-full py-4 rounded-xl font-orbitron font-bold tracking-wider text-center transition-all ${v?"bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 cursor-default":m?"bg-cyan-400 text-black hover:bg-cyan-300 shadow-[0_0_20px_#00f3ff]":s.coins>=h.price?"bg-amber-400 text-black hover:bg-amber-300 shadow-[0_0_20px_#ffaa00]":"bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed"}`,children:v?A.jsxs("span",{className:"flex items-center justify-center gap-2",children:[A.jsx(y1,{className:"w-5 h-5"})," EQUIPPED"]}):m?"EQUIP VEHICLE":`UNLOCK VEHICLE (${h.price} COINS)`})]})]})},k1=()=>{const{setScreen:s,gameMode:e,selectedTrackId:t,selectTrack:r}=kn(),a=l=>{r(l),s("PLAYING")};return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-black to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 text-center mb-6",children:[A.jsx("h2",{className:"text-4xl font-extrabold tracking-wider neon-text-cyan font-orbitron",children:"SELECT RACEWAY"}),A.jsxs("p",{className:"text-xs text-cyan-300/80 font-mono tracking-widest uppercase mt-1",children:["MODE: ",e," // CHOOSE NEON ENVIRONMENT"]})]}),A.jsx("div",{className:"z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl",children:Ov.map(l=>{const u=t===l.id;return A.jsxs("div",{onClick:()=>r(l.id),className:`p-5 rounded-2xl glass-panel border cursor-pointer transition-all duration-300 hover:scale-105 flex flex-col justify-between ${u?"border-cyan-400 bg-cyan-950/40 shadow-[0_0_25px_rgba(0,243,255,0.4)]":"border-purple-500/30 bg-purple-950/10 hover:border-purple-400"}`,children:[A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between items-center mb-3",children:[A.jsx("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40",children:l.difficulty}),A.jsx(E1,{className:"w-4 h-4 text-cyan-400"})]}),A.jsx("h3",{className:"text-lg font-bold font-orbitron text-white mb-2",children:l.name}),A.jsx("p",{className:"text-xs text-gray-400 font-mono leading-relaxed mb-4",children:l.description})]}),A.jsxs("button",{onClick:d=>{d.stopPropagation(),a(l.id)},className:"w-full py-3 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_#00f3ff]",children:[A.jsx($l,{className:"w-4 h-4 fill-current"})," RACE NOW"]})]},l.id)})})]})},B1=({onPause:s,timeRemaining:e})=>{const{liveScore:t,liveMultiplier:r,liveSpeedKmh:a,liveNitro:l,liveCoins:u,gameMode:d}=kn();return A.jsxs("div",{className:"fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 select-none font-mono",children:[A.jsxs("div",{className:"flex justify-between items-start pointer-events-auto",children:[A.jsxs("div",{className:"glass-panel p-4 rounded-2xl neon-border-cyan bg-cyan-950/40",children:[A.jsx("p",{className:"text-xs text-cyan-400 uppercase tracking-widest",children:"DRIFT SCORE"}),A.jsx("h2",{className:"text-3xl font-extrabold font-orbitron text-white tracking-wider",children:t.toLocaleString()}),r>1&&A.jsxs("div",{className:"mt-1 inline-block px-2.5 py-0.5 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-400 text-xs font-bold font-orbitron animate-pulse",children:[r,"x COMBO MULTIPLIER"]})]}),d==="TIME_TRIAL"&&A.jsxs("div",{className:"glass-panel px-6 py-3 rounded-2xl neon-border-pink bg-pink-950/40 text-center",children:[A.jsxs("p",{className:"text-xs text-pink-400 uppercase tracking-widest flex items-center justify-center gap-1.5",children:[A.jsx(Bg,{className:"w-4 h-4"})," TIME REMAINING"]}),A.jsxs("h3",{className:"text-2xl font-black font-orbitron text-white mt-0.5",children:[e!==void 0?e:0,"s"]})]}),A.jsxs("div",{className:"flex items-center gap-3",children:[A.jsxs("div",{className:"glass-panel px-4 py-2 rounded-xl border border-amber-500/30 flex items-center gap-2 text-amber-300",children:[A.jsx(ql,{className:"w-4 h-4 text-amber-400"}),A.jsx("span",{className:"font-bold",children:u})]}),A.jsx("button",{onClick:s,className:"p-3 rounded-xl glass-panel neon-border-cyan bg-cyan-950/50 text-cyan-400 hover:bg-cyan-800/40 transition-all pointer-events-auto shadow-[0_0_15px_#00f3ff]",title:"Pause Game",children:A.jsx(C1,{className:"w-5 h-5 fill-current"})})]})]}),A.jsxs("div",{className:"flex justify-between items-end",children:[A.jsxs("div",{className:"glass-panel p-4 rounded-2xl border border-purple-500/30 bg-purple-950/30",children:[A.jsx("p",{className:"text-xs text-purple-400 uppercase tracking-widest",children:"VELOCITY"}),A.jsxs("div",{className:"flex items-baseline gap-1",children:[A.jsx("span",{className:"text-4xl font-black font-orbitron text-white",children:a}),A.jsx("span",{className:"text-xs text-purple-300",children:"KM/H"})]})]}),A.jsxs("div",{className:"glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-950/30 w-64",children:[A.jsxs("div",{className:"flex justify-between items-center text-xs text-amber-400 mb-1.5 font-orbitron font-bold",children:[A.jsxs("span",{className:"flex items-center gap-1.5",children:[A.jsx(pf,{className:"w-4 h-4 animate-pulse"})," NITRO BOOST"]}),A.jsxs("span",{children:[Math.floor(l),"%"]})]}),A.jsx("div",{className:"h-3 bg-gray-900 rounded-full overflow-hidden border border-amber-500/40 p-0.5",children:A.jsx("div",{className:"h-full bg-gradient-to-r from-amber-500 to-pink-500 rounded-full transition-all shadow-[0_0_10px_#ffaa00]",style:{width:`${l}%`}})})]})]})]})},z1=({onResume:s,onRestart:e})=>{const{setScreen:t}=kn();return A.jsx("div",{className:"fixed inset-0 z-50 glass-panel bg-black/80 flex items-center justify-center p-6",children:A.jsxs("div",{className:"w-80 md:w-96 glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/90 text-center space-y-4",children:[A.jsx("h2",{className:"text-3xl font-black font-orbitron neon-text-cyan tracking-widest",children:"GAME PAUSED"}),A.jsx("p",{className:"text-xs font-mono text-cyan-300/70 uppercase",children:"SYSTEM STANDBY"}),A.jsxs("div",{className:"space-y-3 pt-4",children:[A.jsxs("button",{onClick:s,className:"w-full py-3.5 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_#00f3ff]",children:[A.jsx($l,{className:"w-4 h-4 fill-current"})," RESUME RACE"]}),A.jsxs("button",{onClick:e,className:"w-full py-3.5 rounded-xl glass-panel border border-purple-500/40 text-purple-300 hover:bg-purple-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[A.jsx(Gg,{className:"w-4 h-4"})," RESTART RACE"]}),A.jsxs("button",{onClick:()=>t("SETTINGS"),className:"w-full py-3.5 rounded-xl glass-panel border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[A.jsx(hf,{className:"w-4 h-4"})," SETTINGS"]}),A.jsxs("button",{onClick:()=>t("MENU"),className:"w-full py-3.5 rounded-xl glass-panel border border-red-500/40 text-red-400 hover:bg-red-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[A.jsx(ff,{className:"w-4 h-4"})," MAIN MENU"]})]})]})})},V1=({onPlayAgain:s})=>{const{lastRunSummary:e,setScreen:t,gameMode:r}=kn();return e?A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-950/30 via-black to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 w-full max-w-md glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/40 text-center space-y-4",children:[A.jsx("h2",{className:"text-4xl font-black font-orbitron neon-text-pink tracking-widest",children:"RACE OVER"}),A.jsxs("p",{className:"text-xs font-mono text-pink-300/70 uppercase tracking-widest",children:["MODE: ",r," // TELEMETRY SUMMARY"]}),e.isNewHighScore&&A.jsxs("div",{className:"py-2 px-4 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-orbitron font-bold text-sm flex items-center justify-center gap-2 animate-bounce",children:[A.jsx(ta,{className:"w-5 h-5 text-amber-400"})," NEW HIGH SCORE!"]}),A.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-2",children:[A.jsxs("div",{className:"p-3 rounded-xl glass-panel border border-cyan-500/30 text-left",children:[A.jsx("span",{className:"text-[10px] text-cyan-400 font-mono block",children:"FINAL SCORE"}),A.jsx("span",{className:"text-xl font-bold font-orbitron text-white",children:e.score.toLocaleString()})]}),A.jsxs("div",{className:"p-3 rounded-xl glass-panel border border-pink-500/30 text-left",children:[A.jsxs("span",{className:"text-[10px] text-pink-400 font-mono flex items-center gap-1",children:[A.jsx(w1,{className:"w-3 h-3"})," MAX COMBO"]}),A.jsxs("span",{className:"text-xl font-bold font-orbitron text-white",children:[e.maxCombo,"x"]})]}),A.jsxs("div",{className:"p-3 rounded-xl glass-panel border border-amber-500/30 text-left col-span-2 flex justify-between items-center",children:[A.jsxs("div",{children:[A.jsx("span",{className:"text-[10px] text-amber-400 font-mono block",children:"COINS EARNED"}),A.jsxs("span",{className:"text-xl font-bold font-orbitron text-white",children:["+",e.coins," COINS"]})]}),A.jsx(ql,{className:"w-8 h-8 text-amber-400 animate-pulse"})]})]}),A.jsxs("div",{className:"space-y-3 pt-4",children:[A.jsxs("button",{onClick:s,className:"w-full py-4 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_#00f3ff]",children:[A.jsx(Gg,{className:"w-5 h-5"})," RACE AGAIN"]}),A.jsxs("button",{onClick:()=>t("MENU"),className:"w-full py-3.5 rounded-xl glass-panel border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[A.jsx(ff,{className:"w-4 h-4"})," MAIN MENU"]})]})]})]}):null},G1=()=>{const{leaderboard:s}=kn(),[e,t]=jt.useState("ENDLESS"),r=s.filter(a=>a.mode===e);return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-950/30 via-black to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 w-full max-w-2xl glass-panel p-6 rounded-2xl neon-border-purple bg-purple-950/30",children:[A.jsxs("div",{className:"flex justify-between items-center mb-6",children:[A.jsxs("div",{children:[A.jsxs("h2",{className:"text-3xl font-extrabold font-orbitron neon-text-purple tracking-wider flex items-center gap-2",children:[A.jsx(ta,{className:"w-7 h-7 text-amber-400"})," LEADERBOARD"]}),A.jsx("p",{className:"text-xs font-mono text-purple-300/70 uppercase",children:"TOP PERSISTENT HIGH SCORES"})]}),A.jsx("div",{className:"flex gap-2 font-mono text-xs",children:["ENDLESS","TIME_TRIAL","DAILY_CHALLENGE"].map(a=>A.jsx("button",{onClick:()=>t(a),className:`px-3 py-1.5 rounded-lg border transition-all ${e===a?"border-purple-400 bg-purple-500/30 text-purple-200 font-bold":"border-purple-500/20 text-gray-400 hover:text-white"}`,children:a.replace("_"," ")},a))})]}),A.jsx("div",{className:"space-y-2 font-mono max-h-96 overflow-y-auto pr-1",children:r.length===0?A.jsx("div",{className:"text-center py-12 text-gray-500 text-sm",children:"No high scores logged for this mode yet. Start a race!"}):r.map((a,l)=>A.jsxs("div",{className:`p-3 rounded-xl flex items-center justify-between border transition-all ${l===0?"border-amber-500/50 bg-amber-500/10 text-amber-300":l===1?"border-cyan-500/40 bg-cyan-500/10 text-cyan-300":l===2?"border-pink-500/40 bg-pink-500/10 text-pink-300":"border-gray-800 bg-gray-900/30 text-gray-300"}`,children:[A.jsxs("div",{className:"flex items-center gap-4",children:[A.jsxs("span",{className:"font-bold text-lg font-orbitron w-6 text-center",children:["#",l+1]}),A.jsxs("div",{children:[A.jsx("span",{className:"font-bold font-orbitron text-sm block",children:a.playerName}),A.jsxs("span",{className:"text-[10px] text-gray-400 flex items-center gap-2",children:[A.jsxs("span",{children:["VEHICLE: ",a.vehicleId.toUpperCase()]}),A.jsx("span",{children:"•"}),A.jsxs("span",{children:["MAX COMBO: ",a.maxCombo,"x"]})]})]})]}),A.jsxs("div",{className:"text-right",children:[A.jsx("span",{className:"font-bold text-lg font-orbitron block",children:a.score.toLocaleString()}),A.jsxs("span",{className:"text-[10px] text-gray-400 flex items-center justify-end gap-1",children:[A.jsx(df,{className:"w-3 h-3"})," ",a.date]})]})]},a.id))})]})]})},H1=()=>{const{progress:s}=kn();return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/20 via-black to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 w-full max-w-3xl glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/20",children:[A.jsxs("div",{className:"mb-6",children:[A.jsxs("h2",{className:"text-3xl font-extrabold font-orbitron neon-text-pink tracking-wider flex items-center gap-2",children:[A.jsx(kg,{className:"w-7 h-7 text-amber-400"})," ACHIEVEMENTS & BADGES"]}),A.jsxs("p",{className:"text-xs font-mono text-pink-300/70 uppercase mt-1",children:["UNLOCKED ",Object.keys(s.achievements).length," OF ",ld.length," BADGES"]})]}),A.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 font-mono",children:ld.map(e=>{const t=!!s.achievements[e.id]?.unlocked;return A.jsxs("div",{className:`p-4 rounded-xl border flex items-start gap-3 transition-all ${t?"border-amber-500/40 bg-amber-500/10 text-amber-200":"border-gray-800 bg-gray-900/40 text-gray-500 opacity-70"}`,children:[A.jsx("div",{className:`p-2.5 rounded-lg ${t?"bg-amber-500/20 text-amber-400":"bg-gray-800 text-gray-600"}`,children:t?A.jsx(M1,{className:"w-6 h-6"}):A.jsx(Vg,{className:"w-6 h-6"})}),A.jsxs("div",{className:"flex-1",children:[A.jsxs("div",{className:"flex justify-between items-center mb-1",children:[A.jsx("h4",{className:"font-bold font-orbitron text-sm text-white",children:e.title}),A.jsxs("span",{className:"text-xs font-mono text-amber-400 flex items-center gap-1",children:[A.jsx(ql,{className:"w-3 h-3"})," +",e.rewardCoins]})]}),A.jsx("p",{className:"text-xs text-gray-400 leading-relaxed",children:e.description})]})]},e.id)})})]})]})},W1=()=>{const{setScreen:s,setGameMode:e,progress:t}=kn(),r=new Date().toISOString().split("T")[0],a=t.dailyChallenge.lastCompletedDate===r,l=()=>{e("DAILY_CHALLENGE"),s("PLAYING")};return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-950/30 via-black to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 w-full max-w-lg glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/30 text-center space-y-4 font-mono",children:[A.jsx("div",{className:"inline-block p-3 rounded-2xl bg-pink-500/20 text-pink-400 border border-pink-500/40 mx-auto",children:A.jsx(df,{className:"w-8 h-8"})}),A.jsx("h2",{className:"text-3xl font-extrabold font-orbitron neon-text-pink tracking-wider",children:"DAILY CHALLENGE"}),A.jsxs("p",{className:"text-xs text-pink-300/70 uppercase font-mono",children:["DATE: ",r," // SEEDED PROCEDURAL RACEWAY"]}),A.jsxs("div",{className:"p-4 rounded-xl glass-panel border border-pink-500/30 text-left space-y-2 text-sm",children:[A.jsxs("div",{className:"flex justify-between items-center text-xs text-pink-400 font-orbitron font-bold",children:[A.jsx("span",{children:"TARGET GOAL"}),A.jsx("span",{children:"20,000 PTS"})]}),A.jsx("p",{className:"text-xs text-gray-300 leading-relaxed",children:"Race on today's unique seed map without crashing. Clear the course to earn 200 Bonus Coins!"})]}),a?A.jsxs("div",{className:"py-4 px-6 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-orbitron font-bold text-sm flex items-center justify-center gap-2",children:[A.jsx(S1,{className:"w-5 h-5 text-amber-400"})," DAILY CHALLENGE COMPLETED TODAY!"]}):A.jsxs("button",{onClick:l,className:"w-full py-4 rounded-xl bg-pink-500 text-white font-orbitron font-bold text-sm hover:bg-pink-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_#ff007f]",children:[A.jsx($l,{className:"w-5 h-5 fill-current"})," START DAILY RACE"]}),A.jsxs("div",{className:"pt-2 text-xs text-gray-400 flex items-center justify-center gap-2",children:[A.jsx(ta,{className:"w-4 h-4 text-amber-400"}),A.jsxs("span",{children:["YOUR DAILY BEST: ",t.dailyChallenge.highScore.toLocaleString()," PTS"]})]})]})]})},j1=()=>{const{progress:s,updateSettings:e,resetAllProgress:t,setScreen:r}=kn(),a=h=>{const m=parseFloat(h.target.value);dn.setVolumes(m,s.settings.sfxVolume,s.settings.musicVolume),e({masterVolume:m})},l=h=>{const m=parseFloat(h.target.value);dn.setVolumes(s.settings.masterVolume,m,s.settings.musicVolume),e({sfxVolume:m})},u=h=>{const m=parseFloat(h.target.value);dn.setVolumes(s.settings.masterVolume,s.settings.sfxVolume,m),e({musicVolume:m})},d=async()=>{confirm("Are you sure you want to reset all progress, scores, and unlocked vehicles?")&&(await t(),alert("Progress reset complete."))};return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[A.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-black to-black pointer-events-none"}),A.jsxs("div",{className:"z-10 w-full max-w-xl glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/30 font-mono space-y-6",children:[A.jsxs("div",{className:"flex justify-between items-center border-b border-cyan-500/20 pb-4",children:[A.jsxs("h2",{className:"text-2xl font-extrabold font-orbitron neon-text-cyan tracking-wider flex items-center gap-2",children:[A.jsx(hf,{className:"w-6 h-6"})," SYSTEM SETTINGS"]}),A.jsxs("button",{onClick:()=>r("MENU"),className:"p-2 rounded-lg glass-panel border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs flex items-center gap-1.5 font-orbitron",children:[A.jsx(_1,{className:"w-4 h-4"})," BACK"]})]}),A.jsxs("div",{className:"space-y-4",children:[A.jsxs("h3",{className:"text-xs uppercase tracking-widest text-cyan-400 font-orbitron flex items-center gap-2",children:[A.jsx(Hg,{className:"w-4 h-4"})," AUDIO SYNTHESIZER"]}),A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between text-xs text-gray-300 mb-1",children:[A.jsx("span",{children:"MASTER VOLUME"}),A.jsxs("span",{children:[Math.round(s.settings.masterVolume*100),"%"]})]}),A.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.settings.masterVolume,onChange:a,className:"w-full accent-cyan-400 cursor-pointer"})]}),A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between text-xs text-gray-300 mb-1",children:[A.jsx("span",{children:"SFX VOLUME"}),A.jsxs("span",{children:[Math.round(s.settings.sfxVolume*100),"%"]})]}),A.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.settings.sfxVolume,onChange:l,className:"w-full accent-purple-400 cursor-pointer"})]}),A.jsxs("div",{children:[A.jsxs("div",{className:"flex justify-between text-xs text-gray-300 mb-1",children:[A.jsx("span",{children:"SYNTHWAVE MUSIC VOLUME"}),A.jsxs("span",{children:[Math.round(s.settings.musicVolume*100),"%"]})]}),A.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.settings.musicVolume,onChange:u,className:"w-full accent-pink-400 cursor-pointer"})]})]}),A.jsxs("div",{className:"space-y-3 pt-2 border-t border-cyan-500/20",children:[A.jsxs("h3",{className:"text-xs uppercase tracking-widest text-cyan-400 font-orbitron flex items-center gap-2",children:[A.jsx(A1,{className:"w-4 h-4"})," VISUAL EFFECTS"]}),A.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[A.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[A.jsx("span",{children:"NEON BLOOM GLOW"}),A.jsx("input",{type:"checkbox",checked:s.settings.bloomEnabled,onChange:h=>e({bloomEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]}),A.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[A.jsx("span",{children:"PARTICLE SMOKE & NITRO"}),A.jsx("input",{type:"checkbox",checked:s.settings.particlesEnabled,onChange:h=>e({particlesEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]}),A.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[A.jsx("span",{children:"SCREEN SHAKE IMPULSE"}),A.jsx("input",{type:"checkbox",checked:s.settings.screenShakeEnabled,onChange:h=>e({screenShakeEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]}),A.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[A.jsx("span",{children:"ON-SCREEN TOUCH CONTROLS"}),A.jsx("input",{type:"checkbox",checked:s.settings.touchControlsEnabled,onChange:h=>e({touchControlsEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]})]})]}),A.jsx("div",{className:"pt-2 border-t border-red-500/20",children:A.jsxs("button",{onClick:d,className:"w-full py-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30 text-xs font-orbitron font-bold flex items-center justify-center gap-2 transition-all",children:[A.jsx(b1,{className:"w-4 h-4"})," RESET ALL PLAYER DATA & HIGH SCORES"]})})]})]})};function X1(){const{currentScreen:s,setScreen:e,gameMode:t,selectedVehicleId:r,updateLiveTelemetry:a,addRunCoins:l,finishRun:u,progress:d}=kn(),h=jt.useRef(null),m=jt.useRef(null),[v,_]=jt.useState(!1),[x,S]=jt.useState(60);jt.useEffect(()=>{if(s==="PLAYING"&&h.current){const g=ns.find(P=>P.id===r)||ns[0],I=new p1(g);m.current=I;const D=t==="DAILY_CHALLENGE"?new Date().toISOString().split("T")[0]:Date.now();I.init(h.current,t,D),I.setCallbacks({onScoreUpdate:(P,W,O,F)=>{a(P,W,O,F),t==="TIME_TRIAL"&&S(I.getTimeRemaining())},onCoinCollected:()=>{l(1)},onGameOver:(P,W,O)=>{u(P,W,O)}}),I.start(),_(!1)}return()=>{m.current&&(m.current.destroy(),m.current=null)}},[s,r,t,a,l,u]);const E=()=>{m.current&&(m.current.pause(),_(!0))},T=()=>{m.current&&(m.current.resume(),_(!1))},y=()=>{m.current&&(m.current.destroy(),m.current=null),e("PLAYING")};return A.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white relative overflow-hidden select-none",children:[A.jsx(L1,{}),A.jsx(D1,{}),s==="LOADING"&&A.jsx(U1,{}),s==="MENU"&&A.jsx(F1,{}),s==="GARAGE"&&A.jsx(O1,{}),s==="MAP_SELECT"&&A.jsx(k1,{}),s==="PLAYING"&&A.jsxs("div",{className:"w-full h-full relative",children:[A.jsx("div",{ref:h,className:"w-full h-full"}),A.jsx(B1,{onPause:E,timeRemaining:x}),d.settings.touchControlsEnabled&&A.jsx(I1,{}),v&&A.jsx(z1,{onResume:T,onRestart:y})]}),s==="GAME_OVER"&&A.jsx(V1,{onPlayAgain:y}),s==="LEADERBOARD"&&A.jsx(G1,{}),s==="ACHIEVEMENTS"&&A.jsx(H1,{}),s==="DAILY_CHALLENGE"&&A.jsx(W1,{}),s==="SETTINGS"&&A.jsx(j1,{})]})}Nv.createRoot(document.getElementById("root")).render(A.jsx(X1,{}));
