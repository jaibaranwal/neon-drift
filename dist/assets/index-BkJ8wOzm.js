(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function r0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Pu={exports:{}},Vo={},Nu={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gp;function bv(){if(Gp)return ft;Gp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function x(U){return U===null||typeof U!="object"?null:(U=_&&U[_]||U["@@iterator"],typeof U=="function"?U:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function y(U,re,Ie){this.props=U,this.context=re,this.refs=T,this.updater=Ie||S}y.prototype.isReactComponent={},y.prototype.setState=function(U,re){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,re,"setState")},y.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function v(){}v.prototype=y.prototype;function I(U,re,Ie){this.props=U,this.context=re,this.refs=T,this.updater=Ie||S}var D=I.prototype=new v;D.constructor=I,E(D,y.prototype),D.isPureReactComponent=!0;var P=Array.isArray,j=Object.prototype.hasOwnProperty,k={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function W(U,re,Ie){var J,fe={},Ee=null,xe=null;if(re!=null)for(J in re.ref!==void 0&&(xe=re.ref),re.key!==void 0&&(Ee=""+re.key),re)j.call(re,J)&&!F.hasOwnProperty(J)&&(fe[J]=re[J]);var Te=arguments.length-2;if(Te===1)fe.children=Ie;else if(1<Te){for(var Ue=Array(Te),Qe=0;Qe<Te;Qe++)Ue[Qe]=arguments[Qe+2];fe.children=Ue}if(U&&U.defaultProps)for(J in Te=U.defaultProps,Te)fe[J]===void 0&&(fe[J]=Te[J]);return{$$typeof:s,type:U,key:Ee,ref:xe,props:fe,_owner:k.current}}function R(U,re){return{$$typeof:s,type:U.type,key:re,ref:U.ref,props:U.props,_owner:U._owner}}function b(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function z(U){var re={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Ie){return re[Ie]})}var ie=/\/+/g;function Z(U,re){return typeof U=="object"&&U!==null&&U.key!=null?z(""+U.key):re.toString(36)}function le(U,re,Ie,J,fe){var Ee=typeof U;(Ee==="undefined"||Ee==="boolean")&&(U=null);var xe=!1;if(U===null)xe=!0;else switch(Ee){case"string":case"number":xe=!0;break;case"object":switch(U.$$typeof){case s:case e:xe=!0}}if(xe)return xe=U,fe=fe(xe),U=J===""?"."+Z(xe,0):J,P(fe)?(Ie="",U!=null&&(Ie=U.replace(ie,"$&/")+"/"),le(fe,re,Ie,"",function(Qe){return Qe})):fe!=null&&(b(fe)&&(fe=R(fe,Ie+(!fe.key||xe&&xe.key===fe.key?"":(""+fe.key).replace(ie,"$&/")+"/")+U)),re.push(fe)),1;if(xe=0,J=J===""?".":J+":",P(U))for(var Te=0;Te<U.length;Te++){Ee=U[Te];var Ue=J+Z(Ee,Te);xe+=le(Ee,re,Ie,Ue,fe)}else if(Ue=x(U),typeof Ue=="function")for(U=Ue.call(U),Te=0;!(Ee=U.next()).done;)Ee=Ee.value,Ue=J+Z(Ee,Te++),xe+=le(Ee,re,Ie,Ue,fe);else if(Ee==="object")throw re=String(U),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return xe}function de(U,re,Ie){if(U==null)return U;var J=[],fe=0;return le(U,J,"","",function(Ee){return re.call(Ie,Ee,fe++)}),J}function ae(U){if(U._status===-1){var re=U._result;re=re(),re.then(function(Ie){(U._status===0||U._status===-1)&&(U._status=1,U._result=Ie)},function(Ie){(U._status===0||U._status===-1)&&(U._status=2,U._result=Ie)}),U._status===-1&&(U._status=0,U._result=re)}if(U._status===1)return U._result.default;throw U._result}var ue={current:null},V={transition:null},ce={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:V,ReactCurrentOwner:k};function oe(){throw Error("act(...) is not supported in production builds of React.")}return ft.Children={map:de,forEach:function(U,re,Ie){de(U,function(){re.apply(this,arguments)},Ie)},count:function(U){var re=0;return de(U,function(){re++}),re},toArray:function(U){return de(U,function(re){return re})||[]},only:function(U){if(!b(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},ft.Component=y,ft.Fragment=t,ft.Profiler=a,ft.PureComponent=I,ft.StrictMode=r,ft.Suspense=h,ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,ft.act=oe,ft.cloneElement=function(U,re,Ie){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var J=E({},U.props),fe=U.key,Ee=U.ref,xe=U._owner;if(re!=null){if(re.ref!==void 0&&(Ee=re.ref,xe=k.current),re.key!==void 0&&(fe=""+re.key),U.type&&U.type.defaultProps)var Te=U.type.defaultProps;for(Ue in re)j.call(re,Ue)&&!F.hasOwnProperty(Ue)&&(J[Ue]=re[Ue]===void 0&&Te!==void 0?Te[Ue]:re[Ue])}var Ue=arguments.length-2;if(Ue===1)J.children=Ie;else if(1<Ue){Te=Array(Ue);for(var Qe=0;Qe<Ue;Qe++)Te[Qe]=arguments[Qe+2];J.children=Te}return{$$typeof:s,type:U.type,key:fe,ref:Ee,props:J,_owner:xe}},ft.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},ft.createElement=W,ft.createFactory=function(U){var re=W.bind(null,U);return re.type=U,re},ft.createRef=function(){return{current:null}},ft.forwardRef=function(U){return{$$typeof:d,render:U}},ft.isValidElement=b,ft.lazy=function(U){return{$$typeof:g,_payload:{_status:-1,_result:U},_init:ae}},ft.memo=function(U,re){return{$$typeof:p,type:U,compare:re===void 0?null:re}},ft.startTransition=function(U){var re=V.transition;V.transition={};try{U()}finally{V.transition=re}},ft.unstable_act=oe,ft.useCallback=function(U,re){return ue.current.useCallback(U,re)},ft.useContext=function(U){return ue.current.useContext(U)},ft.useDebugValue=function(){},ft.useDeferredValue=function(U){return ue.current.useDeferredValue(U)},ft.useEffect=function(U,re){return ue.current.useEffect(U,re)},ft.useId=function(){return ue.current.useId()},ft.useImperativeHandle=function(U,re,Ie){return ue.current.useImperativeHandle(U,re,Ie)},ft.useInsertionEffect=function(U,re){return ue.current.useInsertionEffect(U,re)},ft.useLayoutEffect=function(U,re){return ue.current.useLayoutEffect(U,re)},ft.useMemo=function(U,re){return ue.current.useMemo(U,re)},ft.useReducer=function(U,re,Ie){return ue.current.useReducer(U,re,Ie)},ft.useRef=function(U){return ue.current.useRef(U)},ft.useState=function(U){return ue.current.useState(U)},ft.useSyncExternalStore=function(U,re,Ie){return ue.current.useSyncExternalStore(U,re,Ie)},ft.useTransition=function(){return ue.current.useTransition()},ft.version="18.3.1",ft}var Hp;function Qd(){return Hp||(Hp=1,Nu.exports=bv()),Nu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wp;function Rv(){if(Wp)return Vo;Wp=1;var s=Qd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,p){var g,_={},x=null,S=null;p!==void 0&&(x=""+p),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(S=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(_[g]=h[g]);if(d&&d.defaultProps)for(g in h=d.defaultProps,h)_[g]===void 0&&(_[g]=h[g]);return{$$typeof:e,type:d,key:x,ref:S,props:_,_owner:a.current}}return Vo.Fragment=t,Vo.jsx=u,Vo.jsxs=u,Vo}var jp;function Pv(){return jp||(jp=1,Pu.exports=Rv()),Pu.exports}var w=Pv(),dl={},Lu={exports:{}},Fn={},Du={exports:{}},Iu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xp;function Nv(){return Xp||(Xp=1,(function(s){function e(V,ce){var oe=V.length;V.push(ce);e:for(;0<oe;){var U=oe-1>>>1,re=V[U];if(0<a(re,ce))V[U]=ce,V[oe]=re,oe=U;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var ce=V[0],oe=V.pop();if(oe!==ce){V[0]=oe;e:for(var U=0,re=V.length,Ie=re>>>1;U<Ie;){var J=2*(U+1)-1,fe=V[J],Ee=J+1,xe=V[Ee];if(0>a(fe,oe))Ee<re&&0>a(xe,fe)?(V[U]=xe,V[Ee]=oe,U=Ee):(V[U]=fe,V[J]=oe,U=J);else if(Ee<re&&0>a(xe,oe))V[U]=xe,V[Ee]=oe,U=Ee;else break e}}return ce}function a(V,ce){var oe=V.sortIndex-ce.sortIndex;return oe!==0?oe:V.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],p=[],g=1,_=null,x=3,S=!1,E=!1,T=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(V){for(var ce=t(p);ce!==null;){if(ce.callback===null)r(p);else if(ce.startTime<=V)r(p),ce.sortIndex=ce.expirationTime,e(h,ce);else break;ce=t(p)}}function P(V){if(T=!1,D(V),!E)if(t(h)!==null)E=!0,ae(j);else{var ce=t(p);ce!==null&&ue(P,ce.startTime-V)}}function j(V,ce){E=!1,T&&(T=!1,v(W),W=-1),S=!0;var oe=x;try{for(D(ce),_=t(h);_!==null&&(!(_.expirationTime>ce)||V&&!z());){var U=_.callback;if(typeof U=="function"){_.callback=null,x=_.priorityLevel;var re=U(_.expirationTime<=ce);ce=s.unstable_now(),typeof re=="function"?_.callback=re:_===t(h)&&r(h),D(ce)}else r(h);_=t(h)}if(_!==null)var Ie=!0;else{var J=t(p);J!==null&&ue(P,J.startTime-ce),Ie=!1}return Ie}finally{_=null,x=oe,S=!1}}var k=!1,F=null,W=-1,R=5,b=-1;function z(){return!(s.unstable_now()-b<R)}function ie(){if(F!==null){var V=s.unstable_now();b=V;var ce=!0;try{ce=F(!0,V)}finally{ce?Z():(k=!1,F=null)}}else k=!1}var Z;if(typeof I=="function")Z=function(){I(ie)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,de=le.port2;le.port1.onmessage=ie,Z=function(){de.postMessage(null)}}else Z=function(){y(ie,0)};function ae(V){F=V,k||(k=!0,Z())}function ue(V,ce){W=y(function(){V(s.unstable_now())},ce)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,ae(j))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(V){switch(x){case 1:case 2:case 3:var ce=3;break;default:ce=x}var oe=x;x=ce;try{return V()}finally{x=oe}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,ce){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var oe=x;x=V;try{return ce()}finally{x=oe}},s.unstable_scheduleCallback=function(V,ce,oe){var U=s.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?U+oe:U):oe=U,V){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=oe+re,V={id:g++,callback:ce,priorityLevel:V,startTime:oe,expirationTime:re,sortIndex:-1},oe>U?(V.sortIndex=oe,e(p,V),t(h)===null&&V===t(p)&&(T?(v(W),W=-1):T=!0,ue(P,oe-U))):(V.sortIndex=re,e(h,V),E||S||(E=!0,ae(j))),V},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(V){var ce=x;return function(){var oe=x;x=ce;try{return V.apply(this,arguments)}finally{x=oe}}}})(Iu)),Iu}var Yp;function Lv(){return Yp||(Yp=1,Du.exports=Nv()),Du.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function Dv(){if(qp)return Fn;qp=1;var s=Qd(),e=Lv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function x(n){return h.call(_,n)?!0:h.call(g,n)?!1:p.test(n)?_[n]=!0:(g[n]=!0,!1)}function S(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||S(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,o,c,f,m,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,I);y[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,I);y[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,I);y[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,i,o,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,f,c)&&(o=null),c||f===null?x(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):f.mustUseProperty?n[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,c=f.attributeNamespace,o===null?n.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,j=Symbol.for("react.element"),k=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),z=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),V=Symbol.iterator;function ce(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var oe=Object.assign,U;function re(n){if(U===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var Ie=!1;function J(n,i){if(!n||Ie)return"";Ie=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ee){var c=ee}Reflect.construct(n,[],i)}else{try{i.call()}catch(ee){c=ee}n.call(i.prototype)}else{try{throw Error()}catch(ee){c=ee}n()}}catch(ee){if(ee&&c&&typeof ee.stack=="string"){for(var f=ee.stack.split(`
`),m=c.stack.split(`
`),M=f.length-1,L=m.length-1;1<=M&&0<=L&&f[M]!==m[L];)L--;for(;1<=M&&0<=L;M--,L--)if(f[M]!==m[L]){if(M!==1||L!==1)do if(M--,L--,0>L||f[M]!==m[L]){var O=`
`+f[M].replace(" at new "," at ");return n.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",n.displayName)),O}while(1<=M&&0<=L);break}}}finally{Ie=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?re(n):""}function fe(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case F:return"Fragment";case k:return"Portal";case R:return"Profiler";case W:return"StrictMode";case Z:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case b:return(n._context.displayName||"Context")+".Provider";case ie:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===W?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Te(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(n){var i=Ue(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,m=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){c=""+M,m.call(this,M)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(M){c=""+M},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Rt(n){n._valueTracker||(n._valueTracker=Qe(n))}function gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Ue(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function Dt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function B(n,i){var o=i.checked;return oe({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function Sn(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Te(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ht(n,i){i=i.checked,i!=null&&D(n,"checked",i,!1)}function ut(n,i){ht(n,i);var o=Te(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?bt(n,i.type,o):i.hasOwnProperty("defaultValue")&&bt(n,i.type,Te(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ye(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function bt(n,i,o){(i!=="number"||Dt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var je=Array.isArray;function N(n,i,o,c){if(n=n.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<n.length;o++)f=i.hasOwnProperty("$"+n[o].value),n[o].selected!==f&&(n[o].selected=f),f&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Te(o),i=null,f=0;f<n.length;f++){if(n[f].value===o){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return oe({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(je(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Te(o)}}function me(n,i){var o=Te(i.value),c=Te(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function ve(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function he(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function He(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?he(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ae,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ae.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ct(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){ze.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function $e(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function Je(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,f=$e(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,f):n[o]=f}}var Be=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dt(n,i){if(i){if(Be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function rt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var At=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ce=null,se=null,pe=null;function Ne(n){if(n=Ao(n)){if(typeof Ce!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Aa(i),Ce(n.stateNode,n.type,i))}}function Pe(n){se?pe?pe.push(n):pe=[n]:se=n}function st(){if(se){var n=se,i=pe;if(pe=se=null,Ne(n),i)for(n=0;n<i.length;n++)Ne(i[n])}}function Ut(n,i){return n(i)}function Jt(){}var xt=!1;function Pn(n,i,o){if(xt)return n(i,o);xt=!0;try{return Ut(n,i,o)}finally{xt=!1,(se!==null||pe!==null)&&(Jt(),st())}}function Mn(n,i){var o=n.stateNode;if(o===null)return null;var c=Aa(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var as=!1;if(d)try{var Yi={};Object.defineProperty(Yi,"passive",{get:function(){as=!0}}),window.addEventListener("test",Yi,Yi),window.removeEventListener("test",Yi,Yi)}catch{as=!1}function Ci(n,i,o,c,f,m,M,L,O){var ee=Array.prototype.slice.call(arguments,3);try{i.apply(o,ee)}catch(_e){this.onError(_e)}}var bi=!1,Cr=null,br=!1,qi=null,sa={onError:function(n){bi=!0,Cr=n}};function ls(n,i,o,c,f,m,M,L,O){bi=!1,Cr=null,Ci.apply(sa,arguments)}function oa(n,i,o,c,f,m,M,L,O){if(ls.apply(this,arguments),bi){if(bi){var ee=Cr;bi=!1,Cr=null}else throw Error(t(198));br||(br=!0,qi=ee)}}function vi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function aa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function la(n){if(vi(n)!==n)throw Error(t(188))}function Jl(n){var i=n.alternate;if(!i){if(i=vi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var f=o.return;if(f===null)break;var m=f.alternate;if(m===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===o)return la(f),n;if(m===c)return la(f),i;m=m.sibling}throw Error(t(188))}if(o.return!==c.return)o=f,c=m;else{for(var M=!1,L=f.child;L;){if(L===o){M=!0,o=f,c=m;break}if(L===c){M=!0,c=f,o=m;break}L=L.sibling}if(!M){for(L=m.child;L;){if(L===o){M=!0,o=m,c=f;break}if(L===c){M=!0,c=m,o=f;break}L=L.sibling}if(!M)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function ca(n){return n=Jl(n),n!==null?ua(n):null}function ua(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ua(n);if(i!==null)return i;n=n.sibling}return null}var C=e.unstable_scheduleCallback,Y=e.unstable_cancelCallback,te=e.unstable_shouldYield,ne=e.unstable_requestPaint,G=e.unstable_now,Se=e.unstable_getCurrentPriorityLevel,be=e.unstable_ImmediatePriority,De=e.unstable_UserBlockingPriority,ke=e.unstable_NormalPriority,tt=e.unstable_LowPriority,nt=e.unstable_IdlePriority,Xe=null,ot=null;function Mt(n){if(ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(Xe,n,void 0,(n.current.flags&128)===128)}catch{}}var Et=Math.clz32?Math.clz32:qe,Ot=Math.log,_t=Math.LN2;function qe(n){return n>>>=0,n===0?32:31-(Ot(n)/_t|0)|0}var jt=64,vt=4194304;function cn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ii(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,f=n.suspendedLanes,m=n.pingedLanes,M=o&268435455;if(M!==0){var L=M&~f;L!==0?c=cn(L):(m&=M,m!==0&&(c=cn(m)))}else M=o&~f,M!==0?c=cn(M):m!==0&&(c=cn(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,m=i&-i,f>=m||f===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-Et(i),f=1<<o,c|=n[o],i&=~f;return c}function En(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rr(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var M=31-Et(m),L=1<<M,O=f[M];O===-1?((L&o)===0||(L&c)!==0)&&(f[M]=En(L,i)):O<=i&&(n.expiredLanes|=L),m&=~L}}function Pt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function wn(){var n=jt;return jt<<=1,(jt&4194240)===0&&(jt=64),n}function hn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function qt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Et(i),n[i]=o}function pn(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var f=31-Et(o),m=1<<f;i[f]=0,c[f]=-1,n[f]=-1,o&=~m}}function Pr(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-Et(o),f=1<<c;f&i|n[c]&i&&(n[c]|=i),o&=~f}}var pt=0;function yf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Sf,ec,Mf,Ef,wf,tc=!1,da=[],$i=null,Ki=null,Zi=null,co=new Map,uo=new Map,Qi=[],K0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Tf(n,i){switch(n){case"focusin":case"focusout":$i=null;break;case"dragenter":case"dragleave":Ki=null;break;case"mouseover":case"mouseout":Zi=null;break;case"pointerover":case"pointerout":co.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":uo.delete(i.pointerId)}}function fo(n,i,o,c,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:m,targetContainers:[f]},i!==null&&(i=Ao(i),i!==null&&ec(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function Z0(n,i,o,c,f){switch(i){case"focusin":return $i=fo($i,n,i,o,c,f),!0;case"dragenter":return Ki=fo(Ki,n,i,o,c,f),!0;case"mouseover":return Zi=fo(Zi,n,i,o,c,f),!0;case"pointerover":var m=f.pointerId;return co.set(m,fo(co.get(m)||null,n,i,o,c,f)),!0;case"gotpointercapture":return m=f.pointerId,uo.set(m,fo(uo.get(m)||null,n,i,o,c,f)),!0}return!1}function Af(n){var i=Nr(n.target);if(i!==null){var o=vi(i);if(o!==null){if(i=o.tag,i===13){if(i=aa(o),i!==null){n.blockedOn=i,wf(n.priority,function(){Mf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function fa(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=ic(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);At=c,o.target.dispatchEvent(c),At=null}else return i=Ao(o),i!==null&&ec(i),n.blockedOn=o,!1;i.shift()}return!0}function Cf(n,i,o){fa(n)&&o.delete(i)}function Q0(){tc=!1,$i!==null&&fa($i)&&($i=null),Ki!==null&&fa(Ki)&&(Ki=null),Zi!==null&&fa(Zi)&&(Zi=null),co.forEach(Cf),uo.forEach(Cf)}function ho(n,i){n.blockedOn===i&&(n.blockedOn=null,tc||(tc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Q0)))}function po(n){function i(f){return ho(f,n)}if(0<da.length){ho(da[0],n);for(var o=1;o<da.length;o++){var c=da[o];c.blockedOn===n&&(c.blockedOn=null)}}for($i!==null&&ho($i,n),Ki!==null&&ho(Ki,n),Zi!==null&&ho(Zi,n),co.forEach(i),uo.forEach(i),o=0;o<Qi.length;o++)c=Qi[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<Qi.length&&(o=Qi[0],o.blockedOn===null);)Af(o),o.blockedOn===null&&Qi.shift()}var cs=P.ReactCurrentBatchConfig,ha=!0;function J0(n,i,o,c){var f=pt,m=cs.transition;cs.transition=null;try{pt=1,nc(n,i,o,c)}finally{pt=f,cs.transition=m}}function eg(n,i,o,c){var f=pt,m=cs.transition;cs.transition=null;try{pt=4,nc(n,i,o,c)}finally{pt=f,cs.transition=m}}function nc(n,i,o,c){if(ha){var f=ic(n,i,o,c);if(f===null)yc(n,i,c,pa,o),Tf(n,c);else if(Z0(f,n,i,o,c))c.stopPropagation();else if(Tf(n,c),i&4&&-1<K0.indexOf(n)){for(;f!==null;){var m=Ao(f);if(m!==null&&Sf(m),m=ic(n,i,o,c),m===null&&yc(n,i,c,pa,o),m===f)break;f=m}f!==null&&c.stopPropagation()}else yc(n,i,c,null,o)}}var pa=null;function ic(n,i,o,c){if(pa=null,n=X(c),n=Nr(n),n!==null)if(i=vi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=aa(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return pa=n,null}function bf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Se()){case be:return 1;case De:return 4;case ke:case tt:return 16;case nt:return 536870912;default:return 16}default:return 16}}var Ji=null,rc=null,ma=null;function Rf(){if(ma)return ma;var n,i=rc,o=i.length,c,f="value"in Ji?Ji.value:Ji.textContent,m=f.length;for(n=0;n<o&&i[n]===f[n];n++);var M=o-n;for(c=1;c<=M&&i[o-c]===f[m-c];c++);return ma=f.slice(n,1<c?1-c:void 0)}function ga(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function va(){return!0}function Pf(){return!1}function zn(n){function i(o,c,f,m,M){this._reactName=o,this._targetInst=f,this.type=c,this.nativeEvent=m,this.target=M,this.currentTarget=null;for(var L in n)n.hasOwnProperty(L)&&(o=n[L],this[L]=o?o(m):m[L]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?va:Pf,this.isPropagationStopped=Pf,this}return oe(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=va)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=va)},persist:function(){},isPersistent:va}),i}var us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sc=zn(us),mo=oe({},us,{view:0,detail:0}),tg=zn(mo),oc,ac,go,_a=oe({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==go&&(go&&n.type==="mousemove"?(oc=n.screenX-go.screenX,ac=n.screenY-go.screenY):ac=oc=0,go=n),oc)},movementY:function(n){return"movementY"in n?n.movementY:ac}}),Nf=zn(_a),ng=oe({},_a,{dataTransfer:0}),ig=zn(ng),rg=oe({},mo,{relatedTarget:0}),lc=zn(rg),sg=oe({},us,{animationName:0,elapsedTime:0,pseudoElement:0}),og=zn(sg),ag=oe({},us,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),lg=zn(ag),cg=oe({},us,{data:0}),Lf=zn(cg),ug={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hg(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=fg[n])?!!i[n]:!1}function cc(){return hg}var pg=oe({},mo,{key:function(n){if(n.key){var i=ug[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ga(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?dg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cc,charCode:function(n){return n.type==="keypress"?ga(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ga(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),mg=zn(pg),gg=oe({},_a,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Df=zn(gg),vg=oe({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cc}),_g=zn(vg),xg=oe({},us,{propertyName:0,elapsedTime:0,pseudoElement:0}),yg=zn(xg),Sg=oe({},_a,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Mg=zn(Sg),Eg=[9,13,27,32],uc=d&&"CompositionEvent"in window,vo=null;d&&"documentMode"in document&&(vo=document.documentMode);var wg=d&&"TextEvent"in window&&!vo,If=d&&(!uc||vo&&8<vo&&11>=vo),Uf=" ",Ff=!1;function kf(n,i){switch(n){case"keyup":return Eg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Of(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ds=!1;function Tg(n,i){switch(n){case"compositionend":return Of(i);case"keypress":return i.which!==32?null:(Ff=!0,Uf);case"textInput":return n=i.data,n===Uf&&Ff?null:n;default:return null}}function Ag(n,i){if(ds)return n==="compositionend"||!uc&&kf(n,i)?(n=Rf(),ma=rc=Ji=null,ds=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return If&&i.locale!=="ko"?null:i.data;default:return null}}var Cg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Cg[n.type]:i==="textarea"}function Bf(n,i,o,c){Pe(c),i=Ea(i,"onChange"),0<i.length&&(o=new sc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var _o=null,xo=null;function bg(n){rh(n,0)}function xa(n){var i=gs(n);if(gt(i))return n}function Rg(n,i){if(n==="change")return i}var Vf=!1;if(d){var dc;if(d){var fc="oninput"in document;if(!fc){var Gf=document.createElement("div");Gf.setAttribute("oninput","return;"),fc=typeof Gf.oninput=="function"}dc=fc}else dc=!1;Vf=dc&&(!document.documentMode||9<document.documentMode)}function Hf(){_o&&(_o.detachEvent("onpropertychange",Wf),xo=_o=null)}function Wf(n){if(n.propertyName==="value"&&xa(xo)){var i=[];Bf(i,xo,n,X(n)),Pn(bg,i)}}function Pg(n,i,o){n==="focusin"?(Hf(),_o=i,xo=o,_o.attachEvent("onpropertychange",Wf)):n==="focusout"&&Hf()}function Ng(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return xa(xo)}function Lg(n,i){if(n==="click")return xa(i)}function Dg(n,i){if(n==="input"||n==="change")return xa(i)}function Ig(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ri=typeof Object.is=="function"?Object.is:Ig;function yo(n,i){if(ri(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!h.call(i,f)||!ri(n[f],i[f]))return!1}return!0}function jf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Xf(n,i){var o=jf(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=jf(o)}}function Yf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Yf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function qf(){for(var n=window,i=Dt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Dt(n.document)}return i}function hc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Ug(n){var i=qf(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Yf(o.ownerDocument.documentElement,o)){if(c!==null&&hc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=o.textContent.length,m=Math.min(c.start,f);c=c.end===void 0?m:Math.min(c.end,f),!n.extend&&m>c&&(f=c,c=m,m=f),f=Xf(o,m);var M=Xf(o,c);f&&M&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==M.node||n.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Fg=d&&"documentMode"in document&&11>=document.documentMode,fs=null,pc=null,So=null,mc=!1;function $f(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;mc||fs==null||fs!==Dt(c)||(c=fs,"selectionStart"in c&&hc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),So&&yo(So,c)||(So=c,c=Ea(pc,"onSelect"),0<c.length&&(i=new sc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=fs)))}function ya(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var hs={animationend:ya("Animation","AnimationEnd"),animationiteration:ya("Animation","AnimationIteration"),animationstart:ya("Animation","AnimationStart"),transitionend:ya("Transition","TransitionEnd")},gc={},Kf={};d&&(Kf=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function Sa(n){if(gc[n])return gc[n];if(!hs[n])return n;var i=hs[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Kf)return gc[n]=i[o];return n}var Zf=Sa("animationend"),Qf=Sa("animationiteration"),Jf=Sa("animationstart"),eh=Sa("transitionend"),th=new Map,nh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function er(n,i){th.set(n,i),l(i,[n])}for(var vc=0;vc<nh.length;vc++){var _c=nh[vc],kg=_c.toLowerCase(),Og=_c[0].toUpperCase()+_c.slice(1);er(kg,"on"+Og)}er(Zf,"onAnimationEnd"),er(Qf,"onAnimationIteration"),er(Jf,"onAnimationStart"),er("dblclick","onDoubleClick"),er("focusin","onFocus"),er("focusout","onBlur"),er(eh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mo));function ih(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,oa(c,i,void 0,n),n.currentTarget=null}function rh(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],f=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var M=c.length-1;0<=M;M--){var L=c[M],O=L.instance,ee=L.currentTarget;if(L=L.listener,O!==m&&f.isPropagationStopped())break e;ih(f,L,ee),m=O}else for(M=0;M<c.length;M++){if(L=c[M],O=L.instance,ee=L.currentTarget,L=L.listener,O!==m&&f.isPropagationStopped())break e;ih(f,L,ee),m=O}}}if(br)throw n=qi,br=!1,qi=null,n}function Ft(n,i){var o=i[Ac];o===void 0&&(o=i[Ac]=new Set);var c=n+"__bubble";o.has(c)||(sh(i,n,2,!1),o.add(c))}function xc(n,i,o){var c=0;i&&(c|=4),sh(o,n,c,i)}var Ma="_reactListening"+Math.random().toString(36).slice(2);function Eo(n){if(!n[Ma]){n[Ma]=!0,r.forEach(function(o){o!=="selectionchange"&&(zg.has(o)||xc(o,!1,n),xc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ma]||(i[Ma]=!0,xc("selectionchange",!1,i))}}function sh(n,i,o,c){switch(bf(i)){case 1:var f=J0;break;case 4:f=eg;break;default:f=nc}o=f.bind(null,i,o,n),f=void 0,!as||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,o,{capture:!0,passive:f}):n.addEventListener(i,o,!0):f!==void 0?n.addEventListener(i,o,{passive:f}):n.addEventListener(i,o,!1)}function yc(n,i,o,c,f){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var L=c.stateNode.containerInfo;if(L===f||L.nodeType===8&&L.parentNode===f)break;if(M===4)for(M=c.return;M!==null;){var O=M.tag;if((O===3||O===4)&&(O=M.stateNode.containerInfo,O===f||O.nodeType===8&&O.parentNode===f))return;M=M.return}for(;L!==null;){if(M=Nr(L),M===null)return;if(O=M.tag,O===5||O===6){c=m=M;continue e}L=L.parentNode}}c=c.return}Pn(function(){var ee=m,_e=X(o),ye=[];e:{var ge=th.get(n);if(ge!==void 0){var Le=sc,Ve=n;switch(n){case"keypress":if(ga(o)===0)break e;case"keydown":case"keyup":Le=mg;break;case"focusin":Ve="focus",Le=lc;break;case"focusout":Ve="blur",Le=lc;break;case"beforeblur":case"afterblur":Le=lc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Le=Nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Le=ig;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Le=_g;break;case Zf:case Qf:case Jf:Le=og;break;case eh:Le=yg;break;case"scroll":Le=tg;break;case"wheel":Le=Mg;break;case"copy":case"cut":case"paste":Le=lg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Le=Df}var Ge=(i&4)!==0,$t=!Ge&&n==="scroll",$=Ge?ge!==null?ge+"Capture":null:ge;Ge=[];for(var H=ee,K;H!==null;){K=H;var we=K.stateNode;if(K.tag===5&&we!==null&&(K=we,$!==null&&(we=Mn(H,$),we!=null&&Ge.push(wo(H,we,K)))),$t)break;H=H.return}0<Ge.length&&(ge=new Le(ge,Ve,null,o,_e),ye.push({event:ge,listeners:Ge}))}}if((i&7)===0){e:{if(ge=n==="mouseover"||n==="pointerover",Le=n==="mouseout"||n==="pointerout",ge&&o!==At&&(Ve=o.relatedTarget||o.fromElement)&&(Nr(Ve)||Ve[Ri]))break e;if((Le||ge)&&(ge=_e.window===_e?_e:(ge=_e.ownerDocument)?ge.defaultView||ge.parentWindow:window,Le?(Ve=o.relatedTarget||o.toElement,Le=ee,Ve=Ve?Nr(Ve):null,Ve!==null&&($t=vi(Ve),Ve!==$t||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(Le=null,Ve=ee),Le!==Ve)){if(Ge=Nf,we="onMouseLeave",$="onMouseEnter",H="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=Df,we="onPointerLeave",$="onPointerEnter",H="pointer"),$t=Le==null?ge:gs(Le),K=Ve==null?ge:gs(Ve),ge=new Ge(we,H+"leave",Le,o,_e),ge.target=$t,ge.relatedTarget=K,we=null,Nr(_e)===ee&&(Ge=new Ge($,H+"enter",Ve,o,_e),Ge.target=K,Ge.relatedTarget=$t,we=Ge),$t=we,Le&&Ve)t:{for(Ge=Le,$=Ve,H=0,K=Ge;K;K=ps(K))H++;for(K=0,we=$;we;we=ps(we))K++;for(;0<H-K;)Ge=ps(Ge),H--;for(;0<K-H;)$=ps($),K--;for(;H--;){if(Ge===$||$!==null&&Ge===$.alternate)break t;Ge=ps(Ge),$=ps($)}Ge=null}else Ge=null;Le!==null&&oh(ye,ge,Le,Ge,!1),Ve!==null&&$t!==null&&oh(ye,$t,Ve,Ge,!0)}}e:{if(ge=ee?gs(ee):window,Le=ge.nodeName&&ge.nodeName.toLowerCase(),Le==="select"||Le==="input"&&ge.type==="file")var We=Rg;else if(zf(ge))if(Vf)We=Dg;else{We=Ng;var Ke=Pg}else(Le=ge.nodeName)&&Le.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(We=Lg);if(We&&(We=We(n,ee))){Bf(ye,We,o,_e);break e}Ke&&Ke(n,ge,ee),n==="focusout"&&(Ke=ge._wrapperState)&&Ke.controlled&&ge.type==="number"&&bt(ge,"number",ge.value)}switch(Ke=ee?gs(ee):window,n){case"focusin":(zf(Ke)||Ke.contentEditable==="true")&&(fs=Ke,pc=ee,So=null);break;case"focusout":So=pc=fs=null;break;case"mousedown":mc=!0;break;case"contextmenu":case"mouseup":case"dragend":mc=!1,$f(ye,o,_e);break;case"selectionchange":if(Fg)break;case"keydown":case"keyup":$f(ye,o,_e)}var Ze;if(uc)e:{switch(n){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else ds?kf(n,o)&&(it="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(it="onCompositionStart");it&&(If&&o.locale!=="ko"&&(ds||it!=="onCompositionStart"?it==="onCompositionEnd"&&ds&&(Ze=Rf()):(Ji=_e,rc="value"in Ji?Ji.value:Ji.textContent,ds=!0)),Ke=Ea(ee,it),0<Ke.length&&(it=new Lf(it,n,null,o,_e),ye.push({event:it,listeners:Ke}),Ze?it.data=Ze:(Ze=Of(o),Ze!==null&&(it.data=Ze)))),(Ze=wg?Tg(n,o):Ag(n,o))&&(ee=Ea(ee,"onBeforeInput"),0<ee.length&&(_e=new Lf("onBeforeInput","beforeinput",null,o,_e),ye.push({event:_e,listeners:ee}),_e.data=Ze))}rh(ye,i)})}function wo(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Ea(n,i){for(var o=i+"Capture",c=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=Mn(n,o),m!=null&&c.unshift(wo(n,m,f)),m=Mn(n,i),m!=null&&c.push(wo(n,m,f))),n=n.return}return c}function ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function oh(n,i,o,c,f){for(var m=i._reactName,M=[];o!==null&&o!==c;){var L=o,O=L.alternate,ee=L.stateNode;if(O!==null&&O===c)break;L.tag===5&&ee!==null&&(L=ee,f?(O=Mn(o,m),O!=null&&M.unshift(wo(o,O,L))):f||(O=Mn(o,m),O!=null&&M.push(wo(o,O,L)))),o=o.return}M.length!==0&&n.push({event:i,listeners:M})}var Bg=/\r\n?/g,Vg=/\u0000|\uFFFD/g;function ah(n){return(typeof n=="string"?n:""+n).replace(Bg,`
`).replace(Vg,"")}function wa(n,i,o){if(i=ah(i),ah(n)!==i&&o)throw Error(t(425))}function Ta(){}var Sc=null,Mc=null;function Ec(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var wc=typeof setTimeout=="function"?setTimeout:void 0,Gg=typeof clearTimeout=="function"?clearTimeout:void 0,lh=typeof Promise=="function"?Promise:void 0,Hg=typeof queueMicrotask=="function"?queueMicrotask:typeof lh<"u"?function(n){return lh.resolve(null).then(n).catch(Wg)}:wc;function Wg(n){setTimeout(function(){throw n})}function Tc(n,i){var o=i,c=0;do{var f=o.nextSibling;if(n.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(c===0){n.removeChild(f),po(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=f}while(o);po(i)}function tr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function ch(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ms=Math.random().toString(36).slice(2),_i="__reactFiber$"+ms,To="__reactProps$"+ms,Ri="__reactContainer$"+ms,Ac="__reactEvents$"+ms,jg="__reactListeners$"+ms,Xg="__reactHandles$"+ms;function Nr(n){var i=n[_i];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ri]||o[_i]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=ch(n);n!==null;){if(o=n[_i])return o;n=ch(n)}return i}n=o,o=n.parentNode}return null}function Ao(n){return n=n[_i]||n[Ri],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function gs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Aa(n){return n[To]||null}var Cc=[],vs=-1;function nr(n){return{current:n}}function kt(n){0>vs||(n.current=Cc[vs],Cc[vs]=null,vs--)}function It(n,i){vs++,Cc[vs]=n.current,n.current=i}var ir={},mn=nr(ir),Nn=nr(!1),Lr=ir;function _s(n,i){var o=n.type.contextTypes;if(!o)return ir;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in o)f[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(n){return n=n.childContextTypes,n!=null}function Ca(){kt(Nn),kt(mn)}function uh(n,i,o){if(mn.current!==ir)throw Error(t(168));It(mn,i),It(Nn,o)}function dh(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,xe(n)||"Unknown",f));return oe({},o,c)}function ba(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ir,Lr=mn.current,It(mn,n),It(Nn,Nn.current),!0}function fh(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=dh(n,i,Lr),c.__reactInternalMemoizedMergedChildContext=n,kt(Nn),kt(mn),It(mn,n)):kt(Nn),It(Nn,o)}var Pi=null,Ra=!1,bc=!1;function hh(n){Pi===null?Pi=[n]:Pi.push(n)}function Yg(n){Ra=!0,hh(n)}function rr(){if(!bc&&Pi!==null){bc=!0;var n=0,i=pt;try{var o=Pi;for(pt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Pi=null,Ra=!1}catch(f){throw Pi!==null&&(Pi=Pi.slice(n+1)),C(be,rr),f}finally{pt=i,bc=!1}}return null}var xs=[],ys=0,Pa=null,Na=0,qn=[],$n=0,Dr=null,Ni=1,Li="";function Ir(n,i){xs[ys++]=Na,xs[ys++]=Pa,Pa=n,Na=i}function ph(n,i,o){qn[$n++]=Ni,qn[$n++]=Li,qn[$n++]=Dr,Dr=n;var c=Ni;n=Li;var f=32-Et(c)-1;c&=~(1<<f),o+=1;var m=32-Et(i)+f;if(30<m){var M=f-f%5;m=(c&(1<<M)-1).toString(32),c>>=M,f-=M,Ni=1<<32-Et(i)+f|o<<f|c,Li=m+n}else Ni=1<<m|o<<f|c,Li=n}function Rc(n){n.return!==null&&(Ir(n,1),ph(n,1,0))}function Pc(n){for(;n===Pa;)Pa=xs[--ys],xs[ys]=null,Na=xs[--ys],xs[ys]=null;for(;n===Dr;)Dr=qn[--$n],qn[$n]=null,Li=qn[--$n],qn[$n]=null,Ni=qn[--$n],qn[$n]=null}var Bn=null,Vn=null,zt=!1,si=null;function mh(n,i){var o=Jn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function gh(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Bn=n,Vn=tr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Bn=n,Vn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Dr!==null?{id:Ni,overflow:Li}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Jn(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Bn=n,Vn=null,!0):!1;default:return!1}}function Nc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Lc(n){if(zt){var i=Vn;if(i){var o=i;if(!gh(n,i)){if(Nc(n))throw Error(t(418));i=tr(o.nextSibling);var c=Bn;i&&gh(n,i)?mh(c,o):(n.flags=n.flags&-4097|2,zt=!1,Bn=n)}}else{if(Nc(n))throw Error(t(418));n.flags=n.flags&-4097|2,zt=!1,Bn=n}}}function vh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Bn=n}function La(n){if(n!==Bn)return!1;if(!zt)return vh(n),zt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Ec(n.type,n.memoizedProps)),i&&(i=Vn)){if(Nc(n))throw _h(),Error(t(418));for(;i;)mh(n,i),i=tr(i.nextSibling)}if(vh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Vn=tr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Vn=null}}else Vn=Bn?tr(n.stateNode.nextSibling):null;return!0}function _h(){for(var n=Vn;n;)n=tr(n.nextSibling)}function Ss(){Vn=Bn=null,zt=!1}function Dc(n){si===null?si=[n]:si.push(n)}var qg=P.ReactCurrentBatchConfig;function Co(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var f=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(M){var L=f.refs;M===null?delete L[m]:L[m]=M},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Da(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function xh(n){var i=n._init;return i(n._payload)}function yh(n){function i($,H){if(n){var K=$.deletions;K===null?($.deletions=[H],$.flags|=16):K.push(H)}}function o($,H){if(!n)return null;for(;H!==null;)i($,H),H=H.sibling;return null}function c($,H){for($=new Map;H!==null;)H.key!==null?$.set(H.key,H):$.set(H.index,H),H=H.sibling;return $}function f($,H){return $=fr($,H),$.index=0,$.sibling=null,$}function m($,H,K){return $.index=K,n?(K=$.alternate,K!==null?(K=K.index,K<H?($.flags|=2,H):K):($.flags|=2,H)):($.flags|=1048576,H)}function M($){return n&&$.alternate===null&&($.flags|=2),$}function L($,H,K,we){return H===null||H.tag!==6?(H=wu(K,$.mode,we),H.return=$,H):(H=f(H,K),H.return=$,H)}function O($,H,K,we){var We=K.type;return We===F?_e($,H,K.props.children,we,K.key):H!==null&&(H.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ae&&xh(We)===H.type)?(we=f(H,K.props),we.ref=Co($,H,K),we.return=$,we):(we=il(K.type,K.key,K.props,null,$.mode,we),we.ref=Co($,H,K),we.return=$,we)}function ee($,H,K,we){return H===null||H.tag!==4||H.stateNode.containerInfo!==K.containerInfo||H.stateNode.implementation!==K.implementation?(H=Tu(K,$.mode,we),H.return=$,H):(H=f(H,K.children||[]),H.return=$,H)}function _e($,H,K,we,We){return H===null||H.tag!==7?(H=Gr(K,$.mode,we,We),H.return=$,H):(H=f(H,K),H.return=$,H)}function ye($,H,K){if(typeof H=="string"&&H!==""||typeof H=="number")return H=wu(""+H,$.mode,K),H.return=$,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case j:return K=il(H.type,H.key,H.props,null,$.mode,K),K.ref=Co($,null,H),K.return=$,K;case k:return H=Tu(H,$.mode,K),H.return=$,H;case ae:var we=H._init;return ye($,we(H._payload),K)}if(je(H)||ce(H))return H=Gr(H,$.mode,K,null),H.return=$,H;Da($,H)}return null}function ge($,H,K,we){var We=H!==null?H.key:null;if(typeof K=="string"&&K!==""||typeof K=="number")return We!==null?null:L($,H,""+K,we);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case j:return K.key===We?O($,H,K,we):null;case k:return K.key===We?ee($,H,K,we):null;case ae:return We=K._init,ge($,H,We(K._payload),we)}if(je(K)||ce(K))return We!==null?null:_e($,H,K,we,null);Da($,K)}return null}function Le($,H,K,we,We){if(typeof we=="string"&&we!==""||typeof we=="number")return $=$.get(K)||null,L(H,$,""+we,We);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case j:return $=$.get(we.key===null?K:we.key)||null,O(H,$,we,We);case k:return $=$.get(we.key===null?K:we.key)||null,ee(H,$,we,We);case ae:var Ke=we._init;return Le($,H,K,Ke(we._payload),We)}if(je(we)||ce(we))return $=$.get(K)||null,_e(H,$,we,We,null);Da(H,we)}return null}function Ve($,H,K,we){for(var We=null,Ke=null,Ze=H,it=H=0,an=null;Ze!==null&&it<K.length;it++){Ze.index>it?(an=Ze,Ze=null):an=Ze.sibling;var wt=ge($,Ze,K[it],we);if(wt===null){Ze===null&&(Ze=an);break}n&&Ze&&wt.alternate===null&&i($,Ze),H=m(wt,H,it),Ke===null?We=wt:Ke.sibling=wt,Ke=wt,Ze=an}if(it===K.length)return o($,Ze),zt&&Ir($,it),We;if(Ze===null){for(;it<K.length;it++)Ze=ye($,K[it],we),Ze!==null&&(H=m(Ze,H,it),Ke===null?We=Ze:Ke.sibling=Ze,Ke=Ze);return zt&&Ir($,it),We}for(Ze=c($,Ze);it<K.length;it++)an=Le(Ze,$,it,K[it],we),an!==null&&(n&&an.alternate!==null&&Ze.delete(an.key===null?it:an.key),H=m(an,H,it),Ke===null?We=an:Ke.sibling=an,Ke=an);return n&&Ze.forEach(function(hr){return i($,hr)}),zt&&Ir($,it),We}function Ge($,H,K,we){var We=ce(K);if(typeof We!="function")throw Error(t(150));if(K=We.call(K),K==null)throw Error(t(151));for(var Ke=We=null,Ze=H,it=H=0,an=null,wt=K.next();Ze!==null&&!wt.done;it++,wt=K.next()){Ze.index>it?(an=Ze,Ze=null):an=Ze.sibling;var hr=ge($,Ze,wt.value,we);if(hr===null){Ze===null&&(Ze=an);break}n&&Ze&&hr.alternate===null&&i($,Ze),H=m(hr,H,it),Ke===null?We=hr:Ke.sibling=hr,Ke=hr,Ze=an}if(wt.done)return o($,Ze),zt&&Ir($,it),We;if(Ze===null){for(;!wt.done;it++,wt=K.next())wt=ye($,wt.value,we),wt!==null&&(H=m(wt,H,it),Ke===null?We=wt:Ke.sibling=wt,Ke=wt);return zt&&Ir($,it),We}for(Ze=c($,Ze);!wt.done;it++,wt=K.next())wt=Le(Ze,$,it,wt.value,we),wt!==null&&(n&&wt.alternate!==null&&Ze.delete(wt.key===null?it:wt.key),H=m(wt,H,it),Ke===null?We=wt:Ke.sibling=wt,Ke=wt);return n&&Ze.forEach(function(Cv){return i($,Cv)}),zt&&Ir($,it),We}function $t($,H,K,we){if(typeof K=="object"&&K!==null&&K.type===F&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case j:e:{for(var We=K.key,Ke=H;Ke!==null;){if(Ke.key===We){if(We=K.type,We===F){if(Ke.tag===7){o($,Ke.sibling),H=f(Ke,K.props.children),H.return=$,$=H;break e}}else if(Ke.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ae&&xh(We)===Ke.type){o($,Ke.sibling),H=f(Ke,K.props),H.ref=Co($,Ke,K),H.return=$,$=H;break e}o($,Ke);break}else i($,Ke);Ke=Ke.sibling}K.type===F?(H=Gr(K.props.children,$.mode,we,K.key),H.return=$,$=H):(we=il(K.type,K.key,K.props,null,$.mode,we),we.ref=Co($,H,K),we.return=$,$=we)}return M($);case k:e:{for(Ke=K.key;H!==null;){if(H.key===Ke)if(H.tag===4&&H.stateNode.containerInfo===K.containerInfo&&H.stateNode.implementation===K.implementation){o($,H.sibling),H=f(H,K.children||[]),H.return=$,$=H;break e}else{o($,H);break}else i($,H);H=H.sibling}H=Tu(K,$.mode,we),H.return=$,$=H}return M($);case ae:return Ke=K._init,$t($,H,Ke(K._payload),we)}if(je(K))return Ve($,H,K,we);if(ce(K))return Ge($,H,K,we);Da($,K)}return typeof K=="string"&&K!==""||typeof K=="number"?(K=""+K,H!==null&&H.tag===6?(o($,H.sibling),H=f(H,K),H.return=$,$=H):(o($,H),H=wu(K,$.mode,we),H.return=$,$=H),M($)):o($,H)}return $t}var Ms=yh(!0),Sh=yh(!1),Ia=nr(null),Ua=null,Es=null,Ic=null;function Uc(){Ic=Es=Ua=null}function Fc(n){var i=Ia.current;kt(Ia),n._currentValue=i}function kc(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function ws(n,i){Ua=n,Ic=Es=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Dn=!0),n.firstContext=null)}function Kn(n){var i=n._currentValue;if(Ic!==n)if(n={context:n,memoizedValue:i,next:null},Es===null){if(Ua===null)throw Error(t(308));Es=n,Ua.dependencies={lanes:0,firstContext:n}}else Es=Es.next=n;return i}var Ur=null;function Oc(n){Ur===null?Ur=[n]:Ur.push(n)}function Mh(n,i,o,c){var f=i.interleaved;return f===null?(o.next=o,Oc(i)):(o.next=f.next,f.next=o),i.interleaved=o,Di(n,c)}function Di(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var sr=!1;function zc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Eh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ii(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function or(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(yt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Di(n,o)}return f=c.interleaved,f===null?(i.next=i,Oc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Di(n,o)}function Fa(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Pr(n,o)}}function wh(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?f=m=M:m=m.next=M,o=o.next}while(o!==null);m===null?f=m=i:m=m.next=i}else f=m=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function ka(n,i,o,c){var f=n.updateQueue;sr=!1;var m=f.firstBaseUpdate,M=f.lastBaseUpdate,L=f.shared.pending;if(L!==null){f.shared.pending=null;var O=L,ee=O.next;O.next=null,M===null?m=ee:M.next=ee,M=O;var _e=n.alternate;_e!==null&&(_e=_e.updateQueue,L=_e.lastBaseUpdate,L!==M&&(L===null?_e.firstBaseUpdate=ee:L.next=ee,_e.lastBaseUpdate=O))}if(m!==null){var ye=f.baseState;M=0,_e=ee=O=null,L=m;do{var ge=L.lane,Le=L.eventTime;if((c&ge)===ge){_e!==null&&(_e=_e.next={eventTime:Le,lane:0,tag:L.tag,payload:L.payload,callback:L.callback,next:null});e:{var Ve=n,Ge=L;switch(ge=i,Le=o,Ge.tag){case 1:if(Ve=Ge.payload,typeof Ve=="function"){ye=Ve.call(Le,ye,ge);break e}ye=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=Ge.payload,ge=typeof Ve=="function"?Ve.call(Le,ye,ge):Ve,ge==null)break e;ye=oe({},ye,ge);break e;case 2:sr=!0}}L.callback!==null&&L.lane!==0&&(n.flags|=64,ge=f.effects,ge===null?f.effects=[L]:ge.push(L))}else Le={eventTime:Le,lane:ge,tag:L.tag,payload:L.payload,callback:L.callback,next:null},_e===null?(ee=_e=Le,O=ye):_e=_e.next=Le,M|=ge;if(L=L.next,L===null){if(L=f.shared.pending,L===null)break;ge=L,L=ge.next,ge.next=null,f.lastBaseUpdate=ge,f.shared.pending=null}}while(!0);if(_e===null&&(O=ye),f.baseState=O,f.firstBaseUpdate=ee,f.lastBaseUpdate=_e,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else m===null&&(f.shared.lanes=0);Or|=M,n.lanes=M,n.memoizedState=ye}}function Th(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=o,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var bo={},xi=nr(bo),Ro=nr(bo),Po=nr(bo);function Fr(n){if(n===bo)throw Error(t(174));return n}function Bc(n,i){switch(It(Po,i),It(Ro,n),It(xi,bo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:He(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=He(i,n)}kt(xi),It(xi,i)}function Ts(){kt(xi),kt(Ro),kt(Po)}function Ah(n){Fr(Po.current);var i=Fr(xi.current),o=He(i,n.type);i!==o&&(It(Ro,n),It(xi,o))}function Vc(n){Ro.current===n&&(kt(xi),kt(Ro))}var Vt=nr(0);function Oa(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Gc=[];function Hc(){for(var n=0;n<Gc.length;n++)Gc[n]._workInProgressVersionPrimary=null;Gc.length=0}var za=P.ReactCurrentDispatcher,Wc=P.ReactCurrentBatchConfig,kr=0,Gt=null,en=null,sn=null,Ba=!1,No=!1,Lo=0,$g=0;function gn(){throw Error(t(321))}function jc(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!ri(n[o],i[o]))return!1;return!0}function Xc(n,i,o,c,f,m){if(kr=m,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,za.current=n===null||n.memoizedState===null?Jg:ev,n=o(c,f),No){m=0;do{if(No=!1,Lo=0,25<=m)throw Error(t(301));m+=1,sn=en=null,i.updateQueue=null,za.current=tv,n=o(c,f)}while(No)}if(za.current=Ha,i=en!==null&&en.next!==null,kr=0,sn=en=Gt=null,Ba=!1,i)throw Error(t(300));return n}function Yc(){var n=Lo!==0;return Lo=0,n}function yi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Gt.memoizedState=sn=n:sn=sn.next=n,sn}function Zn(){if(en===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var i=sn===null?Gt.memoizedState:sn.next;if(i!==null)sn=i,en=n;else{if(n===null)throw Error(t(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},sn===null?Gt.memoizedState=sn=n:sn=sn.next=n}return sn}function Do(n,i){return typeof i=="function"?i(n):i}function qc(n){var i=Zn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=en,f=c.baseQueue,m=o.pending;if(m!==null){if(f!==null){var M=f.next;f.next=m.next,m.next=M}c.baseQueue=f=m,o.pending=null}if(f!==null){m=f.next,c=c.baseState;var L=M=null,O=null,ee=m;do{var _e=ee.lane;if((kr&_e)===_e)O!==null&&(O=O.next={lane:0,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),c=ee.hasEagerState?ee.eagerState:n(c,ee.action);else{var ye={lane:_e,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null};O===null?(L=O=ye,M=c):O=O.next=ye,Gt.lanes|=_e,Or|=_e}ee=ee.next}while(ee!==null&&ee!==m);O===null?M=c:O.next=L,ri(c,i.memoizedState)||(Dn=!0),i.memoizedState=c,i.baseState=M,i.baseQueue=O,o.lastRenderedState=c}if(n=o.interleaved,n!==null){f=n;do m=f.lane,Gt.lanes|=m,Or|=m,f=f.next;while(f!==n)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function $c(n){var i=Zn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,f=o.pending,m=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do m=n(m,M.action),M=M.next;while(M!==f);ri(m,i.memoizedState)||(Dn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),o.lastRenderedState=m}return[m,c]}function Ch(){}function bh(n,i){var o=Gt,c=Zn(),f=i(),m=!ri(c.memoizedState,f);if(m&&(c.memoizedState=f,Dn=!0),c=c.queue,Kc(Nh.bind(null,o,c,n),[n]),c.getSnapshot!==i||m||sn!==null&&sn.memoizedState.tag&1){if(o.flags|=2048,Io(9,Ph.bind(null,o,c,f,i),void 0,null),on===null)throw Error(t(349));(kr&30)!==0||Rh(o,i,f)}return f}function Rh(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function Ph(n,i,o,c){i.value=o,i.getSnapshot=c,Lh(i)&&Dh(n)}function Nh(n,i,o){return o(function(){Lh(i)&&Dh(n)})}function Lh(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!ri(n,o)}catch{return!0}}function Dh(n){var i=Di(n,1);i!==null&&ci(i,n,1,-1)}function Ih(n){var i=yi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Do,lastRenderedState:n},i.queue=n,n=n.dispatch=Qg.bind(null,Gt,n),[i.memoizedState,n]}function Io(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function Uh(){return Zn().memoizedState}function Va(n,i,o,c){var f=yi();Gt.flags|=n,f.memoizedState=Io(1|i,o,void 0,c===void 0?null:c)}function Ga(n,i,o,c){var f=Zn();c=c===void 0?null:c;var m=void 0;if(en!==null){var M=en.memoizedState;if(m=M.destroy,c!==null&&jc(c,M.deps)){f.memoizedState=Io(i,o,m,c);return}}Gt.flags|=n,f.memoizedState=Io(1|i,o,m,c)}function Fh(n,i){return Va(8390656,8,n,i)}function Kc(n,i){return Ga(2048,8,n,i)}function kh(n,i){return Ga(4,2,n,i)}function Oh(n,i){return Ga(4,4,n,i)}function zh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Bh(n,i,o){return o=o!=null?o.concat([n]):null,Ga(4,4,zh.bind(null,i,n),o)}function Zc(){}function Vh(n,i){var o=Zn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&jc(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Gh(n,i){var o=Zn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&jc(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Hh(n,i,o){return(kr&21)===0?(n.baseState&&(n.baseState=!1,Dn=!0),n.memoizedState=o):(ri(o,i)||(o=wn(),Gt.lanes|=o,Or|=o,n.baseState=!0),i)}function Kg(n,i){var o=pt;pt=o!==0&&4>o?o:4,n(!0);var c=Wc.transition;Wc.transition={};try{n(!1),i()}finally{pt=o,Wc.transition=c}}function Wh(){return Zn().memoizedState}function Zg(n,i,o){var c=ur(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},jh(n))Xh(i,o);else if(o=Mh(n,i,o,c),o!==null){var f=An();ci(o,n,c,f),Yh(o,i,c)}}function Qg(n,i,o){var c=ur(n),f={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(jh(n))Xh(i,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var M=i.lastRenderedState,L=m(M,o);if(f.hasEagerState=!0,f.eagerState=L,ri(L,M)){var O=i.interleaved;O===null?(f.next=f,Oc(i)):(f.next=O.next,O.next=f),i.interleaved=f;return}}catch{}finally{}o=Mh(n,i,f,c),o!==null&&(f=An(),ci(o,n,c,f),Yh(o,i,c))}}function jh(n){var i=n.alternate;return n===Gt||i!==null&&i===Gt}function Xh(n,i){No=Ba=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Yh(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Pr(n,o)}}var Ha={readContext:Kn,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},Jg={readContext:Kn,useCallback:function(n,i){return yi().memoizedState=[n,i===void 0?null:i],n},useContext:Kn,useEffect:Fh,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Va(4194308,4,zh.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Va(4194308,4,n,i)},useInsertionEffect:function(n,i){return Va(4,2,n,i)},useMemo:function(n,i){var o=yi();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=yi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Zg.bind(null,Gt,n),[c.memoizedState,n]},useRef:function(n){var i=yi();return n={current:n},i.memoizedState=n},useState:Ih,useDebugValue:Zc,useDeferredValue:function(n){return yi().memoizedState=n},useTransition:function(){var n=Ih(!1),i=n[0];return n=Kg.bind(null,n[1]),yi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Gt,f=yi();if(zt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),on===null)throw Error(t(349));(kr&30)!==0||Rh(c,i,o)}f.memoizedState=o;var m={value:o,getSnapshot:i};return f.queue=m,Fh(Nh.bind(null,c,m,n),[n]),c.flags|=2048,Io(9,Ph.bind(null,c,m,o,i),void 0,null),o},useId:function(){var n=yi(),i=on.identifierPrefix;if(zt){var o=Li,c=Ni;o=(c&~(1<<32-Et(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Lo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=$g++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},ev={readContext:Kn,useCallback:Vh,useContext:Kn,useEffect:Kc,useImperativeHandle:Bh,useInsertionEffect:kh,useLayoutEffect:Oh,useMemo:Gh,useReducer:qc,useRef:Uh,useState:function(){return qc(Do)},useDebugValue:Zc,useDeferredValue:function(n){var i=Zn();return Hh(i,en.memoizedState,n)},useTransition:function(){var n=qc(Do)[0],i=Zn().memoizedState;return[n,i]},useMutableSource:Ch,useSyncExternalStore:bh,useId:Wh,unstable_isNewReconciler:!1},tv={readContext:Kn,useCallback:Vh,useContext:Kn,useEffect:Kc,useImperativeHandle:Bh,useInsertionEffect:kh,useLayoutEffect:Oh,useMemo:Gh,useReducer:$c,useRef:Uh,useState:function(){return $c(Do)},useDebugValue:Zc,useDeferredValue:function(n){var i=Zn();return en===null?i.memoizedState=n:Hh(i,en.memoizedState,n)},useTransition:function(){var n=$c(Do)[0],i=Zn().memoizedState;return[n,i]},useMutableSource:Ch,useSyncExternalStore:bh,useId:Wh,unstable_isNewReconciler:!1};function oi(n,i){if(n&&n.defaultProps){i=oe({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Qc(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:oe({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Wa={isMounted:function(n){return(n=n._reactInternals)?vi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=An(),f=ur(n),m=Ii(c,f);m.payload=i,o!=null&&(m.callback=o),i=or(n,m,f),i!==null&&(ci(i,n,f,c),Fa(i,n,f))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=An(),f=ur(n),m=Ii(c,f);m.tag=1,m.payload=i,o!=null&&(m.callback=o),i=or(n,m,f),i!==null&&(ci(i,n,f,c),Fa(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=An(),c=ur(n),f=Ii(o,c);f.tag=2,i!=null&&(f.callback=i),i=or(n,f,c),i!==null&&(ci(i,n,c,o),Fa(i,n,c))}};function qh(n,i,o,c,f,m,M){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,M):i.prototype&&i.prototype.isPureReactComponent?!yo(o,c)||!yo(f,m):!0}function $h(n,i,o){var c=!1,f=ir,m=i.contextType;return typeof m=="object"&&m!==null?m=Kn(m):(f=Ln(i)?Lr:mn.current,c=i.contextTypes,m=(c=c!=null)?_s(n,f):ir),i=new i(o,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Wa,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),i}function Kh(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Wa.enqueueReplaceState(i,i.state,null)}function Jc(n,i,o,c){var f=n.stateNode;f.props=o,f.state=n.memoizedState,f.refs={},zc(n);var m=i.contextType;typeof m=="object"&&m!==null?f.context=Kn(m):(m=Ln(i)?Lr:mn.current,f.context=_s(n,m)),f.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Qc(n,i,m,o),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Wa.enqueueReplaceState(f,f.state,null),ka(n,o,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function As(n,i){try{var o="",c=i;do o+=fe(c),c=c.return;while(c);var f=o}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:f,digest:null}}function eu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function tu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var nv=typeof WeakMap=="function"?WeakMap:Map;function Zh(n,i,o){o=Ii(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Za||(Za=!0,gu=c),tu(n,i)},o}function Qh(n,i,o){o=Ii(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;o.payload=function(){return c(f)},o.callback=function(){tu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){tu(n,i),typeof c!="function"&&(lr===null?lr=new Set([this]):lr.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),o}function Jh(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new nv;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(f.add(o),n=gv.bind(null,n,i,o),i.then(n,n))}function ep(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function tp(n,i,o,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Ii(-1,1),i.tag=2,or(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var iv=P.ReactCurrentOwner,Dn=!1;function Tn(n,i,o,c){i.child=n===null?Sh(i,null,o,c):Ms(i,n.child,o,c)}function np(n,i,o,c,f){o=o.render;var m=i.ref;return ws(i,f),c=Xc(n,i,o,c,m,f),o=Yc(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Ui(n,i,f)):(zt&&o&&Rc(i),i.flags|=1,Tn(n,i,c,f),i.child)}function ip(n,i,o,c,f){if(n===null){var m=o.type;return typeof m=="function"&&!Eu(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=m,rp(n,i,m,c,f)):(n=il(o.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&f)===0){var M=m.memoizedProps;if(o=o.compare,o=o!==null?o:yo,o(M,c)&&n.ref===i.ref)return Ui(n,i,f)}return i.flags|=1,n=fr(m,c),n.ref=i.ref,n.return=i,i.child=n}function rp(n,i,o,c,f){if(n!==null){var m=n.memoizedProps;if(yo(m,c)&&n.ref===i.ref)if(Dn=!1,i.pendingProps=c=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Dn=!0);else return i.lanes=n.lanes,Ui(n,i,f)}return nu(n,i,o,c,f)}function sp(n,i,o){var c=i.pendingProps,f=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},It(bs,Gn),Gn|=o;else{if((o&1073741824)===0)return n=m!==null?m.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,It(bs,Gn),Gn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:o,It(bs,Gn),Gn|=c}else m!==null?(c=m.baseLanes|o,i.memoizedState=null):c=o,It(bs,Gn),Gn|=c;return Tn(n,i,f,o),i.child}function op(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function nu(n,i,o,c,f){var m=Ln(o)?Lr:mn.current;return m=_s(i,m),ws(i,f),o=Xc(n,i,o,c,m,f),c=Yc(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Ui(n,i,f)):(zt&&c&&Rc(i),i.flags|=1,Tn(n,i,o,f),i.child)}function ap(n,i,o,c,f){if(Ln(o)){var m=!0;ba(i)}else m=!1;if(ws(i,f),i.stateNode===null)Xa(n,i),$h(i,o,c),Jc(i,o,c,f),c=!0;else if(n===null){var M=i.stateNode,L=i.memoizedProps;M.props=L;var O=M.context,ee=o.contextType;typeof ee=="object"&&ee!==null?ee=Kn(ee):(ee=Ln(o)?Lr:mn.current,ee=_s(i,ee));var _e=o.getDerivedStateFromProps,ye=typeof _e=="function"||typeof M.getSnapshotBeforeUpdate=="function";ye||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(L!==c||O!==ee)&&Kh(i,M,c,ee),sr=!1;var ge=i.memoizedState;M.state=ge,ka(i,c,M,f),O=i.memoizedState,L!==c||ge!==O||Nn.current||sr?(typeof _e=="function"&&(Qc(i,o,_e,c),O=i.memoizedState),(L=sr||qh(i,o,L,c,ge,O,ee))?(ye||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=O),M.props=c,M.state=O,M.context=ee,c=L):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{M=i.stateNode,Eh(n,i),L=i.memoizedProps,ee=i.type===i.elementType?L:oi(i.type,L),M.props=ee,ye=i.pendingProps,ge=M.context,O=o.contextType,typeof O=="object"&&O!==null?O=Kn(O):(O=Ln(o)?Lr:mn.current,O=_s(i,O));var Le=o.getDerivedStateFromProps;(_e=typeof Le=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(L!==ye||ge!==O)&&Kh(i,M,c,O),sr=!1,ge=i.memoizedState,M.state=ge,ka(i,c,M,f);var Ve=i.memoizedState;L!==ye||ge!==Ve||Nn.current||sr?(typeof Le=="function"&&(Qc(i,o,Le,c),Ve=i.memoizedState),(ee=sr||qh(i,o,ee,c,ge,Ve,O)||!1)?(_e||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(c,Ve,O),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(c,Ve,O)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),M.props=c,M.state=Ve,M.context=O,c=ee):(typeof M.componentDidUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||L===n.memoizedProps&&ge===n.memoizedState||(i.flags|=1024),c=!1)}return iu(n,i,o,c,m,f)}function iu(n,i,o,c,f,m){op(n,i);var M=(i.flags&128)!==0;if(!c&&!M)return f&&fh(i,o,!1),Ui(n,i,m);c=i.stateNode,iv.current=i;var L=M&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&M?(i.child=Ms(i,n.child,null,m),i.child=Ms(i,null,L,m)):Tn(n,i,L,m),i.memoizedState=c.state,f&&fh(i,o,!0),i.child}function lp(n){var i=n.stateNode;i.pendingContext?uh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&uh(n,i.context,!1),Bc(n,i.containerInfo)}function cp(n,i,o,c,f){return Ss(),Dc(f),i.flags|=256,Tn(n,i,o,c),i.child}var ru={dehydrated:null,treeContext:null,retryLane:0};function su(n){return{baseLanes:n,cachePool:null,transitions:null}}function up(n,i,o){var c=i.pendingProps,f=Vt.current,m=!1,M=(i.flags&128)!==0,L;if((L=M)||(L=n!==null&&n.memoizedState===null?!1:(f&2)!==0),L?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),It(Vt,f&1),n===null)return Lc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=c.children,n=c.fallback,m?(c=i.mode,m=i.child,M={mode:"hidden",children:M},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=M):m=rl(M,c,0,null),n=Gr(n,c,o,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=su(o),i.memoizedState=ru,n):ou(i,M));if(f=n.memoizedState,f!==null&&(L=f.dehydrated,L!==null))return rv(n,i,M,c,L,f,o);if(m){m=c.fallback,M=i.mode,f=n.child,L=f.sibling;var O={mode:"hidden",children:c.children};return(M&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=O,i.deletions=null):(c=fr(f,O),c.subtreeFlags=f.subtreeFlags&14680064),L!==null?m=fr(L,m):(m=Gr(m,M,o,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,M=n.child.memoizedState,M=M===null?su(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},m.memoizedState=M,m.childLanes=n.childLanes&~o,i.memoizedState=ru,c}return m=n.child,n=m.sibling,c=fr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function ou(n,i){return i=rl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ja(n,i,o,c){return c!==null&&Dc(c),Ms(i,n.child,null,o),n=ou(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function rv(n,i,o,c,f,m,M){if(o)return i.flags&256?(i.flags&=-257,c=eu(Error(t(422))),ja(n,i,M,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,f=i.mode,c=rl({mode:"visible",children:c.children},f,0,null),m=Gr(m,f,M,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Ms(i,n.child,null,M),i.child.memoizedState=su(M),i.memoizedState=ru,m);if((i.mode&1)===0)return ja(n,i,M,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var L=c.dgst;return c=L,m=Error(t(419)),c=eu(m,c,void 0),ja(n,i,M,c)}if(L=(M&n.childLanes)!==0,Dn||L){if(c=on,c!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|M))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,Di(n,f),ci(c,n,f,-1))}return Mu(),c=eu(Error(t(421))),ja(n,i,M,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=vv.bind(null,n),f._reactRetry=i,null):(n=m.treeContext,Vn=tr(f.nextSibling),Bn=i,zt=!0,si=null,n!==null&&(qn[$n++]=Ni,qn[$n++]=Li,qn[$n++]=Dr,Ni=n.id,Li=n.overflow,Dr=i),i=ou(i,c.children),i.flags|=4096,i)}function dp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),kc(n.return,i,o)}function au(n,i,o,c,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=o,m.tailMode=f)}function fp(n,i,o){var c=i.pendingProps,f=c.revealOrder,m=c.tail;if(Tn(n,i,c.children,o),c=Vt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&dp(n,o,i);else if(n.tag===19)dp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(It(Vt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)n=o.alternate,n!==null&&Oa(n)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),au(i,!1,f,o,m);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Oa(n)===null){i.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}au(i,!0,o,null,m);break;case"together":au(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Xa(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ui(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Or|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=fr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=fr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function sv(n,i,o){switch(i.tag){case 3:lp(i),Ss();break;case 5:Ah(i);break;case 1:Ln(i.type)&&ba(i);break;case 4:Bc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;It(Ia,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(It(Vt,Vt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?up(n,i,o):(It(Vt,Vt.current&1),n=Ui(n,i,o),n!==null?n.sibling:null);It(Vt,Vt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return fp(n,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),It(Vt,Vt.current),c)break;return null;case 22:case 23:return i.lanes=0,sp(n,i,o)}return Ui(n,i,o)}var hp,lu,pp,mp;hp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},lu=function(){},pp=function(n,i,o,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Fr(xi.current);var m=null;switch(o){case"input":f=B(n,f),c=B(n,c),m=[];break;case"select":f=oe({},f,{value:void 0}),c=oe({},c,{value:void 0}),m=[];break;case"textarea":f=A(n,f),c=A(n,c),m=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ta)}dt(o,c);var M;o=null;for(ee in f)if(!c.hasOwnProperty(ee)&&f.hasOwnProperty(ee)&&f[ee]!=null)if(ee==="style"){var L=f[ee];for(M in L)L.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else ee!=="dangerouslySetInnerHTML"&&ee!=="children"&&ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&ee!=="autoFocus"&&(a.hasOwnProperty(ee)?m||(m=[]):(m=m||[]).push(ee,null));for(ee in c){var O=c[ee];if(L=f?.[ee],c.hasOwnProperty(ee)&&O!==L&&(O!=null||L!=null))if(ee==="style")if(L){for(M in L)!L.hasOwnProperty(M)||O&&O.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in O)O.hasOwnProperty(M)&&L[M]!==O[M]&&(o||(o={}),o[M]=O[M])}else o||(m||(m=[]),m.push(ee,o)),o=O;else ee==="dangerouslySetInnerHTML"?(O=O?O.__html:void 0,L=L?L.__html:void 0,O!=null&&L!==O&&(m=m||[]).push(ee,O)):ee==="children"?typeof O!="string"&&typeof O!="number"||(m=m||[]).push(ee,""+O):ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&(a.hasOwnProperty(ee)?(O!=null&&ee==="onScroll"&&Ft("scroll",n),m||L===O||(m=[])):(m=m||[]).push(ee,O))}o&&(m=m||[]).push("style",o);var ee=m;(i.updateQueue=ee)&&(i.flags|=4)}},mp=function(n,i,o,c){o!==c&&(i.flags|=4)};function Uo(n,i){if(!zt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function vn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function ov(n,i,o){var c=i.pendingProps;switch(Pc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(i),null;case 1:return Ln(i.type)&&Ca(),vn(i),null;case 3:return c=i.stateNode,Ts(),kt(Nn),kt(mn),Hc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(La(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,si!==null&&(xu(si),si=null))),lu(n,i),vn(i),null;case 5:Vc(i);var f=Fr(Po.current);if(o=i.type,n!==null&&i.stateNode!=null)pp(n,i,o,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return vn(i),null}if(n=Fr(xi.current),La(i)){c=i.stateNode,o=i.type;var m=i.memoizedProps;switch(c[_i]=i,c[To]=m,n=(i.mode&1)!==0,o){case"dialog":Ft("cancel",c),Ft("close",c);break;case"iframe":case"object":case"embed":Ft("load",c);break;case"video":case"audio":for(f=0;f<Mo.length;f++)Ft(Mo[f],c);break;case"source":Ft("error",c);break;case"img":case"image":case"link":Ft("error",c),Ft("load",c);break;case"details":Ft("toggle",c);break;case"input":Sn(c,m),Ft("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Ft("invalid",c);break;case"textarea":Q(c,m),Ft("invalid",c)}dt(o,m),f=null;for(var M in m)if(m.hasOwnProperty(M)){var L=m[M];M==="children"?typeof L=="string"?c.textContent!==L&&(m.suppressHydrationWarning!==!0&&wa(c.textContent,L,n),f=["children",L]):typeof L=="number"&&c.textContent!==""+L&&(m.suppressHydrationWarning!==!0&&wa(c.textContent,L,n),f=["children",""+L]):a.hasOwnProperty(M)&&L!=null&&M==="onScroll"&&Ft("scroll",c)}switch(o){case"input":Rt(c),Ye(c,m,!0);break;case"textarea":Rt(c),ve(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=Ta)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=he(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=M.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=M.createElement(o,{is:c.is}):(n=M.createElement(o),o==="select"&&(M=n,c.multiple?M.multiple=!0:c.size&&(M.size=c.size))):n=M.createElementNS(n,o),n[_i]=i,n[To]=c,hp(n,i,!1,!1),i.stateNode=n;e:{switch(M=rt(o,c),o){case"dialog":Ft("cancel",n),Ft("close",n),f=c;break;case"iframe":case"object":case"embed":Ft("load",n),f=c;break;case"video":case"audio":for(f=0;f<Mo.length;f++)Ft(Mo[f],n);f=c;break;case"source":Ft("error",n),f=c;break;case"img":case"image":case"link":Ft("error",n),Ft("load",n),f=c;break;case"details":Ft("toggle",n),f=c;break;case"input":Sn(n,c),f=B(n,c),Ft("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=oe({},c,{value:void 0}),Ft("invalid",n);break;case"textarea":Q(n,c),f=A(n,c),Ft("invalid",n);break;default:f=c}dt(o,f),L=f;for(m in L)if(L.hasOwnProperty(m)){var O=L[m];m==="style"?Je(n,O):m==="dangerouslySetInnerHTML"?(O=O?O.__html:void 0,O!=null&&Fe(n,O)):m==="children"?typeof O=="string"?(o!=="textarea"||O!=="")&&ct(n,O):typeof O=="number"&&ct(n,""+O):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?O!=null&&m==="onScroll"&&Ft("scroll",n):O!=null&&D(n,m,O,M))}switch(o){case"input":Rt(n),Ye(n,c,!1);break;case"textarea":Rt(n),ve(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Te(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?N(n,!!c.multiple,m,!1):c.defaultValue!=null&&N(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Ta)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return vn(i),null;case 6:if(n&&i.stateNode!=null)mp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Fr(Po.current),Fr(xi.current),La(i)){if(c=i.stateNode,o=i.memoizedProps,c[_i]=i,(m=c.nodeValue!==o)&&(n=Bn,n!==null))switch(n.tag){case 3:wa(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&wa(c.nodeValue,o,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[_i]=i,i.stateNode=c}return vn(i),null;case 13:if(kt(Vt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(zt&&Vn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)_h(),Ss(),i.flags|=98560,m=!1;else if(m=La(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[_i]=i}else Ss(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;vn(i),m=!1}else si!==null&&(xu(si),si=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?tn===0&&(tn=3):Mu())),i.updateQueue!==null&&(i.flags|=4),vn(i),null);case 4:return Ts(),lu(n,i),n===null&&Eo(i.stateNode.containerInfo),vn(i),null;case 10:return Fc(i.type._context),vn(i),null;case 17:return Ln(i.type)&&Ca(),vn(i),null;case 19:if(kt(Vt),m=i.memoizedState,m===null)return vn(i),null;if(c=(i.flags&128)!==0,M=m.rendering,M===null)if(c)Uo(m,!1);else{if(tn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(M=Oa(n),M!==null){for(i.flags|=128,Uo(m,!1),c=M.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)m=o,n=c,m.flags&=14680066,M=m.alternate,M===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=M.childLanes,m.lanes=M.lanes,m.child=M.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=M.memoizedProps,m.memoizedState=M.memoizedState,m.updateQueue=M.updateQueue,m.type=M.type,n=M.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return It(Vt,Vt.current&1|2),i.child}n=n.sibling}m.tail!==null&&G()>Rs&&(i.flags|=128,c=!0,Uo(m,!1),i.lanes=4194304)}else{if(!c)if(n=Oa(M),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Uo(m,!0),m.tail===null&&m.tailMode==="hidden"&&!M.alternate&&!zt)return vn(i),null}else 2*G()-m.renderingStartTime>Rs&&o!==1073741824&&(i.flags|=128,c=!0,Uo(m,!1),i.lanes=4194304);m.isBackwards?(M.sibling=i.child,i.child=M):(o=m.last,o!==null?o.sibling=M:i.child=M,m.last=M)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=G(),i.sibling=null,o=Vt.current,It(Vt,c?o&1|2:o&1),i):(vn(i),null);case 22:case 23:return Su(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Gn&1073741824)!==0&&(vn(i),i.subtreeFlags&6&&(i.flags|=8192)):vn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function av(n,i){switch(Pc(i),i.tag){case 1:return Ln(i.type)&&Ca(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ts(),kt(Nn),kt(mn),Hc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Vc(i),null;case 13:if(kt(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ss()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return kt(Vt),null;case 4:return Ts(),null;case 10:return Fc(i.type._context),null;case 22:case 23:return Su(),null;case 24:return null;default:return null}}var Ya=!1,_n=!1,lv=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Cs(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Xt(n,i,c)}else o.current=null}function cu(n,i,o){try{o()}catch(c){Xt(n,i,c)}}var gp=!1;function cv(n,i){if(Sc=ha,n=qf(),hc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var M=0,L=-1,O=-1,ee=0,_e=0,ye=n,ge=null;t:for(;;){for(var Le;ye!==o||f!==0&&ye.nodeType!==3||(L=M+f),ye!==m||c!==0&&ye.nodeType!==3||(O=M+c),ye.nodeType===3&&(M+=ye.nodeValue.length),(Le=ye.firstChild)!==null;)ge=ye,ye=Le;for(;;){if(ye===n)break t;if(ge===o&&++ee===f&&(L=M),ge===m&&++_e===c&&(O=M),(Le=ye.nextSibling)!==null)break;ye=ge,ge=ye.parentNode}ye=Le}o=L===-1||O===-1?null:{start:L,end:O}}else o=null}o=o||{start:0,end:0}}else o=null;for(Mc={focusedElem:n,selectionRange:o},ha=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var Ge=Ve.memoizedProps,$t=Ve.memoizedState,$=i.stateNode,H=$.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:oi(i.type,Ge),$t);$.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var K=i.stateNode.containerInfo;K.nodeType===1?K.textContent="":K.nodeType===9&&K.documentElement&&K.removeChild(K.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Xt(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return Ve=gp,gp=!1,Ve}function Fo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&cu(i,o,m)}f=f.next}while(f!==c)}}function qa(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function uu(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function vp(n){var i=n.alternate;i!==null&&(n.alternate=null,vp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[_i],delete i[To],delete i[Ac],delete i[jg],delete i[Xg])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function _p(n){return n.tag===5||n.tag===3||n.tag===4}function xp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||_p(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function du(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Ta));else if(c!==4&&(n=n.child,n!==null))for(du(n,i,o),n=n.sibling;n!==null;)du(n,i,o),n=n.sibling}function fu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(fu(n,i,o),n=n.sibling;n!==null;)fu(n,i,o),n=n.sibling}var un=null,ai=!1;function ar(n,i,o){for(o=o.child;o!==null;)yp(n,i,o),o=o.sibling}function yp(n,i,o){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(Xe,o)}catch{}switch(o.tag){case 5:_n||Cs(o,i);case 6:var c=un,f=ai;un=null,ar(n,i,o),un=c,ai=f,un!==null&&(ai?(n=un,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):un.removeChild(o.stateNode));break;case 18:un!==null&&(ai?(n=un,o=o.stateNode,n.nodeType===8?Tc(n.parentNode,o):n.nodeType===1&&Tc(n,o),po(n)):Tc(un,o.stateNode));break;case 4:c=un,f=ai,un=o.stateNode.containerInfo,ai=!0,ar(n,i,o),un=c,ai=f;break;case 0:case 11:case 14:case 15:if(!_n&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var m=f,M=m.destroy;m=m.tag,M!==void 0&&((m&2)!==0||(m&4)!==0)&&cu(o,i,M),f=f.next}while(f!==c)}ar(n,i,o);break;case 1:if(!_n&&(Cs(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(L){Xt(o,i,L)}ar(n,i,o);break;case 21:ar(n,i,o);break;case 22:o.mode&1?(_n=(c=_n)||o.memoizedState!==null,ar(n,i,o),_n=c):ar(n,i,o);break;default:ar(n,i,o)}}function Sp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new lv),i.forEach(function(c){var f=_v.bind(null,n,c);o.has(c)||(o.add(c),c.then(f,f))})}}function li(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c];try{var m=n,M=i,L=M;e:for(;L!==null;){switch(L.tag){case 5:un=L.stateNode,ai=!1;break e;case 3:un=L.stateNode.containerInfo,ai=!0;break e;case 4:un=L.stateNode.containerInfo,ai=!0;break e}L=L.return}if(un===null)throw Error(t(160));yp(m,M,f),un=null,ai=!1;var O=f.alternate;O!==null&&(O.return=null),f.return=null}catch(ee){Xt(f,i,ee)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Mp(i,n),i=i.sibling}function Mp(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(li(i,n),Si(n),c&4){try{Fo(3,n,n.return),qa(3,n)}catch(Ge){Xt(n,n.return,Ge)}try{Fo(5,n,n.return)}catch(Ge){Xt(n,n.return,Ge)}}break;case 1:li(i,n),Si(n),c&512&&o!==null&&Cs(o,o.return);break;case 5:if(li(i,n),Si(n),c&512&&o!==null&&Cs(o,o.return),n.flags&32){var f=n.stateNode;try{ct(f,"")}catch(Ge){Xt(n,n.return,Ge)}}if(c&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,M=o!==null?o.memoizedProps:m,L=n.type,O=n.updateQueue;if(n.updateQueue=null,O!==null)try{L==="input"&&m.type==="radio"&&m.name!=null&&ht(f,m),rt(L,M);var ee=rt(L,m);for(M=0;M<O.length;M+=2){var _e=O[M],ye=O[M+1];_e==="style"?Je(f,ye):_e==="dangerouslySetInnerHTML"?Fe(f,ye):_e==="children"?ct(f,ye):D(f,_e,ye,ee)}switch(L){case"input":ut(f,m);break;case"textarea":me(f,m);break;case"select":var ge=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var Le=m.value;Le!=null?N(f,!!m.multiple,Le,!1):ge!==!!m.multiple&&(m.defaultValue!=null?N(f,!!m.multiple,m.defaultValue,!0):N(f,!!m.multiple,m.multiple?[]:"",!1))}f[To]=m}catch(Ge){Xt(n,n.return,Ge)}}break;case 6:if(li(i,n),Si(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch(Ge){Xt(n,n.return,Ge)}}break;case 3:if(li(i,n),Si(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{po(i.containerInfo)}catch(Ge){Xt(n,n.return,Ge)}break;case 4:li(i,n),Si(n);break;case 13:li(i,n),Si(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||(mu=G())),c&4&&Sp(n);break;case 22:if(_e=o!==null&&o.memoizedState!==null,n.mode&1?(_n=(ee=_n)||_e,li(i,n),_n=ee):li(i,n),Si(n),c&8192){if(ee=n.memoizedState!==null,(n.stateNode.isHidden=ee)&&!_e&&(n.mode&1)!==0)for(Oe=n,_e=n.child;_e!==null;){for(ye=Oe=_e;Oe!==null;){switch(ge=Oe,Le=ge.child,ge.tag){case 0:case 11:case 14:case 15:Fo(4,ge,ge.return);break;case 1:Cs(ge,ge.return);var Ve=ge.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=ge,o=ge.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(Ge){Xt(c,o,Ge)}}break;case 5:Cs(ge,ge.return);break;case 22:if(ge.memoizedState!==null){Tp(ye);continue}}Le!==null?(Le.return=ge,Oe=Le):Tp(ye)}_e=_e.sibling}e:for(_e=null,ye=n;;){if(ye.tag===5){if(_e===null){_e=ye;try{f=ye.stateNode,ee?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(L=ye.stateNode,O=ye.memoizedProps.style,M=O!=null&&O.hasOwnProperty("display")?O.display:null,L.style.display=$e("display",M))}catch(Ge){Xt(n,n.return,Ge)}}}else if(ye.tag===6){if(_e===null)try{ye.stateNode.nodeValue=ee?"":ye.memoizedProps}catch(Ge){Xt(n,n.return,Ge)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===n)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===n)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===n)break e;_e===ye&&(_e=null),ye=ye.return}_e===ye&&(_e=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:li(i,n),Si(n),c&4&&Sp(n);break;case 21:break;default:li(i,n),Si(n)}}function Si(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(_p(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ct(f,""),c.flags&=-33);var m=xp(n);fu(n,m,f);break;case 3:case 4:var M=c.stateNode.containerInfo,L=xp(n);du(n,L,M);break;default:throw Error(t(161))}}catch(O){Xt(n,n.return,O)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function uv(n,i,o){Oe=n,Ep(n)}function Ep(n,i,o){for(var c=(n.mode&1)!==0;Oe!==null;){var f=Oe,m=f.child;if(f.tag===22&&c){var M=f.memoizedState!==null||Ya;if(!M){var L=f.alternate,O=L!==null&&L.memoizedState!==null||_n;L=Ya;var ee=_n;if(Ya=M,(_n=O)&&!ee)for(Oe=f;Oe!==null;)M=Oe,O=M.child,M.tag===22&&M.memoizedState!==null?Ap(f):O!==null?(O.return=M,Oe=O):Ap(f);for(;m!==null;)Oe=m,Ep(m),m=m.sibling;Oe=f,Ya=L,_n=ee}wp(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,Oe=m):wp(n)}}function wp(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:_n||qa(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!_n)if(o===null)c.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:oi(i.type,o.memoizedProps);c.componentDidUpdate(f,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Th(i,m,c);break;case 3:var M=i.updateQueue;if(M!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Th(i,M,o)}break;case 5:var L=i.stateNode;if(o===null&&i.flags&4){o=L;var O=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":O.autoFocus&&o.focus();break;case"img":O.src&&(o.src=O.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ee=i.alternate;if(ee!==null){var _e=ee.memoizedState;if(_e!==null){var ye=_e.dehydrated;ye!==null&&po(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}_n||i.flags&512&&uu(i)}catch(ge){Xt(i,i.return,ge)}}if(i===n){Oe=null;break}if(o=i.sibling,o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function Tp(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function Ap(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{qa(4,i)}catch(O){Xt(i,o,O)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(O){Xt(i,f,O)}}var m=i.return;try{uu(i)}catch(O){Xt(i,m,O)}break;case 5:var M=i.return;try{uu(i)}catch(O){Xt(i,M,O)}}}catch(O){Xt(i,i.return,O)}if(i===n){Oe=null;break}var L=i.sibling;if(L!==null){L.return=i.return,Oe=L;break}Oe=i.return}}var dv=Math.ceil,$a=P.ReactCurrentDispatcher,hu=P.ReactCurrentOwner,Qn=P.ReactCurrentBatchConfig,yt=0,on=null,Zt=null,dn=0,Gn=0,bs=nr(0),tn=0,ko=null,Or=0,Ka=0,pu=0,Oo=null,In=null,mu=0,Rs=1/0,Fi=null,Za=!1,gu=null,lr=null,Qa=!1,cr=null,Ja=0,zo=0,vu=null,el=-1,tl=0;function An(){return(yt&6)!==0?G():el!==-1?el:el=G()}function ur(n){return(n.mode&1)===0?1:(yt&2)!==0&&dn!==0?dn&-dn:qg.transition!==null?(tl===0&&(tl=wn()),tl):(n=pt,n!==0||(n=window.event,n=n===void 0?16:bf(n.type)),n)}function ci(n,i,o,c){if(50<zo)throw zo=0,vu=null,Error(t(185));qt(n,o,c),((yt&2)===0||n!==on)&&(n===on&&((yt&2)===0&&(Ka|=o),tn===4&&dr(n,dn)),Un(n,c),o===1&&yt===0&&(i.mode&1)===0&&(Rs=G()+500,Ra&&rr()))}function Un(n,i){var o=n.callbackNode;Rr(n,i);var c=ii(n,n===on?dn:0);if(c===0)o!==null&&Y(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&Y(o),i===1)n.tag===0?Yg(bp.bind(null,n)):hh(bp.bind(null,n)),Hg(function(){(yt&6)===0&&rr()}),o=null;else{switch(yf(c)){case 1:o=be;break;case 4:o=De;break;case 16:o=ke;break;case 536870912:o=nt;break;default:o=ke}o=Fp(o,Cp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Cp(n,i){if(el=-1,tl=0,(yt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Ps()&&n.callbackNode!==o)return null;var c=ii(n,n===on?dn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=nl(n,c);else{i=c;var f=yt;yt|=2;var m=Pp();(on!==n||dn!==i)&&(Fi=null,Rs=G()+500,Br(n,i));do try{pv();break}catch(L){Rp(n,L)}while(!0);Uc(),$a.current=m,yt=f,Zt!==null?i=0:(on=null,dn=0,i=tn)}if(i!==0){if(i===2&&(f=Pt(n),f!==0&&(c=f,i=_u(n,f))),i===1)throw o=ko,Br(n,0),dr(n,c),Un(n,G()),o;if(i===6)dr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!fv(f)&&(i=nl(n,c),i===2&&(m=Pt(n),m!==0&&(c=m,i=_u(n,m))),i===1))throw o=ko,Br(n,0),dr(n,c),Un(n,G()),o;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Vr(n,In,Fi);break;case 3:if(dr(n,c),(c&130023424)===c&&(i=mu+500-G(),10<i)){if(ii(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){An(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=wc(Vr.bind(null,n,In,Fi),i);break}Vr(n,In,Fi);break;case 4:if(dr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var M=31-Et(c);m=1<<M,M=i[M],M>f&&(f=M),c&=~m}if(c=f,c=G()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*dv(c/1960))-c,10<c){n.timeoutHandle=wc(Vr.bind(null,n,In,Fi),c);break}Vr(n,In,Fi);break;case 5:Vr(n,In,Fi);break;default:throw Error(t(329))}}}return Un(n,G()),n.callbackNode===o?Cp.bind(null,n):null}function _u(n,i){var o=Oo;return n.current.memoizedState.isDehydrated&&(Br(n,i).flags|=256),n=nl(n,i),n!==2&&(i=In,In=o,i!==null&&xu(i)),n}function xu(n){In===null?In=n:In.push.apply(In,n)}function fv(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var f=o[c],m=f.getSnapshot;f=f.value;try{if(!ri(m(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function dr(n,i){for(i&=~pu,i&=~Ka,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-Et(i),c=1<<o;n[o]=-1,i&=~c}}function bp(n){if((yt&6)!==0)throw Error(t(327));Ps();var i=ii(n,0);if((i&1)===0)return Un(n,G()),null;var o=nl(n,i);if(n.tag!==0&&o===2){var c=Pt(n);c!==0&&(i=c,o=_u(n,c))}if(o===1)throw o=ko,Br(n,0),dr(n,i),Un(n,G()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Vr(n,In,Fi),Un(n,G()),null}function yu(n,i){var o=yt;yt|=1;try{return n(i)}finally{yt=o,yt===0&&(Rs=G()+500,Ra&&rr())}}function zr(n){cr!==null&&cr.tag===0&&(yt&6)===0&&Ps();var i=yt;yt|=1;var o=Qn.transition,c=pt;try{if(Qn.transition=null,pt=1,n)return n()}finally{pt=c,Qn.transition=o,yt=i,(yt&6)===0&&rr()}}function Su(){Gn=bs.current,kt(bs)}function Br(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,Gg(o)),Zt!==null)for(o=Zt.return;o!==null;){var c=o;switch(Pc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ca();break;case 3:Ts(),kt(Nn),kt(mn),Hc();break;case 5:Vc(c);break;case 4:Ts();break;case 13:kt(Vt);break;case 19:kt(Vt);break;case 10:Fc(c.type._context);break;case 22:case 23:Su()}o=o.return}if(on=n,Zt=n=fr(n.current,null),dn=Gn=i,tn=0,ko=null,pu=Ka=Or=0,In=Oo=null,Ur!==null){for(i=0;i<Ur.length;i++)if(o=Ur[i],c=o.interleaved,c!==null){o.interleaved=null;var f=c.next,m=o.pending;if(m!==null){var M=m.next;m.next=f,c.next=M}o.pending=c}Ur=null}return n}function Rp(n,i){do{var o=Zt;try{if(Uc(),za.current=Ha,Ba){for(var c=Gt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Ba=!1}if(kr=0,sn=en=Gt=null,No=!1,Lo=0,hu.current=null,o===null||o.return===null){tn=1,ko=i,Zt=null;break}e:{var m=n,M=o.return,L=o,O=i;if(i=dn,L.flags|=32768,O!==null&&typeof O=="object"&&typeof O.then=="function"){var ee=O,_e=L,ye=_e.tag;if((_e.mode&1)===0&&(ye===0||ye===11||ye===15)){var ge=_e.alternate;ge?(_e.updateQueue=ge.updateQueue,_e.memoizedState=ge.memoizedState,_e.lanes=ge.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Le=ep(M);if(Le!==null){Le.flags&=-257,tp(Le,M,L,m,i),Le.mode&1&&Jh(m,ee,i),i=Le,O=ee;var Ve=i.updateQueue;if(Ve===null){var Ge=new Set;Ge.add(O),i.updateQueue=Ge}else Ve.add(O);break e}else{if((i&1)===0){Jh(m,ee,i),Mu();break e}O=Error(t(426))}}else if(zt&&L.mode&1){var $t=ep(M);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),tp($t,M,L,m,i),Dc(As(O,L));break e}}m=O=As(O,L),tn!==4&&(tn=2),Oo===null?Oo=[m]:Oo.push(m),m=M;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var $=Zh(m,O,i);wh(m,$);break e;case 1:L=O;var H=m.type,K=m.stateNode;if((m.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||K!==null&&typeof K.componentDidCatch=="function"&&(lr===null||!lr.has(K)))){m.flags|=65536,i&=-i,m.lanes|=i;var we=Qh(m,L,i);wh(m,we);break e}}m=m.return}while(m!==null)}Lp(o)}catch(We){i=We,Zt===o&&o!==null&&(Zt=o=o.return);continue}break}while(!0)}function Pp(){var n=$a.current;return $a.current=Ha,n===null?Ha:n}function Mu(){(tn===0||tn===3||tn===2)&&(tn=4),on===null||(Or&268435455)===0&&(Ka&268435455)===0||dr(on,dn)}function nl(n,i){var o=yt;yt|=2;var c=Pp();(on!==n||dn!==i)&&(Fi=null,Br(n,i));do try{hv();break}catch(f){Rp(n,f)}while(!0);if(Uc(),yt=o,$a.current=c,Zt!==null)throw Error(t(261));return on=null,dn=0,tn}function hv(){for(;Zt!==null;)Np(Zt)}function pv(){for(;Zt!==null&&!te();)Np(Zt)}function Np(n){var i=Up(n.alternate,n,Gn);n.memoizedProps=n.pendingProps,i===null?Lp(n):Zt=i,hu.current=null}function Lp(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=ov(o,i,Gn),o!==null){Zt=o;return}}else{if(o=av(o,i),o!==null){o.flags&=32767,Zt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Zt=null;return}}if(i=i.sibling,i!==null){Zt=i;return}Zt=i=n}while(i!==null);tn===0&&(tn=5)}function Vr(n,i,o){var c=pt,f=Qn.transition;try{Qn.transition=null,pt=1,mv(n,i,o,c)}finally{Qn.transition=f,pt=c}return null}function mv(n,i,o,c){do Ps();while(cr!==null);if((yt&6)!==0)throw Error(t(327));o=n.finishedWork;var f=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=o.lanes|o.childLanes;if(pn(n,m),n===on&&(Zt=on=null,dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Qa||(Qa=!0,Fp(ke,function(){return Ps(),null})),m=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||m){m=Qn.transition,Qn.transition=null;var M=pt;pt=1;var L=yt;yt|=4,hu.current=null,cv(n,o),Mp(o,n),Ug(Mc),ha=!!Sc,Mc=Sc=null,n.current=o,uv(o),ne(),yt=L,pt=M,Qn.transition=m}else n.current=o;if(Qa&&(Qa=!1,cr=n,Ja=f),m=n.pendingLanes,m===0&&(lr=null),Mt(o.stateNode),Un(n,G()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)f=i[o],c(f.value,{componentStack:f.stack,digest:f.digest});if(Za)throw Za=!1,n=gu,gu=null,n;return(Ja&1)!==0&&n.tag!==0&&Ps(),m=n.pendingLanes,(m&1)!==0?n===vu?zo++:(zo=0,vu=n):zo=0,rr(),null}function Ps(){if(cr!==null){var n=yf(Ja),i=Qn.transition,o=pt;try{if(Qn.transition=null,pt=16>n?16:n,cr===null)var c=!1;else{if(n=cr,cr=null,Ja=0,(yt&6)!==0)throw Error(t(331));var f=yt;for(yt|=4,Oe=n.current;Oe!==null;){var m=Oe,M=m.child;if((Oe.flags&16)!==0){var L=m.deletions;if(L!==null){for(var O=0;O<L.length;O++){var ee=L[O];for(Oe=ee;Oe!==null;){var _e=Oe;switch(_e.tag){case 0:case 11:case 15:Fo(8,_e,m)}var ye=_e.child;if(ye!==null)ye.return=_e,Oe=ye;else for(;Oe!==null;){_e=Oe;var ge=_e.sibling,Le=_e.return;if(vp(_e),_e===ee){Oe=null;break}if(ge!==null){ge.return=Le,Oe=ge;break}Oe=Le}}}var Ve=m.alternate;if(Ve!==null){var Ge=Ve.child;if(Ge!==null){Ve.child=null;do{var $t=Ge.sibling;Ge.sibling=null,Ge=$t}while(Ge!==null)}}Oe=m}}if((m.subtreeFlags&2064)!==0&&M!==null)M.return=m,Oe=M;else e:for(;Oe!==null;){if(m=Oe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Fo(9,m,m.return)}var $=m.sibling;if($!==null){$.return=m.return,Oe=$;break e}Oe=m.return}}var H=n.current;for(Oe=H;Oe!==null;){M=Oe;var K=M.child;if((M.subtreeFlags&2064)!==0&&K!==null)K.return=M,Oe=K;else e:for(M=H;Oe!==null;){if(L=Oe,(L.flags&2048)!==0)try{switch(L.tag){case 0:case 11:case 15:qa(9,L)}}catch(We){Xt(L,L.return,We)}if(L===M){Oe=null;break e}var we=L.sibling;if(we!==null){we.return=L.return,Oe=we;break e}Oe=L.return}}if(yt=f,rr(),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(Xe,n)}catch{}c=!0}return c}finally{pt=o,Qn.transition=i}}return!1}function Dp(n,i,o){i=As(o,i),i=Zh(n,i,1),n=or(n,i,1),i=An(),n!==null&&(qt(n,1,i),Un(n,i))}function Xt(n,i,o){if(n.tag===3)Dp(n,n,o);else for(;i!==null;){if(i.tag===3){Dp(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(lr===null||!lr.has(c))){n=As(o,n),n=Qh(i,n,1),i=or(i,n,1),n=An(),i!==null&&(qt(i,1,n),Un(i,n));break}}i=i.return}}function gv(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=An(),n.pingedLanes|=n.suspendedLanes&o,on===n&&(dn&o)===o&&(tn===4||tn===3&&(dn&130023424)===dn&&500>G()-mu?Br(n,0):pu|=o),Un(n,i)}function Ip(n,i){i===0&&((n.mode&1)===0?i=1:(i=vt,vt<<=1,(vt&130023424)===0&&(vt=4194304)));var o=An();n=Di(n,i),n!==null&&(qt(n,i,o),Un(n,o))}function vv(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Ip(n,o)}function _v(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Ip(n,o)}var Up;Up=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Nn.current)Dn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return Dn=!1,sv(n,i,o);Dn=(n.flags&131072)!==0}else Dn=!1,zt&&(i.flags&1048576)!==0&&ph(i,Na,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Xa(n,i),n=i.pendingProps;var f=_s(i,mn.current);ws(i,o),f=Xc(null,i,c,n,f,o);var m=Yc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(m=!0,ba(i)):m=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,zc(i),f.updater=Wa,i.stateNode=f,f._reactInternals=i,Jc(i,c,n,o),i=iu(null,i,c,!0,m,o)):(i.tag=0,zt&&m&&Rc(i),Tn(null,i,f,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Xa(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=yv(c),n=oi(c,n),f){case 0:i=nu(null,i,c,n,o);break e;case 1:i=ap(null,i,c,n,o);break e;case 11:i=np(null,i,c,n,o);break e;case 14:i=ip(null,i,c,oi(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),nu(n,i,c,f,o);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),ap(n,i,c,f,o);case 3:e:{if(lp(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,f=m.element,Eh(n,i),ka(i,c,null,o);var M=i.memoizedState;if(c=M.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){f=As(Error(t(423)),i),i=cp(n,i,c,o,f);break e}else if(c!==f){f=As(Error(t(424)),i),i=cp(n,i,c,o,f);break e}else for(Vn=tr(i.stateNode.containerInfo.firstChild),Bn=i,zt=!0,si=null,o=Sh(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ss(),c===f){i=Ui(n,i,o);break e}Tn(n,i,c,o)}i=i.child}return i;case 5:return Ah(i),n===null&&Lc(i),c=i.type,f=i.pendingProps,m=n!==null?n.memoizedProps:null,M=f.children,Ec(c,f)?M=null:m!==null&&Ec(c,m)&&(i.flags|=32),op(n,i),Tn(n,i,M,o),i.child;case 6:return n===null&&Lc(i),null;case 13:return up(n,i,o);case 4:return Bc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ms(i,null,c,o):Tn(n,i,c,o),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),np(n,i,c,f,o);case 7:return Tn(n,i,i.pendingProps,o),i.child;case 8:return Tn(n,i,i.pendingProps.children,o),i.child;case 12:return Tn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,m=i.memoizedProps,M=f.value,It(Ia,c._currentValue),c._currentValue=M,m!==null)if(ri(m.value,M)){if(m.children===f.children&&!Nn.current){i=Ui(n,i,o);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var L=m.dependencies;if(L!==null){M=m.child;for(var O=L.firstContext;O!==null;){if(O.context===c){if(m.tag===1){O=Ii(-1,o&-o),O.tag=2;var ee=m.updateQueue;if(ee!==null){ee=ee.shared;var _e=ee.pending;_e===null?O.next=O:(O.next=_e.next,_e.next=O),ee.pending=O}}m.lanes|=o,O=m.alternate,O!==null&&(O.lanes|=o),kc(m.return,o,i),L.lanes|=o;break}O=O.next}}else if(m.tag===10)M=m.type===i.type?null:m.child;else if(m.tag===18){if(M=m.return,M===null)throw Error(t(341));M.lanes|=o,L=M.alternate,L!==null&&(L.lanes|=o),kc(M,o,i),M=m.sibling}else M=m.child;if(M!==null)M.return=m;else for(M=m;M!==null;){if(M===i){M=null;break}if(m=M.sibling,m!==null){m.return=M.return,M=m;break}M=M.return}m=M}Tn(n,i,f.children,o),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,ws(i,o),f=Kn(f),c=c(f),i.flags|=1,Tn(n,i,c,o),i.child;case 14:return c=i.type,f=oi(c,i.pendingProps),f=oi(c.type,f),ip(n,i,c,f,o);case 15:return rp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Xa(n,i),i.tag=1,Ln(c)?(n=!0,ba(i)):n=!1,ws(i,o),$h(i,c,f),Jc(i,c,f,o),iu(null,i,c,!0,n,o);case 19:return fp(n,i,o);case 22:return sp(n,i,o)}throw Error(t(156,i.tag))};function Fp(n,i){return C(n,i)}function xv(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(n,i,o,c){return new xv(n,i,o,c)}function Eu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function yv(n){if(typeof n=="function")return Eu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===de)return 14}return 2}function fr(n,i){var o=n.alternate;return o===null?(o=Jn(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function il(n,i,o,c,f,m){var M=2;if(c=n,typeof n=="function")Eu(n)&&(M=1);else if(typeof n=="string")M=5;else e:switch(n){case F:return Gr(o.children,f,m,i);case W:M=8,f|=8;break;case R:return n=Jn(12,o,i,f|2),n.elementType=R,n.lanes=m,n;case Z:return n=Jn(13,o,i,f),n.elementType=Z,n.lanes=m,n;case le:return n=Jn(19,o,i,f),n.elementType=le,n.lanes=m,n;case ue:return rl(o,f,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b:M=10;break e;case z:M=9;break e;case ie:M=11;break e;case de:M=14;break e;case ae:M=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Jn(M,o,i,f),i.elementType=n,i.type=c,i.lanes=m,i}function Gr(n,i,o,c){return n=Jn(7,n,c,i),n.lanes=o,n}function rl(n,i,o,c){return n=Jn(22,n,c,i),n.elementType=ue,n.lanes=o,n.stateNode={isHidden:!1},n}function wu(n,i,o){return n=Jn(6,n,null,i),n.lanes=o,n}function Tu(n,i,o){return i=Jn(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Sv(n,i,o,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=hn(0),this.expirationTimes=hn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Au(n,i,o,c,f,m,M,L,O){return n=new Sv(n,i,o,L,O),i===1?(i=1,m===!0&&(i|=8)):i=0,m=Jn(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},zc(m),n}function Mv(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:k,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function kp(n){if(!n)return ir;n=n._reactInternals;e:{if(vi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Ln(o))return dh(n,o,i)}return i}function Op(n,i,o,c,f,m,M,L,O){return n=Au(o,c,!0,n,f,m,M,L,O),n.context=kp(null),o=n.current,c=An(),f=ur(o),m=Ii(c,f),m.callback=i??null,or(o,m,f),n.current.lanes=f,qt(n,f,c),Un(n,c),n}function sl(n,i,o,c){var f=i.current,m=An(),M=ur(f);return o=kp(o),i.context===null?i.context=o:i.pendingContext=o,i=Ii(m,M),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=or(f,i,M),n!==null&&(ci(n,f,M,m),Fa(n,f,M)),M}function ol(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function zp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Cu(n,i){zp(n,i),(n=n.alternate)&&zp(n,i)}function Ev(){return null}var Bp=typeof reportError=="function"?reportError:function(n){console.error(n)};function bu(n){this._internalRoot=n}al.prototype.render=bu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));sl(n,i,null,null)},al.prototype.unmount=bu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;zr(function(){sl(null,n,null,null)}),i[Ri]=null}};function al(n){this._internalRoot=n}al.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ef();n={blockedOn:null,target:n,priority:i};for(var o=0;o<Qi.length&&i!==0&&i<Qi[o].priority;o++);Qi.splice(o,0,n),o===0&&Af(n)}};function Ru(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ll(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Vp(){}function wv(n,i,o,c,f){if(f){if(typeof c=="function"){var m=c;c=function(){var ee=ol(M);m.call(ee)}}var M=Op(i,c,n,0,null,!1,!1,"",Vp);return n._reactRootContainer=M,n[Ri]=M.current,Eo(n.nodeType===8?n.parentNode:n),zr(),M}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var L=c;c=function(){var ee=ol(O);L.call(ee)}}var O=Au(n,0,!1,null,null,!1,!1,"",Vp);return n._reactRootContainer=O,n[Ri]=O.current,Eo(n.nodeType===8?n.parentNode:n),zr(function(){sl(i,O,o,c)}),O}function cl(n,i,o,c,f){var m=o._reactRootContainer;if(m){var M=m;if(typeof f=="function"){var L=f;f=function(){var O=ol(M);L.call(O)}}sl(i,M,n,f)}else M=wv(o,i,n,f,c);return ol(M)}Sf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=cn(i.pendingLanes);o!==0&&(Pr(i,o|1),Un(i,G()),(yt&6)===0&&(Rs=G()+500,rr()))}break;case 13:zr(function(){var c=Di(n,1);if(c!==null){var f=An();ci(c,n,1,f)}}),Cu(n,1)}},ec=function(n){if(n.tag===13){var i=Di(n,134217728);if(i!==null){var o=An();ci(i,n,134217728,o)}Cu(n,134217728)}},Mf=function(n){if(n.tag===13){var i=ur(n),o=Di(n,i);if(o!==null){var c=An();ci(o,n,i,c)}Cu(n,i)}},Ef=function(){return pt},wf=function(n,i){var o=pt;try{return pt=n,i()}finally{pt=o}},Ce=function(n,i,o){switch(i){case"input":if(ut(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var f=Aa(c);if(!f)throw Error(t(90));gt(c),ut(c,f)}}}break;case"textarea":me(n,o);break;case"select":i=o.value,i!=null&&N(n,!!o.multiple,i,!1)}},Ut=yu,Jt=zr;var Tv={usingClientEntryPoint:!1,Events:[Ao,gs,Aa,Pe,st,yu]},Bo={findFiberByHostInstance:Nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Av={bundleType:Bo.bundleType,version:Bo.version,rendererPackageName:Bo.rendererPackageName,rendererConfig:Bo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ca(n),n===null?null:n.stateNode},findFiberByHostInstance:Bo.findFiberByHostInstance||Ev,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ul.isDisabled&&ul.supportsFiber)try{Xe=ul.inject(Av),ot=ul}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Tv,Fn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ru(i))throw Error(t(200));return Mv(n,i,null,o)},Fn.createRoot=function(n,i){if(!Ru(n))throw Error(t(299));var o=!1,c="",f=Bp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Au(n,1,!1,null,null,o,!1,c,f),n[Ri]=i.current,Eo(n.nodeType===8?n.parentNode:n),new bu(i)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ca(i),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return zr(n)},Fn.hydrate=function(n,i,o){if(!ll(i))throw Error(t(200));return cl(null,n,i,!0,o)},Fn.hydrateRoot=function(n,i,o){if(!Ru(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,f=!1,m="",M=Bp;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),i=Op(i,null,n,1,o??null,f,!1,m,M),n[Ri]=i.current,Eo(n),c)for(n=0;n<c.length;n++)o=c[n],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new al(i)},Fn.render=function(n,i,o){if(!ll(i))throw Error(t(200));return cl(null,n,i,!1,o)},Fn.unmountComponentAtNode=function(n){if(!ll(n))throw Error(t(40));return n._reactRootContainer?(zr(function(){cl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ri]=null})}),!0):!1},Fn.unstable_batchedUpdates=yu,Fn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!ll(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cl(n,i,o,!1,c)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var $p;function Iv(){if($p)return Lu.exports;$p=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Lu.exports=Dv(),Lu.exports}var Kp;function Uv(){if(Kp)return dl;Kp=1;var s=Iv();return dl.createRoot=s.createRoot,dl.hydrateRoot=s.hydrateRoot,dl}var Fv=Uv();const kv=r0(Fv);var qs=Qd();const Bt=r0(qs),Zp=s=>{let e;const t=new Set,r=(p,g)=>{const _=typeof p=="function"?p(e):p;if(!Object.is(_,e)){const x=e;e=g??(typeof _!="object"||_===null)?_:Object.assign({},e,_),t.forEach(S=>S(e,x))}},a=()=>e,d={setState:r,getState:a,getInitialState:()=>h,subscribe:p=>(t.add(p),()=>t.delete(p))},h=e=s(r,a,d);return d},Ov=(s=>s?Zp(s):Zp),zv=s=>s;function Bv(s,e=zv){const t=Bt.useSyncExternalStore(s.subscribe,Bt.useCallback(()=>e(s.getState()),[s,e]),Bt.useCallback(()=>e(s.getInitialState()),[s,e]));return Bt.useDebugValue(t),t}const Qp=s=>{const e=Ov(s),t=r=>Bv(e,r);return Object.assign(t,e),t},Vv=(s=>s?Qp(s):Qp);class Gv{prefix;constructor(e="neon_drift_"){this.prefix=e}async get(e){try{const t=this.prefix+e,r=localStorage.getItem(t);return r?JSON.parse(r):null}catch(t){return console.warn(`[LocalStorageAdapter] Failed to get key "${e}"`,t),null}}async set(e,t){try{const r=this.prefix+e;localStorage.setItem(r,JSON.stringify(t))}catch(r){console.warn(`[LocalStorageAdapter] Failed to set key "${e}"`,r)}}async remove(e){try{const t=this.prefix+e;localStorage.removeItem(t)}catch(t){console.warn(`[LocalStorageAdapter] Failed to remove key "${e}"`,t)}}async clear(){try{const e=[];for(let t=0;t<localStorage.length;t++){const r=localStorage.key(t);r&&r.startsWith(this.prefix)&&e.push(r)}e.forEach(t=>localStorage.removeItem(t))}catch(e){console.warn("[LocalStorageAdapter] Failed to clear items",e)}}}const Zr={coins:500,unlockedVehicles:["cyber_rider"],selectedVehicleId:"cyber_rider",unlockedTracks:["neon_highway"],selectedTrackId:"neon_highway",highScores:{ENDLESS:0,TIME_TRIAL:0,DAILY_CHALLENGE:0},achievements:{},dailyChallenge:{lastCompletedDate:"",highScore:0},settings:{masterVolume:.8,sfxVolume:.8,musicVolume:.7,graphicsQuality:"high",bloomEnabled:!0,particlesEnabled:!0,motionBlurEnabled:!0,screenShakeEnabled:!0,touchControlsEnabled:"ontouchstart"in window||navigator.maxTouchPoints>0}};class qo{adapter;static STORAGE_KEY="player_progress";constructor(e=new Gv){this.adapter=e}async loadProgress(){const e=await this.adapter.get(qo.STORAGE_KEY);return e?{...Zr,...e,highScores:{...Zr.highScores,...e.highScores},settings:{...Zr.settings,...e.settings},dailyChallenge:{...Zr.dailyChallenge,...e.dailyChallenge}}:Zr}async saveProgress(e){await this.adapter.set(qo.STORAGE_KEY,e)}async resetProgress(){await this.adapter.remove(qo.STORAGE_KEY)}}const pr=new qo,ns=[{id:"cyber_rider",name:"CYBER RIDER",description:"Balanced cyberpunk starter vehicle with steady handling.",price:0,stats:{topSpeed:45,acceleration:20,handling:1.5,driftFactor:1.2,boostPower:1.2},visuals:{bodyColor:"#00f3ff",glowColor:"#00f3ff",wheelColor:"#ffffff"}},{id:"synth_blade",name:"SYNTH BLADE",description:"Lightweight agility racer engineered for long continuous drifts.",price:150,stats:{topSpeed:48,acceleration:24,handling:1.8,driftFactor:1.6,boostPower:1.3},visuals:{bodyColor:"#ff007f",glowColor:"#ff007f",wheelColor:"#ff007f"}},{id:"apex_vector",name:"APEX VECTOR",description:"Aerodynamic wedge design built for extreme top speeds.",price:350,stats:{topSpeed:56,acceleration:22,handling:1.3,driftFactor:1.1,boostPower:1.5},visuals:{bodyColor:"#9d4edd",glowColor:"#9d4edd",wheelColor:"#00f3ff"}},{id:"quantum_phantom",name:"QUANTUM PHANTOM",description:"Futuristic phantom car with magnetic precision steering.",price:600,stats:{topSpeed:52,acceleration:26,handling:2.1,driftFactor:1.4,boostPower:1.4},visuals:{bodyColor:"#00ffcc",glowColor:"#00ffcc",wheelColor:"#9d4edd"}},{id:"hyperion_gt",name:"HYPERION GT",description:"Flagship supercar equipped with hyper-thruster nitro boost.",price:1e3,stats:{topSpeed:62,acceleration:28,handling:1.9,driftFactor:1.5,boostPower:1.8},visuals:{bodyColor:"#ffaa00",glowColor:"#ffaa00",wheelColor:"#ffffff"}}],Vl=[{id:"neon_highway",name:"NEON CITY HIGHWAY",description:"Classic cyberpunk metropolis highway lined with glowing neon arches.",difficulty:"EASY",roadWidth:14,environment:{fogColor:"#050512",skyColor:"#0c0721",gridColor:"#00f3ff",sunColor:"#ff007f",buildingColors:["#00f3ff","#9d4edd"]}},{id:"cyber_grid",name:"CYBER GRID APEX",description:"High-speed synthetic virtual matrix with shifting laser light barriers.",difficulty:"MEDIUM",roadWidth:13,environment:{fogColor:"#0a001a",skyColor:"#12002b",gridColor:"#ff007f",sunColor:"#00f3ff",buildingColors:["#ff007f","#00f3ff"]}},{id:"outrun_sunset",name:"OUTRUN SUNSET DRIVE",description:"Vibrant synthwave coastal boulevard with glowing retro sun horizon.",difficulty:"HARD",roadWidth:12,environment:{fogColor:"#1a051d",skyColor:"#2b0731",gridColor:"#ffaa00",sunColor:"#ffaa00",buildingColors:["#ffaa00","#ff007f"]}},{id:"techno_tunnel",name:"DARK TECHNO TUNNEL",description:"Underground subterranean raceway with dense dynamic traffic.",difficulty:"EXPERT",roadWidth:11,environment:{fogColor:"#030308",skyColor:"#050510",gridColor:"#00ffcc",sunColor:"#9d4edd",buildingColors:["#00ffcc","#9d4edd"]}}],dd=[{id:"first_drift",title:"FIRST DRIFT",description:"Score over 1,000 drift points in a single run.",rewardCoins:50},{id:"drift_legend",title:"DRIFT LEGEND",description:"Reach a 10x drift combo multiplier.",rewardCoins:150},{id:"coin_collector",title:"COIN COLLECTOR",description:"Gather 100 coins in total.",rewardCoins:100},{id:"cyber_garage",title:"CYBER GARAGE",description:"Unlock all 5 futuristic vehicles.",rewardCoins:300},{id:"daily_champion",title:"DAILY CHAMPION",description:"Complete a Daily Challenge mode run.",rewardCoins:200}],Rn=Vv((s,e)=>({currentScreen:"LOADING",gameMode:"ENDLESS",selectedVehicleId:"cyber_rider",selectedTrackId:"neon_highway",progress:Zr,leaderboard:[{id:"1",playerName:"CYBER_VIPER",score:125e3,mode:"ENDLESS",vehicleId:"hyperion_gt",maxCombo:10,date:"2026-08-05"},{id:"2",playerName:"SYNTH_GHOST",score:84e3,mode:"ENDLESS",vehicleId:"synth_blade",maxCombo:8,date:"2026-08-04"},{id:"3",playerName:"NEON_DRIFTER",score:45e3,mode:"ENDLESS",vehicleId:"cyber_rider",maxCombo:6,date:"2026-08-03"}],recentAchievement:null,liveScore:0,liveMultiplier:1,liveSpeedKmh:0,liveNitro:100,liveCoins:0,lastRunSummary:null,setScreen:t=>s({currentScreen:t}),setGameMode:t=>s({gameMode:t}),selectVehicle:t=>{s({selectedVehicleId:t});const r=e().progress;pr.saveProgress({...r,selectedVehicleId:t})},selectTrack:t=>{s({selectedTrackId:t});const r=e().progress;pr.saveProgress({...r,selectedTrackId:t})},initSaveData:async()=>{const t=await pr.loadProgress();s({progress:t,selectedVehicleId:t.selectedVehicleId,selectedTrackId:t.selectedTrackId,currentScreen:"MENU"})},buyVehicle:async t=>{const{progress:r}=e(),a=ns.find(l=>l.id===t);if(!a)return!1;if(r.coins>=a.price&&!r.unlockedVehicles.includes(t)){const l=[...r.unlockedVehicles,t],u={...r,coins:r.coins-a.price,unlockedVehicles:l,selectedVehicleId:t};return s({progress:u,selectedVehicleId:t}),await pr.saveProgress(u),l.length>=ns.length&&e().triggerAchievement("cyber_garage"),!0}return!1},updateSettings:t=>{const r=e().progress,a={...r,settings:{...r.settings,...t}};s({progress:a}),pr.saveProgress(a)},updateLiveTelemetry:(t,r,a,l)=>{s({liveScore:t,liveMultiplier:r,liveSpeedKmh:a,liveNitro:l}),t>=1e3&&e().triggerAchievement("first_drift"),r>=10&&e().triggerAchievement("drift_legend")},addRunCoins:t=>{s(r=>({liveCoins:r.liveCoins+t}))},finishRun:async(t,r,a)=>{const{progress:l,gameMode:u,selectedVehicleId:d,leaderboard:h}=e(),p=l.highScores[u]||0,g=t>p,_={...l.highScores,[u]:Math.max(p,t)},x=l.coins+r,S={...l,coins:x,highScores:_};if(u==="DAILY_CHALLENGE"){const y=new Date().toISOString().split("T")[0];S.dailyChallenge={lastCompletedDate:y,highScore:Math.max(l.dailyChallenge.highScore,t)},e().triggerAchievement("daily_champion")}x>=100&&e().triggerAchievement("coin_collector");const E={id:Date.now().toString(),playerName:"PLAYER_1",score:t,mode:u,vehicleId:d,maxCombo:a,date:new Date().toISOString().split("T")[0]},T=[...h,E].sort((y,v)=>v.score-y.score).slice(0,10);s({progress:S,leaderboard:T,lastRunSummary:{score:t,coins:r,maxCombo:a,isNewHighScore:g},currentScreen:"GAME_OVER"}),await pr.saveProgress(S)},triggerAchievement:t=>{const{progress:r}=e();if(!r.achievements[t]?.unlocked){const a=dd.find(d=>d.id===t),l=a?a.rewardCoins:50,u={...r,coins:r.coins+l,achievements:{...r.achievements,[t]:{unlocked:!0,unlockedAt:new Date().toISOString()}}};s({progress:u,recentAchievement:a?a.title:t}),pr.saveProgress(u)}},dismissAchievementPopup:()=>s({recentAchievement:null}),resetAllProgress:async()=>{await pr.resetProgress(),s({progress:Zr,selectedVehicleId:"cyber_rider",selectedTrackId:"neon_highway"})}}));class Hv{x=0;y=0;z=0;vx=0;vz=0;rotationY=0;speed=0;driftAngle=0;isDrifting=!1;nitroGauge=100;isNitroActive=!1;currentScore=0;comboMultiplier=1;continuousDriftTime=0;coinsCollected=0;nearMissCount=0;config;roadWidth=14;constructor(e){this.config=e}reset(e=0,t=0){this.x=e,this.y=0,this.z=t,this.vx=0,this.vz=0,this.rotationY=0,this.speed=0,this.driftAngle=0,this.isDrifting=!1,this.nitroGauge=100,this.isNitroActive=!1,this.currentScore=0,this.comboMultiplier=1,this.continuousDriftTime=0,this.coinsCollected=0,this.nearMissCount=0}update(e,t){const r=this.config.stats;t.nitro&&this.nitroGauge>0?(this.isNitroActive=!0,this.nitroGauge=Math.max(0,this.nitroGauge-35*e)):this.isNitroActive=!1;const a=this.isNitroActive?1.5*r.boostPower:1,l=r.topSpeed*a;let u=0;t.throttle>0?u=r.acceleration*t.throttle*a:t.brake>0?u=-r.acceleration*1.2*t.brake:u=-this.speed*.5,this.speed=Math.max(0,Math.min(l,this.speed+u*e));const d=Math.min(1,this.speed/(r.topSpeed*.3)),h=t.steering,p=h*r.handling*2.2*d;this.rotationY+=p*e;const g=Math.atan2(this.vx,this.vz);let _=Math.abs(this.rotationY-g);for(;_>Math.PI;)_-=Math.PI*2;_=Math.abs(_);const x=t.handbrake,S=this.speed>r.topSpeed*.4&&Math.abs(h)>.6;(x||S)&&this.speed>5?(this.isDrifting=!0,this.driftAngle=Math.min(1.2,Math.max(this.driftAngle+2.5*e,_+.3))):this.isDrifting&&(this.driftAngle-=2*e,this.driftAngle<=.05&&(this.driftAngle=0,this.isDrifting=!1));const E=this.isDrifting?.3/r.driftFactor:.92,T=Math.sin(this.rotationY)*this.speed,y=Math.cos(this.rotationY)*this.speed;this.vx=this.vx*(1-E*e*5)+T*(E*e*5),this.vz=this.vz*(1-E*e*5)+y*(E*e*5),this.x+=this.vx*e,this.z+=this.vz*e;const v=this.roadWidth/2-1.2;if(Math.abs(this.x)>v&&(this.x=Math.sign(this.x)*v,this.vx*=-.3,this.speed*=.6,this.breakCombo()),this.isDrifting&&this.speed>8){this.continuousDriftTime+=e,this.comboMultiplier=Math.min(10,1+Math.floor(this.continuousDriftTime*1.5));const I=Math.floor(this.speed*(1+this.driftAngle)*15*this.comboMultiplier);this.currentScore+=Math.floor(I*e),this.nitroGauge=Math.min(100,this.nitroGauge+15*e)}else this.continuousDriftTime=0;return{sequence:t.sequence,timestamp:t.timestamp,position:{x:this.x,y:this.y,z:this.z},velocity:{x:this.vx,y:0,z:this.vz},rotationY:this.rotationY,driftAngle:this.driftAngle,speed:this.speed,isDrifting:this.isDrifting,nitroGauge:this.nitroGauge,score:this.currentScore,multiplier:this.comboMultiplier,nearMissCount:this.nearMissCount}}registerNearMiss(){this.nearMissCount++,this.currentScore+=500*this.comboMultiplier}breakCombo(){this.comboMultiplier=1,this.continuousDriftTime=0}addCoins(e){this.coinsCollected+=e}}class s0{keys={};touchSteer=0;touchThrottle=0;touchBrake=0;touchHandbrake=!1;touchNitro=!1;sequenceNumber=0;smoothedSteer=0;lastTimestamp=performance.now();constructor(){typeof window<"u"&&(window.addEventListener("keydown",e=>this.onKeyDown(e)),window.addEventListener("keyup",e=>this.onKeyUp(e)))}onKeyDown(e){this.keys[e.code]=!0}onKeyUp(e){this.keys[e.code]=!1}setTouchSteer(e){this.touchSteer=Math.max(-1,Math.min(1,e))}setTouchThrottle(e){this.touchThrottle=Math.max(0,Math.min(1,e))}setTouchBrake(e){this.touchBrake=Math.max(0,Math.min(1,e))}setTouchHandbrake(e){this.touchHandbrake=e}setTouchNitro(e){this.touchNitro=e}getCurrentFrame(){this.sequenceNumber++;const e=performance.now(),t=Math.min(.05,(e-this.lastTimestamp)/1e3);this.lastTimestamp=e;let r=0;(this.keys.KeyA||this.keys.ArrowLeft)&&(r-=1),(this.keys.KeyD||this.keys.ArrowRight)&&(r+=1);let a=0;(this.keys.KeyW||this.keys.ArrowUp)&&(a=1);let l=0;(this.keys.KeyS||this.keys.ArrowDown)&&(l=1);const u=!!(this.keys.Space||this.touchHandbrake),d=!!(this.keys.ShiftLeft||this.keys.ShiftRight||this.touchNitro);this.touchSteer!==0&&(r=this.touchSteer),this.touchThrottle>0&&(a=this.touchThrottle),this.touchBrake>0&&(l=this.touchBrake);const h=r!==0?12:16;return this.smoothedSteer+=(r-this.smoothedSteer)*Math.min(1,h*(t||.016)),{sequence:this.sequenceNumber,timestamp:e,steering:this.smoothedSteer,throttle:a,brake:l,handbrake:u,nitro:d}}isPausePressed(){return!!(this.keys.Escape||this.keys.KeyP)}destroy(){typeof window<"u"&&(window.removeEventListener("keydown",e=>this.onKeyDown(e)),window.removeEventListener("keyup",e=>this.onKeyUp(e)))}}const mr=new s0;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jd="171",Wv=0,Jp=1,jv=2,o0=1,Xv=2,Gi=3,Tr=0,kn=1,Ei=2,Er=0,$s=1,em=2,tm=3,nm=4,Yv=5,Qr=100,qv=101,$v=102,Kv=103,Zv=104,Qv=200,Jv=201,e_=202,t_=203,fd=204,hd=205,n_=206,i_=207,r_=208,s_=209,o_=210,a_=211,l_=212,c_=213,u_=214,pd=0,md=1,gd=2,Qs=3,vd=4,_d=5,xd=6,yd=7,a0=0,d_=1,f_=2,wr=0,h_=1,p_=2,m_=3,l0=4,g_=5,v_=6,__=7,c0=300,Js=301,eo=302,Sd=303,Md=304,Yl=306,Ed=1e3,es=1001,wd=1002,gi=1003,x_=1004,fl=1005,wi=1006,Uu=1007,ts=1008,Xi=1009,u0=1010,d0=1011,Qo=1012,ef=1013,is=1014,Hi=1015,ta=1016,tf=1017,nf=1018,to=1020,f0=35902,h0=1021,p0=1022,pi=1023,m0=1024,g0=1025,Ks=1026,no=1027,v0=1028,rf=1029,_0=1030,sf=1031,of=1033,Ul=33776,Fl=33777,kl=33778,Ol=33779,Td=35840,Ad=35841,Cd=35842,bd=35843,Rd=36196,Pd=37492,Nd=37496,Ld=37808,Dd=37809,Id=37810,Ud=37811,Fd=37812,kd=37813,Od=37814,zd=37815,Bd=37816,Vd=37817,Gd=37818,Hd=37819,Wd=37820,jd=37821,zl=36492,Xd=36494,Yd=36495,x0=36283,qd=36284,$d=36285,Kd=36286,y_=3200,S_=3201,y0=0,M_=1,Mr="",ti="srgb",io="srgb-linear",Gl="linear",Nt="srgb",Ns=7680,im=519,E_=512,w_=513,T_=514,S0=515,A_=516,C_=517,b_=518,R_=519,rm=35044,sm="300 es",Wi=2e3,Hl=2001;class so{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let om=1234567;const $o=Math.PI/180,Jo=180/Math.PI;function oo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function af(s,e){return(s%e+e)%e}function P_(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function N_(s,e,t){return s!==e?(t-s)/(e-s):0}function Ko(s,e,t){return(1-t)*s+t*e}function L_(s,e,t,r){return Ko(s,e,1-Math.exp(-t*r))}function D_(s,e=1){return e-Math.abs(af(s,e*2)-e)}function I_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function U_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function F_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function k_(s,e){return s+Math.random()*(e-s)}function O_(s){return s*(.5-Math.random())}function z_(s){s!==void 0&&(om=s);let e=om+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function B_(s){return s*$o}function V_(s){return s*Jo}function G_(s){return(s&s-1)===0&&s!==0}function H_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function W_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function j_(s,e,t,r,a){const l=Math.cos,u=Math.sin,d=l(t/2),h=u(t/2),p=l((e+r)/2),g=u((e+r)/2),_=l((e-r)/2),x=u((e-r)/2),S=l((r-e)/2),E=u((r-e)/2);switch(a){case"XYX":s.set(d*g,h*_,h*x,d*p);break;case"YZY":s.set(h*x,d*g,h*_,d*p);break;case"ZXZ":s.set(h*_,h*x,d*g,d*p);break;case"XZX":s.set(d*g,h*E,h*S,d*p);break;case"YXY":s.set(h*S,d*g,h*E,d*p);break;case"ZYZ":s.set(h*E,h*S,d*g,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function js(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const X_={DEG2RAD:$o,RAD2DEG:Jo,generateUUID:oo,clamp:mt,euclideanModulo:af,mapLinear:P_,inverseLerp:N_,lerp:Ko,damp:L_,pingpong:D_,smoothstep:I_,smootherstep:U_,randInt:F_,randFloat:k_,randFloatSpread:O_,seededRandom:z_,degToRad:B_,radToDeg:V_,isPowerOfTwo:G_,ceilPowerOfTwo:H_,floorPowerOfTwo:W_,setQuaternionFromProperEuler:j_,normalize:Cn,denormalize:js};class St{constructor(e=0,t=0){St.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,t,r,a,l,u,d,h,p){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,h,p)}set(e,t,r,a,l,u,d,h,p){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],p=r[1],g=r[4],_=r[7],x=r[2],S=r[5],E=r[8],T=a[0],y=a[3],v=a[6],I=a[1],D=a[4],P=a[7],j=a[2],k=a[5],F=a[8];return l[0]=u*T+d*I+h*j,l[3]=u*y+d*D+h*k,l[6]=u*v+d*P+h*F,l[1]=p*T+g*I+_*j,l[4]=p*y+g*D+_*k,l[7]=p*v+g*P+_*F,l[2]=x*T+S*I+E*j,l[5]=x*y+S*D+E*k,l[8]=x*v+S*P+E*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],g=e[8];return t*u*g-t*d*p-r*l*g+r*d*h+a*l*p-a*u*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],g=e[8],_=g*u-d*p,x=d*h-g*l,S=p*l-u*h,E=t*_+r*x+a*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(a*p-g*r)*T,e[2]=(d*r-a*u)*T,e[3]=x*T,e[4]=(g*t-a*h)*T,e[5]=(a*l-d*t)*T,e[6]=S*T,e[7]=(r*h-p*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*u+p*d)+u+e,-a*p,a*h,-a*(-p*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Fu.makeScale(e,t)),this}rotate(e){return this.premultiply(Fu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fu=new at;function M0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Y_(){const s=Wl("canvas");return s.style.display="block",s}const am={};function Xs(s){s in am||(am[s]=!0,console.warn(s))}function q_(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function $_(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function K_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lm=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z_(){const s={enabled:!0,workingColorSpace:io,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Nt&&(a.r=ji(a.r),a.g=ji(a.g),a.b=ji(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Nt&&(a.r=Zs(a.r),a.g=Zs(a.g),a.b=Zs(a.b))),a},fromWorkingColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},toWorkingColorSpace:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Mr?Gl:this.spaces[a].transfer},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[io]:{primaries:e,whitePoint:r,transfer:Gl,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:r,transfer:Nt,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),s}const Tt=Z_();function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ls;class Q_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ls===void 0&&(Ls=Wl("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=ji(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ji(t[r]/255)*255):t[r]=ji(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let J_=0;class E0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(ku(a[u].image)):l.push(ku(a[u]))}else l=ku(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Q_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ex=0;class On extends so{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,r=es,a=es,l=wi,u=ts,d=pi,h=Xi,p=On.DEFAULT_ANISOTROPY,g=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=oo(),this.name="",this.source=new E0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==c0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ed:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case wd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ed:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case wd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=c0;On.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,r=0,a=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,p=h[0],g=h[4],_=h[8],x=h[1],S=h[5],E=h[9],T=h[2],y=h[6],v=h[10];if(Math.abs(g-x)<.01&&Math.abs(_-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(_+T)<.1&&Math.abs(E+y)<.1&&Math.abs(p+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(p+1)/2,P=(S+1)/2,j=(v+1)/2,k=(g+x)/4,F=(_+T)/4,W=(E+y)/4;return D>P&&D>j?D<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(D),a=k/r,l=F/r):P>j?P<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(P),r=k/a,l=W/a):j<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(j),r=F/l,a=W/l),this.set(r,a,l,t),this}let I=Math.sqrt((y-E)*(y-E)+(_-T)*(_-T)+(x-g)*(x-g));return Math.abs(I)<.001&&(I=1),this.x=(y-E)/I,this.y=(_-T)/I,this.z=(x-g)/I,this.w=Math.acos((p+S+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tx extends so{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new On(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new E0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends tx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class w0 extends On{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=gi,this.minFilter=gi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nx extends On{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=gi,this.minFilter=gi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class na{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let h=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];const x=l[u+0],S=l[u+1],E=l[u+2],T=l[u+3];if(d===0){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d===1){e[t+0]=x,e[t+1]=S,e[t+2]=E,e[t+3]=T;return}if(_!==T||h!==x||p!==S||g!==E){let y=1-d;const v=h*x+p*S+g*E+_*T,I=v>=0?1:-1,D=1-v*v;if(D>Number.EPSILON){const j=Math.sqrt(D),k=Math.atan2(j,v*I);y=Math.sin(y*k)/j,d=Math.sin(d*k)/j}const P=d*I;if(h=h*y+x*P,p=p*y+S*P,g=g*y+E*P,_=_*y+T*P,y===1-d){const j=1/Math.sqrt(h*h+p*p+g*g+_*_);h*=j,p*=j,g*=j,_*=j}}e[t]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],h=r[a+1],p=r[a+2],g=r[a+3],_=l[u],x=l[u+1],S=l[u+2],E=l[u+3];return e[t]=d*E+g*_+h*S-p*x,e[t+1]=h*E+g*x+p*_-d*S,e[t+2]=p*E+g*S+d*x-h*_,e[t+3]=g*E-d*_-h*x-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,p=d(r/2),g=d(a/2),_=d(l/2),x=h(r/2),S=h(a/2),E=h(l/2);switch(u){case"XYZ":this._x=x*g*_+p*S*E,this._y=p*S*_-x*g*E,this._z=p*g*E+x*S*_,this._w=p*g*_-x*S*E;break;case"YXZ":this._x=x*g*_+p*S*E,this._y=p*S*_-x*g*E,this._z=p*g*E-x*S*_,this._w=p*g*_+x*S*E;break;case"ZXY":this._x=x*g*_-p*S*E,this._y=p*S*_+x*g*E,this._z=p*g*E+x*S*_,this._w=p*g*_-x*S*E;break;case"ZYX":this._x=x*g*_-p*S*E,this._y=p*S*_+x*g*E,this._z=p*g*E-x*S*_,this._w=p*g*_+x*S*E;break;case"YZX":this._x=x*g*_+p*S*E,this._y=p*S*_+x*g*E,this._z=p*g*E-x*S*_,this._w=p*g*_-x*S*E;break;case"XZY":this._x=x*g*_-p*S*E,this._y=p*S*_-x*g*E,this._z=p*g*E+x*S*_,this._w=p*g*_+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],h=t[9],p=t[2],g=t[6],_=t[10],x=r+d+_;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-h)*S,this._y=(l-p)*S,this._z=(u-a)*S}else if(r>d&&r>_){const S=2*Math.sqrt(1+r-d-_);this._w=(g-h)/S,this._x=.25*S,this._y=(a+u)/S,this._z=(l+p)/S}else if(d>_){const S=2*Math.sqrt(1+d-r-_);this._w=(l-p)/S,this._x=(a+u)/S,this._y=.25*S,this._z=(h+g)/S}else{const S=2*Math.sqrt(1+_-r-d);this._w=(u-a)/S,this._x=(l+p)/S,this._y=(h+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,h=t._y,p=t._z,g=t._w;return this._x=r*g+u*d+a*p-l*h,this._y=a*g+u*h+l*d-r*p,this._z=l*g+u*p+r*h-a*d,this._w=u*g-r*d-a*h-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*a+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const p=Math.sqrt(h),g=Math.atan2(p,d),_=Math.sin((1-t)*g)/p,x=Math.sin(t*g)/p;return this._w=u*_+this._w*x,this._x=r*_+this._x*x,this._y=a*_+this._y*x,this._z=l*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(um.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,h=e.w,p=2*(u*a-d*r),g=2*(d*t-l*a),_=2*(l*r-u*t);return this.x=t+h*p+u*_-d*g,this.y=r+h*g+d*p-l*_,this.z=a+h*_+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=a*h-l*d,this.y=l*u-r*h,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ou=new q,um=new na;class ia{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,ui):ui.fromBufferAttribute(l,u),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),hl.copy(r.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),pl.subVectors(this.max,Go),Ds.subVectors(e.a,Go),Is.subVectors(e.b,Go),Us.subVectors(e.c,Go),gr.subVectors(Is,Ds),vr.subVectors(Us,Is),Hr.subVectors(Ds,Us);let t=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-Hr.z,Hr.y,gr.z,0,-gr.x,vr.z,0,-vr.x,Hr.z,0,-Hr.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-Hr.y,Hr.x,0];return!zu(t,Ds,Is,Us,pl)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,Ds,Is,Us,pl))?!1:(ml.crossVectors(gr,vr),t=[ml.x,ml.y,ml.z],zu(t,Ds,Is,Us,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ki=[new q,new q,new q,new q,new q,new q,new q,new q],ui=new q,hl=new ia,Ds=new q,Is=new q,Us=new q,gr=new q,vr=new q,Hr=new q,Go=new q,pl=new q,ml=new q,Wr=new q;function zu(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Wr.fromArray(s,l);const d=a.x*Math.abs(Wr.x)+a.y*Math.abs(Wr.y)+a.z*Math.abs(Wr.z),h=e.dot(Wr),p=t.dot(Wr),g=r.dot(Wr);if(Math.max(-Math.max(h,p,g),Math.min(h,p,g))>d)return!1}return!0}const ix=new ia,Ho=new q,Bu=new q;class ql{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):ix.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);const t=Ho.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Ho,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Bu)),this.expandByPoint(Ho.copy(e.center).sub(Bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new q,Vu=new q,gl=new q,_r=new q,Gu=new q,vl=new q,Hu=new q;class T0{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Vu.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(Vu);const l=e.distanceTo(t)*.5,u=-this.direction.dot(gl),d=_r.dot(this.direction),h=-_r.dot(gl),p=_r.lengthSq(),g=Math.abs(1-u*u);let _,x,S,E;if(g>0)if(_=u*h-d,x=u*d-h,E=l*g,_>=0)if(x>=-E)if(x<=E){const T=1/g;_*=T,x*=T,S=_*(_+u*x+2*d)+x*(u*_+x+2*h)+p}else x=l,_=Math.max(0,-(u*x+d)),S=-_*_+x*(x+2*h)+p;else x=-l,_=Math.max(0,-(u*x+d)),S=-_*_+x*(x+2*h)+p;else x<=-E?(_=Math.max(0,-(-u*l+d)),x=_>0?-l:Math.min(Math.max(-l,-h),l),S=-_*_+x*(x+2*h)+p):x<=E?(_=0,x=Math.min(Math.max(-l,-h),l),S=x*(x+2*h)+p):(_=Math.max(0,-(u*l+d)),x=_>0?l:Math.min(Math.max(-l,-h),l),S=-_*_+x*(x+2*h)+p);else x=u>0?-l:l,_=Math.max(0,-(u*x+d)),S=-_*_+x*(x+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(Vu).addScaledVector(gl,x),S}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);const r=Oi.dot(this.direction),a=Oi.dot(Oi)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,h;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,a=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,a=(e.min.x-x.x)*p),g>=0?(l=(e.min.y-x.y)*g,u=(e.max.y-x.y)*g):(l=(e.max.y-x.y)*g,u=(e.min.y-x.y)*g),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),_>=0?(d=(e.min.z-x.z)*_,h=(e.max.z-x.z)*_):(d=(e.max.z-x.z)*_,h=(e.min.z-x.z)*_),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,r,a,l){Gu.subVectors(t,e),vl.subVectors(r,e),Hu.crossVectors(Gu,vl);let u=this.direction.dot(Hu),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;_r.subVectors(this.origin,e);const h=d*this.direction.dot(vl.crossVectors(_r,vl));if(h<0)return null;const p=d*this.direction.dot(Gu.cross(_r));if(p<0||h+p>u)return null;const g=-d*_r.dot(Hu);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,t,r,a,l,u,d,h,p,g,_,x,S,E,T,y){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,h,p,g,_,x,S,E,T,y)}set(e,t,r,a,l,u,d,h,p,g,_,x,S,E,T,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=a,v[1]=l,v[5]=u,v[9]=d,v[13]=h,v[2]=p,v[6]=g,v[10]=_,v[14]=x,v[3]=S,v[7]=E,v[11]=T,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Fs.setFromMatrixColumn(e,0).length(),l=1/Fs.setFromMatrixColumn(e,1).length(),u=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(a),p=Math.sin(a),g=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const x=u*g,S=u*_,E=d*g,T=d*_;t[0]=h*g,t[4]=-h*_,t[8]=p,t[1]=S+E*p,t[5]=x-T*p,t[9]=-d*h,t[2]=T-x*p,t[6]=E+S*p,t[10]=u*h}else if(e.order==="YXZ"){const x=h*g,S=h*_,E=p*g,T=p*_;t[0]=x+T*d,t[4]=E*d-S,t[8]=u*p,t[1]=u*_,t[5]=u*g,t[9]=-d,t[2]=S*d-E,t[6]=T+x*d,t[10]=u*h}else if(e.order==="ZXY"){const x=h*g,S=h*_,E=p*g,T=p*_;t[0]=x-T*d,t[4]=-u*_,t[8]=E+S*d,t[1]=S+E*d,t[5]=u*g,t[9]=T-x*d,t[2]=-u*p,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const x=u*g,S=u*_,E=d*g,T=d*_;t[0]=h*g,t[4]=E*p-S,t[8]=x*p+T,t[1]=h*_,t[5]=T*p+x,t[9]=S*p-E,t[2]=-p,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const x=u*h,S=u*p,E=d*h,T=d*p;t[0]=h*g,t[4]=T-x*_,t[8]=E*_+S,t[1]=_,t[5]=u*g,t[9]=-d*g,t[2]=-p*g,t[6]=S*_+E,t[10]=x-T*_}else if(e.order==="XZY"){const x=u*h,S=u*p,E=d*h,T=d*p;t[0]=h*g,t[4]=-_,t[8]=p*g,t[1]=x*_+T,t[5]=u*g,t[9]=S*_-E,t[2]=E*_-S,t[6]=d*g,t[10]=T*_+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,sx)}lookAt(e,t,r){const a=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),xr.crossVectors(r,Hn),xr.lengthSq()===0&&(Math.abs(r.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),xr.crossVectors(r,Hn)),xr.normalize(),_l.crossVectors(Hn,xr),a[0]=xr.x,a[4]=_l.x,a[8]=Hn.x,a[1]=xr.y,a[5]=_l.y,a[9]=Hn.y,a[2]=xr.z,a[6]=_l.z,a[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],p=r[12],g=r[1],_=r[5],x=r[9],S=r[13],E=r[2],T=r[6],y=r[10],v=r[14],I=r[3],D=r[7],P=r[11],j=r[15],k=a[0],F=a[4],W=a[8],R=a[12],b=a[1],z=a[5],ie=a[9],Z=a[13],le=a[2],de=a[6],ae=a[10],ue=a[14],V=a[3],ce=a[7],oe=a[11],U=a[15];return l[0]=u*k+d*b+h*le+p*V,l[4]=u*F+d*z+h*de+p*ce,l[8]=u*W+d*ie+h*ae+p*oe,l[12]=u*R+d*Z+h*ue+p*U,l[1]=g*k+_*b+x*le+S*V,l[5]=g*F+_*z+x*de+S*ce,l[9]=g*W+_*ie+x*ae+S*oe,l[13]=g*R+_*Z+x*ue+S*U,l[2]=E*k+T*b+y*le+v*V,l[6]=E*F+T*z+y*de+v*ce,l[10]=E*W+T*ie+y*ae+v*oe,l[14]=E*R+T*Z+y*ue+v*U,l[3]=I*k+D*b+P*le+j*V,l[7]=I*F+D*z+P*de+j*ce,l[11]=I*W+D*ie+P*ae+j*oe,l[15]=I*R+D*Z+P*ue+j*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],h=e[9],p=e[13],g=e[2],_=e[6],x=e[10],S=e[14],E=e[3],T=e[7],y=e[11],v=e[15];return E*(+l*h*_-a*p*_-l*d*x+r*p*x+a*d*S-r*h*S)+T*(+t*h*S-t*p*x+l*u*x-a*u*S+a*p*g-l*h*g)+y*(+t*p*_-t*d*S-l*u*_+r*u*S+l*d*g-r*p*g)+v*(-a*d*g-t*h*_+t*d*x+a*u*_-r*u*x+r*h*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],g=e[8],_=e[9],x=e[10],S=e[11],E=e[12],T=e[13],y=e[14],v=e[15],I=_*y*p-T*x*p+T*h*S-d*y*S-_*h*v+d*x*v,D=E*x*p-g*y*p-E*h*S+u*y*S+g*h*v-u*x*v,P=g*T*p-E*_*p+E*d*S-u*T*S-g*d*v+u*_*v,j=E*_*h-g*T*h-E*d*x+u*T*x+g*d*y-u*_*y,k=t*I+r*D+a*P+l*j;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/k;return e[0]=I*F,e[1]=(T*x*l-_*y*l-T*a*S+r*y*S+_*a*v-r*x*v)*F,e[2]=(d*y*l-T*h*l+T*a*p-r*y*p-d*a*v+r*h*v)*F,e[3]=(_*h*l-d*x*l-_*a*p+r*x*p+d*a*S-r*h*S)*F,e[4]=D*F,e[5]=(g*y*l-E*x*l+E*a*S-t*y*S-g*a*v+t*x*v)*F,e[6]=(E*h*l-u*y*l-E*a*p+t*y*p+u*a*v-t*h*v)*F,e[7]=(u*x*l-g*h*l+g*a*p-t*x*p-u*a*S+t*h*S)*F,e[8]=P*F,e[9]=(E*_*l-g*T*l-E*r*S+t*T*S+g*r*v-t*_*v)*F,e[10]=(u*T*l-E*d*l+E*r*p-t*T*p-u*r*v+t*d*v)*F,e[11]=(g*d*l-u*_*l-g*r*p+t*_*p+u*r*S-t*d*S)*F,e[12]=j*F,e[13]=(g*T*a-E*_*a+E*r*x-t*T*x-g*r*y+t*_*y)*F,e[14]=(E*d*a-u*T*a-E*r*h+t*T*h+u*r*y-t*d*y)*F,e[15]=(u*_*a-g*d*a+g*r*h-t*_*h-u*r*x+t*d*x)*F,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,p=l*u,g=l*d;return this.set(p*u+r,p*d-a*h,p*h+a*d,0,p*d+a*h,g*d+r,g*h-a*u,0,p*h-a*d,g*h+a*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,p=l+l,g=u+u,_=d+d,x=l*p,S=l*g,E=l*_,T=u*g,y=u*_,v=d*_,I=h*p,D=h*g,P=h*_,j=r.x,k=r.y,F=r.z;return a[0]=(1-(T+v))*j,a[1]=(S+P)*j,a[2]=(E-D)*j,a[3]=0,a[4]=(S-P)*k,a[5]=(1-(x+v))*k,a[6]=(y+I)*k,a[7]=0,a[8]=(E+D)*F,a[9]=(y-I)*F,a[10]=(1-(x+T))*F,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Fs.set(a[0],a[1],a[2]).length();const u=Fs.set(a[4],a[5],a[6]).length(),d=Fs.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],di.copy(this);const p=1/l,g=1/u,_=1/d;return di.elements[0]*=p,di.elements[1]*=p,di.elements[2]*=p,di.elements[4]*=g,di.elements[5]*=g,di.elements[6]*=g,di.elements[8]*=_,di.elements[9]*=_,di.elements[10]*=_,t.setFromRotationMatrix(di),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Wi){const h=this.elements,p=2*l/(t-e),g=2*l/(r-a),_=(t+e)/(t-e),x=(r+a)/(r-a);let S,E;if(d===Wi)S=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===Hl)S=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=p,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=g,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Wi){const h=this.elements,p=1/(t-e),g=1/(r-a),_=1/(u-l),x=(t+e)*p,S=(r+a)*g;let E,T;if(d===Wi)E=(u+l)*_,T=-2*_;else if(d===Hl)E=l*_,T=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*p,h[4]=0,h[8]=0,h[12]=-x,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=T,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Fs=new q,di=new Ht,rx=new q(0,0,0),sx=new q(1,1,1),xr=new q,_l=new q,Hn=new q,dm=new Ht,fm=new na;class Ai{constructor(e=0,t=0,r=0,a=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],h=a[1],p=a[5],g=a[9],_=a[2],x=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(mt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-mt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fm.setFromEuler(this),this.setFromQuaternion(fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class A0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ox=0;const hm=new q,ks=new na,zi=new Ht,xl=new q,Wo=new q,ax=new q,lx=new na,pm=new q(1,0,0),mm=new q(0,1,0),gm=new q(0,0,1),vm={type:"added"},cx={type:"removed"},Os={type:"childadded",child:null},Wu={type:"childremoved",child:null};class fn extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new q,t=new Ai,r=new na,a=new q(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ht},normalMatrix:{value:new at}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new A0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(pm,e)}rotateY(e){return this.rotateOnAxis(mm,e)}rotateZ(e){return this.rotateOnAxis(gm,e)}translateOnAxis(e,t){return hm.copy(e).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pm,e)}translateY(e){return this.translateOnAxis(mm,e)}translateZ(e){return this.translateOnAxis(gm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?xl.copy(e):xl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Wo,xl,this.up):zi.lookAt(xl,Wo,this.up),this.quaternion.setFromRotationMatrix(zi),a&&(zi.extractRotation(a.matrixWorld),ks.setFromRotationMatrix(zi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vm),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),Wu.child=e,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vm),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,g=h.length;p<g;p++){const _=h[p];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),p=u(e.textures),g=u(e.images),_=u(e.shapes),x=u(e.skeletons),S=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=a,r;function u(d){const h=[];for(const p in d){const g=d[p];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}fn.DEFAULT_UP=new q(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new q,Bi=new q,ju=new q,Vi=new q,zs=new q,Bs=new q,_m=new q,Xu=new q,Yu=new q,qu=new q,$u=new Yt,Ku=new Yt,Zu=new Yt;class hi{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),fi.subVectors(e,t),a.cross(fi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){fi.subVectors(a,t),Bi.subVectors(r,t),ju.subVectors(e,t);const u=fi.dot(fi),d=fi.dot(Bi),h=fi.dot(ju),p=Bi.dot(Bi),g=Bi.dot(ju),_=u*p-d*d;if(_===0)return l.set(0,0,0),null;const x=1/_,S=(p*h-d*g)*x,E=(u*g-d*h)*x;return l.set(1-S-E,E,S)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,r,a,l,u,d,h){return this.getBarycoord(e,t,r,a,Vi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Vi.x),h.addScaledVector(u,Vi.y),h.addScaledVector(d,Vi.z),h)}static getInterpolatedAttribute(e,t,r,a,l,u){return $u.setScalar(0),Ku.setScalar(0),Zu.setScalar(0),$u.fromBufferAttribute(e,t),Ku.fromBufferAttribute(e,r),Zu.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector($u,l.x),u.addScaledVector(Ku,l.y),u.addScaledVector(Zu,l.z),u}static isFrontFacing(e,t,r,a){return fi.subVectors(r,t),Bi.subVectors(e,t),fi.cross(Bi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),fi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return hi.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;zs.subVectors(a,r),Bs.subVectors(l,r),Xu.subVectors(e,r);const h=zs.dot(Xu),p=Bs.dot(Xu);if(h<=0&&p<=0)return t.copy(r);Yu.subVectors(e,a);const g=zs.dot(Yu),_=Bs.dot(Yu);if(g>=0&&_<=g)return t.copy(a);const x=h*_-g*p;if(x<=0&&h>=0&&g<=0)return u=h/(h-g),t.copy(r).addScaledVector(zs,u);qu.subVectors(e,l);const S=zs.dot(qu),E=Bs.dot(qu);if(E>=0&&S<=E)return t.copy(l);const T=S*p-h*E;if(T<=0&&p>=0&&E<=0)return d=p/(p-E),t.copy(r).addScaledVector(Bs,d);const y=g*E-S*_;if(y<=0&&_-g>=0&&S-E>=0)return _m.subVectors(l,a),d=(_-g)/(_-g+(S-E)),t.copy(a).addScaledVector(_m,d);const v=1/(y+T+x);return u=T*v,d=x*v,t.copy(r).addScaledVector(zs,u).addScaledVector(Bs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const C0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},yl={h:0,s:0,l:0};function Qu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class et{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Tt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Tt.workingColorSpace){if(e=af(e,1),t=mt(t,0,1),r=mt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Qu(u,l,e+1/3),this.g=Qu(u,l,e),this.b=Qu(u,l,e-1/3)}return Tt.toWorkingColorSpace(this,a),this}setStyle(e,t=ti){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const r=C0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Tt.fromWorkingColorSpace(yn.copy(this),e),Math.round(mt(yn.r*255,0,255))*65536+Math.round(mt(yn.g*255,0,255))*256+Math.round(mt(yn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(yn.copy(this),t);const r=yn.r,a=yn.g,l=yn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let h,p;const g=(d+u)/2;if(d===u)h=0,p=0;else{const _=u-d;switch(p=g<=.5?_/(u+d):_/(2-u-d),u){case r:h=(a-l)/_+(a<l?6:0);break;case a:h=(l-r)/_+2;break;case l:h=(r-a)/_+4;break}h/=6}return e.h=h,e.s=p,e.l=g,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ti){Tt.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,r=yn.g,a=yn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(yl);const r=Ko(yr.h,yl.h,t),a=Ko(yr.s,yl.s,t),l=Ko(yr.l,yl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new et;et.NAMES=C0;let ux=0;class ao extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=oo(),this.name="",this.type="Material",this.blending=$s,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fd,this.blendDst=hd,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(r.blending=this.blending),this.side!==Tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==fd&&(r.blendSrc=this.blendSrc),this.blendDst!==hd&&(r.blendDst=this.blendDst),this.blendEquation!==Qr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==im&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xn extends ao{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=a0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new q,Sl=new St;class Ti{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=rm,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=js(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Cn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array),a=Cn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array),a=Cn(a,this.array),l=Cn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rm&&(e.usage=this.usage),e}}class b0 extends Ti{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class R0 extends Ti{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Wt extends Ti{constructor(e,t,r){super(new Float32Array(e),t,r)}}let dx=0;const ei=new Ht,Ju=new fn,Vs=new q,Wn=new ia,jo=new ia,ln=new q;class Yn extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M0(e)?R0:b0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new at().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,r){return ei.makeTranslation(e,t,r),this.applyMatrix4(ei),this}scale(e,t,r){return ei.makeScale(e,t,r),this.applyMatrix4(ei),this}lookAt(e){return Ju.lookAt(e),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Wt(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Wn.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ql);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];jo.setFromBufferAttribute(d),this.morphTargetsRelative?(ln.addVectors(Wn.min,jo.min),Wn.expandByPoint(ln),ln.addVectors(Wn.max,jo.max),Wn.expandByPoint(ln)):(Wn.expandByPoint(jo.min),Wn.expandByPoint(jo.max))}Wn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)ln.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(ln));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)ln.fromBufferAttribute(d,p),h&&(Vs.fromBufferAttribute(e,p),ln.add(Vs)),a=Math.max(a,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ti(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let W=0;W<r.count;W++)d[W]=new q,h[W]=new q;const p=new q,g=new q,_=new q,x=new St,S=new St,E=new St,T=new q,y=new q;function v(W,R,b){p.fromBufferAttribute(r,W),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,b),x.fromBufferAttribute(l,W),S.fromBufferAttribute(l,R),E.fromBufferAttribute(l,b),g.sub(p),_.sub(p),S.sub(x),E.sub(x);const z=1/(S.x*E.y-E.x*S.y);isFinite(z)&&(T.copy(g).multiplyScalar(E.y).addScaledVector(_,-S.y).multiplyScalar(z),y.copy(_).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(z),d[W].add(T),d[R].add(T),d[b].add(T),h[W].add(y),h[R].add(y),h[b].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let W=0,R=I.length;W<R;++W){const b=I[W],z=b.start,ie=b.count;for(let Z=z,le=z+ie;Z<le;Z+=3)v(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}const D=new q,P=new q,j=new q,k=new q;function F(W){j.fromBufferAttribute(a,W),k.copy(j);const R=d[W];D.copy(R),D.sub(j.multiplyScalar(j.dot(R))).normalize(),P.crossVectors(k,R);const z=P.dot(h[W])<0?-1:1;u.setXYZW(W,D.x,D.y,D.z,z)}for(let W=0,R=I.length;W<R;++W){const b=I[W],z=b.start,ie=b.count;for(let Z=z,le=z+ie;Z<le;Z+=3)F(e.getX(Z+0)),F(e.getX(Z+1)),F(e.getX(Z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ti(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const a=new q,l=new q,u=new q,d=new q,h=new q,p=new q,g=new q,_=new q;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),T=e.getX(x+1),y=e.getX(x+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,y),g.subVectors(u,l),_.subVectors(a,l),g.cross(_),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,y),d.add(g),h.add(g),p.add(g),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,S=t.count;x<S;x+=3)a.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),g.subVectors(u,l),_.subVectors(a,l),g.cross(_),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(d,h){const p=d.array,g=d.itemSize,_=d.normalized,x=new p.constructor(h.length*g);let S=0,E=0;for(let T=0,y=h.length;T<y;T++){d.isInterleavedBufferAttribute?S=h[T]*d.data.stride+d.offset:S=h[T]*g;for(let v=0;v<g;v++)x[E++]=p[S++]}return new Ti(x,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yn,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],p=e(h,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let g=0,_=p.length;g<_;g++){const x=p[g],S=e(x,r);h.push(S)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],g=[];for(let _=0,x=p.length;_<x;_++){const S=p[_];g.push(S.toJSON(e.data))}g.length>0&&(a[h]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const p in a){const g=a[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],_=l[p];for(let x=0,S=_.length;x<S;x++)g.push(_[x].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xm=new Ht,jr=new T0,Ml=new ql,ym=new q,El=new q,wl=new q,Tl=new q,ed=new q,Al=new q,Sm=new q,Cl=new q;class Ct extends fn{constructor(e=new Yn,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){Al.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const g=d[h],_=l[h];g!==0&&(ed.fromBufferAttribute(_,e),u?Al.addScaledVector(ed,g):Al.addScaledVector(ed.sub(t),g))}t.add(Al)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ml.copy(r.boundingSphere),Ml.applyMatrix4(l),jr.copy(e.ray).recast(e.near),!(Ml.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ml,ym)===null||jr.origin.distanceToSquared(ym)>(e.far-e.near)**2))&&(xm.copy(l).invert(),jr.copy(e.ray).applyMatrix4(xm),!(r.boundingBox!==null&&jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,_=l.attributes.normal,x=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,T=x.length;E<T;E++){const y=x[E],v=u[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let P=I,j=D;P<j;P+=3){const k=d.getX(P),F=d.getX(P+1),W=d.getX(P+2);a=bl(this,v,e,r,p,g,_,k,F,W),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let y=E,v=T;y<v;y+=3){const I=d.getX(y),D=d.getX(y+1),P=d.getX(y+2);a=bl(this,u,e,r,p,g,_,I,D,P),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,T=x.length;E<T;E++){const y=x[E],v=u[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let P=I,j=D;P<j;P+=3){const k=P,F=P+1,W=P+2;a=bl(this,v,e,r,p,g,_,k,F,W),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),T=Math.min(h.count,S.start+S.count);for(let y=E,v=T;y<v;y+=3){const I=y,D=y+1,P=y+2;a=bl(this,u,e,r,p,g,_,I,D,P),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}}function fx(s,e,t,r,a,l,u,d){let h;if(e.side===kn?h=r.intersectTriangle(u,l,a,!0,d):h=r.intersectTriangle(a,l,u,e.side===Tr,d),h===null)return null;Cl.copy(d),Cl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Cl);return p<t.near||p>t.far?null:{distance:p,point:Cl.clone(),object:s}}function bl(s,e,t,r,a,l,u,d,h,p){s.getVertexPosition(d,El),s.getVertexPosition(h,wl),s.getVertexPosition(p,Tl);const g=fx(s,e,t,r,El,wl,Tl,Sm);if(g){const _=new q;hi.getBarycoord(Sm,El,wl,Tl,_),a&&(g.uv=hi.getInterpolatedAttribute(a,d,h,p,_,new St)),l&&(g.uv1=hi.getInterpolatedAttribute(l,d,h,p,_,new St)),u&&(g.normal=hi.getInterpolatedAttribute(u,d,h,p,_,new q),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:h,c:p,normal:new q,materialIndex:0};hi.getNormal(El,wl,Tl,x.normal),g.face=x,g.barycoord=_}return g}class jn extends Yn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],g=[],_=[];let x=0,S=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,a,u,2),E("x","z","y",1,-1,e,r,-t,a,u,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(_,2));function E(T,y,v,I,D,P,j,k,F,W,R){const b=P/F,z=j/W,ie=P/2,Z=j/2,le=k/2,de=F+1,ae=W+1;let ue=0,V=0;const ce=new q;for(let oe=0;oe<ae;oe++){const U=oe*z-Z;for(let re=0;re<de;re++){const Ie=re*b-ie;ce[T]=Ie*I,ce[y]=U*D,ce[v]=le,p.push(ce.x,ce.y,ce.z),ce[T]=0,ce[y]=0,ce[v]=k>0?1:-1,g.push(ce.x,ce.y,ce.z),_.push(re/F),_.push(1-oe/W),ue+=1}}for(let oe=0;oe<W;oe++)for(let U=0;U<F;U++){const re=x+U+de*oe,Ie=x+U+de*(oe+1),J=x+(U+1)+de*(oe+1),fe=x+(U+1)+de*oe;h.push(re,Ie,fe),h.push(Ie,J,fe),V+=6}d.addGroup(S,V,R),S+=V,x+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function bn(s){const e={};for(let t=0;t<s.length;t++){const r=ro(s[t]);for(const a in r)e[a]=r[a]}return e}function hx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function P0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const px={clone:ro,merge:bn};var mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ar extends ao{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class N0 extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new q,Mm=new St,Em=new St;class ni extends N0{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Mm,Em),t.subVectors(Em,Mm)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($o*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*a/h,t-=u.offsetY*r/p,a*=u.width/h,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gs=-90,Hs=1;class vx extends fn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ni(Gs,Hs,e,t);a.layers=this.layers,this.add(a);const l=new ni(Gs,Hs,e,t);l.layers=this.layers,this.add(l);const u=new ni(Gs,Hs,e,t);u.layers=this.layers,this.add(u);const d=new ni(Gs,Hs,e,t);d.layers=this.layers,this.add(d);const h=new ni(Gs,Hs,e,t);h.layers=this.layers,this.add(h);const p=new ni(Gs,Hs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,h]=t;for(const p of t)this.remove(p);if(e===Wi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Hl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,p,g]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,h),e.setRenderTarget(r,4,a),e.render(t,p),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,a),e.render(t,g),e.setRenderTarget(_,x,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class L0 extends On{constructor(e,t,r,a,l,u,d,h,p,g){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,r,a,l,u,d,h,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _x extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new L0(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new jn(5,5,5),l=new Ar({name:"CubemapFromEquirect",uniforms:ro(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:Er});l.uniforms.tEquirect.value=t;const u=new Ct(a,l),d=t.minFilter;return t.minFilter===ts&&(t.minFilter=wi),new vx(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}class lf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new lf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xx extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const td=new q,yx=new q,Sx=new at;class $r{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=td.subVectors(r,t).cross(yx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(td),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Sx.getNormalMatrix(e),a=this.coplanarPoint(td).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new ql,Rl=new q;class cf{constructor(e=new $r,t=new $r,r=new $r,a=new $r,l=new $r,u=new $r){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Wi){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],h=a[3],p=a[4],g=a[5],_=a[6],x=a[7],S=a[8],E=a[9],T=a[10],y=a[11],v=a[12],I=a[13],D=a[14],P=a[15];if(r[0].setComponents(h-l,x-p,y-S,P-v).normalize(),r[1].setComponents(h+l,x+p,y+S,P+v).normalize(),r[2].setComponents(h+u,x+g,y+E,P+I).normalize(),r[3].setComponents(h-u,x-g,y-E,P-I).normalize(),r[4].setComponents(h-d,x-_,y-T,P-D).normalize(),t===Wi)r[5].setComponents(h+d,x+_,y+T,P+D).normalize();else if(t===Hl)r[5].setComponents(d,_,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Rl.x=a.normal.x>0?e.max.x:e.min.x,Rl.y=a.normal.y>0?e.max.y:e.min.y,Rl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class D0 extends ao{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jl=new q,Xl=new q,wm=new Ht,Xo=new T0,Pl=new ql,nd=new q,Tm=new q;class Mx extends fn{constructor(e=new Yn,t=new D0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)jl.fromBufferAttribute(t,a-1),Xl.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=jl.distanceTo(Xl);e.setAttribute("lineDistance",new Wt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Pl.copy(r.boundingSphere),Pl.applyMatrix4(a),Pl.radius+=l,e.ray.intersectsSphere(Pl)===!1)return;wm.copy(a).invert(),Xo.copy(e.ray).applyMatrix4(wm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=this.isLineSegments?2:1,g=r.index,x=r.attributes.position;if(g!==null){const S=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let T=S,y=E-1;T<y;T+=p){const v=g.getX(T),I=g.getX(T+1),D=Nl(this,e,Xo,h,v,I);D&&t.push(D)}if(this.isLineLoop){const T=g.getX(E-1),y=g.getX(S),v=Nl(this,e,Xo,h,T,y);v&&t.push(v)}}else{const S=Math.max(0,u.start),E=Math.min(x.count,u.start+u.count);for(let T=S,y=E-1;T<y;T+=p){const v=Nl(this,e,Xo,h,T,T+1);v&&t.push(v)}if(this.isLineLoop){const T=Nl(this,e,Xo,h,E-1,S);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Nl(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(jl.fromBufferAttribute(u,a),Xl.fromBufferAttribute(u,l),t.distanceSqToSegment(jl,Xl,nd,Tm)>r)return;nd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(nd);if(!(h<e.near||h>e.far))return{distance:h,point:Tm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Am=new q,Cm=new q;class Ex extends Mx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Am.fromBufferAttribute(t,a),Cm.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Am.distanceTo(Cm);e.setAttribute("lineDistance",new Wt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mi extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class I0 extends On{constructor(e,t,r,a,l,u,d,h,p,g=Ks){if(g!==Ks&&g!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===Ks&&(r=is),r===void 0&&g===no&&(r=to),super(null,a,l,u,d,h,g,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:gi,this.minFilter=h!==void 0?h:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class uf extends Yn{constructor(e=1,t=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:a},t=Math.max(3,t);const l=[],u=[],d=[],h=[],p=new q,g=new St;u.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let _=0,x=3;_<=t;_++,x+=3){const S=r+_/t*a;p.x=e*Math.cos(S),p.y=e*Math.sin(S),u.push(p.x,p.y,p.z),d.push(0,0,1),g.x=(u[x]/e+1)/2,g.y=(u[x+1]/e+1)/2,h.push(g.x,g.y)}for(let _=1;_<=t;_++)l.push(_,_+1,0);this.setIndex(l),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $l extends Yn{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const p=this;a=Math.floor(a),l=Math.floor(l);const g=[],_=[],x=[],S=[];let E=0;const T=[],y=r/2;let v=0;I(),u===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(S,2));function I(){const P=new q,j=new q;let k=0;const F=(t-e)/r;for(let W=0;W<=l;W++){const R=[],b=W/l,z=b*(t-e)+e;for(let ie=0;ie<=a;ie++){const Z=ie/a,le=Z*h+d,de=Math.sin(le),ae=Math.cos(le);j.x=z*de,j.y=-b*r+y,j.z=z*ae,_.push(j.x,j.y,j.z),P.set(de,F,ae).normalize(),x.push(P.x,P.y,P.z),S.push(Z,1-b),R.push(E++)}T.push(R)}for(let W=0;W<a;W++)for(let R=0;R<l;R++){const b=T[R][W],z=T[R+1][W],ie=T[R+1][W+1],Z=T[R][W+1];(e>0||R!==0)&&(g.push(b,z,Z),k+=3),(t>0||R!==l-1)&&(g.push(z,ie,Z),k+=3)}p.addGroup(v,k,0),v+=k}function D(P){const j=E,k=new St,F=new q;let W=0;const R=P===!0?e:t,b=P===!0?1:-1;for(let ie=1;ie<=a;ie++)_.push(0,y*b,0),x.push(0,b,0),S.push(.5,.5),E++;const z=E;for(let ie=0;ie<=a;ie++){const le=ie/a*h+d,de=Math.cos(le),ae=Math.sin(le);F.x=R*ae,F.y=y*b,F.z=R*de,_.push(F.x,F.y,F.z),x.push(0,b,0),k.x=de*.5+.5,k.y=ae*.5*b+.5,S.push(k.x,k.y),E++}for(let ie=0;ie<a;ie++){const Z=j+ie,le=z+ie;P===!0?g.push(le,le+1,Z):g.push(le+1,le,Z),W+=3}p.addGroup(v,W,P===!0?1:2),v+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $l(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class df extends $l{constructor(e=1,t=1,r=32,a=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,r,a,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new df(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class os extends Yn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(a),p=d+1,g=h+1,_=e/d,x=t/h,S=[],E=[],T=[],y=[];for(let v=0;v<g;v++){const I=v*x-u;for(let D=0;D<p;D++){const P=D*_-l;E.push(P,-I,0),T.push(0,0,1),y.push(D/d),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let I=0;I<d;I++){const D=I+p*v,P=I+p*(v+1),j=I+1+p*(v+1),k=I+1+p*v;S.push(D,P,k),S.push(P,j,k)}this.setIndex(S),this.setAttribute("position",new Wt(E,3)),this.setAttribute("normal",new Wt(T,3)),this.setAttribute("uv",new Wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.width,e.height,e.widthSegments,e.heightSegments)}}class Kl extends Yn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let p=0;const g=[],_=new q,x=new q,S=[],E=[],T=[],y=[];for(let v=0;v<=r;v++){const I=[],D=v/r;let P=0;v===0&&u===0?P=.5/t:v===r&&h===Math.PI&&(P=-.5/t);for(let j=0;j<=t;j++){const k=j/t;_.x=-e*Math.cos(a+k*l)*Math.sin(u+D*d),_.y=e*Math.cos(u+D*d),_.z=e*Math.sin(a+k*l)*Math.sin(u+D*d),E.push(_.x,_.y,_.z),x.copy(_).normalize(),T.push(x.x,x.y,x.z),y.push(k+P,1-D),I.push(p++)}g.push(I)}for(let v=0;v<r;v++)for(let I=0;I<t;I++){const D=g[v][I+1],P=g[v][I],j=g[v+1][I],k=g[v+1][I+1];(v!==0||u>0)&&S.push(D,P,k),(v!==r-1||h<Math.PI)&&S.push(P,j,k)}this.setIndex(S),this.setAttribute("position",new Wt(E,3)),this.setAttribute("normal",new Wt(T,3)),this.setAttribute("uv",new Wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ff extends Yn{constructor(e=1,t=.4,r=12,a=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:a,arc:l},r=Math.floor(r),a=Math.floor(a);const u=[],d=[],h=[],p=[],g=new q,_=new q,x=new q;for(let S=0;S<=r;S++)for(let E=0;E<=a;E++){const T=E/a*l,y=S/r*Math.PI*2;_.x=(e+t*Math.cos(y))*Math.cos(T),_.y=(e+t*Math.cos(y))*Math.sin(T),_.z=t*Math.sin(y),d.push(_.x,_.y,_.z),g.x=e*Math.cos(T),g.y=e*Math.sin(T),x.subVectors(_,g).normalize(),h.push(x.x,x.y,x.z),p.push(E/a),p.push(S/r)}for(let S=1;S<=r;S++)for(let E=1;E<=a;E++){const T=(a+1)*S+E-1,y=(a+1)*(S-1)+E-1,v=(a+1)*(S-1)+E,I=(a+1)*S+E;u.push(T,y,I),u.push(y,v,I)}this.setIndex(u),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ea extends ao{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=y0,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wx extends ea{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Tx extends ao{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ax extends ao{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class U0 extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const id=new Ht,bm=new q,Rm=new q;class Cx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cf,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rm),t.updateMatrixWorld(),id.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class F0 extends N0{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=g*this.view.offsetY,h=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bx extends Cx{constructor(){super(new F0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pm extends U0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new bx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Rx extends U0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Px extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nx extends Ex{constructor(e=10,t=10,r=4473924,a=8947848){r=new et(r),a=new et(a);const l=t/2,u=e/t,d=e/2,h=[],p=[];for(let x=0,S=0,E=-d;x<=t;x++,E+=u){h.push(-d,0,E,d,0,E),h.push(E,0,-d,E,0,d);const T=x===l?r:a;T.toArray(p,S),S+=3,T.toArray(p,S),S+=3,T.toArray(p,S),S+=3,T.toArray(p,S),S+=3}const g=new Yn;g.setAttribute("position",new Wt(h,3)),g.setAttribute("color",new Wt(p,3));const _=new D0({vertexColors:!0,toneMapped:!1});super(g,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Nm(s,e,t,r){const a=Lx(r);switch(t){case h0:return s*e;case m0:return s*e;case g0:return s*e*2;case v0:return s*e/a.components*a.byteLength;case rf:return s*e/a.components*a.byteLength;case _0:return s*e*2/a.components*a.byteLength;case sf:return s*e*2/a.components*a.byteLength;case p0:return s*e*3/a.components*a.byteLength;case pi:return s*e*4/a.components*a.byteLength;case of:return s*e*4/a.components*a.byteLength;case Ul:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kl:case Ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ad:case bd:return Math.max(s,16)*Math.max(e,8)/4;case Td:case Cd:return Math.max(s,8)*Math.max(e,8)/2;case Rd:case Pd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Id:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Od:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case zl:case Xd:case Yd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case x0:case qd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $d:case Kd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lx(s){switch(s){case Xi:case u0:return{byteLength:1,components:1};case Qo:case d0:case ta:return{byteLength:2,components:1};case tf:case nf:return{byteLength:2,components:4};case is:case ef:case Hi:return{byteLength:4,components:1};case f0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jd);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function k0(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Dx(s){const e=new WeakMap;function t(d,h){const p=d.array,g=d.usage,_=p.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,p,g),d.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,h,p){const g=h.array,_=h.updateRanges;if(s.bindBuffer(p,d),_.length===0)s.bufferSubData(p,0,g);else{_.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<_.length;S++){const E=_[x],T=_[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,_[x]=T)}_.length=x+1;for(let S=0,E=_.length;S<E;S++){const T=_[S];s.bufferSubData(p,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,h));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,h),p.version=d.version}}return{get:a,remove:l,update:u}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ux=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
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
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iy=`#define PI 3.141592653589793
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
} // validated`,ry=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sy=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ty=`uniform bool receiveShadow;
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
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Ly=`struct PhysicalMaterial {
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
}`,Dy=`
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hy=`#if defined( USE_POINTS_UV )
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
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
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
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_S=`float getShadowMask() {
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
}`,xS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,SS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MS=`#ifdef USE_SKINNING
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
#endif`,ES=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CS=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IS=`uniform sampler2D t2D;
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`#include <common>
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
}`,BS=`#if DEPTH_PACKING == 3200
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
}`,VS=`#define DISTANCE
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
}`,GS=`#define DISTANCE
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
}`,HS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jS=`uniform float scale;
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
}`,XS=`uniform vec3 diffuse;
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
}`,YS=`#include <common>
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
}`,qS=`uniform vec3 diffuse;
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
}`,$S=`#define LAMBERT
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
}`,KS=`#define LAMBERT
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
}`,ZS=`#define MATCAP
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
}`,QS=`#define MATCAP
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
}`,JS=`#define NORMAL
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
}`,eM=`#define NORMAL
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
}`,tM=`#define PHONG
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
}`,nM=`#define PHONG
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
}`,iM=`#define STANDARD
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
}`,rM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,oM=`#define TOON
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
}`,aM=`uniform float size;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 color;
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
}`,dM=`uniform float rotation;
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
}`,fM=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Ix,alphahash_pars_fragment:Ux,alphamap_fragment:Fx,alphamap_pars_fragment:kx,alphatest_fragment:Ox,alphatest_pars_fragment:zx,aomap_fragment:Bx,aomap_pars_fragment:Vx,batching_pars_vertex:Gx,batching_vertex:Hx,begin_vertex:Wx,beginnormal_vertex:jx,bsdfs:Xx,iridescence_fragment:Yx,bumpmap_pars_fragment:qx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:Qx,color_fragment:Jx,color_pars_fragment:ey,color_pars_vertex:ty,color_vertex:ny,common:iy,cube_uv_reflection_fragment:ry,defaultnormal_vertex:sy,displacementmap_pars_vertex:oy,displacementmap_vertex:ay,emissivemap_fragment:ly,emissivemap_pars_fragment:cy,colorspace_fragment:uy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:hy,envmap_pars_fragment:py,envmap_pars_vertex:my,envmap_physical_pars_fragment:Ay,envmap_vertex:gy,fog_vertex:vy,fog_pars_vertex:_y,fog_fragment:xy,fog_pars_fragment:yy,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:My,lights_lambert_fragment:Ey,lights_lambert_pars_fragment:wy,lights_pars_begin:Ty,lights_toon_fragment:Cy,lights_toon_pars_fragment:by,lights_phong_fragment:Ry,lights_phong_pars_fragment:Py,lights_physical_fragment:Ny,lights_physical_pars_fragment:Ly,lights_fragment_begin:Dy,lights_fragment_maps:Iy,lights_fragment_end:Uy,logdepthbuf_fragment:Fy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:Oy,logdepthbuf_vertex:zy,map_fragment:By,map_pars_fragment:Vy,map_particle_fragment:Gy,map_particle_pars_fragment:Hy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:jy,morphinstance_vertex:Xy,morphcolor_vertex:Yy,morphnormal_vertex:qy,morphtarget_pars_vertex:$y,morphtarget_vertex:Ky,normal_fragment_begin:Zy,normal_fragment_maps:Qy,normal_pars_fragment:Jy,normal_pars_vertex:eS,normal_vertex:tS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:rS,clearcoat_pars_fragment:sS,iridescence_pars_fragment:oS,opaque_fragment:aS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:uS,dithering_fragment:dS,dithering_pars_fragment:fS,roughnessmap_fragment:hS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:vS,shadowmask_pars_fragment:_S,skinbase_vertex:xS,skinning_pars_vertex:yS,skinning_vertex:SS,skinnormal_vertex:MS,specularmap_fragment:ES,specularmap_pars_fragment:wS,tonemapping_fragment:TS,tonemapping_pars_fragment:AS,transmission_fragment:CS,transmission_pars_fragment:bS,uv_pars_fragment:RS,uv_pars_vertex:PS,uv_vertex:NS,worldpos_vertex:LS,background_vert:DS,background_frag:IS,backgroundCube_vert:US,backgroundCube_frag:FS,cube_vert:kS,cube_frag:OS,depth_vert:zS,depth_frag:BS,distanceRGBA_vert:VS,distanceRGBA_frag:GS,equirect_vert:HS,equirect_frag:WS,linedashed_vert:jS,linedashed_frag:XS,meshbasic_vert:YS,meshbasic_frag:qS,meshlambert_vert:$S,meshlambert_frag:KS,meshmatcap_vert:ZS,meshmatcap_frag:QS,meshnormal_vert:JS,meshnormal_frag:eM,meshphong_vert:tM,meshphong_frag:nM,meshphysical_vert:iM,meshphysical_frag:rM,meshtoon_vert:sM,meshtoon_frag:oM,points_vert:aM,points_frag:lM,shadow_vert:cM,shadow_frag:uM,sprite_vert:dM,sprite_frag:fM},Re={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Mi={basic:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:bn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:bn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:bn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new et(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:bn([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:bn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:bn([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:bn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:bn([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:bn([Re.common,Re.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:bn([Re.lights,Re.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Mi.physical={uniforms:bn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Ll={r:0,b:0,g:0},Yr=new Ai,hM=new Ht;function pM(s,e,t,r,a,l,u){const d=new et(0);let h=l===!0?0:1,p,g,_=null,x=0,S=null;function E(D){let P=D.isScene===!0?D.background:null;return P&&P.isTexture&&(P=(D.backgroundBlurriness>0?t:e).get(P)),P}function T(D){let P=!1;const j=E(D);j===null?v(d,h):j&&j.isColor&&(v(j,1),P=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,u):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(D,P){const j=E(P);j&&(j.isCubeTexture||j.mapping===Yl)?(g===void 0&&(g=new Ct(new jn(1,1,1),new Ar({name:"BackgroundCubeMaterial",uniforms:ro(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(k,F,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),Yr.copy(P.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),g.material.uniforms.envMap.value=j,g.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(Yr)),g.material.toneMapped=Tt.getTransfer(j.colorSpace)!==Nt,(_!==j||x!==j.version||S!==s.toneMapping)&&(g.material.needsUpdate=!0,_=j,x=j.version,S=s.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null)):j&&j.isTexture&&(p===void 0&&(p=new Ct(new os(2,2),new Ar({name:"BackgroundMaterial",uniforms:ro(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=j,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Tt.getTransfer(j.colorSpace)!==Nt,j.matrixAutoUpdate===!0&&j.updateMatrix(),p.material.uniforms.uvTransform.value.copy(j.matrix),(_!==j||x!==j.version||S!==s.toneMapping)&&(p.material.needsUpdate=!0,_=j,x=j.version,S=s.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function v(D,P){D.getRGB(Ll,P0(s)),r.buffers.color.setClear(Ll.r,Ll.g,Ll.b,P,u)}function I(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),p!==void 0&&(p.geometry.dispose(),p.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(D,P=1){d.set(D),h=P,v(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,v(d,h)},render:T,addToRenderList:y,dispose:I}}function mM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,u=!1;function d(b,z,ie,Z,le){let de=!1;const ae=_(Z,ie,z);l!==ae&&(l=ae,p(l.object)),de=S(b,Z,ie,le),de&&E(b,Z,ie,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,P(b,z,ie,Z),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function h(){return s.createVertexArray()}function p(b){return s.bindVertexArray(b)}function g(b){return s.deleteVertexArray(b)}function _(b,z,ie){const Z=ie.wireframe===!0;let le=r[b.id];le===void 0&&(le={},r[b.id]=le);let de=le[z.id];de===void 0&&(de={},le[z.id]=de);let ae=de[Z];return ae===void 0&&(ae=x(h()),de[Z]=ae),ae}function x(b){const z=[],ie=[],Z=[];for(let le=0;le<t;le++)z[le]=0,ie[le]=0,Z[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:ie,attributeDivisors:Z,object:b,attributes:{},index:null}}function S(b,z,ie,Z){const le=l.attributes,de=z.attributes;let ae=0;const ue=ie.getAttributes();for(const V in ue)if(ue[V].location>=0){const oe=le[V];let U=de[V];if(U===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),oe===void 0||oe.attribute!==U||U&&oe.data!==U.data)return!0;ae++}return l.attributesNum!==ae||l.index!==Z}function E(b,z,ie,Z){const le={},de=z.attributes;let ae=0;const ue=ie.getAttributes();for(const V in ue)if(ue[V].location>=0){let oe=de[V];oe===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor));const U={};U.attribute=oe,oe&&oe.data&&(U.data=oe.data),le[V]=U,ae++}l.attributes=le,l.attributesNum=ae,l.index=Z}function T(){const b=l.newAttributes;for(let z=0,ie=b.length;z<ie;z++)b[z]=0}function y(b){v(b,0)}function v(b,z){const ie=l.newAttributes,Z=l.enabledAttributes,le=l.attributeDivisors;ie[b]=1,Z[b]===0&&(s.enableVertexAttribArray(b),Z[b]=1),le[b]!==z&&(s.vertexAttribDivisor(b,z),le[b]=z)}function I(){const b=l.newAttributes,z=l.enabledAttributes;for(let ie=0,Z=z.length;ie<Z;ie++)z[ie]!==b[ie]&&(s.disableVertexAttribArray(ie),z[ie]=0)}function D(b,z,ie,Z,le,de,ae){ae===!0?s.vertexAttribIPointer(b,z,ie,le,de):s.vertexAttribPointer(b,z,ie,Z,le,de)}function P(b,z,ie,Z){T();const le=Z.attributes,de=ie.getAttributes(),ae=z.defaultAttributeValues;for(const ue in de){const V=de[ue];if(V.location>=0){let ce=le[ue];if(ce===void 0&&(ue==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),ue==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ce!==void 0){const oe=ce.normalized,U=ce.itemSize,re=e.get(ce);if(re===void 0)continue;const Ie=re.buffer,J=re.type,fe=re.bytesPerElement,Ee=J===s.INT||J===s.UNSIGNED_INT||ce.gpuType===ef;if(ce.isInterleavedBufferAttribute){const xe=ce.data,Te=xe.stride,Ue=ce.offset;if(xe.isInstancedInterleavedBuffer){for(let Qe=0;Qe<V.locationSize;Qe++)v(V.location+Qe,xe.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Qe=0;Qe<V.locationSize;Qe++)y(V.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let Qe=0;Qe<V.locationSize;Qe++)D(V.location+Qe,U/V.locationSize,J,oe,Te*fe,(Ue+U/V.locationSize*Qe)*fe,Ee)}else{if(ce.isInstancedBufferAttribute){for(let xe=0;xe<V.locationSize;xe++)v(V.location+xe,ce.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let xe=0;xe<V.locationSize;xe++)y(V.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let xe=0;xe<V.locationSize;xe++)D(V.location+xe,U/V.locationSize,J,oe,U*fe,U/V.locationSize*xe*fe,Ee)}}else if(ae!==void 0){const oe=ae[ue];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(V.location,oe);break;case 3:s.vertexAttrib3fv(V.location,oe);break;case 4:s.vertexAttrib4fv(V.location,oe);break;default:s.vertexAttrib1fv(V.location,oe)}}}}I()}function j(){W();for(const b in r){const z=r[b];for(const ie in z){const Z=z[ie];for(const le in Z)g(Z[le].object),delete Z[le];delete z[ie]}delete r[b]}}function k(b){if(r[b.id]===void 0)return;const z=r[b.id];for(const ie in z){const Z=z[ie];for(const le in Z)g(Z[le].object),delete Z[le];delete z[ie]}delete r[b.id]}function F(b){for(const z in r){const ie=r[z];if(ie[b.id]===void 0)continue;const Z=ie[b.id];for(const le in Z)g(Z[le].object),delete Z[le];delete ie[b.id]}}function W(){R(),u=!0,l!==a&&(l=a,p(l.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:W,resetDefaultState:R,dispose:j,releaseStatesOfGeometry:k,releaseStatesOfProgram:F,initAttributes:T,enableAttribute:y,disableUnusedAttributes:I}}function gM(s,e,t){let r;function a(p){r=p}function l(p,g){s.drawArrays(r,p,g),t.update(g,r,1)}function u(p,g,_){_!==0&&(s.drawArraysInstanced(r,p,g,_),t.update(g,r,_))}function d(p,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,g,0,_);let S=0;for(let E=0;E<_;E++)S+=g[E];t.update(S,r,1)}function h(p,g,_,x){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<p.length;E++)u(p[E],g[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,g,0,x,0,_);let E=0;for(let T=0;T<_;T++)E+=g[T]*x[T];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function vM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(F){return!(F!==pi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(F){const W=F===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Xi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Hi&&!W)}function h(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=h(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),j=E>0,k=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:P,vertexTextures:j,maxSamples:k}}function _M(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new $r,d=new at,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const S=_.length!==0||x||r!==0||a;return a=x,r=_.length,S},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,x){t=g(_,x,0)},this.setState=function(_,x,S){const E=_.clippingPlanes,T=_.clipIntersection,y=_.clipShadows,v=s.get(_);if(!a||E===null||E.length===0||l&&!y)l?g(null):p();else{const I=l?0:r,D=I*4;let P=v.clippingState||null;h.value=P,P=g(E,x,D,S);for(let j=0;j!==D;++j)P[j]=t[j];v.clippingState=P,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=I}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,x,S,E){const T=_!==null?_.length:0;let y=null;if(T!==0){if(y=h.value,E!==!0||y===null){const v=S+T*4,I=x.matrixWorldInverse;d.getNormalMatrix(I),(y===null||y.length<v)&&(y=new Float32Array(v));for(let D=0,P=S;D!==T;++D,P+=4)u.copy(_[D]).applyMatrix4(I,d),u.normal.toArray(y,P),y[P+3]=u.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function xM(s){let e=new WeakMap;function t(u,d){return d===Sd?u.mapping=Js:d===Md&&(u.mapping=eo),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Sd||d===Md)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const p=new _x(h.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",a),t(p.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const Ys=4,Lm=[.125,.215,.35,.446,.526,.582],Jr=20,rd=new F0,Dm=new et;let sd=null,od=0,ad=0,ld=!1;const Kr=(1+Math.sqrt(5))/2,Ws=1/Kr,Im=[new q(-Kr,Ws,0),new q(Kr,Ws,0),new q(-Ws,0,Kr),new q(Ws,0,Kr),new q(0,Kr,-Ws),new q(0,Kr,Ws),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class Um{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){sd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sd,od,ad),this._renderer.xr.enabled=ld,e.scissorTest=!1,Dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:ta,format:pi,colorSpace:io,depthBuffer:!1},a=Fm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yM(l)),this._blurMaterial=SM(l,e,t)}return a}_compileMaterial(e){const t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,rd)}_sceneToCubeUV(e,t,r,a){const d=new ni(90,1,t,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,x=g.toneMapping;g.getClearColor(Dm),g.toneMapping=wr,g.autoClear=!1;const S=new Xn({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),E=new Ct(new jn,S);let T=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,T=!0):(S.color.copy(Dm),T=!0);for(let v=0;v<6;v++){const I=v%3;I===0?(d.up.set(0,h[v],0),d.lookAt(p[v],0,0)):I===1?(d.up.set(0,0,h[v]),d.lookAt(0,p[v],0)):(d.up.set(0,h[v],0),d.lookAt(0,0,p[v]));const D=this._cubeSize;Dl(a,I*D,v>2?D:0,D,D),g.setRenderTarget(a),T&&g.render(E,d),g.render(e,d)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=x,g.autoClear=_,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Js||e.mapping===eo;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Om()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=km());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Ct(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Dl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,rd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Im[(a-l-1)%Im.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const h=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Ct(this._lodPlanes[a],p),x=p.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Jr-1),T=l/E,y=isFinite(l)?1+Math.floor(g*T):Jr;y>Jr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Jr}`);const v=[];let I=0;for(let F=0;F<Jr;++F){const W=F/T,R=Math.exp(-W*W/2);v.push(R),F===0?I+=R:F<y&&(I+=2*R)}for(let F=0;F<v.length;F++)v[F]=v[F]/I;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=v,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:D}=this;x.dTheta.value=E,x.mipInt.value=D-r;const P=this._sizeLods[a],j=3*P*(a>D-Ys?a-D+Ys:0),k=4*(this._cubeSize-P);Dl(t,j,k,3*P,2*P),h.setRenderTarget(t),h.render(_,rd)}}function yM(s){const e=[],t=[],r=[];let a=s;const l=s-Ys+1+Lm.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let h=1/d;u>s-Ys?h=Lm[u-s+Ys-1]:u===0&&(h=0),r.push(h);const p=1/(d-2),g=-p,_=1+p,x=[g,g,_,g,_,_,g,g,_,_,g,_],S=6,E=6,T=3,y=2,v=1,I=new Float32Array(T*E*S),D=new Float32Array(y*E*S),P=new Float32Array(v*E*S);for(let k=0;k<S;k++){const F=k%3*2/3-1,W=k>2?0:-1,R=[F,W,0,F+2/3,W,0,F+2/3,W+1,0,F,W,0,F+2/3,W+1,0,F,W+1,0];I.set(R,T*E*k),D.set(x,y*E*k);const b=[k,k,k,k,k,k];P.set(b,v*E*k)}const j=new Yn;j.setAttribute("position",new Ti(I,T)),j.setAttribute("uv",new Ti(D,y)),j.setAttribute("faceIndex",new Ti(P,v)),e.push(j),a>Ys&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Fm(s,e,t){const r=new rs(s,e,t);return r.texture.mapping=Yl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Dl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function SM(s,e,t){const r=new Float32Array(Jr),a=new q(0,1,0);return new Ar({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function km(){return new Ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Om(){return new Ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function MM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,p=h===Sd||h===Md,g=h===Js||h===eo;if(p||g){let _=e.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new Um(s)),_=p?t.fromEquirectangular(d,_):t.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const S=d.image;return p&&S&&S.height>0||g&&S&&a(S)?(t===null&&(t=new Um(s)),_=p?t.fromEquirectangular(d):t.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",l),_.texture):null}}}return d}function a(d){let h=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&h++;return h===p}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function EM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Xs("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function wM(s,e,t,r){const a={},l=new WeakMap;function u(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",u),delete a[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(_,x){return a[x.id]===!0||(x.addEventListener("dispose",u),a[x.id]=!0,t.memory.geometries++),x}function h(_){const x=_.attributes;for(const S in x)e.update(x[S],s.ARRAY_BUFFER)}function p(_){const x=[],S=_.index,E=_.attributes.position;let T=0;if(S!==null){const I=S.array;T=S.version;for(let D=0,P=I.length;D<P;D+=3){const j=I[D+0],k=I[D+1],F=I[D+2];x.push(j,k,k,F,F,j)}}else if(E!==void 0){const I=E.array;T=E.version;for(let D=0,P=I.length/3-1;D<P;D+=3){const j=D+0,k=D+1,F=D+2;x.push(j,k,k,F,F,j)}}else return;const y=new(M0(x)?R0:b0)(x,1);y.version=T;const v=l.get(_);v&&e.remove(v),l.set(_,y)}function g(_){const x=l.get(_);if(x){const S=_.index;S!==null&&x.version<S.version&&p(_)}else p(_);return l.get(_)}return{get:d,update:h,getWireframeAttribute:g}}function TM(s,e,t){let r;function a(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function h(x,S){s.drawElements(r,S,l,x*u),t.update(S,r,1)}function p(x,S,E){E!==0&&(s.drawElementsInstanced(r,S,l,x*u,E),t.update(S,r,E))}function g(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,E);let y=0;for(let v=0;v<E;v++)y+=S[v];t.update(y,r,1)}function _(x,S,E,T){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<x.length;v++)p(x[v]/u,S[v],T[v]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,T,0,E);let v=0;for(let I=0;I<E;I++)v+=S[I]*T[I];t.update(v,r,1)}}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function AM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function CM(s,e,t){const r=new WeakMap,a=new Yt;function l(u,d,h){const p=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let x=r.get(d);if(x===void 0||x.count!==_){let b=function(){W.dispose(),r.delete(d),d.removeEventListener("dispose",b)};var S=b;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let P=0;E===!0&&(P=1),T===!0&&(P=2),y===!0&&(P=3);let j=d.attributes.position.count*P,k=1;j>e.maxTextureSize&&(k=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const F=new Float32Array(j*k*4*_),W=new w0(F,j,k,_);W.type=Hi,W.needsUpdate=!0;const R=P*4;for(let z=0;z<_;z++){const ie=v[z],Z=I[z],le=D[z],de=j*k*4*z;for(let ae=0;ae<ie.count;ae++){const ue=ae*R;E===!0&&(a.fromBufferAttribute(ie,ae),F[de+ue+0]=a.x,F[de+ue+1]=a.y,F[de+ue+2]=a.z,F[de+ue+3]=0),T===!0&&(a.fromBufferAttribute(Z,ae),F[de+ue+4]=a.x,F[de+ue+5]=a.y,F[de+ue+6]=a.z,F[de+ue+7]=0),y===!0&&(a.fromBufferAttribute(le,ae),F[de+ue+8]=a.x,F[de+ue+9]=a.y,F[de+ue+10]=a.z,F[de+ue+11]=le.itemSize===4?a.w:1)}}x={count:_,texture:W,size:new St(j,k)},r.set(d,x),d.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let y=0;y<p.length;y++)E+=p[y];const T=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function bM(s,e,t,r){let a=new WeakMap;function l(h){const p=r.render.frame,g=h.geometry,_=e.get(h,g);if(a.get(_)!==p&&(e.update(_),a.set(_,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==p&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,p))),h.isSkinnedMesh){const x=h.skeleton;a.get(x)!==p&&(x.update(),a.set(x,p))}return _}function u(){a=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}const O0=new On,zm=new I0(1,1),z0=new w0,B0=new nx,V0=new L0,Bm=[],Vm=[],Gm=new Float32Array(16),Hm=new Float32Array(9),Wm=new Float32Array(4);function lo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Bm[a];if(l===void 0&&(l=new Float32Array(a),Bm[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Zl(s,e){let t=Vm[e];t===void 0&&(t=new Int32Array(e),Vm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function RM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function PM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function NM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function LM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function DM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;Wm.set(r),s.uniformMatrix2fv(this.addr,!1,Wm),rn(t,r)}}function IM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;Hm.set(r),s.uniformMatrix3fv(this.addr,!1,Hm),rn(t,r)}}function UM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;Gm.set(r),s.uniformMatrix4fv(this.addr,!1,Gm),rn(t,r)}}function FM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function kM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function OM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function zM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function BM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function VM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function GM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function HM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function WM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(zm.compareFunction=S0,l=zm):l=O0,t.setTexture2D(e||l,a)}function jM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||B0,a)}function XM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||V0,a)}function YM(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||z0,a)}function qM(s){switch(s){case 5126:return RM;case 35664:return PM;case 35665:return NM;case 35666:return LM;case 35674:return DM;case 35675:return IM;case 35676:return UM;case 5124:case 35670:return FM;case 35667:case 35671:return kM;case 35668:case 35672:return OM;case 35669:case 35673:return zM;case 5125:return BM;case 36294:return VM;case 36295:return GM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return YM}}function $M(s,e){s.uniform1fv(this.addr,e)}function KM(s,e){const t=lo(e,this.size,2);s.uniform2fv(this.addr,t)}function ZM(s,e){const t=lo(e,this.size,3);s.uniform3fv(this.addr,t)}function QM(s,e){const t=lo(e,this.size,4);s.uniform4fv(this.addr,t)}function JM(s,e){const t=lo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function eE(s,e){const t=lo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tE(s,e){const t=lo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function nE(s,e){s.uniform1iv(this.addr,e)}function iE(s,e){s.uniform2iv(this.addr,e)}function rE(s,e){s.uniform3iv(this.addr,e)}function sE(s,e){s.uniform4iv(this.addr,e)}function oE(s,e){s.uniform1uiv(this.addr,e)}function aE(s,e){s.uniform2uiv(this.addr,e)}function lE(s,e){s.uniform3uiv(this.addr,e)}function cE(s,e){s.uniform4uiv(this.addr,e)}function uE(s,e,t){const r=this.cache,a=e.length,l=Zl(t,a);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||O0,l[u])}function dE(s,e,t){const r=this.cache,a=e.length,l=Zl(t,a);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||B0,l[u])}function fE(s,e,t){const r=this.cache,a=e.length,l=Zl(t,a);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||V0,l[u])}function hE(s,e,t){const r=this.cache,a=e.length,l=Zl(t,a);nn(r,l)||(s.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||z0,l[u])}function pE(s){switch(s){case 5126:return $M;case 35664:return KM;case 35665:return ZM;case 35666:return QM;case 35674:return JM;case 35675:return eE;case 35676:return tE;case 5124:case 35670:return nE;case 35667:case 35671:return iE;case 35668:case 35672:return rE;case 35669:case 35673:return sE;case 5125:return oE;case 36294:return aE;case 36295:return lE;case 36296:return cE;case 35678:case 36198:case 36298:case 36306:case 35682:return uE;case 35679:case 36299:case 36307:return dE;case 35680:case 36300:case 36308:case 36293:return fE;case 36289:case 36303:case 36311:case 36292:return hE}}class mE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=qM(t.type)}}class gE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pE(t.type)}}class vE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const cd=/(\w+)(\])?(\[|\.)?/g;function jm(s,e){s.seq.push(e),s.map[e.id]=e}function _E(s,e,t){const r=s.name,a=r.length;for(cd.lastIndex=0;;){const l=cd.exec(r),u=cd.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&u+2===a){jm(t,p===void 0?new mE(d,s,e):new gE(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new vE(d),jm(t,_)),t=_}}}class Bl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);_E(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function Xm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const xE=37297;let yE=0;function SE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Ym=new at;function ME(s){Tt._getMatrix(Ym,Tt.workingColorSpace,s);const e=`mat3( ${Ym.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case Gl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+SE(s.getShaderSource(e),u)}else return a}function EE(s,e){const t=ME(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wE(s,e){let t;switch(e){case h_:t="Linear";break;case p_:t="Reinhard";break;case m_:t="Cineon";break;case l0:t="ACESFilmic";break;case v_:t="AgX";break;case __:t="Neutral";break;case g_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Il=new q;function TE(){Tt.getLuminanceCoefficients(Il);const s=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function CE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function bE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Yo(s){return s!==""}function $m(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Km(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const RE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(s){return s.replace(RE,NE)}const PE=new Map;function NE(s,e){let t=lt[e];if(t===void 0){const r=PE.get(e);if(r!==void 0)t=lt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Zd(t)}const LE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(s){return s.replace(LE,DE)}function DE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Qm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function IE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===o0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function UE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Js:case eo:e="ENVMAP_TYPE_CUBE";break;case Yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function FE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case eo:e="ENVMAP_MODE_REFRACTION";break}return e}function kE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case a0:e="ENVMAP_BLENDING_MULTIPLY";break;case d_:e="ENVMAP_BLENDING_MIX";break;case f_:e="ENVMAP_BLENDING_ADD";break}return e}function OE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function zE(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=IE(t),p=UE(t),g=FE(t),_=kE(t),x=OE(t),S=AE(t),E=CE(l),T=a.createProgram();let y,v,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Yo).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Yo).join(`
`),v.length>0&&(v+=`
`)):(y=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),v=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?lt.tonemapping_pars_fragment:"",t.toneMapping!==wr?wE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,EE("linearToOutputTexel",t.outputColorSpace),TE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),u=Zd(u),u=$m(u,t),u=Km(u,t),d=Zd(d),d=$m(d,t),d=Km(d,t),u=Zm(u),d=Zm(d),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===sm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const D=I+y+u,P=I+v+d,j=Xm(a,a.VERTEX_SHADER,D),k=Xm(a,a.FRAGMENT_SHADER,P);a.attachShader(T,j),a.attachShader(T,k),t.index0AttributeName!==void 0?a.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(T,0,"position"),a.linkProgram(T);function F(z){if(s.debug.checkShaderErrors){const ie=a.getProgramInfoLog(T).trim(),Z=a.getShaderInfoLog(j).trim(),le=a.getShaderInfoLog(k).trim();let de=!0,ae=!0;if(a.getProgramParameter(T,a.LINK_STATUS)===!1)if(de=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,T,j,k);else{const ue=qm(a,j,"vertex"),V=qm(a,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(T,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ie+`
`+ue+`
`+V)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(Z===""||le==="")&&(ae=!1);ae&&(z.diagnostics={runnable:de,programLog:ie,vertexShader:{log:Z,prefix:y},fragmentShader:{log:le,prefix:v}})}a.deleteShader(j),a.deleteShader(k),W=new Bl(a,T),R=bE(a,T)}let W;this.getUniforms=function(){return W===void 0&&F(this),W};let R;this.getAttributes=function(){return R===void 0&&F(this),R};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(T,xE)),b},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yE++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=j,this.fragmentShader=k,this}let BE=0;class VE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new GE(e),t.set(e,r)),r}}class GE{constructor(e){this.id=BE++,this.code=e,this.usedTimes=0}}function HE(s,e,t,r,a,l,u){const d=new A0,h=new VE,p=new Set,g=[],_=a.logarithmicDepthBuffer,x=a.vertexTextures;let S=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(R){return p.add(R),R===0?"uv":`uv${R}`}function y(R,b,z,ie,Z){const le=ie.fog,de=Z.geometry,ae=R.isMeshStandardMaterial?ie.environment:null,ue=(R.isMeshStandardMaterial?t:e).get(R.envMap||ae),V=ue&&ue.mapping===Yl?ue.image.height:null,ce=E[R.type];R.precision!==null&&(S=a.getMaxPrecision(R.precision),S!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",S,"instead."));const oe=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,U=oe!==void 0?oe.length:0;let re=0;de.morphAttributes.position!==void 0&&(re=1),de.morphAttributes.normal!==void 0&&(re=2),de.morphAttributes.color!==void 0&&(re=3);let Ie,J,fe,Ee;if(ce){const xt=Mi[ce];Ie=xt.vertexShader,J=xt.fragmentShader}else Ie=R.vertexShader,J=R.fragmentShader,h.update(R),fe=h.getVertexShaderID(R),Ee=h.getFragmentShaderID(R);const xe=s.getRenderTarget(),Te=s.state.buffers.depth.getReversed(),Ue=Z.isInstancedMesh===!0,Qe=Z.isBatchedMesh===!0,Rt=!!R.map,gt=!!R.matcap,Dt=!!ue,B=!!R.aoMap,Sn=!!R.lightMap,ht=!!R.bumpMap,ut=!!R.normalMap,Ye=!!R.displacementMap,bt=!!R.emissiveMap,je=!!R.metalnessMap,N=!!R.roughnessMap,A=R.anisotropy>0,Q=R.clearcoat>0,me=R.dispersion>0,ve=R.iridescence>0,he=R.sheen>0,He=R.transmission>0,Ae=A&&!!R.anisotropyMap,Fe=Q&&!!R.clearcoatMap,ct=Q&&!!R.clearcoatNormalMap,Me=Q&&!!R.clearcoatRoughnessMap,ze=ve&&!!R.iridescenceMap,$e=ve&&!!R.iridescenceThicknessMap,Je=he&&!!R.sheenColorMap,Be=he&&!!R.sheenRoughnessMap,dt=!!R.specularMap,rt=!!R.specularColorMap,At=!!R.specularIntensityMap,X=He&&!!R.transmissionMap,Ce=He&&!!R.thicknessMap,se=!!R.gradientMap,pe=!!R.alphaMap,Ne=R.alphaTest>0,Pe=!!R.alphaHash,st=!!R.extensions;let Ut=wr;R.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ut=s.toneMapping);const Jt={shaderID:ce,shaderType:R.type,shaderName:R.name,vertexShader:Ie,fragmentShader:J,defines:R.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:S,batching:Qe,batchingColor:Qe&&Z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&Z.instanceColor!==null,instancingMorph:Ue&&Z.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:io,alphaToCoverage:!!R.alphaToCoverage,map:Rt,matcap:gt,envMap:Dt,envMapMode:Dt&&ue.mapping,envMapCubeUVHeight:V,aoMap:B,lightMap:Sn,bumpMap:ht,normalMap:ut,displacementMap:x&&Ye,emissiveMap:bt,normalMapObjectSpace:ut&&R.normalMapType===M_,normalMapTangentSpace:ut&&R.normalMapType===y0,metalnessMap:je,roughnessMap:N,anisotropy:A,anisotropyMap:Ae,clearcoat:Q,clearcoatMap:Fe,clearcoatNormalMap:ct,clearcoatRoughnessMap:Me,dispersion:me,iridescence:ve,iridescenceMap:ze,iridescenceThicknessMap:$e,sheen:he,sheenColorMap:Je,sheenRoughnessMap:Be,specularMap:dt,specularColorMap:rt,specularIntensityMap:At,transmission:He,transmissionMap:X,thicknessMap:Ce,gradientMap:se,opaque:R.transparent===!1&&R.blending===$s&&R.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ne,alphaHash:Pe,combine:R.combine,mapUv:Rt&&T(R.map.channel),aoMapUv:B&&T(R.aoMap.channel),lightMapUv:Sn&&T(R.lightMap.channel),bumpMapUv:ht&&T(R.bumpMap.channel),normalMapUv:ut&&T(R.normalMap.channel),displacementMapUv:Ye&&T(R.displacementMap.channel),emissiveMapUv:bt&&T(R.emissiveMap.channel),metalnessMapUv:je&&T(R.metalnessMap.channel),roughnessMapUv:N&&T(R.roughnessMap.channel),anisotropyMapUv:Ae&&T(R.anisotropyMap.channel),clearcoatMapUv:Fe&&T(R.clearcoatMap.channel),clearcoatNormalMapUv:ct&&T(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&T(R.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&T(R.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&T(R.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&T(R.sheenColorMap.channel),sheenRoughnessMapUv:Be&&T(R.sheenRoughnessMap.channel),specularMapUv:dt&&T(R.specularMap.channel),specularColorMapUv:rt&&T(R.specularColorMap.channel),specularIntensityMapUv:At&&T(R.specularIntensityMap.channel),transmissionMapUv:X&&T(R.transmissionMap.channel),thicknessMapUv:Ce&&T(R.thicknessMap.channel),alphaMapUv:pe&&T(R.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(ut||A),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!de.attributes.uv&&(Rt||pe),fog:!!le,useFog:R.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Te,skinning:Z.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Rt&&R.map.isVideoTexture===!0&&Tt.getTransfer(R.map.colorSpace)===Nt,decodeVideoTextureEmissive:bt&&R.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(R.emissiveMap.colorSpace)===Nt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ei,flipSided:R.side===kn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:st&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&R.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Jt.vertexUv1s=p.has(1),Jt.vertexUv2s=p.has(2),Jt.vertexUv3s=p.has(3),p.clear(),Jt}function v(R){const b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)b.push(z),b.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(I(b,R),D(b,R),b.push(s.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function I(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function D(R,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),R.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),R.push(d.mask)}function P(R){const b=E[R.type];let z;if(b){const ie=Mi[b];z=px.clone(ie.uniforms)}else z=R.uniforms;return z}function j(R,b){let z;for(let ie=0,Z=g.length;ie<Z;ie++){const le=g[ie];if(le.cacheKey===b){z=le,++z.usedTimes;break}}return z===void 0&&(z=new zE(s,b,R,l),g.push(z)),z}function k(R){if(--R.usedTimes===0){const b=g.indexOf(R);g[b]=g[g.length-1],g.pop(),R.destroy()}}function F(R){h.remove(R)}function W(){h.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:P,acquireProgram:j,releaseProgram:k,releaseShaderCache:F,programs:g,dispose:W}}function WE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function jE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Jm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function e0(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(_,x,S,E,T,y){let v=s[e];return v===void 0?(v={id:_.id,object:_,geometry:x,material:S,groupOrder:E,renderOrder:_.renderOrder,z:T,group:y},s[e]=v):(v.id=_.id,v.object=_,v.geometry=x,v.material=S,v.groupOrder=E,v.renderOrder=_.renderOrder,v.z=T,v.group=y),e++,v}function d(_,x,S,E,T,y){const v=u(_,x,S,E,T,y);S.transmission>0?r.push(v):S.transparent===!0?a.push(v):t.push(v)}function h(_,x,S,E,T,y){const v=u(_,x,S,E,T,y);S.transmission>0?r.unshift(v):S.transparent===!0?a.unshift(v):t.unshift(v)}function p(_,x){t.length>1&&t.sort(_||jE),r.length>1&&r.sort(x||Jm),a.length>1&&a.sort(x||Jm)}function g(){for(let _=e,x=s.length;_<x;_++){const S=s[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:h,finish:g,sort:p}}function XE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new e0,s.set(r,[u])):a>=l.length?(u=new e0,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function YE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new et};break;case"SpotLight":t={position:new q,direction:new q,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function qE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let $E=0;function KE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ZE(s){const e=new YE,t=qE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new q);const a=new q,l=new Ht,u=new Ht;function d(p){let g=0,_=0,x=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let S=0,E=0,T=0,y=0,v=0,I=0,D=0,P=0,j=0,k=0,F=0;p.sort(KE);for(let R=0,b=p.length;R<b;R++){const z=p[R],ie=z.color,Z=z.intensity,le=z.distance,de=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)g+=ie.r*Z,_+=ie.g*Z,x+=ie.b*Z;else if(z.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(z.sh.coefficients[ae],Z);F++}else if(z.isDirectionalLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ue=z.shadow,V=t.get(z);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=de,r.directionalShadowMatrix[S]=z.shadow.matrix,I++}r.directional[S]=ae,S++}else if(z.isSpotLight){const ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(ie).multiplyScalar(Z),ae.distance=le,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,r.spot[T]=ae;const ue=z.shadow;if(z.map&&(r.spotLightMap[j]=z.map,j++,ue.updateMatrices(z),z.castShadow&&k++),r.spotLightMatrix[T]=ue.matrix,z.castShadow){const V=t.get(z);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.spotShadow[T]=V,r.spotShadowMap[T]=de,P++}T++}else if(z.isRectAreaLight){const ae=e.get(z);ae.color.copy(ie).multiplyScalar(Z),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),r.rectArea[y]=ae,y++}else if(z.isPointLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){const ue=z.shadow,V=t.get(z);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,V.shadowCameraNear=ue.camera.near,V.shadowCameraFar=ue.camera.far,r.pointShadow[E]=V,r.pointShadowMap[E]=de,r.pointShadowMatrix[E]=z.shadow.matrix,D++}r.point[E]=ae,E++}else if(z.isHemisphereLight){const ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(Z),ae.groundColor.copy(z.groundColor).multiplyScalar(Z),r.hemi[v]=ae,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_FLOAT_1,r.rectAreaLTC2=Re.LTC_FLOAT_2):(r.rectAreaLTC1=Re.LTC_HALF_1,r.rectAreaLTC2=Re.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=x;const W=r.hash;(W.directionalLength!==S||W.pointLength!==E||W.spotLength!==T||W.rectAreaLength!==y||W.hemiLength!==v||W.numDirectionalShadows!==I||W.numPointShadows!==D||W.numSpotShadows!==P||W.numSpotMaps!==j||W.numLightProbes!==F)&&(r.directional.length=S,r.spot.length=T,r.rectArea.length=y,r.point.length=E,r.hemi.length=v,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=P+j-k,r.spotLightMap.length=j,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=F,W.directionalLength=S,W.pointLength=E,W.spotLength=T,W.rectAreaLength=y,W.hemiLength=v,W.numDirectionalShadows=I,W.numPointShadows=D,W.numSpotShadows=P,W.numSpotMaps=j,W.numLightProbes=F,r.version=$E++)}function h(p,g){let _=0,x=0,S=0,E=0,T=0;const y=g.matrixWorldInverse;for(let v=0,I=p.length;v<I;v++){const D=p[v];if(D.isDirectionalLight){const P=r.directional[_];P.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(y),_++}else if(D.isSpotLight){const P=r.spot[S];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(y),S++}else if(D.isRectAreaLight){const P=r.rectArea[E];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),u.identity(),l.copy(D.matrixWorld),l.premultiply(y),u.extractRotation(l),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),E++}else if(D.isPointLight){const P=r.point[x];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),x++}else if(D.isHemisphereLight){const P=r.hemi[T];P.direction.setFromMatrixPosition(D.matrixWorld),P.direction.transformDirection(y),T++}}}return{setup:d,setupView:h,state:r}}function t0(s){const e=new ZE(s),t=[],r=[];function a(g){p.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function h(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function QE(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new t0(s),e.set(a,[d])):l>=u.length?(d=new t0(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const JE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`;function t1(s,e,t){let r=new cf;const a=new St,l=new St,u=new Yt,d=new Tx({depthPacking:S_}),h=new Ax,p={},g=t.maxTextureSize,_={[Tr]:kn,[kn]:Tr,[Ei]:Ei},x=new Ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:JE,fragmentShader:e1}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new Yn;E.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Ct(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=o0;let v=this.type;this.render=function(k,F,W){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;const R=s.getRenderTarget(),b=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(Er),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const Z=v!==Gi&&this.type===Gi,le=v===Gi&&this.type!==Gi;for(let de=0,ae=k.length;de<ae;de++){const ue=k[de],V=ue.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ce=V.getFrameExtents();if(a.multiply(ce),l.copy(V.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/ce.x),a.x=l.x*ce.x,V.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/ce.y),a.y=l.y*ce.y,V.mapSize.y=l.y)),V.map===null||Z===!0||le===!0){const U=this.type!==Gi?{minFilter:gi,magFilter:gi}:{};V.map!==null&&V.map.dispose(),V.map=new rs(a.x,a.y,U),V.map.texture.name=ue.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const oe=V.getViewportCount();for(let U=0;U<oe;U++){const re=V.getViewport(U);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),ie.viewport(u),V.updateMatrices(ue,U),r=V.getFrustum(),P(F,W,V.camera,ue,this.type)}V.isPointLightShadow!==!0&&this.type===Gi&&I(V,W),V.needsUpdate=!1}v=this.type,y.needsUpdate=!1,s.setRenderTarget(R,b,z)};function I(k,F){const W=e.update(T);x.defines.VSM_SAMPLES!==k.blurSamples&&(x.defines.VSM_SAMPLES=k.blurSamples,S.defines.VSM_SAMPLES=k.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new rs(a.x,a.y)),x.uniforms.shadow_pass.value=k.map.texture,x.uniforms.resolution.value=k.mapSize,x.uniforms.radius.value=k.radius,s.setRenderTarget(k.mapPass),s.clear(),s.renderBufferDirect(F,null,W,x,T,null),S.uniforms.shadow_pass.value=k.mapPass.texture,S.uniforms.resolution.value=k.mapSize,S.uniforms.radius.value=k.radius,s.setRenderTarget(k.map),s.clear(),s.renderBufferDirect(F,null,W,S,T,null)}function D(k,F,W,R){let b=null;const z=W.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(z!==void 0)b=z;else if(b=W.isPointLight===!0?h:d,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const ie=b.uuid,Z=F.uuid;let le=p[ie];le===void 0&&(le={},p[ie]=le);let de=le[Z];de===void 0&&(de=b.clone(),le[Z]=de,F.addEventListener("dispose",j)),b=de}if(b.visible=F.visible,b.wireframe=F.wireframe,R===Gi?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:_[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,W.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const ie=s.properties.get(b);ie.light=W}return b}function P(k,F,W,R,b){if(k.visible===!1)return;if(k.layers.test(F.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&b===Gi)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,k.matrixWorld);const Z=e.update(k),le=k.material;if(Array.isArray(le)){const de=Z.groups;for(let ae=0,ue=de.length;ae<ue;ae++){const V=de[ae],ce=le[V.materialIndex];if(ce&&ce.visible){const oe=D(k,ce,R,b);k.onBeforeShadow(s,k,F,W,Z,oe,V),s.renderBufferDirect(W,null,Z,oe,k,V),k.onAfterShadow(s,k,F,W,Z,oe,V)}}}else if(le.visible){const de=D(k,le,R,b);k.onBeforeShadow(s,k,F,W,Z,de,null),s.renderBufferDirect(W,null,Z,de,k,null),k.onAfterShadow(s,k,F,W,Z,de,null)}}const ie=k.children;for(let Z=0,le=ie.length;Z<le;Z++)P(ie[Z],F,W,R,b)}function j(k){k.target.removeEventListener("dispose",j);for(const W in p){const R=p[W],b=k.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}const n1={[pd]:md,[gd]:xd,[vd]:yd,[Qs]:_d,[md]:pd,[xd]:gd,[yd]:vd,[_d]:Qs};function i1(s,e){function t(){let X=!1;const Ce=new Yt;let se=null;const pe=new Yt(0,0,0,0);return{setMask:function(Ne){se!==Ne&&!X&&(s.colorMask(Ne,Ne,Ne,Ne),se=Ne)},setLocked:function(Ne){X=Ne},setClear:function(Ne,Pe,st,Ut,Jt){Jt===!0&&(Ne*=Ut,Pe*=Ut,st*=Ut),Ce.set(Ne,Pe,st,Ut),pe.equals(Ce)===!1&&(s.clearColor(Ne,Pe,st,Ut),pe.copy(Ce))},reset:function(){X=!1,se=null,pe.set(-1,0,0,0)}}}function r(){let X=!1,Ce=!1,se=null,pe=null,Ne=null;return{setReversed:function(Pe){if(Ce!==Pe){const st=e.get("EXT_clip_control");Ce?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);const Ut=Ne;Ne=null,this.setClear(Ut)}Ce=Pe},getReversed:function(){return Ce},setTest:function(Pe){Pe?xe(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(Pe){se!==Pe&&!X&&(s.depthMask(Pe),se=Pe)},setFunc:function(Pe){if(Ce&&(Pe=n1[Pe]),pe!==Pe){switch(Pe){case pd:s.depthFunc(s.NEVER);break;case md:s.depthFunc(s.ALWAYS);break;case gd:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case vd:s.depthFunc(s.EQUAL);break;case _d:s.depthFunc(s.GEQUAL);break;case xd:s.depthFunc(s.GREATER);break;case yd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Pe}},setLocked:function(Pe){X=Pe},setClear:function(Pe){Ne!==Pe&&(Ce&&(Pe=1-Pe),s.clearDepth(Pe),Ne=Pe)},reset:function(){X=!1,se=null,pe=null,Ne=null,Ce=!1}}}function a(){let X=!1,Ce=null,se=null,pe=null,Ne=null,Pe=null,st=null,Ut=null,Jt=null;return{setTest:function(xt){X||(xt?xe(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(xt){Ce!==xt&&!X&&(s.stencilMask(xt),Ce=xt)},setFunc:function(xt,Pn,Mn){(se!==xt||pe!==Pn||Ne!==Mn)&&(s.stencilFunc(xt,Pn,Mn),se=xt,pe=Pn,Ne=Mn)},setOp:function(xt,Pn,Mn){(Pe!==xt||st!==Pn||Ut!==Mn)&&(s.stencilOp(xt,Pn,Mn),Pe=xt,st=Pn,Ut=Mn)},setLocked:function(xt){X=xt},setClear:function(xt){Jt!==xt&&(s.clearStencil(xt),Jt=xt)},reset:function(){X=!1,Ce=null,se=null,pe=null,Ne=null,Pe=null,st=null,Ut=null,Jt=null}}}const l=new t,u=new r,d=new a,h=new WeakMap,p=new WeakMap;let g={},_={},x=new WeakMap,S=[],E=null,T=!1,y=null,v=null,I=null,D=null,P=null,j=null,k=null,F=new et(0,0,0),W=0,R=!1,b=null,z=null,ie=null,Z=null,le=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,ue=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(V)[1]),ae=ue>=1):V.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ae=ue>=2);let ce=null,oe={};const U=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),Ie=new Yt().fromArray(U),J=new Yt().fromArray(re);function fe(X,Ce,se,pe){const Ne=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(X,Pe),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let st=0;st<se;st++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(Ce+st,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return Pe}const Ee={};Ee[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),xe(s.DEPTH_TEST),u.setFunc(Qs),ht(!1),ut(Jp),xe(s.CULL_FACE),B(Er);function xe(X){g[X]!==!0&&(s.enable(X),g[X]=!0)}function Te(X){g[X]!==!1&&(s.disable(X),g[X]=!1)}function Ue(X,Ce){return _[X]!==Ce?(s.bindFramebuffer(X,Ce),_[X]=Ce,X===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Ce),X===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Qe(X,Ce){let se=S,pe=!1;if(X){se=x.get(Ce),se===void 0&&(se=[],x.set(Ce,se));const Ne=X.textures;if(se.length!==Ne.length||se[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,st=Ne.length;Pe<st;Pe++)se[Pe]=s.COLOR_ATTACHMENT0+Pe;se.length=Ne.length,pe=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,pe=!0);pe&&s.drawBuffers(se)}function Rt(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const gt={[Qr]:s.FUNC_ADD,[qv]:s.FUNC_SUBTRACT,[$v]:s.FUNC_REVERSE_SUBTRACT};gt[Kv]=s.MIN,gt[Zv]=s.MAX;const Dt={[Qv]:s.ZERO,[Jv]:s.ONE,[e_]:s.SRC_COLOR,[fd]:s.SRC_ALPHA,[o_]:s.SRC_ALPHA_SATURATE,[r_]:s.DST_COLOR,[n_]:s.DST_ALPHA,[t_]:s.ONE_MINUS_SRC_COLOR,[hd]:s.ONE_MINUS_SRC_ALPHA,[s_]:s.ONE_MINUS_DST_COLOR,[i_]:s.ONE_MINUS_DST_ALPHA,[a_]:s.CONSTANT_COLOR,[l_]:s.ONE_MINUS_CONSTANT_COLOR,[c_]:s.CONSTANT_ALPHA,[u_]:s.ONE_MINUS_CONSTANT_ALPHA};function B(X,Ce,se,pe,Ne,Pe,st,Ut,Jt,xt){if(X===Er){T===!0&&(Te(s.BLEND),T=!1);return}if(T===!1&&(xe(s.BLEND),T=!0),X!==Yv){if(X!==y||xt!==R){if((v!==Qr||P!==Qr)&&(s.blendEquation(s.FUNC_ADD),v=Qr,P=Qr),xt)switch(X){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case em:s.blendFunc(s.ONE,s.ONE);break;case tm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case em:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}I=null,D=null,j=null,k=null,F.set(0,0,0),W=0,y=X,R=xt}return}Ne=Ne||Ce,Pe=Pe||se,st=st||pe,(Ce!==v||Ne!==P)&&(s.blendEquationSeparate(gt[Ce],gt[Ne]),v=Ce,P=Ne),(se!==I||pe!==D||Pe!==j||st!==k)&&(s.blendFuncSeparate(Dt[se],Dt[pe],Dt[Pe],Dt[st]),I=se,D=pe,j=Pe,k=st),(Ut.equals(F)===!1||Jt!==W)&&(s.blendColor(Ut.r,Ut.g,Ut.b,Jt),F.copy(Ut),W=Jt),y=X,R=!1}function Sn(X,Ce){X.side===Ei?Te(s.CULL_FACE):xe(s.CULL_FACE);let se=X.side===kn;Ce&&(se=!se),ht(se),X.blending===$s&&X.transparent===!1?B(Er):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),l.setMask(X.colorWrite);const pe=X.stencilWrite;d.setTest(pe),pe&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),bt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(X){b!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),b=X)}function ut(X){X!==Wv?(xe(s.CULL_FACE),X!==z&&(X===Jp?s.cullFace(s.BACK):X===jv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),z=X}function Ye(X){X!==ie&&(ae&&s.lineWidth(X),ie=X)}function bt(X,Ce,se){X?(xe(s.POLYGON_OFFSET_FILL),(Z!==Ce||le!==se)&&(s.polygonOffset(Ce,se),Z=Ce,le=se)):Te(s.POLYGON_OFFSET_FILL)}function je(X){X?xe(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function N(X){X===void 0&&(X=s.TEXTURE0+de-1),ce!==X&&(s.activeTexture(X),ce=X)}function A(X,Ce,se){se===void 0&&(ce===null?se=s.TEXTURE0+de-1:se=ce);let pe=oe[se];pe===void 0&&(pe={type:void 0,texture:void 0},oe[se]=pe),(pe.type!==X||pe.texture!==Ce)&&(ce!==se&&(s.activeTexture(se),ce=se),s.bindTexture(X,Ce||Ee[X]),pe.type=X,pe.texture=Ce)}function Q(){const X=oe[ce];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function He(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $e(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(X){Ie.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Ie.copy(X))}function Be(X){J.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function dt(X,Ce){let se=p.get(Ce);se===void 0&&(se=new WeakMap,p.set(Ce,se));let pe=se.get(X);pe===void 0&&(pe=s.getUniformBlockIndex(Ce,X.name),se.set(X,pe))}function rt(X,Ce){const pe=p.get(Ce).get(X);h.get(Ce)!==pe&&(s.uniformBlockBinding(Ce,pe,X.__bindingPointIndex),h.set(Ce,pe))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ce=null,oe={},_={},x=new WeakMap,S=[],E=null,T=!1,y=null,v=null,I=null,D=null,P=null,j=null,k=null,F=new et(0,0,0),W=0,R=!1,b=null,z=null,ie=null,Z=null,le=null,Ie.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:xe,disable:Te,bindFramebuffer:Ue,drawBuffers:Qe,useProgram:Rt,setBlending:B,setMaterial:Sn,setFlipSided:ht,setCullFace:ut,setLineWidth:Ye,setPolygonOffset:bt,setScissorTest:je,activeTexture:N,bindTexture:A,unbindTexture:Q,compressedTexImage2D:me,compressedTexImage3D:ve,texImage2D:ze,texImage3D:$e,updateUBOMapping:dt,uniformBlockBinding:rt,texStorage2D:ct,texStorage3D:Me,texSubImage2D:he,texSubImage3D:He,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Fe,scissor:Je,viewport:Be,reset:At}}function r1(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new St,g=new WeakMap;let _;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,A){return S?new OffscreenCanvas(N,A):Wl("canvas")}function T(N,A,Q){let me=1;const ve=je(N);if((ve.width>Q||ve.height>Q)&&(me=Q/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const he=Math.floor(me*ve.width),He=Math.floor(me*ve.height);_===void 0&&(_=E(he,He));const Ae=A?E(he,He):_;return Ae.width=he,Ae.height=He,Ae.getContext("2d").drawImage(N,0,0,he,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+he+"x"+He+")."),Ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),N;return N}function y(N){return N.generateMipmaps}function v(N){s.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(N,A,Q,me,ve=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let he=A;if(A===s.RED&&(Q===s.FLOAT&&(he=s.R32F),Q===s.HALF_FLOAT&&(he=s.R16F),Q===s.UNSIGNED_BYTE&&(he=s.R8)),A===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.R8UI),Q===s.UNSIGNED_SHORT&&(he=s.R16UI),Q===s.UNSIGNED_INT&&(he=s.R32UI),Q===s.BYTE&&(he=s.R8I),Q===s.SHORT&&(he=s.R16I),Q===s.INT&&(he=s.R32I)),A===s.RG&&(Q===s.FLOAT&&(he=s.RG32F),Q===s.HALF_FLOAT&&(he=s.RG16F),Q===s.UNSIGNED_BYTE&&(he=s.RG8)),A===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RG8UI),Q===s.UNSIGNED_SHORT&&(he=s.RG16UI),Q===s.UNSIGNED_INT&&(he=s.RG32UI),Q===s.BYTE&&(he=s.RG8I),Q===s.SHORT&&(he=s.RG16I),Q===s.INT&&(he=s.RG32I)),A===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(he=s.RGB16UI),Q===s.UNSIGNED_INT&&(he=s.RGB32UI),Q===s.BYTE&&(he=s.RGB8I),Q===s.SHORT&&(he=s.RGB16I),Q===s.INT&&(he=s.RGB32I)),A===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),Q===s.UNSIGNED_INT&&(he=s.RGBA32UI),Q===s.BYTE&&(he=s.RGBA8I),Q===s.SHORT&&(he=s.RGBA16I),Q===s.INT&&(he=s.RGBA32I)),A===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),A===s.RGBA){const He=ve?Gl:Tt.getTransfer(me);Q===s.FLOAT&&(he=s.RGBA32F),Q===s.HALF_FLOAT&&(he=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(he=He===Nt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function P(N,A){let Q;return N?A===null||A===is||A===to?Q=s.DEPTH24_STENCIL8:A===Hi?Q=s.DEPTH32F_STENCIL8:A===Qo&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===is||A===to?Q=s.DEPTH_COMPONENT24:A===Hi?Q=s.DEPTH_COMPONENT32F:A===Qo&&(Q=s.DEPTH_COMPONENT16),Q}function j(N,A){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==gi&&N.minFilter!==wi?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function k(N){const A=N.target;A.removeEventListener("dispose",k),W(A),A.isVideoTexture&&g.delete(A)}function F(N){const A=N.target;A.removeEventListener("dispose",F),b(A)}function W(N){const A=r.get(N);if(A.__webglInit===void 0)return;const Q=N.source,me=x.get(Q);if(me){const ve=me[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&R(N),Object.keys(me).length===0&&x.delete(Q)}r.remove(N)}function R(N){const A=r.get(N);s.deleteTexture(A.__webglTexture);const Q=N.source,me=x.get(Q);delete me[A.__cacheKey],u.memory.textures--}function b(N){const A=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let ve=0;ve<A.__webglFramebuffer[me].length;ve++)s.deleteFramebuffer(A.__webglFramebuffer[me][ve]);else s.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)s.deleteFramebuffer(A.__webglFramebuffer[me]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Q=N.textures;for(let me=0,ve=Q.length;me<ve;me++){const he=r.get(Q[me]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),u.memory.textures--),r.remove(Q[me])}r.remove(N)}let z=0;function ie(){z=0}function Z(){const N=z;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),z+=1,N}function le(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function de(N,A){const Q=r.get(N);if(N.isVideoTexture&&Ye(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const me=N.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,N,A);return}}t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+A)}function ae(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){J(Q,N,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+A)}function ue(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){J(Q,N,A);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+A)}function V(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){fe(Q,N,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+A)}const ce={[Ed]:s.REPEAT,[es]:s.CLAMP_TO_EDGE,[wd]:s.MIRRORED_REPEAT},oe={[gi]:s.NEAREST,[x_]:s.NEAREST_MIPMAP_NEAREST,[fl]:s.NEAREST_MIPMAP_LINEAR,[wi]:s.LINEAR,[Uu]:s.LINEAR_MIPMAP_NEAREST,[ts]:s.LINEAR_MIPMAP_LINEAR},U={[E_]:s.NEVER,[R_]:s.ALWAYS,[w_]:s.LESS,[S0]:s.LEQUAL,[T_]:s.EQUAL,[b_]:s.GEQUAL,[A_]:s.GREATER,[C_]:s.NOTEQUAL};function re(N,A){if(A.type===Hi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===wi||A.magFilter===Uu||A.magFilter===fl||A.magFilter===ts||A.minFilter===wi||A.minFilter===Uu||A.minFilter===fl||A.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ce[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ce[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ce[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,oe[A.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,oe[A.minFilter]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,U[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===gi||A.minFilter!==fl&&A.minFilter!==ts||A.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ie(N,A){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",k));const me=A.source;let ve=x.get(me);ve===void 0&&(ve={},x.set(me,ve));const he=le(A);if(he!==N.__cacheKey){ve[he]===void 0&&(ve[he]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),ve[he].usedTimes++;const He=ve[N.__cacheKey];He!==void 0&&(ve[N.__cacheKey].usedTimes--,He.usedTimes===0&&R(A)),N.__cacheKey=he,N.__webglTexture=ve[he].texture}return Q}function J(N,A,Q){let me=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=s.TEXTURE_3D);const ve=Ie(N,A),he=A.source;t.bindTexture(me,N.__webglTexture,s.TEXTURE0+Q);const He=r.get(he);if(he.version!==He.__version||ve===!0){t.activeTexture(s.TEXTURE0+Q);const Ae=Tt.getPrimaries(Tt.workingColorSpace),Fe=A.colorSpace===Mr?null:Tt.getPrimaries(A.colorSpace),ct=A.colorSpace===Mr||Ae===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Me=T(A.image,!1,a.maxTextureSize);Me=bt(A,Me);const ze=l.convert(A.format,A.colorSpace),$e=l.convert(A.type);let Je=D(A.internalFormat,ze,$e,A.colorSpace,A.isVideoTexture);re(me,A);let Be;const dt=A.mipmaps,rt=A.isVideoTexture!==!0,At=He.__version===void 0||ve===!0,X=he.dataReady,Ce=j(A,Me);if(A.isDepthTexture)Je=P(A.format===no,A.type),At&&(rt?t.texStorage2D(s.TEXTURE_2D,1,Je,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,Je,Me.width,Me.height,0,ze,$e,null));else if(A.isDataTexture)if(dt.length>0){rt&&At&&t.texStorage2D(s.TEXTURE_2D,Ce,Je,dt[0].width,dt[0].height);for(let se=0,pe=dt.length;se<pe;se++)Be=dt[se],rt?X&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Be.width,Be.height,ze,$e,Be.data):t.texImage2D(s.TEXTURE_2D,se,Je,Be.width,Be.height,0,ze,$e,Be.data);A.generateMipmaps=!1}else rt?(At&&t.texStorage2D(s.TEXTURE_2D,Ce,Je,Me.width,Me.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,ze,$e,Me.data)):t.texImage2D(s.TEXTURE_2D,0,Je,Me.width,Me.height,0,ze,$e,Me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){rt&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Je,dt[0].width,dt[0].height,Me.depth);for(let se=0,pe=dt.length;se<pe;se++)if(Be=dt[se],A.format!==pi)if(ze!==null)if(rt){if(X)if(A.layerUpdates.size>0){const Ne=Nm(Be.width,Be.height,A.format,A.type);for(const Pe of A.layerUpdates){const st=Be.data.subarray(Pe*Ne/Be.data.BYTES_PER_ELEMENT,(Pe+1)*Ne/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,Pe,Be.width,Be.height,1,ze,st)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Be.width,Be.height,Me.depth,ze,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,Je,Be.width,Be.height,Me.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Be.width,Be.height,Me.depth,ze,$e,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,Je,Be.width,Be.height,Me.depth,0,ze,$e,Be.data)}else{rt&&At&&t.texStorage2D(s.TEXTURE_2D,Ce,Je,dt[0].width,dt[0].height);for(let se=0,pe=dt.length;se<pe;se++)Be=dt[se],A.format!==pi?ze!==null?rt?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,Be.width,Be.height,ze,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,se,Je,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?X&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Be.width,Be.height,ze,$e,Be.data):t.texImage2D(s.TEXTURE_2D,se,Je,Be.width,Be.height,0,ze,$e,Be.data)}else if(A.isDataArrayTexture)if(rt){if(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Je,Me.width,Me.height,Me.depth),X)if(A.layerUpdates.size>0){const se=Nm(Me.width,Me.height,A.format,A.type);for(const pe of A.layerUpdates){const Ne=Me.data.subarray(pe*se/Me.data.BYTES_PER_ELEMENT,(pe+1)*se/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Me.width,Me.height,1,ze,$e,Ne)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ze,$e,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Je,Me.width,Me.height,Me.depth,0,ze,$e,Me.data);else if(A.isData3DTexture)rt?(At&&t.texStorage3D(s.TEXTURE_3D,Ce,Je,Me.width,Me.height,Me.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ze,$e,Me.data)):t.texImage3D(s.TEXTURE_3D,0,Je,Me.width,Me.height,Me.depth,0,ze,$e,Me.data);else if(A.isFramebufferTexture){if(At)if(rt)t.texStorage2D(s.TEXTURE_2D,Ce,Je,Me.width,Me.height);else{let se=Me.width,pe=Me.height;for(let Ne=0;Ne<Ce;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,Je,se,pe,0,ze,$e,null),se>>=1,pe>>=1}}else if(dt.length>0){if(rt&&At){const se=je(dt[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Je,se.width,se.height)}for(let se=0,pe=dt.length;se<pe;se++)Be=dt[se],rt?X&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ze,$e,Be):t.texImage2D(s.TEXTURE_2D,se,Je,ze,$e,Be);A.generateMipmaps=!1}else if(rt){if(At){const se=je(Me);t.texStorage2D(s.TEXTURE_2D,Ce,Je,se.width,se.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ze,$e,Me)}else t.texImage2D(s.TEXTURE_2D,0,Je,ze,$e,Me);y(A)&&v(me),He.__version=he.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function fe(N,A,Q){if(A.image.length!==6)return;const me=Ie(N,A),ve=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Q);const he=r.get(ve);if(ve.version!==he.__version||me===!0){t.activeTexture(s.TEXTURE0+Q);const He=Tt.getPrimaries(Tt.workingColorSpace),Ae=A.colorSpace===Mr?null:Tt.getPrimaries(A.colorSpace),Fe=A.colorSpace===Mr||He===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ct=A.isCompressedTexture||A.image[0].isCompressedTexture,Me=A.image[0]&&A.image[0].isDataTexture,ze=[];for(let pe=0;pe<6;pe++)!ct&&!Me?ze[pe]=T(A.image[pe],!0,a.maxCubemapSize):ze[pe]=Me?A.image[pe].image:A.image[pe],ze[pe]=bt(A,ze[pe]);const $e=ze[0],Je=l.convert(A.format,A.colorSpace),Be=l.convert(A.type),dt=D(A.internalFormat,Je,Be,A.colorSpace),rt=A.isVideoTexture!==!0,At=he.__version===void 0||me===!0,X=ve.dataReady;let Ce=j(A,$e);re(s.TEXTURE_CUBE_MAP,A);let se;if(ct){rt&&At&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,$e.width,$e.height);for(let pe=0;pe<6;pe++){se=ze[pe].mipmaps;for(let Ne=0;Ne<se.length;Ne++){const Pe=se[Ne];A.format!==pi?Je!==null?rt?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,Pe.width,Pe.height,Je,Pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,dt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,0,0,Pe.width,Pe.height,Je,Be,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne,dt,Pe.width,Pe.height,0,Je,Be,Pe.data)}}}else{if(se=A.mipmaps,rt&&At){se.length>0&&Ce++;const pe=je(ze[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,dt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){rt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ze[pe].width,ze[pe].height,Je,Be,ze[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,ze[pe].width,ze[pe].height,0,Je,Be,ze[pe].data);for(let Ne=0;Ne<se.length;Ne++){const st=se[Ne].image[pe].image;rt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,st.width,st.height,Je,Be,st.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,dt,st.width,st.height,0,Je,Be,st.data)}}else{rt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Je,Be,ze[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,Je,Be,ze[pe]);for(let Ne=0;Ne<se.length;Ne++){const Pe=se[Ne];rt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,0,0,Je,Be,Pe.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne+1,dt,Je,Be,Pe.image[pe])}}}y(A)&&v(s.TEXTURE_CUBE_MAP),he.__version=ve.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Ee(N,A,Q,me,ve,he){const He=l.convert(Q.format,Q.colorSpace),Ae=l.convert(Q.type),Fe=D(Q.internalFormat,He,Ae,Q.colorSpace),ct=r.get(A),Me=r.get(Q);if(Me.__renderTarget=A,!ct.__hasExternalTextures){const ze=Math.max(1,A.width>>he),$e=Math.max(1,A.height>>he);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,he,Fe,ze,$e,A.depth,0,He,Ae,null):t.texImage2D(ve,he,Fe,ze,$e,0,He,Ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),ut(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ve,Me.__webglTexture,0,ht(A)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,ve,Me.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(N,A,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const me=A.depthTexture,ve=me&&me.isDepthTexture?me.type:null,he=P(A.stencilBuffer,ve),He=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=ht(A);ut(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,he,A.width,A.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,he,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,he,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,N)}else{const me=A.textures;for(let ve=0;ve<me.length;ve++){const he=me[ve],He=l.convert(he.format,he.colorSpace),Ae=l.convert(he.type),Fe=D(he.internalFormat,He,Ae,he.colorSpace),ct=ht(A);Q&&ut(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Fe,A.width,A.height):ut(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(A.depthTexture);me.__renderTarget=A,(!me.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),de(A.depthTexture,0);const ve=me.__webglTexture,he=ht(A);if(A.depthTexture.format===Ks)ut(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(A.depthTexture.format===no)ut(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Ue(N){const A=r.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const me=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=me}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Te(A.__webglFramebuffer,N)}else if(Q){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=s.createRenderbuffer(),xe(A.__webglDepthbuffer[me],N,!1);else{const ve=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,he)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),xe(A.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(N,A,Q){const me=r.get(N);A!==void 0&&Ee(me.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Ue(N)}function Rt(N){const A=N.texture,Q=r.get(N),me=r.get(A);N.addEventListener("dispose",F);const ve=N.textures,he=N.isWebGLCubeRenderTarget===!0,He=ve.length>1;if(He||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=A.version,u.memory.textures++),he){Q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[Ae]=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)Q.__webglFramebuffer[Ae][Fe]=s.createFramebuffer()}else Q.__webglFramebuffer[Ae]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ae=0;Ae<A.mipmaps.length;Ae++)Q.__webglFramebuffer[Ae]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(He)for(let Ae=0,Fe=ve.length;Ae<Fe;Ae++){const ct=r.get(ve[Ae]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),u.memory.textures++)}if(N.samples>0&&ut(N)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ve.length;Ae++){const Fe=ve[Ae];Q.__webglColorRenderbuffer[Ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ae]);const ct=l.convert(Fe.format,Fe.colorSpace),Me=l.convert(Fe.type),ze=D(Fe.internalFormat,ct,Me,Fe.colorSpace,N.isXRRenderTarget===!0),$e=ht(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,ze,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),re(s.TEXTURE_CUBE_MAP,A);for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)Ee(Q.__webglFramebuffer[Ae][Fe],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe);else Ee(Q.__webglFramebuffer[Ae],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);y(A)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ae=0,Fe=ve.length;Ae<Fe;Ae++){const ct=ve[Ae],Me=r.get(ct);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),re(s.TEXTURE_2D,ct),Ee(Q.__webglFramebuffer,N,ct,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,0),y(ct)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let Ae=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ae=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),re(Ae,A),A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)Ee(Q.__webglFramebuffer[Fe],N,A,s.COLOR_ATTACHMENT0,Ae,Fe);else Ee(Q.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,Ae,0);y(A)&&v(Ae),t.unbindTexture()}N.depthBuffer&&Ue(N)}function gt(N){const A=N.textures;for(let Q=0,me=A.length;Q<me;Q++){const ve=A[Q];if(y(ve)){const he=I(N),He=r.get(ve).__webglTexture;t.bindTexture(he,He),v(he),t.unbindTexture()}}}const Dt=[],B=[];function Sn(N){if(N.samples>0){if(ut(N)===!1){const A=N.textures,Q=N.width,me=N.height;let ve=s.COLOR_BUFFER_BIT;const he=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=r.get(N),Ae=A.length>1;if(Ae)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[Fe]);const ct=r.get(A[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,Q,me,0,0,Q,me,ve,s.NEAREST),h===!0&&(Dt.length=0,B.length=0,Dt.push(s.COLOR_ATTACHMENT0+Fe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Dt.push(he),B.push(he),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ae)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,He.__webglColorRenderbuffer[Fe]);const ct=r.get(A[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,ct,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ht(N){return Math.min(a.maxSamples,N.samples)}function ut(N){const A=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ye(N){const A=u.render.frame;g.get(N)!==A&&(g.set(N,A),N.update())}function bt(N,A){const Q=N.colorSpace,me=N.format,ve=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==io&&Q!==Mr&&(Tt.getTransfer(Q)===Nt?(me!==pi||ve!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(p.width=N.naturalWidth||N.width,p.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(p.width=N.displayWidth,p.height=N.displayHeight):(p.width=N.width,p.height=N.height),p}this.allocateTextureUnit=Z,this.resetTextureUnits=ie,this.setTexture2D=de,this.setTexture2DArray=ae,this.setTexture3D=ue,this.setTextureCube=V,this.rebindTextures=Qe,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ut}function s1(s,e){function t(r,a=Mr){let l;const u=Tt.getTransfer(a);if(r===Xi)return s.UNSIGNED_BYTE;if(r===tf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===nf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===f0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===u0)return s.BYTE;if(r===d0)return s.SHORT;if(r===Qo)return s.UNSIGNED_SHORT;if(r===ef)return s.INT;if(r===is)return s.UNSIGNED_INT;if(r===Hi)return s.FLOAT;if(r===ta)return s.HALF_FLOAT;if(r===h0)return s.ALPHA;if(r===p0)return s.RGB;if(r===pi)return s.RGBA;if(r===m0)return s.LUMINANCE;if(r===g0)return s.LUMINANCE_ALPHA;if(r===Ks)return s.DEPTH_COMPONENT;if(r===no)return s.DEPTH_STENCIL;if(r===v0)return s.RED;if(r===rf)return s.RED_INTEGER;if(r===_0)return s.RG;if(r===sf)return s.RG_INTEGER;if(r===of)return s.RGBA_INTEGER;if(r===Ul||r===Fl||r===kl||r===Ol)if(u===Nt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Ul)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ol)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Ul)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===kl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ol)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Td||r===Ad||r===Cd||r===bd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Td)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ad)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rd||r===Pd||r===Nd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Rd||r===Pd)return u===Nt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Nd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ld||r===Dd||r===Id||r===Ud||r===Fd||r===kd||r===Od||r===zd||r===Bd||r===Vd||r===Gd||r===Hd||r===Wd||r===jd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Ld)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Id)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ud)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Od)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Vd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Hd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===jd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===zl||r===Xd||r===Yd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===zl)return u===Nt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===x0||r===qd||r===$d||r===Kd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===zl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===qd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$d)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===to?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const o1={type:"move"};class ud{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const T of e.hand.values()){const y=t.getJointPose(T,r),v=this._getHandJoint(p,T);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=g.position.distanceTo(_.position),S=.02,E=.005;p.inputState.pinching&&x>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(o1)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new mi;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`;class c1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new On,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Ar({vertexShader:a1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new os(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u1 extends so{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",h=1,p=null,g=null,_=null,x=null,S=null,E=null;const T=new c1,y=t.getContextAttributes();let v=null,I=null;const D=[],P=[],j=new St;let k=null;const F=new ni;F.viewport=new Yt;const W=new ni;W.viewport=new Yt;const R=[F,W],b=new Px;let z=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=D[J];return fe===void 0&&(fe=new ud,D[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=D[J];return fe===void 0&&(fe=new ud,D[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=D[J];return fe===void 0&&(fe=new ud,D[J]=fe),fe.getHandSpace()};function Z(J){const fe=P.indexOf(J.inputSource);if(fe===-1)return;const Ee=D[fe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,p||u),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function le(){a.removeEventListener("select",Z),a.removeEventListener("selectstart",Z),a.removeEventListener("selectend",Z),a.removeEventListener("squeeze",Z),a.removeEventListener("squeezestart",Z),a.removeEventListener("squeezeend",Z),a.removeEventListener("end",le),a.removeEventListener("inputsourceschange",de);for(let J=0;J<D.length;J++){const fe=P[J];fe!==null&&(P[J]=null,D[J].disconnect(fe))}z=null,ie=null,T.reset(),e.setRenderTarget(v),S=null,x=null,_=null,a=null,I=null,Ie.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize(j.width,j.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(J){if(a=J,a!==null){if(v=e.getRenderTarget(),a.addEventListener("select",Z),a.addEventListener("selectstart",Z),a.addEventListener("selectend",Z),a.addEventListener("squeeze",Z),a.addEventListener("squeezestart",Z),a.addEventListener("squeezeend",Z),a.addEventListener("end",le),a.addEventListener("inputsourceschange",de),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(j),a.renderState.layers===void 0){const fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,fe),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new rs(S.framebufferWidth,S.framebufferHeight,{format:pi,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let fe=null,Ee=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=y.stencil?no:Ks,Ee=y.stencil?to:is);const Te={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};_=new XRWebGLBinding(a,t),x=_.createProjectionLayer(Te),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),I=new rs(x.textureWidth,x.textureHeight,{format:pi,type:Xi,depthTexture:new I0(x.textureWidth,x.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await a.requestReferenceSpace(d),Ie.setContext(a),Ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function de(J){for(let fe=0;fe<J.removed.length;fe++){const Ee=J.removed[fe],xe=P.indexOf(Ee);xe>=0&&(P[xe]=null,D[xe].disconnect(Ee))}for(let fe=0;fe<J.added.length;fe++){const Ee=J.added[fe];let xe=P.indexOf(Ee);if(xe===-1){for(let Ue=0;Ue<D.length;Ue++)if(Ue>=P.length){P.push(Ee),xe=Ue;break}else if(P[Ue]===null){P[Ue]=Ee,xe=Ue;break}if(xe===-1)break}const Te=D[xe];Te&&Te.connect(Ee)}}const ae=new q,ue=new q;function V(J,fe,Ee){ae.setFromMatrixPosition(fe.matrixWorld),ue.setFromMatrixPosition(Ee.matrixWorld);const xe=ae.distanceTo(ue),Te=fe.projectionMatrix.elements,Ue=Ee.projectionMatrix.elements,Qe=Te[14]/(Te[10]-1),Rt=Te[14]/(Te[10]+1),gt=(Te[9]+1)/Te[5],Dt=(Te[9]-1)/Te[5],B=(Te[8]-1)/Te[0],Sn=(Ue[8]+1)/Ue[0],ht=Qe*B,ut=Qe*Sn,Ye=xe/(-B+Sn),bt=Ye*-B;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(bt),J.translateZ(Ye),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const je=Qe+Ye,N=Rt+Ye,A=ht-bt,Q=ut+(xe-bt),me=gt*Rt/N*je,ve=Dt*Rt/N*je;J.projectionMatrix.makePerspective(A,Q,me,ve,je,N),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ce(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(a===null)return;let fe=J.near,Ee=J.far;T.texture!==null&&(T.depthNear>0&&(fe=T.depthNear),T.depthFar>0&&(Ee=T.depthFar)),b.near=W.near=F.near=fe,b.far=W.far=F.far=Ee,(z!==b.near||ie!==b.far)&&(a.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,ie=b.far),F.layers.mask=J.layers.mask|2,W.layers.mask=J.layers.mask|4,b.layers.mask=F.layers.mask|W.layers.mask;const xe=J.parent,Te=b.cameras;ce(b,xe);for(let Ue=0;Ue<Te.length;Ue++)ce(Te[Ue],xe);Te.length===2?V(b,F,W):b.projectionMatrix.copy(F.projectionMatrix),oe(J,b,xe)};function oe(J,fe,Ee){Ee===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Jo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(x===null&&S===null))return h},this.setFoveation=function(J){h=J,x!==null&&(x.fixedFoveation=J),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=J)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(b)};let U=null;function re(J,fe){if(g=fe.getViewerPose(p||u),E=fe,g!==null){const Ee=g.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let xe=!1;Ee.length!==b.cameras.length&&(b.cameras.length=0,xe=!0);for(let Ue=0;Ue<Ee.length;Ue++){const Qe=Ee[Ue];let Rt=null;if(S!==null)Rt=S.getViewport(Qe);else{const Dt=_.getViewSubImage(x,Qe);Rt=Dt.viewport,Ue===0&&(e.setRenderTargetTextures(I,Dt.colorTexture,x.ignoreDepthValues?void 0:Dt.depthStencilTexture),e.setRenderTarget(I))}let gt=R[Ue];gt===void 0&&(gt=new ni,gt.layers.enable(Ue),gt.viewport=new Yt,R[Ue]=gt),gt.matrix.fromArray(Qe.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Qe.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ue===0&&(b.matrix.copy(gt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xe===!0&&b.cameras.push(gt)}const Te=a.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ue=_.getDepthInformation(Ee[0]);Ue&&Ue.isValid&&Ue.texture&&T.init(e,Ue,a.renderState)}}for(let Ee=0;Ee<D.length;Ee++){const xe=P[Ee],Te=D[Ee];xe!==null&&Te!==void 0&&Te.update(xe,fe,p||u)}U&&U(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),E=null}const Ie=new k0;Ie.setAnimationLoop(re),this.setAnimationLoop=function(J){U=J},this.dispose=function(){}}}const qr=new Ai,d1=new Ht;function f1(s,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,P0(s)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function a(y,v,I,D,P){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(y,v):v.isMeshToonMaterial?(l(y,v),_(y,v)):v.isMeshPhongMaterial?(l(y,v),g(y,v)):v.isMeshStandardMaterial?(l(y,v),x(y,v),v.isMeshPhysicalMaterial&&S(y,v,P)):v.isMeshMatcapMaterial?(l(y,v),E(y,v)):v.isMeshDepthMaterial?l(y,v):v.isMeshDistanceMaterial?(l(y,v),T(y,v)):v.isMeshNormalMaterial?l(y,v):v.isLineBasicMaterial?(u(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?h(y,v,I,D):v.isSpriteMaterial?p(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===kn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===kn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const I=e.get(v),D=I.envMap,P=I.envMapRotation;D&&(y.envMap.value=D,qr.copy(P),qr.x*=-1,qr.y*=-1,qr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),y.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(qr)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function u(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,I,D){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*I,y.scale.value=D*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function g(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function _(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function x(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function S(y,v,I){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===kn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,v){v.matcap&&(y.matcap.value=v.matcap)}function T(y,v){const I=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function h1(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(I,D){const P=D.program;r.uniformBlockBinding(I,P)}function p(I,D){let P=a[I.id];P===void 0&&(E(I),P=g(I),a[I.id]=P,I.addEventListener("dispose",y));const j=D.program;r.updateUBOMapping(I,j);const k=e.render.frame;l[I.id]!==k&&(x(I),l[I.id]=k)}function g(I){const D=_();I.__bindingPointIndex=D;const P=s.createBuffer(),j=I.__size,k=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,P),s.bufferData(s.UNIFORM_BUFFER,j,k),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,P),P}function _(){for(let I=0;I<d;I++)if(u.indexOf(I)===-1)return u.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){const D=a[I.id],P=I.uniforms,j=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let k=0,F=P.length;k<F;k++){const W=Array.isArray(P[k])?P[k]:[P[k]];for(let R=0,b=W.length;R<b;R++){const z=W[R];if(S(z,k,R,j)===!0){const ie=z.__offset,Z=Array.isArray(z.value)?z.value:[z.value];let le=0;for(let de=0;de<Z.length;de++){const ae=Z[de],ue=T(ae);typeof ae=="number"||typeof ae=="boolean"?(z.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,ie+le,z.__data)):ae.isMatrix3?(z.__data[0]=ae.elements[0],z.__data[1]=ae.elements[1],z.__data[2]=ae.elements[2],z.__data[3]=0,z.__data[4]=ae.elements[3],z.__data[5]=ae.elements[4],z.__data[6]=ae.elements[5],z.__data[7]=0,z.__data[8]=ae.elements[6],z.__data[9]=ae.elements[7],z.__data[10]=ae.elements[8],z.__data[11]=0):(ae.toArray(z.__data,le),le+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ie,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(I,D,P,j){const k=I.value,F=D+"_"+P;if(j[F]===void 0)return typeof k=="number"||typeof k=="boolean"?j[F]=k:j[F]=k.clone(),!0;{const W=j[F];if(typeof k=="number"||typeof k=="boolean"){if(W!==k)return j[F]=k,!0}else if(W.equals(k)===!1)return W.copy(k),!0}return!1}function E(I){const D=I.uniforms;let P=0;const j=16;for(let F=0,W=D.length;F<W;F++){const R=Array.isArray(D[F])?D[F]:[D[F]];for(let b=0,z=R.length;b<z;b++){const ie=R[b],Z=Array.isArray(ie.value)?ie.value:[ie.value];for(let le=0,de=Z.length;le<de;le++){const ae=Z[le],ue=T(ae),V=P%j,ce=V%ue.boundary,oe=V+ce;P+=ce,oe!==0&&j-oe<ue.storage&&(P+=j-oe),ie.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=P,P+=ue.storage}}}const k=P%j;return k>0&&(P+=j-k),I.__size=P,I.__cache={},this}function T(I){const D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=48,D.storage=48):I.isMatrix4?(D.boundary=64,D.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),D}function y(I){const D=I.target;D.removeEventListener("dispose",y);const P=u.indexOf(D.__bindingPointIndex);u.splice(P,1),s.deleteBuffer(a[D.id]),delete a[D.id],delete l[D.id]}function v(){for(const I in a)s.deleteBuffer(a[I]);u=[],a={},l={}}return{bind:h,update:p,dispose:v}}class p1{constructor(e={}){const{canvas:t=Y_(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const E=new Uint32Array(4),T=new Int32Array(4);let y=null,v=null;const I=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=wr,this.toneMappingExposure=1;const P=this;let j=!1,k=0,F=0,W=null,R=-1,b=null;const z=new Yt,ie=new Yt;let Z=null;const le=new et(0);let de=0,ae=t.width,ue=t.height,V=1,ce=null,oe=null;const U=new Yt(0,0,ae,ue),re=new Yt(0,0,ae,ue);let Ie=!1;const J=new cf;let fe=!1,Ee=!1;const xe=new Ht,Te=new Ht,Ue=new q,Qe=new Yt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Dt(){return W===null?V:1}let B=r;function Sn(C,Y){return t.getContext(C,Y)}try{const C={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jd}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),B===null){const Y="webgl2";if(B=Sn(Y,C),B===null)throw Sn(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ht,ut,Ye,bt,je,N,A,Q,me,ve,he,He,Ae,Fe,ct,Me,ze,$e,Je,Be,dt,rt,At,X;function Ce(){ht=new EM(B),ht.init(),rt=new s1(B,ht),ut=new vM(B,ht,e,rt),Ye=new i1(B,ht),ut.reverseDepthBuffer&&x&&Ye.buffers.depth.setReversed(!0),bt=new AM(B),je=new WE,N=new r1(B,ht,Ye,je,ut,rt,bt),A=new xM(P),Q=new MM(P),me=new Dx(B),At=new mM(B,me),ve=new wM(B,me,bt,At),he=new bM(B,ve,me,bt),Je=new CM(B,ut,N),Me=new _M(je),He=new HE(P,A,Q,ht,ut,At,Me),Ae=new f1(P,je),Fe=new XE,ct=new QE(ht),$e=new pM(P,A,Q,Ye,he,S,h),ze=new t1(P,he,ut),X=new h1(B,bt,ut,Ye),Be=new gM(B,ht,bt),dt=new TM(B,ht,bt),bt.programs=He.programs,P.capabilities=ut,P.extensions=ht,P.properties=je,P.renderLists=Fe,P.shadowMap=ze,P.state=Ye,P.info=bt}Ce();const se=new u1(P,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(ae,ue,!1))},this.getSize=function(C){return C.set(ae,ue)},this.setSize=function(C,Y,te=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=C,ue=Y,t.width=Math.floor(C*V),t.height=Math.floor(Y*V),te===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(ae*V,ue*V).floor()},this.setDrawingBufferSize=function(C,Y,te){ae=C,ue=Y,V=te,t.width=Math.floor(C*te),t.height=Math.floor(Y*te),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(U)},this.setViewport=function(C,Y,te,ne){C.isVector4?U.set(C.x,C.y,C.z,C.w):U.set(C,Y,te,ne),Ye.viewport(z.copy(U).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(re)},this.setScissor=function(C,Y,te,ne){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,Y,te,ne),Ye.scissor(ie.copy(re).multiplyScalar(V).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(C){Ye.setScissorTest(Ie=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(C=!0,Y=!0,te=!0){let ne=0;if(C){let G=!1;if(W!==null){const Se=W.texture.format;G=Se===of||Se===sf||Se===rf}if(G){const Se=W.texture.type,be=Se===Xi||Se===is||Se===Qo||Se===to||Se===tf||Se===nf,De=$e.getClearColor(),ke=$e.getClearAlpha(),tt=De.r,nt=De.g,Xe=De.b;be?(E[0]=tt,E[1]=nt,E[2]=Xe,E[3]=ke,B.clearBufferuiv(B.COLOR,0,E)):(T[0]=tt,T[1]=nt,T[2]=Xe,T[3]=ke,B.clearBufferiv(B.COLOR,0,T))}else ne|=B.COLOR_BUFFER_BIT}Y&&(ne|=B.DEPTH_BUFFER_BIT),te&&(ne|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),$e.dispose(),Fe.dispose(),ct.dispose(),je.dispose(),A.dispose(),Q.dispose(),he.dispose(),At.dispose(),X.dispose(),He.dispose(),se.dispose(),se.removeEventListener("sessionstart",as),se.removeEventListener("sessionend",Yi),Ci.stop()};function pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const C=bt.autoReset,Y=ze.enabled,te=ze.autoUpdate,ne=ze.needsUpdate,G=ze.type;Ce(),bt.autoReset=C,ze.enabled=Y,ze.autoUpdate=te,ze.needsUpdate=ne,ze.type=G}function Pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){const Y=C.target;Y.removeEventListener("dispose",st),Ut(Y)}function Ut(C){Jt(C),je.remove(C)}function Jt(C){const Y=je.get(C).programs;Y!==void 0&&(Y.forEach(function(te){He.releaseProgram(te)}),C.isShaderMaterial&&He.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,te,ne,G,Se){Y===null&&(Y=Rt);const be=G.isMesh&&G.matrixWorld.determinant()<0,De=aa(C,Y,te,ne,G);Ye.setMaterial(ne,be);let ke=te.index,tt=1;if(ne.wireframe===!0){if(ke=ve.getWireframeAttribute(te),ke===void 0)return;tt=2}const nt=te.drawRange,Xe=te.attributes.position;let ot=nt.start*tt,Mt=(nt.start+nt.count)*tt;Se!==null&&(ot=Math.max(ot,Se.start*tt),Mt=Math.min(Mt,(Se.start+Se.count)*tt)),ke!==null?(ot=Math.max(ot,0),Mt=Math.min(Mt,ke.count)):Xe!=null&&(ot=Math.max(ot,0),Mt=Math.min(Mt,Xe.count));const Et=Mt-ot;if(Et<0||Et===1/0)return;At.setup(G,ne,De,te,ke);let Ot,_t=Be;if(ke!==null&&(Ot=me.get(ke),_t=dt,_t.setIndex(Ot)),G.isMesh)ne.wireframe===!0?(Ye.setLineWidth(ne.wireframeLinewidth*Dt()),_t.setMode(B.LINES)):_t.setMode(B.TRIANGLES);else if(G.isLine){let qe=ne.linewidth;qe===void 0&&(qe=1),Ye.setLineWidth(qe*Dt()),G.isLineSegments?_t.setMode(B.LINES):G.isLineLoop?_t.setMode(B.LINE_LOOP):_t.setMode(B.LINE_STRIP)}else G.isPoints?_t.setMode(B.POINTS):G.isSprite&&_t.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)_t.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))_t.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const qe=G._multiDrawStarts,jt=G._multiDrawCounts,vt=G._multiDrawCount,cn=ke?me.get(ke).bytesPerElement:1,ii=je.get(ne).currentProgram.getUniforms();for(let En=0;En<vt;En++)ii.setValue(B,"_gl_DrawID",En),_t.render(qe[En]/cn,jt[En])}else if(G.isInstancedMesh)_t.renderInstances(ot,Et,G.count);else if(te.isInstancedBufferGeometry){const qe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,jt=Math.min(te.instanceCount,qe);_t.renderInstances(ot,Et,jt)}else _t.render(ot,Et)};function xt(C,Y,te){C.transparent===!0&&C.side===Ei&&C.forceSinglePass===!1?(C.side=kn,C.needsUpdate=!0,ls(C,Y,te),C.side=Tr,C.needsUpdate=!0,ls(C,Y,te),C.side=Ei):ls(C,Y,te)}this.compile=function(C,Y,te=null){te===null&&(te=C),v=ct.get(te),v.init(Y),D.push(v),te.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),C!==te&&C.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights();const ne=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const Se=G.material;if(Se)if(Array.isArray(Se))for(let be=0;be<Se.length;be++){const De=Se[be];xt(De,te,G),ne.add(De)}else xt(Se,te,G),ne.add(Se)}),D.pop(),v=null,ne},this.compileAsync=function(C,Y,te=null){const ne=this.compile(C,Y,te);return new Promise(G=>{function Se(){if(ne.forEach(function(be){je.get(be).currentProgram.isReady()&&ne.delete(be)}),ne.size===0){G(C);return}setTimeout(Se,10)}ht.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Pn=null;function Mn(C){Pn&&Pn(C)}function as(){Ci.stop()}function Yi(){Ci.start()}const Ci=new k0;Ci.setAnimationLoop(Mn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(C){Pn=C,se.setAnimationLoop(C),C===null?Ci.stop():Ci.start()},se.addEventListener("sessionstart",as),se.addEventListener("sessionend",Yi),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(Y),Y=se.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,Y,W),v=ct.get(C,D.length),v.init(Y),D.push(v),Te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(Te),Ee=this.localClippingEnabled,fe=Me.init(this.clippingPlanes,Ee),y=Fe.get(C,I.length),y.init(),I.push(y),se.enabled===!0&&se.isPresenting===!0){const Se=P.xr.getDepthSensingMesh();Se!==null&&bi(Se,Y,-1/0,P.sortObjects)}bi(C,Y,0,P.sortObjects),y.finish(),P.sortObjects===!0&&y.sort(ce,oe),gt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,gt&&$e.addToRenderList(y,C),this.info.render.frame++,fe===!0&&Me.beginShadows();const te=v.state.shadowsArray;ze.render(te,C,Y),fe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=y.opaque,G=y.transmissive;if(v.setupLights(),Y.isArrayCamera){const Se=Y.cameras;if(G.length>0)for(let be=0,De=Se.length;be<De;be++){const ke=Se[be];br(ne,G,C,ke)}gt&&$e.render(C);for(let be=0,De=Se.length;be<De;be++){const ke=Se[be];Cr(y,C,ke,ke.viewport)}}else G.length>0&&br(ne,G,C,Y),gt&&$e.render(C),Cr(y,C,Y);W!==null&&(N.updateMultisampleRenderTarget(W),N.updateRenderTargetMipmap(W)),C.isScene===!0&&C.onAfterRender(P,C,Y),At.resetDefaultState(),R=-1,b=null,D.pop(),D.length>0?(v=D[D.length-1],fe===!0&&Me.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function bi(C,Y,te,ne){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){ne&&Qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);const be=he.update(C),De=C.material;De.visible&&y.push(C,be,De,te,Qe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){const be=he.update(C),De=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qe.copy(C.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Qe.copy(be.boundingSphere.center)),Qe.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(De)){const ke=be.groups;for(let tt=0,nt=ke.length;tt<nt;tt++){const Xe=ke[tt],ot=De[Xe.materialIndex];ot&&ot.visible&&y.push(C,be,ot,te,Qe.z,Xe)}}else De.visible&&y.push(C,be,De,te,Qe.z,null)}}const Se=C.children;for(let be=0,De=Se.length;be<De;be++)bi(Se[be],Y,te,ne)}function Cr(C,Y,te,ne){const G=C.opaque,Se=C.transmissive,be=C.transparent;v.setupLightsView(te),fe===!0&&Me.setGlobalState(P.clippingPlanes,te),ne&&Ye.viewport(z.copy(ne)),G.length>0&&qi(G,Y,te),Se.length>0&&qi(Se,Y,te),be.length>0&&qi(be,Y,te),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function br(C,Y,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ne.id]===void 0&&(v.state.transmissionRenderTarget[ne.id]=new rs(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?ta:Xi,minFilter:ts,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));const Se=v.state.transmissionRenderTarget[ne.id],be=ne.viewport||z;Se.setSize(be.z,be.w);const De=P.getRenderTarget();P.setRenderTarget(Se),P.getClearColor(le),de=P.getClearAlpha(),de<1&&P.setClearColor(16777215,.5),P.clear(),gt&&$e.render(te);const ke=P.toneMapping;P.toneMapping=wr;const tt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),v.setupLightsView(ne),fe===!0&&Me.setGlobalState(P.clippingPlanes,ne),qi(C,te,ne),N.updateMultisampleRenderTarget(Se),N.updateRenderTargetMipmap(Se),ht.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Xe=0,ot=Y.length;Xe<ot;Xe++){const Mt=Y[Xe],Et=Mt.object,Ot=Mt.geometry,_t=Mt.material,qe=Mt.group;if(_t.side===Ei&&Et.layers.test(ne.layers)){const jt=_t.side;_t.side=kn,_t.needsUpdate=!0,sa(Et,te,ne,Ot,_t,qe),_t.side=jt,_t.needsUpdate=!0,nt=!0}}nt===!0&&(N.updateMultisampleRenderTarget(Se),N.updateRenderTargetMipmap(Se))}P.setRenderTarget(De),P.setClearColor(le,de),tt!==void 0&&(ne.viewport=tt),P.toneMapping=ke}function qi(C,Y,te){const ne=Y.isScene===!0?Y.overrideMaterial:null;for(let G=0,Se=C.length;G<Se;G++){const be=C[G],De=be.object,ke=be.geometry,tt=ne===null?be.material:ne,nt=be.group;De.layers.test(te.layers)&&sa(De,Y,te,ke,tt,nt)}}function sa(C,Y,te,ne,G,Se){C.onBeforeRender(P,Y,te,ne,G,Se),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(P,Y,te,ne,C,Se),G.transparent===!0&&G.side===Ei&&G.forceSinglePass===!1?(G.side=kn,G.needsUpdate=!0,P.renderBufferDirect(te,Y,ne,G,C,Se),G.side=Tr,G.needsUpdate=!0,P.renderBufferDirect(te,Y,ne,G,C,Se),G.side=Ei):P.renderBufferDirect(te,Y,ne,G,C,Se),C.onAfterRender(P,Y,te,ne,G,Se)}function ls(C,Y,te){Y.isScene!==!0&&(Y=Rt);const ne=je.get(C),G=v.state.lights,Se=v.state.shadowsArray,be=G.state.version,De=He.getParameters(C,G.state,Se,Y,te),ke=He.getProgramCacheKey(De);let tt=ne.programs;ne.environment=C.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(C.isMeshStandardMaterial?Q:A).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,tt===void 0&&(C.addEventListener("dispose",st),tt=new Map,ne.programs=tt);let nt=tt.get(ke);if(nt!==void 0){if(ne.currentProgram===nt&&ne.lightsStateVersion===be)return vi(C,De),nt}else De.uniforms=He.getUniforms(C),C.onBeforeCompile(De,P),nt=He.acquireProgram(De,ke),tt.set(ke,nt),ne.uniforms=De.uniforms;const Xe=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=Me.uniform),vi(C,De),ne.needsLights=Jl(C),ne.lightsStateVersion=be,ne.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),ne.currentProgram=nt,ne.uniformsList=null,nt}function oa(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Bl.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function vi(C,Y){const te=je.get(C);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function aa(C,Y,te,ne,G){Y.isScene!==!0&&(Y=Rt),N.resetTextureUnits();const Se=Y.fog,be=ne.isMeshStandardMaterial?Y.environment:null,De=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:io,ke=(ne.isMeshStandardMaterial?Q:A).get(ne.envMap||be),tt=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,nt=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!te.morphAttributes.position,ot=!!te.morphAttributes.normal,Mt=!!te.morphAttributes.color;let Et=wr;ne.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Et=P.toneMapping);const Ot=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,_t=Ot!==void 0?Ot.length:0,qe=je.get(ne),jt=v.state.lights;if(fe===!0&&(Ee===!0||C!==b)){const qt=C===b&&ne.id===R;Me.setState(ne,C,qt)}let vt=!1;ne.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==jt.state.version||qe.outputColorSpace!==De||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isBatchedMesh&&qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qe.instancingMorph===!1&&G.morphTexture!==null||qe.envMap!==ke||ne.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Me.numPlanes||qe.numIntersection!==Me.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==nt||qe.morphTargets!==Xe||qe.morphNormals!==ot||qe.morphColors!==Mt||qe.toneMapping!==Et||qe.morphTargetsCount!==_t)&&(vt=!0):(vt=!0,qe.__version=ne.version);let cn=qe.currentProgram;vt===!0&&(cn=ls(ne,Y,G));let ii=!1,En=!1,Rr=!1;const Pt=cn.getUniforms(),wn=qe.uniforms;if(Ye.useProgram(cn.program)&&(ii=!0,En=!0,Rr=!0),ne.id!==R&&(R=ne.id,En=!0),ii||b!==C){Ye.buffers.depth.getReversed()?(xe.copy(C.projectionMatrix),$_(xe),K_(xe),Pt.setValue(B,"projectionMatrix",xe)):Pt.setValue(B,"projectionMatrix",C.projectionMatrix),Pt.setValue(B,"viewMatrix",C.matrixWorldInverse);const pn=Pt.map.cameraPosition;pn!==void 0&&pn.setValue(B,Ue.setFromMatrixPosition(C.matrixWorld)),ut.logarithmicDepthBuffer&&Pt.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Pt.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,En=!0,Rr=!0)}if(G.isSkinnedMesh){Pt.setOptional(B,G,"bindMatrix"),Pt.setOptional(B,G,"bindMatrixInverse");const qt=G.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Pt.setValue(B,"boneTexture",qt.boneTexture,N))}G.isBatchedMesh&&(Pt.setOptional(B,G,"batchingTexture"),Pt.setValue(B,"batchingTexture",G._matricesTexture,N),Pt.setOptional(B,G,"batchingIdTexture"),Pt.setValue(B,"batchingIdTexture",G._indirectTexture,N),Pt.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&Pt.setValue(B,"batchingColorTexture",G._colorsTexture,N));const hn=te.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Je.update(G,te,cn),(En||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,Pt.setValue(B,"receiveShadow",G.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(wn.envMap.value=ke,wn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(wn.envMapIntensity.value=Y.environmentIntensity),En&&(Pt.setValue(B,"toneMappingExposure",P.toneMappingExposure),qe.needsLights&&la(wn,Rr),Se&&ne.fog===!0&&Ae.refreshFogUniforms(wn,Se),Ae.refreshMaterialUniforms(wn,ne,V,ue,v.state.transmissionRenderTarget[C.id]),Bl.upload(B,oa(qe),wn,N)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Bl.upload(B,oa(qe),wn,N),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Pt.setValue(B,"center",G.center),Pt.setValue(B,"modelViewMatrix",G.modelViewMatrix),Pt.setValue(B,"normalMatrix",G.normalMatrix),Pt.setValue(B,"modelMatrix",G.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const qt=ne.uniformsGroups;for(let pn=0,Pr=qt.length;pn<Pr;pn++){const pt=qt[pn];X.update(pt,cn),X.bind(pt,cn)}}return cn}function la(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Jl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,Y,te){je.get(C.texture).__webglTexture=Y,je.get(C.depthTexture).__webglTexture=te;const ne=je.get(C);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){const te=je.get(C);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,te=0){W=C,k=Y,F=te;let ne=!0,G=null,Se=!1,be=!1;if(C){const ke=je.get(C);if(ke.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(B.FRAMEBUFFER,null),ne=!1;else if(ke.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(ke.__hasExternalTextures)N.rebindTextures(C,je.get(C.texture).__webglTexture,je.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xe=C.depthTexture;if(ke.__boundDepthTexture!==Xe){if(Xe!==null&&je.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const tt=C.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(be=!0);const nt=je.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[Y])?G=nt[Y][te]:G=nt[Y],Se=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?G=je.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?G=nt[te]:G=nt,z.copy(C.viewport),ie.copy(C.scissor),Z=C.scissorTest}else z.copy(U).multiplyScalar(V).floor(),ie.copy(re).multiplyScalar(V).floor(),Z=Ie;if(Ye.bindFramebuffer(B.FRAMEBUFFER,G)&&ne&&Ye.drawBuffers(C,G),Ye.viewport(z),Ye.scissor(ie),Ye.setScissorTest(Z),Se){const ke=je.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ke.__webglTexture,te)}else if(be){const ke=je.get(C.texture),tt=Y||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.__webglTexture,te||0,tt)}R=-1},this.readRenderTargetPixels=function(C,Y,te,ne,G,Se,be){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be]),De){Ye.bindFramebuffer(B.FRAMEBUFFER,De);try{const ke=C.texture,tt=ke.format,nt=ke.type;if(!ut.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-G&&B.readPixels(Y,te,ne,G,rt.convert(tt),rt.convert(nt),Se)}finally{const ke=W!==null?je.get(W).__webglFramebuffer:null;Ye.bindFramebuffer(B.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(C,Y,te,ne,G,Se,be){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be]),De){const ke=C.texture,tt=ke.format,nt=ke.type;if(!ut.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-G){Ye.bindFramebuffer(B.FRAMEBUFFER,De);const Xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),B.readPixels(Y,te,ne,G,rt.convert(tt),rt.convert(nt),0);const ot=W!==null?je.get(W).__webglFramebuffer:null;Ye.bindFramebuffer(B.FRAMEBUFFER,ot);const Mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await q_(B,Mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.deleteBuffer(Xe),B.deleteSync(Mt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,te=0){C.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);const ne=Math.pow(2,-te),G=Math.floor(C.image.width*ne),Se=Math.floor(C.image.height*ne),be=Y!==null?Y.x:0,De=Y!==null?Y.y:0;N.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,be,De,G,Se),Ye.unbindTexture()};const ca=B.createFramebuffer(),ua=B.createFramebuffer();this.copyTextureToTexture=function(C,Y,te=null,ne=null,G=0,Se=null){C.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,C=arguments[1],Y=arguments[2],Se=arguments[3]||0,te=null),Se===null&&(G!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=G,G=0):Se=0);let be,De,ke,tt,nt,Xe,ot,Mt,Et;const Ot=C.isCompressedTexture?C.mipmaps[Se]:C.image;if(te!==null)be=te.max.x-te.min.x,De=te.max.y-te.min.y,ke=te.isBox3?te.max.z-te.min.z:1,tt=te.min.x,nt=te.min.y,Xe=te.isBox3?te.min.z:0;else{const hn=Math.pow(2,-G);be=Math.floor(Ot.width*hn),De=Math.floor(Ot.height*hn),C.isDataArrayTexture?ke=Ot.depth:C.isData3DTexture?ke=Math.floor(Ot.depth*hn):ke=1,tt=0,nt=0,Xe=0}ne!==null?(ot=ne.x,Mt=ne.y,Et=ne.z):(ot=0,Mt=0,Et=0);const _t=rt.convert(Y.format),qe=rt.convert(Y.type);let jt;Y.isData3DTexture?(N.setTexture3D(Y,0),jt=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(N.setTexture2DArray(Y,0),jt=B.TEXTURE_2D_ARRAY):(N.setTexture2D(Y,0),jt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);const vt=B.getParameter(B.UNPACK_ROW_LENGTH),cn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ii=B.getParameter(B.UNPACK_SKIP_PIXELS),En=B.getParameter(B.UNPACK_SKIP_ROWS),Rr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xe);const Pt=C.isDataArrayTexture||C.isData3DTexture,wn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const hn=je.get(C),qt=je.get(Y),pn=je.get(hn.__renderTarget),Pr=je.get(qt.__renderTarget);Ye.bindFramebuffer(B.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pr.__webglFramebuffer);for(let pt=0;pt<ke;pt++)Pt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(C).__webglTexture,G,Xe+pt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(Y).__webglTexture,Se,Et+pt)),B.blitFramebuffer(tt,nt,be,De,ot,Mt,be,De,B.DEPTH_BUFFER_BIT,B.NEAREST);Ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||je.has(C)){const hn=je.get(C),qt=je.get(Y);Ye.bindFramebuffer(B.READ_FRAMEBUFFER,ca),Ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,ua);for(let pn=0;pn<ke;pn++)Pt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hn.__webglTexture,G,Xe+pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hn.__webglTexture,G),wn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.__webglTexture,Se,Et+pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qt.__webglTexture,Se),G!==0?B.blitFramebuffer(tt,nt,be,De,ot,Mt,be,De,B.COLOR_BUFFER_BIT,B.NEAREST):wn?B.copyTexSubImage3D(jt,Se,ot,Mt,Et+pn,tt,nt,be,De):B.copyTexSubImage2D(jt,Se,ot,Mt,tt,nt,be,De);Ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else wn?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(jt,Se,ot,Mt,Et,be,De,ke,_t,qe,Ot.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(jt,Se,ot,Mt,Et,be,De,ke,_t,Ot.data):B.texSubImage3D(jt,Se,ot,Mt,Et,be,De,ke,_t,qe,Ot):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Se,ot,Mt,be,De,_t,qe,Ot.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Se,ot,Mt,Ot.width,Ot.height,_t,Ot.data):B.texSubImage2D(B.TEXTURE_2D,Se,ot,Mt,be,De,_t,qe,Ot);B.pixelStorei(B.UNPACK_ROW_LENGTH,vt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,cn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ii),B.pixelStorei(B.UNPACK_SKIP_ROWS,En),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Rr),Se===0&&Y.generateMipmaps&&B.generateMipmap(jt),Ye.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,te=null,ne=null,G=0){return C.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,C=arguments[2],Y=arguments[3],G=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,te,ne,G)},this.initRenderTarget=function(C){je.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Ye.unbindTexture()},this.resetState=function(){k=0,F=0,W=null,Ye.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}class m1{static createVehicleMesh(e){const t=new mi,r=new ea({color:new et(e.visuals.bodyColor),metalness:.8,roughness:.2}),a=new Xn({color:new et(e.visuals.glowColor)}),l=new wx({color:328976,metalness:.9,roughness:.1,transmission:.6,transparent:!0}),u=new ea({color:1118485,metalness:.5,roughness:.5}),d=new Xn({color:new et(e.visuals.wheelColor)});let h;e.id==="hyperion_gt"?h=new jn(2.2,.7,4.4):e.id==="apex_vector"?(h=new df(1.4,4.2,4),h.rotateX(Math.PI/2)):h=new jn(2,.8,4);const p=new Ct(h,r);p.position.y=.6,p.castShadow=!0,p.receiveShadow=!0,t.add(p);const g=new jn(1.6,.6,2),_=new Ct(g,l);_.position.set(0,1.1,-.2),t.add(_);const x=new os(1.8,3.6),S=new Ct(x,a);S.rotation.x=-Math.PI/2,S.position.y=.1,t.add(S);const E=new jn(.5,.15,.1),T=new Ct(E,a);T.position.set(-.7,.6,2.02);const y=T.clone();y.position.x=.7,t.add(T,y);const v=new Xn({color:16711765}),I=new Ct(new jn(1.8,.12,.1),v);return I.position.set(0,.65,-2.02),t.add(I),[[-1.05,.4,1.3],[1.05,.4,1.3],[-1.05,.4,-1.3],[1.05,.4,-1.3]].forEach(([P,j,k])=>{const F=new mi,W=new Ct(new $l(.4,.4,.3,16),u);W.rotation.z=Math.PI/2;const R=new Ct(new ff(.25,.05,8,16),d);R.rotation.y=Math.PI/2,F.add(W,R),F.position.set(P,j,k),t.add(F)}),t}}class g1{group;particles=[];smokeMat;nitroMat;sparkMat;sphereGeo;constructor(){this.group=new mi,this.sphereGeo=new Kl(.2,8,8),this.smokeMat=new Xn({color:62463,transparent:!0,opacity:.6}),this.nitroMat=new Xn({color:16711807,transparent:!0,opacity:.9}),this.sparkMat=new Xn({color:16763904,transparent:!0,opacity:1})}getGroup(){return this.group}emitSmoke(e){const t=new Ct(this.sphereGeo,this.smokeMat.clone());t.position.copy(e);const r=.4+Math.random()*.4;t.scale.set(r,r,r),this.group.add(t),this.particles.push({mesh:t,velocity:new q((Math.random()-.5)*1.5,Math.random()*1+.5,(Math.random()-.5)*1.5),life:0,maxLife:.4+Math.random()*.3,startScale:r})}emitNitroFlame(e,t){const r=new Ct(this.sphereGeo,this.nitroMat);r.position.copy(e);const a=.3+Math.random()*.3;r.scale.set(a,a,a);const l=t.clone().negate().multiplyScalar(15).add(new q((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2));this.group.add(r),this.particles.push({mesh:r,velocity:l,life:0,maxLife:.2+Math.random()*.15,startScale:a})}emitSparks(e){for(let t=0;t<8;t++){const r=new Ct(this.sphereGeo,this.sparkMat);r.position.copy(e),r.scale.set(.15,.15,.15),this.group.add(r),this.particles.push({mesh:r,velocity:new q((Math.random()-.5)*10,Math.random()*8+2,(Math.random()-.5)*10),life:0,maxLife:.3,startScale:.15})}}update(e){for(let t=this.particles.length-1;t>=0;t--){const r=this.particles[t];if(r.life+=e,r.life>=r.maxLife){this.group.remove(r.mesh),r.mesh.geometry.dispose(),this.particles.splice(t,1);continue}const a=r.life/r.maxLife;r.mesh.position.addScaledVector(r.velocity,e);const l=r.mesh.material;l&&(l.opacity=(1-a)*.8);const u=r.startScale*(1+a*1.5);r.mesh.scale.set(u,u,u)}}clear(){this.particles.forEach(e=>{this.group.remove(e.mesh)}),this.particles=[]}}class Zo{static createSkyscraper(e,t,r,a){const l=new mi,u=new ea({color:657946,roughness:.2,metalness:.9}),d=new jn(t,e,r),h=new Ct(d,u);h.position.y=e/2,l.add(h);const p=new Xn({color:new et(a)}),g=Math.floor(e/4);for(let E=1;E<g;E++){const T=new jn(t+.1,.15,r+.1),y=new Ct(T,p);y.position.y=E*4,l.add(y)}const _=new Kl(.5,8,8),x=new Xn({color:new et(a)}),S=new Ct(_,x);return S.position.set(0,e+.5,0),l.add(S),l}static createRetroSun(e){const t=new mi,r=new Xn({color:new et(e),side:Ei}),a=new uf(35,32),l=new Ct(a,r);t.add(l);const u=new Xn({color:328978});for(let d=0;d<6;d++){const h=new os(72,1.2+d*.4),p=new Ct(h,u);p.position.set(0,-18+d*4.5,.1),t.add(p)}return t}static populateCityBuildings(e,t){const r=new mi,a=Zo.createRetroSun(t.environment.sunColor||"#ffaa00");a.position.set(0,30,600),e.add(a);const l=t.environment.buildingColors,u=30;for(let d=0;d<u;d++){const h=d*35,p=20+Math.random()*50,g=20+Math.random()*50,_=l[d%l.length],x=l[(d+1)%l.length],S=Zo.createSkyscraper(p,12,16,_);S.position.set(-25-Math.random()*10,0,h);const E=Zo.createSkyscraper(g,12,16,x);E.position.set(25+Math.random()*10,0,h),r.add(S,E)}return e.add(r),{cityGroup:r,sunGroup:a}}}class G0{container=null;scene;camera;renderer=null;vehicleGroup=null;particleSystem;roadGridGroup;sunGroup=null;cityGroup=null;roadTile1;roadTile2;railLeft1;railRight1;railLeft2;railRight2;gridHelper;sunLight;cyanLight;baseFOV=65;targetFOV=65;screenShakeIntensity=0;constructor(e=Vl[0]){this.scene=new xx,this.scene.fog=new lf(new et(e.environment.fogColor),.005),this.camera=new ni(this.baseFOV,16/9,.1,2e3),this.particleSystem=new g1,this.scene.add(this.particleSystem.getGroup()),this.roadGridGroup=new mi,this.scene.add(this.roadGridGroup);const t=new Rx(3351108,2);this.scene.add(t),this.sunLight=new Pm(new et(e.environment.sunColor),2.5),this.sunLight.position.set(0,60,100),this.scene.add(this.sunLight),this.cyanLight=new Pm(new et(e.environment.gridColor),1.8),this.cyanLight.position.set(50,40,50),this.scene.add(this.cyanLight);const r=new et(e.environment.gridColor);this.gridHelper=new Nx(1e3,100,r,10309341),this.gridHelper.position.y=-.05,this.roadGridGroup.add(this.gridHelper);const a=1e3,l=new os(e.roadWidth,a),u=new ea({color:657944,roughness:.25,metalness:.85});this.roadTile1=new Ct(l,u),this.roadTile1.rotation.x=-Math.PI/2,this.roadTile1.position.z=a/2,this.roadTile2=new Ct(l,u),this.roadTile2.rotation.x=-Math.PI/2,this.roadTile2.position.z=a*1.5,this.roadGridGroup.add(this.roadTile1,this.roadTile2);const d=new Xn({color:r}),h=new jn(.4,1,a),p=e.roadWidth/2;this.railLeft1=new Ct(h,d),this.railLeft1.position.set(-p,.5,a/2),this.railRight1=new Ct(h,d),this.railRight1.position.set(p,.5,a/2),this.railLeft2=new Ct(h,d),this.railLeft2.position.set(-p,.5,a*1.5),this.railRight2=new Ct(h,d),this.railRight2.position.set(p,.5,a*1.5),this.roadGridGroup.add(this.railLeft1,this.railRight1,this.railLeft2,this.railRight2);const g=Zo.populateCityBuildings(this.scene,e);this.cityGroup=g.cityGroup,this.sunGroup=g.sunGroup}init(e){this.container=e;const t=this.container.clientWidth||window.innerWidth,r=this.container.clientHeight||window.innerHeight;this.renderer=new p1({antialias:!0,alpha:!1}),this.renderer.setSize(t,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=l0,this.renderer.toneMappingExposure=1.3,e.appendChild(this.renderer.domElement),this.camera.aspect=t/r,this.camera.updateProjectionMatrix(),window.addEventListener("resize",this.onResize)}onResize=()=>{if(!this.container||!this.renderer)return;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};setVehicle(e){this.vehicleGroup&&this.scene.remove(this.vehicleGroup),this.vehicleGroup=m1.createVehicleMesh(e),this.scene.add(this.vehicleGroup)}triggerScreenShake(e=.5){this.screenShakeIntensity=e}update(e,t){const r=e.position.z,a=1e3;if(r>this.roadTile1.position.z+a/2&&(this.roadTile1.position.z+=a*2,this.railLeft1.position.z+=a*2,this.railRight1.position.z+=a*2),r>this.roadTile2.position.z+a/2&&(this.roadTile2.position.z+=a*2,this.railLeft2.position.z+=a*2,this.railRight2.position.z+=a*2),this.gridHelper.position.z=Math.floor(r/10)*10,this.sunLight.position.z=r+150,this.cyanLight.position.z=r+100,this.sunGroup&&(this.sunGroup.position.z=r+550),this.cityGroup&&this.cityGroup.children.forEach(g=>{g.position.z<r-50&&(g.position.z+=1050)}),this.vehicleGroup){this.vehicleGroup.position.set(e.position.x,e.position.y,e.position.z),this.vehicleGroup.rotation.y=e.rotationY;const g=-e.driftAngle*Math.sign(this.vehicleGroup.rotation.y)*.15;this.vehicleGroup.rotation.z=g}const l=new q(e.position.x,e.position.y,e.position.z);if(e.isDrifting){const g=new q(-.9,.1,-1.2).applyAxisAngle(new q(0,1,0),e.rotationY).add(l),_=new q(.9,.1,-1.2).applyAxisAngle(new q(0,1,0),e.rotationY).add(l);this.particleSystem.emitSmoke(g),this.particleSystem.emitSmoke(_)}if(e.speed>25&&e.nitroGauge>0){const g=new q(0,.4,-2).applyAxisAngle(new q(0,1,0),e.rotationY).add(l),_=new q(Math.sin(e.rotationY),0,Math.cos(e.rotationY));this.particleSystem.emitNitroFlame(g,_)}this.particleSystem.update(t);const u=new q(-Math.sin(e.rotationY)*7.5,3.2,-Math.cos(e.rotationY)*7.5),d=l.clone().add(u);this.camera.position.lerp(d,t*8);const h=l.clone().add(new q(0,1.2,Math.cos(e.rotationY)*10));this.camera.lookAt(h);const p=e.speed/60;this.targetFOV=this.baseFOV+p*15,this.camera.fov=X_.lerp(this.camera.fov,this.targetFOV,t*5),this.camera.updateProjectionMatrix(),this.screenShakeIntensity>0&&(this.camera.position.x+=(Math.random()-.5)*this.screenShakeIntensity,this.camera.position.y+=(Math.random()-.5)*this.screenShakeIntensity,this.screenShakeIntensity=Math.max(0,this.screenShakeIntensity-t*2)),this.renderer&&this.renderer.render(this.scene,this.camera)}destroy(){window.removeEventListener("resize",this.onResize),this.renderer&&this.renderer.domElement.parentElement&&(this.renderer.domElement.parentElement.removeChild(this.renderer.domElement),this.renderer.dispose())}}class v1{ctx=null;isMuted=!1;masterVolume=.8;sfxVolume=.8;musicVolume=.7;masterGain=null;sfxGain=null;musicGain=null;engineOsc=null;engineFilter=null;engineGain=null;driftNoiseNode=null;driftFilter=null;driftGain=null;musicInterval=null;musicStep=0;isMusicPlaying=!1;constructor(){}init(){if(!this.ctx)try{const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(this.masterVolume,this.ctx.currentTime),this.sfxGain.gain.setValueAtTime(this.sfxVolume,this.ctx.currentTime),this.musicGain.gain.setValueAtTime(this.musicVolume,this.ctx.currentTime),this.sfxGain.connect(this.masterGain),this.musicGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.setupEngineSound(),this.setupDriftSound()}catch(e){console.warn("[AudioEngine] Could not initialize Web Audio Context",e)}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setVolumes(e,t,r){if(this.masterVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.musicVolume=Math.max(0,Math.min(1,r)),this.ctx&&this.masterGain&&this.sfxGain&&this.musicGain){const a=this.ctx.currentTime;this.masterGain.gain.linearRampToValueAtTime(this.isMuted?0:this.masterVolume,a+.05),this.sfxGain.gain.linearRampToValueAtTime(this.sfxVolume,a+.05),this.musicGain.gain.linearRampToValueAtTime(this.musicVolume,a+.05)}}toggleMute(){return this.isMuted=!this.isMuted,this.setVolumes(this.masterVolume,this.sfxVolume,this.musicVolume),this.isMuted}getMuted(){return this.isMuted}setupEngineSound(){!this.ctx||!this.sfxGain||(this.engineOsc=this.ctx.createOscillator(),this.engineFilter=this.ctx.createBiquadFilter(),this.engineGain=this.ctx.createGain(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.setValueAtTime(60,this.ctx.currentTime),this.engineFilter.type="lowpass",this.engineFilter.frequency.setValueAtTime(300,this.ctx.currentTime),this.engineGain.gain.setValueAtTime(0,this.ctx.currentTime),this.engineOsc.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.sfxGain),this.engineOsc.start())}updateEngine(e,t){if(!this.ctx||!this.engineOsc||!this.engineFilter||!this.engineGain)return;const r=this.ctx.currentTime,a=50+e*220+(t?30:0),l=200+e*1800+(t?400:0),u=.05+e*.2+(t?.1:0);this.engineOsc.frequency.linearRampToValueAtTime(a,r+.05),this.engineFilter.frequency.linearRampToValueAtTime(l,r+.05),this.engineGain.gain.linearRampToValueAtTime(u,r+.05)}setupDriftSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.sampleRate*2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),r=t.getChannelData(0);for(let a=0;a<e;a++)r[a]=Math.random()*2-1;this.driftNoiseNode=this.ctx.createBufferSource(),this.driftNoiseNode.buffer=t,this.driftNoiseNode.loop=!0,this.driftFilter=this.ctx.createBiquadFilter(),this.driftFilter.type="bandpass",this.driftFilter.frequency.setValueAtTime(1200,this.ctx.currentTime),this.driftFilter.Q.setValueAtTime(3,this.ctx.currentTime),this.driftGain=this.ctx.createGain(),this.driftGain.gain.setValueAtTime(0,this.ctx.currentTime),this.driftNoiseNode.connect(this.driftFilter),this.driftFilter.connect(this.driftGain),this.driftGain.connect(this.sfxGain),this.driftNoiseNode.start()}updateDrift(e,t){if(!this.ctx||!this.driftGain||!this.driftFilter)return;const r=this.ctx.currentTime,a=e?Math.min(.35,t*.35):0,l=800+t*1400;this.driftGain.gain.linearRampToValueAtTime(a,r+.05),this.driftFilter.frequency.linearRampToValueAtTime(l,r+.05)}playNitroSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(120,e),t.frequency.exponentialRampToValueAtTime(600,e+.3),r.type="lowpass",r.frequency.setValueAtTime(200,e),r.frequency.exponentialRampToValueAtTime(3e3,e+.3),a.gain.setValueAtTime(.4,e),a.gain.exponentialRampToValueAtTime(.001,e+.6),t.connect(r),r.connect(a),a.connect(this.sfxGain),t.start(e),t.stop(e+.6)}playCoinSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(987.77,e),t.frequency.setValueAtTime(1318.51,e+.08),r.gain.setValueAtTime(.25,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),t.connect(r),r.connect(this.sfxGain),t.start(e),t.stop(e+.25)}playCrashSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(100,e),t.frequency.exponentialRampToValueAtTime(30,e+.4),r.type="lowpass",r.frequency.setValueAtTime(800,e),r.frequency.linearRampToValueAtTime(100,e+.4),a.gain.setValueAtTime(.5,e),a.gain.exponentialRampToValueAtTime(.01,e+.4),t.connect(r),r.connect(a),a.connect(this.sfxGain),t.start(e),t.stop(e+.4)}playAchievementSound(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((r,a)=>{if(!this.ctx||!this.sfxGain)return;const l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(r,e+a*.07),u.gain.setValueAtTime(.2,e+a*.07),u.gain.exponentialRampToValueAtTime(.001,e+a*.07+.2),l.connect(u),u.connect(this.sfxGain),l.start(e+a*.07),l.stop(e+a*.07+.2)})}startMusic(){if(this.isMusicPlaying)return;this.init(),this.isMusicPlaying=!0,this.musicStep=0;const e=60/125/4*1e3;this.musicInterval=window.setInterval(()=>this.tickMusicStep(),e)}stopMusic(){this.musicInterval&&(clearInterval(this.musicInterval),this.musicInterval=null),this.isMusicPlaying=!1}stopAllAudio(){if(this.stopMusic(),this.ctx){const e=this.ctx.currentTime;this.engineGain&&this.engineGain.gain.setValueAtTime(0,e),this.driftGain&&this.driftGain.gain.setValueAtTime(0,e),this.sfxGain&&this.sfxGain.gain.setValueAtTime(0,e)}}tickMusicStep(){if(!this.ctx||!this.musicGain||this.isMuted)return;const e=this.ctx.currentTime,t=[110,110,130.81,110,146.83,130.81,110,98],r=[440,523.25,659.25,523.25,783.99,659.25,523.25,440],a=this.musicStep%16;if(a%2===0){const l=t[a/2%t.length],u=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),h=this.ctx.createGain();u.type="sawtooth",u.frequency.setValueAtTime(l,e),d.type="lowpass",d.frequency.setValueAtTime(400,e),d.frequency.exponentialRampToValueAtTime(100,e+.1),h.gain.setValueAtTime(.2,e),h.gain.exponentialRampToValueAtTime(.001,e+.12),u.connect(d),d.connect(h),h.connect(this.musicGain),u.start(e),u.stop(e+.12)}if(a%4===0||a%4===2){const l=r[a%r.length],u=this.ctx.createOscillator(),d=this.ctx.createGain();u.type="sine",u.frequency.setValueAtTime(l,e),d.gain.setValueAtTime(.08,e),d.gain.exponentialRampToValueAtTime(.001,e+.15),u.connect(d),d.connect(this.musicGain),u.start(e),u.stop(e+.15)}if(a%4===0){const l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(150,e),l.frequency.exponentialRampToValueAtTime(35,e+.08),u.gain.setValueAtTime(.4,e),u.gain.exponentialRampToValueAtTime(.001,e+.08),l.connect(u),u.connect(this.musicGain),l.start(e),l.stop(e+.08)}this.musicStep++}}const Kt=new v1;class n0{seed;constructor(e){if(typeof e=="string"){let t=0;for(let r=0;r<e.length;r++)t=Math.imul(31,t)+e.charCodeAt(r)|0;this.seed=t}else this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextRange(e,t){return e+this.next()*(t-e)}nextInt(e,t){return Math.floor(this.nextRange(e,t+1))}}class _1{entities=[];nextSpawnZ=50;rng;idCounter=0;constructor(e=Date.now()){this.rng=new n0(e)}reset(e=Date.now()){this.entities=[],this.nextSpawnZ=50,this.rng=new n0(e)}update(e,t){for(this.entities=this.entities.filter(r=>r.z>e-30),this.entities.forEach(r=>{r.type==="TRAFFIC_CAR"&&(r.z+=r.speedZ*t)});this.nextSpawnZ<e+400;)this.spawnChunk(this.nextSpawnZ),this.nextSpawnZ+=this.rng.nextRange(35,55);return this.entities}spawnChunk(e){const t=[-4.5,-1.5,1.5,4.5],r=this.rng.next();if(r<.35){const a=t[this.rng.nextInt(0,t.length-1)];this.entities.push({id:`traffic_${this.idCounter++}`,type:"TRAFFIC_CAR",x:a,y:.6,z:e,width:1.6,depth:3.4,speedZ:this.rng.nextRange(15,28)})}else if(r<.55){const a=t[this.rng.nextInt(0,t.length-1)];this.entities.push({id:`barrier_${this.idCounter++}`,type:"NEON_BARRIER",x:a,y:.5,z:e,width:1.8,depth:.8,speedZ:0})}else if(r<.75){const a=t[this.rng.nextInt(0,t.length-1)];this.entities.push({id:`boost_${this.idCounter++}`,type:"SPEED_PAD",x:a,y:.05,z:e,width:2.2,depth:3.5,speedZ:0,collected:!1})}else if(r<.85){const a=t[this.rng.nextInt(0,t.length-1)];this.entities.push({id:`emp_${this.idCounter++}`,type:"EMP_ZONE",x:a,y:.05,z:e,width:2.5,depth:4,speedZ:0,collected:!1})}else{const a=t[this.rng.nextInt(0,t.length-1)];for(let l=0;l<5;l++)this.entities.push({id:`coin_${this.idCounter++}`,type:"COIN",x:a,y:.8,z:e+l*4,width:.8,depth:.8,speedZ:0,collected:!1})}}spawnCheckpoint(e){const t={id:`cp_${this.idCounter++}`,type:"CHECKPOINT",x:0,y:2,z:e,width:14,depth:1,speedZ:0,collected:!1};return this.entities.push(t),t}getEntities(){return this.entities}}class x1{physics;inputManager;renderer;trackSpawner;mode="ENDLESS";callbacks=null;isRunning=!1;isPaused=!1;lastTime=0;timeRemaining=60;maxComboReached=1;constructor(e,t){this.physics=new Hv(e),this.inputManager=new s0,this.renderer=new G0(t),this.trackSpawner=new _1,this.renderer.setVehicle(e)}init(e,t,r){this.mode=t,this.renderer.init(e),this.trackSpawner.reset(r||Date.now()),this.timeRemaining=t==="TIME_TRIAL"?45:0,this.maxComboReached=1,this.physics.reset(0,0),t==="TIME_TRIAL"&&this.trackSpawner.spawnCheckpoint(300)}setCallbacks(e){this.callbacks=e}start(){this.isRunning||(this.isRunning=!0,this.isPaused=!1,this.lastTime=performance.now(),Kt.init(),Kt.startMusic(),requestAnimationFrame(this.loop))}pause(){this.isPaused=!0,Kt.stopMusic()}resume(){this.isRunning&&(this.isPaused=!1,this.lastTime=performance.now(),Kt.startMusic(),requestAnimationFrame(this.loop))}stop(){this.isRunning=!1,this.isPaused=!1,Kt.stopAllAudio()}loop=e=>{if(!this.isRunning||this.isPaused)return;const t=Math.min(.05,(e-this.lastTime)/1e3);this.lastTime=e;const r=this.inputManager.getCurrentFrame(),a=this.physics.update(t,r);a.multiplier>this.maxComboReached&&(this.maxComboReached=a.multiplier);const l=a.speed/50;Kt.updateEngine(l,r.throttle>0),Kt.updateDrift(a.isDrifting,a.driftAngle),r.nitro&&a.nitroGauge>0&&Kt.playNitroSound();const u=this.trackSpawner.update(a.position.z,t);if(this.checkCollisions(a,u),this.mode==="TIME_TRIAL"&&(this.timeRemaining-=t,this.timeRemaining<=0)){this.gameOver();return}this.renderer.update(a,t),this.callbacks&&this.callbacks.onScoreUpdate(a.score,a.multiplier,Math.floor(a.speed*3.6),a.nitroGauge),requestAnimationFrame(this.loop)};checkCollisions(e,t){const r=e.position.x,a=e.position.z,l=1.6,u=3.4;for(const d of t){if(d.collected)continue;const h=Math.abs(r-d.x)<(l+d.width)/2,p=Math.abs(a-d.z)<(u+d.depth)/2;if(d.type==="TRAFFIC_CAR"&&!d.nearMissTriggered&&!h&&Math.abs(a-d.z)<2){const g=Math.abs(r-d.x);g>(l+d.width)/2&&g<2.5&&e.speed>25&&(d.nearMissTriggered=!0,this.physics.registerNearMiss(),Kt.playCoinSound())}if(h&&p){if(d.type==="COIN")d.collected=!0,this.physics.addCoins(1),Kt.playCoinSound(),this.callbacks&&this.callbacks.onCoinCollected(this.physics.coinsCollected);else if(d.type==="SPEED_PAD")d.collected=!0,this.physics.speed=Math.min(75,this.physics.speed+20),this.physics.nitroGauge=100,Kt.playNitroSound(),this.renderer.triggerScreenShake(.3);else if(d.type==="EMP_ZONE")d.collected=!0,this.physics.nitroGauge=0,this.physics.speed*=.7,Kt.playCrashSound(),this.renderer.triggerScreenShake(.5);else if(d.type==="CHECKPOINT")d.collected=!0,this.timeRemaining+=15,Kt.playAchievementSound(),this.callbacks&&this.callbacks.onTimeTrialCheckpoint&&this.callbacks.onTimeTrialCheckpoint(15),this.trackSpawner.spawnCheckpoint(a+450);else if((d.type==="TRAFFIC_CAR"||d.type==="NEON_BARRIER")&&(this.physics.speed*=.3,this.physics.breakCombo(),this.renderer.triggerScreenShake(.8),Kt.playCrashSound(),(this.mode==="DAILY_CHALLENGE"||this.mode==="ENDLESS"||this.mode==="CAREER")&&e.speed>35)){this.gameOver();return}}}}gameOver(){this.stop(),Kt.playCrashSound(),this.callbacks&&this.callbacks.onGameOver(this.physics.currentScore,this.physics.coinsCollected,this.maxComboReached)}getTimeRemaining(){return Math.max(0,Math.ceil(this.timeRemaining))}destroy(){this.stop(),this.inputManager.destroy(),this.renderer.destroy()}}/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),H0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var S1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=qs.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},h)=>qs.createElement("svg",{ref:h,...S1,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:H0("lucide",a),...d},[...u.map(([p,g])=>qs.createElement(p,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lt=(s,e)=>{const t=qs.forwardRef(({className:r,...a},l)=>qs.createElement(M1,{ref:l,iconNode:e,className:H0(`lucide-${y1(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=Lt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=Lt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mf=Lt("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=Lt("Car",[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=Lt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=Lt("CircleCheckBig",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=Lt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=Lt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ql=Lt("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0=Lt("Disc",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y0=Lt("Flag",[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=Lt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=Lt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gf=Lt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vf=Lt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=Lt("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=Lt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ra=Lt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=Lt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _f=Lt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=Lt("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=Lt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ss=Lt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=Lt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=Lt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=Lt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xf=Lt("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),U1=()=>{const{currentScreen:s,setScreen:e,progress:t,updateSettings:r}=Rn(),[a,l]=Bt.useState(Kt.getMuted()),u=()=>{const p=Kt.toggleMute();l(p),r({masterVolume:p?0:.8})},d=()=>{Kt.stopAllAudio(),e("MENU")},h=()=>{e("SETTINGS")};return s==="PLAYING"||s==="LOADING"?null:w.jsxs("nav",{className:"w-full h-16 px-6 glass-panel fixed top-0 left-0 z-40 flex items-center justify-between border-b border-cyan-500/20",children:[w.jsxs("div",{className:"flex items-center gap-3 cursor-pointer",onClick:d,children:[w.jsx("h1",{className:"text-2xl font-extrabold tracking-wider neon-text-cyan font-orbitron",children:"NEON DRIFT"}),w.jsx("span",{className:"text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/40",children:"v1.0"})]}),w.jsxs("div",{className:"flex items-center gap-6",children:[w.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono",children:[w.jsx(Ql,{className:"w-4 h-4 text-amber-400 animate-pulse"}),w.jsx("span",{className:"font-bold text-sm",children:t.coins})]}),s!=="MENU"&&w.jsx("button",{onClick:d,className:"p-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-800/40 text-cyan-400 border border-cyan-500/30 transition-all duration-200",title:"Main Menu",children:w.jsx(gf,{className:"w-5 h-5"})}),w.jsx("button",{onClick:u,className:"p-2 rounded-lg bg-purple-950/40 hover:bg-purple-800/40 text-purple-400 border border-purple-500/30 transition-all duration-200",title:"Toggle Audio",children:a?w.jsx(D1,{className:"w-5 h-5 text-red-400"}):w.jsx($0,{className:"w-5 h-5"})}),w.jsx("button",{onClick:h,className:"p-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-800/40 text-cyan-400 border border-cyan-500/30 transition-all duration-200",title:"Settings",children:w.jsx(_f,{className:"w-5 h-5"})})]})]})},F1=()=>{const{recentAchievement:s,dismissAchievementPopup:e}=Rn();return Bt.useEffect(()=>{if(s){const t=setTimeout(()=>{e()},4e3);return()=>clearTimeout(t)}},[s,e]),s?w.jsx("div",{className:"fixed bottom-6 right-6 z-50 animate-bounce",children:w.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 glass-panel rounded-xl neon-border-cyan bg-cyan-950/90 text-white shadow-2xl",children:[w.jsx("div",{className:"p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40",children:w.jsx(ss,{className:"w-6 h-6 animate-pulse"})}),w.jsxs("div",{children:[w.jsx("p",{className:"text-xs uppercase tracking-widest text-cyan-400 font-mono",children:"Achievement Unlocked!"}),w.jsx("h4",{className:"text-sm font-bold font-orbitron text-white",children:s})]}),w.jsx("button",{onClick:e,className:"ml-2 text-gray-400 hover:text-white transition-colors",children:w.jsx(I1,{className:"w-4 h-4"})})]})}):null},k1=()=>{const[s,e]=Bt.useState(0),[t,r]=Bt.useState(!1),[a,l]=Bt.useState(!1),u=x=>{e(x),mr.setTouchSteer(x),mr.setTouchThrottle(1)},d=()=>{e(0),mr.setTouchSteer(0),mr.setTouchThrottle(0)},h=()=>{r(!0),mr.setTouchHandbrake(!0)},p=()=>{r(!1),mr.setTouchHandbrake(!1)},g=()=>{l(!0),mr.setTouchNitro(!0)},_=()=>{l(!1),mr.setTouchNitro(!1)};return w.jsxs("div",{className:"fixed inset-0 pointer-events-none z-30 flex items-end justify-between p-4 md:p-6 select-none pb-6",children:[w.jsxs("div",{className:"flex gap-3 pointer-events-auto",children:[w.jsx("button",{onTouchStart:()=>u(-1),onTouchEnd:d,onMouseDown:()=>u(-1),onMouseUp:d,className:`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-cyan-500/40 flex items-center justify-center text-2xl md:text-3xl font-extrabold font-orbitron transition-all ${s===-1?"bg-cyan-500/40 scale-95 shadow-[0_0_20px_#00f3ff]":"bg-cyan-950/40 text-cyan-300"}`,children:"<"}),w.jsx("button",{onTouchStart:()=>u(1),onTouchEnd:d,onMouseDown:()=>u(1),onMouseUp:d,className:`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-cyan-500/40 flex items-center justify-center text-2xl md:text-3xl font-extrabold font-orbitron transition-all ${s===1?"bg-cyan-500/40 scale-95 shadow-[0_0_20px_#00f3ff]":"bg-cyan-950/40 text-cyan-300"}`,children:">"})]}),w.jsxs("div",{className:"flex gap-3 pointer-events-auto",children:[w.jsxs("button",{onTouchStart:h,onTouchEnd:p,onMouseDown:h,onMouseUp:p,className:`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-pink-500/40 flex flex-col items-center justify-center text-pink-300 transition-all ${t?"bg-pink-500/40 scale-95 shadow-[0_0_20px_#ff007f]":"bg-pink-950/40"}`,children:[w.jsx(X0,{className:"w-5 h-5 md:w-7 md:h-7 mb-0.5"}),w.jsx("span",{className:"text-[9px] md:text-[10px] font-bold font-orbitron",children:"DRIFT"})]}),w.jsxs("button",{onTouchStart:g,onTouchEnd:_,onMouseDown:g,onMouseUp:_,className:`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-amber-500/40 flex flex-col items-center justify-center text-amber-300 transition-all ${a?"bg-amber-500/40 scale-95 shadow-[0_0_20px_#ffaa00]":"bg-amber-950/40"}`,children:[w.jsx(xf,{className:"w-5 h-5 md:w-7 md:h-7 mb-0.5 animate-pulse"}),w.jsx("span",{className:"text-[9px] md:text-[10px] font-bold font-orbitron",children:"NITRO"})]})]})]})},O1=()=>{const{initSaveData:s}=Rn(),[e,t]=Bt.useState(0);return Bt.useEffect(()=>{const r=setInterval(()=>{t(a=>a>=100?(clearInterval(r),s(),100):a+5)},40);return()=>clearInterval(r)},[s]),w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 text-center space-y-4",children:[w.jsx("h1",{className:"text-6xl font-black tracking-widest neon-text-cyan font-orbitron animate-pulse",children:"NEON DRIFT"}),w.jsx("p",{className:"text-sm text-cyan-300/80 tracking-widest font-mono uppercase",children:"Initializing Synthwave Physics Engine..."}),w.jsx("div",{className:"w-80 h-3 glass-panel rounded-full overflow-hidden p-0.5 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,243,255,0.3)] mx-auto mt-8",children:w.jsx("div",{className:"h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full transition-all duration-75 shadow-[0_0_10px_#00f3ff]",style:{width:`${e}%`}})}),w.jsxs("div",{className:"flex justify-between w-80 text-xs font-mono text-cyan-400/60 mx-auto pt-1",children:[w.jsx("span",{children:"SYSTEM READY"}),w.jsxs("span",{children:[e,"%"]})]})]})]})},z1=()=>{const{setScreen:s,setGameMode:e}=Rn(),t=r=>{e(r),s("MAP_SELECT")};return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-purple-950/20 to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 text-center mb-6",children:[w.jsx("h1",{className:"text-6xl md:text-7xl font-black tracking-widest neon-text-cyan font-orbitron drop-shadow-2xl",children:"NEON DRIFT"}),w.jsx("p",{className:"text-cyan-300/80 font-mono tracking-widest text-sm uppercase mt-2",children:"CYBERPUNK ARCADE DRIFT SIMULATOR"})]}),w.jsxs("div",{className:"z-10 flex flex-col gap-3 w-80 md:w-96",children:[w.jsx("button",{onClick:()=>s("CAREER"),className:"group relative px-6 py-3.5 rounded-xl glass-panel neon-border-pink hover:bg-pink-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,0,127,0.3)]",children:w.jsxs("div",{className:"flex items-center gap-3",children:[w.jsx("div",{className:"p-2 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-400 group-hover:text-black transition-all",children:w.jsx(Y0,{className:"w-5 h-5"})}),w.jsxs("div",{className:"text-left",children:[w.jsx("span",{className:"block text-base font-bold font-orbitron text-white",children:"CAREER GRAND PRIX"}),w.jsx("span",{className:"text-[10px] text-pink-300/70 font-mono",children:"5 Cup progression championships"})]})]})}),w.jsx("button",{onClick:()=>t("ENDLESS"),className:"group relative px-6 py-3.5 rounded-xl glass-panel neon-border-cyan hover:bg-cyan-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,243,255,0.2)]",children:w.jsxs("div",{className:"flex items-center gap-3",children:[w.jsx("div",{className:"p-2 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all",children:w.jsx(ra,{className:"w-5 h-5 fill-current"})}),w.jsxs("div",{className:"text-left",children:[w.jsx("span",{className:"block text-base font-bold font-orbitron text-white",children:"ENDLESS DRIFT"}),w.jsx("span",{className:"text-[10px] text-cyan-300/70 font-mono",children:"Endless raceway with increasing heat"})]})]})}),w.jsx("button",{onClick:()=>t("TIME_TRIAL"),className:"group relative px-6 py-3.5 rounded-xl glass-panel neon-border-purple hover:bg-purple-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(157,78,221,0.2)]",children:w.jsxs("div",{className:"flex items-center gap-3",children:[w.jsx("div",{className:"p-2 rounded-lg bg-purple-500/20 text-purple-400 group-hover:bg-purple-400 group-hover:text-black transition-all",children:w.jsx(j0,{className:"w-5 h-5"})}),w.jsxs("div",{className:"text-left",children:[w.jsx("span",{className:"block text-base font-bold font-orbitron text-white",children:"TIME TRIAL"}),w.jsx("span",{className:"text-[10px] text-purple-300/70 font-mono",children:"Checkpoint racing against the clock"})]})]})}),w.jsx("button",{onClick:()=>t("DAILY_CHALLENGE"),className:"group relative px-6 py-3.5 rounded-xl glass-panel neon-border-pink hover:bg-pink-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,0,127,0.2)]",children:w.jsxs("div",{className:"flex items-center gap-3",children:[w.jsx("div",{className:"p-2 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-400 group-hover:text-black transition-all",children:w.jsx(mf,{className:"w-5 h-5"})}),w.jsxs("div",{className:"text-left",children:[w.jsx("span",{className:"block text-base font-bold font-orbitron text-white",children:"DAILY CHALLENGE"}),w.jsx("span",{className:"text-[10px] text-pink-300/70 font-mono",children:"Today's seeded track & rewards"})]})]})}),w.jsxs("div",{className:"grid grid-cols-3 gap-3 mt-2",children:[w.jsxs("button",{onClick:()=>s("GARAGE"),className:"p-2.5 glass-panel rounded-xl border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 flex flex-col items-center gap-1 transition-all hover:scale-105",children:[w.jsx(w1,{className:"w-4 h-4"}),w.jsx("span",{className:"text-[10px] font-bold font-orbitron",children:"GARAGE"})]}),w.jsxs("button",{onClick:()=>s("LEADERBOARD"),className:"p-2.5 glass-panel rounded-xl border border-purple-500/30 hover:bg-purple-500/20 text-purple-400 flex flex-col items-center gap-1 transition-all hover:scale-105",children:[w.jsx(ss,{className:"w-4 h-4"}),w.jsx("span",{className:"text-[10px] font-bold font-orbitron",children:"SCORES"})]}),w.jsxs("button",{onClick:()=>s("ACHIEVEMENTS"),className:"p-2.5 glass-panel rounded-xl border border-amber-500/30 hover:bg-amber-500/20 text-amber-400 flex flex-col items-center gap-1 transition-all hover:scale-105",children:[w.jsx(pf,{className:"w-4 h-4"}),w.jsx("span",{className:"text-[10px] font-bold font-orbitron",children:"BADGES"})]})]})]})]})},B1=()=>{const{progress:s,selectedVehicleId:e,selectVehicle:t,buyVehicle:r}=Rn(),[a,l]=Bt.useState(e),u=Bt.useRef(null),d=Bt.useRef(null),h=Bt.useRef(null),p=ns.find(E=>E.id===a)||ns[0],g=s.unlockedVehicles.includes(p.id),_=e===p.id,x=Bt.useRef(0);Bt.useEffect(()=>{if(u.current&&!d.current){const E=new G0;E.init(u.current),E.setVehicle(p),d.current=E;const T=()=>{d.current&&(x.current+=.015,d.current.update({sequence:0,timestamp:performance.now(),position:{x:0,y:0,z:0},velocity:{x:0,y:0,z:0},rotationY:x.current,driftAngle:0,speed:0,isDrifting:!1,nitroGauge:100,score:0,multiplier:1,nearMissCount:0},.016)),h.current=requestAnimationFrame(T)};T()}return()=>{h.current&&cancelAnimationFrame(h.current),d.current&&(d.current.destroy(),d.current=null)}},[]),Bt.useEffect(()=>{d.current&&d.current.setVehicle(p)},[p]);const S=async()=>{g?t(p.id):await r(p.id)};return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col md:flex-row items-center justify-between relative overflow-hidden pt-16 p-6",children:[w.jsxs("div",{className:"w-full md:w-3/5 h-64 md:h-full relative rounded-2xl overflow-hidden glass-panel border border-cyan-500/30",children:[w.jsx("div",{ref:u,className:"w-full h-full"}),w.jsx("div",{className:"absolute top-4 left-4 font-orbitron text-xl font-bold text-cyan-400 tracking-wider",children:p.name})]}),w.jsxs("div",{className:"w-full md:w-2/5 h-full flex flex-col justify-between gap-4 p-4 glass-panel rounded-2xl border border-purple-500/30 ml-0 md:ml-4",children:[w.jsxs("div",{children:[w.jsx("h3",{className:"text-xs uppercase tracking-widest text-purple-400 font-mono mb-3",children:"SELECT VEHICLE"}),w.jsx("div",{className:"grid grid-cols-5 gap-2",children:ns.map(E=>{const T=s.unlockedVehicles.includes(E.id),y=E.id===a;return w.jsxs("button",{onClick:()=>l(E.id),className:`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${y?"border-cyan-400 bg-cyan-500/20 shadow-[0_0_15px_#00f3ff]":T?"border-purple-500/40 bg-purple-950/20 hover:border-purple-400":"border-gray-800 bg-gray-900/40 opacity-60"}`,children:[w.jsx("span",{className:"text-[10px] font-bold font-orbitron truncate w-full text-center",children:E.name.split(" ")[0]}),!T&&w.jsx(vf,{className:"w-3 h-3 text-amber-400 mt-1"})]},E.id)})})]}),w.jsxs("div",{className:"space-y-3 font-mono text-sm",children:[w.jsx("p",{className:"text-xs text-gray-400 italic mb-2",children:p.description}),w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between text-xs text-cyan-300 mb-1",children:[w.jsxs("span",{className:"flex items-center gap-1.5",children:[w.jsx(b1,{className:"w-3.5 h-3.5"})," TOP SPEED"]}),w.jsxs("span",{children:[p.stats.topSpeed*4," km/h"]})]}),w.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-cyan-500/30",children:w.jsx("div",{className:"h-full bg-cyan-400",style:{width:`${p.stats.topSpeed/65*100}%`}})})]}),w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between text-xs text-purple-300 mb-1",children:[w.jsxs("span",{className:"flex items-center gap-1.5",children:[w.jsx(xf,{className:"w-3.5 h-3.5"})," ACCELERATION"]}),w.jsxs("span",{children:[p.stats.acceleration," m/s²"]})]}),w.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-purple-500/30",children:w.jsx("div",{className:"h-full bg-purple-400",style:{width:`${p.stats.acceleration/30*100}%`}})})]}),w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between text-xs text-pink-300 mb-1",children:[w.jsxs("span",{className:"flex items-center gap-1.5",children:[w.jsx(X0,{className:"w-3.5 h-3.5"})," DRIFT FACTOR"]}),w.jsxs("span",{children:[p.stats.driftFactor,"x"]})]}),w.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-pink-500/30",children:w.jsx("div",{className:"h-full bg-pink-400",style:{width:`${p.stats.driftFactor/2*100}%`}})})]}),w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between text-xs text-amber-300 mb-1",children:[w.jsxs("span",{className:"flex items-center gap-1.5",children:[w.jsx(N1,{className:"w-3.5 h-3.5"})," BOOST POWER"]}),w.jsxs("span",{children:[p.stats.boostPower,"x"]})]}),w.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-amber-500/30",children:w.jsx("div",{className:"h-full bg-amber-400",style:{width:`${p.stats.boostPower/2*100}%`}})})]})]}),w.jsx("button",{onClick:S,disabled:_||!g&&s.coins<p.price,className:`w-full py-4 rounded-xl font-orbitron font-bold tracking-wider text-center transition-all ${_?"bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 cursor-default":g?"bg-cyan-400 text-black hover:bg-cyan-300 shadow-[0_0_20px_#00f3ff]":s.coins>=p.price?"bg-amber-400 text-black hover:bg-amber-300 shadow-[0_0_20px_#ffaa00]":"bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed"}`,children:_?w.jsxs("span",{className:"flex items-center justify-center gap-2",children:[w.jsx(T1,{className:"w-5 h-5"})," EQUIPPED"]}):g?"EQUIP VEHICLE":`UNLOCK VEHICLE (${p.price} COINS)`})]})]})},V1=()=>{const{setScreen:s,gameMode:e,selectedTrackId:t,selectTrack:r}=Rn(),a=l=>{r(l),s("PLAYING")};return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 text-center mb-6",children:[w.jsx("h2",{className:"text-4xl font-extrabold tracking-wider neon-text-cyan font-orbitron",children:"SELECT RACEWAY"}),w.jsxs("p",{className:"text-xs text-cyan-300/80 font-mono tracking-widest uppercase mt-1",children:["MODE: ",e," // CHOOSE NEON ENVIRONMENT"]})]}),w.jsx("div",{className:"z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl",children:Vl.map(l=>{const u=t===l.id;return w.jsxs("div",{onClick:()=>r(l.id),className:`p-5 rounded-2xl glass-panel border cursor-pointer transition-all duration-300 hover:scale-105 flex flex-col justify-between ${u?"border-cyan-400 bg-cyan-950/40 shadow-[0_0_25px_rgba(0,243,255,0.4)]":"border-purple-500/30 bg-purple-950/10 hover:border-purple-400"}`,children:[w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between items-center mb-3",children:[w.jsx("span",{className:"text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40",children:l.difficulty}),w.jsx(Y0,{className:"w-4 h-4 text-cyan-400"})]}),w.jsx("h3",{className:"text-lg font-bold font-orbitron text-white mb-2",children:l.name}),w.jsx("p",{className:"text-xs text-gray-400 font-mono leading-relaxed mb-4",children:l.description})]}),w.jsxs("button",{onClick:d=>{d.stopPropagation(),a(l.id)},className:"w-full py-3 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_#00f3ff]",children:[w.jsx(ra,{className:"w-4 h-4 fill-current"})," RACE NOW"]})]},l.id)})})]})},G1=({onPause:s,timeRemaining:e})=>{const{liveScore:t,liveMultiplier:r,liveSpeedKmh:a,liveNitro:l,liveCoins:u,gameMode:d}=Rn();return w.jsxs("div",{className:"fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 md:p-6 select-none font-mono",children:[w.jsxs("div",{className:"flex justify-between items-start pointer-events-auto gap-2",children:[w.jsxs("div",{className:"glass-panel p-3 md:p-4 rounded-2xl neon-border-cyan bg-cyan-950/50",children:[w.jsx("p",{className:"text-[10px] md:text-xs text-cyan-400 uppercase tracking-widest",children:"DRIFT SCORE"}),w.jsx("h2",{className:"text-xl md:text-3xl font-extrabold font-orbitron text-white tracking-wider",children:t.toLocaleString()}),r>1&&w.jsxs("div",{className:"mt-1 inline-block px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-400 text-[10px] md:text-xs font-bold font-orbitron animate-pulse",children:[r,"x COMBO"]})]}),d==="TIME_TRIAL"&&w.jsxs("div",{className:"glass-panel px-4 py-2 md:px-6 md:py-3 rounded-2xl neon-border-pink bg-pink-950/50 text-center",children:[w.jsxs("p",{className:"text-[10px] md:text-xs text-pink-400 uppercase tracking-widest flex items-center justify-center gap-1",children:[w.jsx(j0,{className:"w-3.5 h-3.5"})," TIME"]}),w.jsxs("h3",{className:"text-lg md:text-2xl font-black font-orbitron text-white mt-0.5",children:[e!==void 0?e:0,"s"]})]}),w.jsxs("div",{className:"flex items-center gap-2",children:[w.jsxs("div",{className:"glass-panel px-3 py-2 rounded-xl border border-purple-500/30 bg-purple-950/40",children:[w.jsx("span",{className:"text-[10px] text-purple-400 uppercase block",children:"KM/H"}),w.jsx("span",{className:"text-lg md:text-2xl font-black font-orbitron text-white",children:a})]}),w.jsxs("div",{className:"glass-panel p-2 md:p-3 rounded-xl border border-amber-500/30 bg-amber-950/40 w-28 md:w-48",children:[w.jsxs("div",{className:"flex justify-between items-center text-[10px] text-amber-400 mb-1 font-orbitron font-bold",children:[w.jsxs("span",{className:"flex items-center gap-1",children:[w.jsx(xf,{className:"w-3 h-3 animate-pulse"})," NITRO"]}),w.jsxs("span",{children:[Math.floor(l),"%"]})]}),w.jsx("div",{className:"h-2 bg-gray-900 rounded-full overflow-hidden border border-amber-500/40",children:w.jsx("div",{className:"h-full bg-gradient-to-r from-amber-500 to-pink-500 rounded-full transition-all shadow-[0_0_10px_#ffaa00]",style:{width:`${l}%`}})})]}),w.jsx("button",{onClick:s,className:"p-2.5 md:p-3 rounded-xl glass-panel neon-border-cyan bg-cyan-950/50 text-cyan-400 hover:bg-cyan-800/40 transition-all pointer-events-auto shadow-[0_0_15px_#00f3ff]",title:"Pause Game",children:w.jsx(P1,{className:"w-4 h-4 md:w-5 md:h-5 fill-current"})})]})]}),w.jsx("div",{className:"flex justify-end pointer-events-none mb-24 md:mb-0",children:w.jsxs("div",{className:"glass-panel px-3 py-1.5 rounded-xl border border-amber-500/30 flex items-center gap-1.5 text-amber-300 text-xs",children:[w.jsx(Ql,{className:"w-3.5 h-3.5 text-amber-400"}),w.jsx("span",{className:"font-bold",children:u})]})})]})},H1=({onResume:s,onRestart:e})=>{const{setScreen:t}=Rn();return w.jsx("div",{className:"fixed inset-0 z-50 glass-panel bg-black/80 flex items-center justify-center p-6",children:w.jsxs("div",{className:"w-80 md:w-96 glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/90 text-center space-y-4",children:[w.jsx("h2",{className:"text-3xl font-black font-orbitron neon-text-cyan tracking-widest",children:"GAME PAUSED"}),w.jsx("p",{className:"text-xs font-mono text-cyan-300/70 uppercase",children:"SYSTEM STANDBY"}),w.jsxs("div",{className:"space-y-3 pt-4",children:[w.jsxs("button",{onClick:s,className:"w-full py-3.5 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_#00f3ff]",children:[w.jsx(ra,{className:"w-4 h-4 fill-current"})," RESUME RACE"]}),w.jsxs("button",{onClick:e,className:"w-full py-3.5 rounded-xl glass-panel border border-purple-500/40 text-purple-300 hover:bg-purple-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[w.jsx(q0,{className:"w-4 h-4"})," RESTART RACE"]}),w.jsxs("button",{onClick:()=>t("SETTINGS"),className:"w-full py-3.5 rounded-xl glass-panel border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[w.jsx(_f,{className:"w-4 h-4"})," SETTINGS"]}),w.jsxs("button",{onClick:()=>t("MENU"),className:"w-full py-3.5 rounded-xl glass-panel border border-red-500/40 text-red-400 hover:bg-red-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[w.jsx(gf,{className:"w-4 h-4"})," MAIN MENU"]})]})]})})},W1=({onPlayAgain:s})=>{const{lastRunSummary:e,setScreen:t,gameMode:r}=Rn();return e?w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-950/30 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 w-full max-w-md glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/40 text-center space-y-4",children:[w.jsx("h2",{className:"text-4xl font-black font-orbitron neon-text-pink tracking-widest",children:"RACE OVER"}),w.jsxs("p",{className:"text-xs font-mono text-pink-300/70 uppercase tracking-widest",children:["MODE: ",r," // TELEMETRY SUMMARY"]}),e.isNewHighScore&&w.jsxs("div",{className:"py-2 px-4 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-orbitron font-bold text-sm flex items-center justify-center gap-2 animate-bounce",children:[w.jsx(ss,{className:"w-5 h-5 text-amber-400"})," NEW HIGH SCORE!"]}),w.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-2",children:[w.jsxs("div",{className:"p-3 rounded-xl glass-panel border border-cyan-500/30 text-left",children:[w.jsx("span",{className:"text-[10px] text-cyan-400 font-mono block",children:"FINAL SCORE"}),w.jsx("span",{className:"text-xl font-bold font-orbitron text-white",children:e.score.toLocaleString()})]}),w.jsxs("div",{className:"p-3 rounded-xl glass-panel border border-pink-500/30 text-left",children:[w.jsxs("span",{className:"text-[10px] text-pink-400 font-mono flex items-center gap-1",children:[w.jsx(C1,{className:"w-3 h-3"})," MAX COMBO"]}),w.jsxs("span",{className:"text-xl font-bold font-orbitron text-white",children:[e.maxCombo,"x"]})]}),w.jsxs("div",{className:"p-3 rounded-xl glass-panel border border-amber-500/30 text-left col-span-2 flex justify-between items-center",children:[w.jsxs("div",{children:[w.jsx("span",{className:"text-[10px] text-amber-400 font-mono block",children:"COINS EARNED"}),w.jsxs("span",{className:"text-xl font-bold font-orbitron text-white",children:["+",e.coins," COINS"]})]}),w.jsx(Ql,{className:"w-8 h-8 text-amber-400 animate-pulse"})]})]}),w.jsxs("div",{className:"space-y-3 pt-4",children:[w.jsxs("button",{onClick:s,className:"w-full py-4 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_#00f3ff]",children:[w.jsx(q0,{className:"w-5 h-5"})," RACE AGAIN"]}),w.jsxs("button",{onClick:()=>t("MENU"),className:"w-full py-3.5 rounded-xl glass-panel border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2",children:[w.jsx(gf,{className:"w-4 h-4"})," MAIN MENU"]})]})]})]}):null},j1=()=>{const{leaderboard:s}=Rn(),[e,t]=Bt.useState("ENDLESS"),r=s.filter(a=>a.mode===e);return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-950/30 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 w-full max-w-2xl glass-panel p-6 rounded-2xl neon-border-purple bg-purple-950/30",children:[w.jsxs("div",{className:"flex justify-between items-center mb-6",children:[w.jsxs("div",{children:[w.jsxs("h2",{className:"text-3xl font-extrabold font-orbitron neon-text-purple tracking-wider flex items-center gap-2",children:[w.jsx(ss,{className:"w-7 h-7 text-amber-400"})," LEADERBOARD"]}),w.jsx("p",{className:"text-xs font-mono text-purple-300/70 uppercase",children:"TOP PERSISTENT HIGH SCORES"})]}),w.jsx("div",{className:"flex gap-2 font-mono text-xs",children:["ENDLESS","TIME_TRIAL","DAILY_CHALLENGE"].map(a=>w.jsx("button",{onClick:()=>t(a),className:`px-3 py-1.5 rounded-lg border transition-all ${e===a?"border-purple-400 bg-purple-500/30 text-purple-200 font-bold":"border-purple-500/20 text-gray-400 hover:text-white"}`,children:a.replace("_"," ")},a))})]}),w.jsx("div",{className:"space-y-2 font-mono max-h-96 overflow-y-auto pr-1",children:r.length===0?w.jsx("div",{className:"text-center py-12 text-gray-500 text-sm",children:"No high scores logged for this mode yet. Start a race!"}):r.map((a,l)=>w.jsxs("div",{className:`p-3 rounded-xl flex items-center justify-between border transition-all ${l===0?"border-amber-500/50 bg-amber-500/10 text-amber-300":l===1?"border-cyan-500/40 bg-cyan-500/10 text-cyan-300":l===2?"border-pink-500/40 bg-pink-500/10 text-pink-300":"border-gray-800 bg-gray-900/30 text-gray-300"}`,children:[w.jsxs("div",{className:"flex items-center gap-4",children:[w.jsxs("span",{className:"font-bold text-lg font-orbitron w-6 text-center",children:["#",l+1]}),w.jsxs("div",{children:[w.jsx("span",{className:"font-bold font-orbitron text-sm block",children:a.playerName}),w.jsxs("span",{className:"text-[10px] text-gray-400 flex items-center gap-2",children:[w.jsxs("span",{children:["VEHICLE: ",a.vehicleId.toUpperCase()]}),w.jsx("span",{children:"•"}),w.jsxs("span",{children:["MAX COMBO: ",a.maxCombo,"x"]})]})]})]}),w.jsxs("div",{className:"text-right",children:[w.jsx("span",{className:"font-bold text-lg font-orbitron block",children:a.score.toLocaleString()}),w.jsxs("span",{className:"text-[10px] text-gray-400 flex items-center justify-end gap-1",children:[w.jsx(mf,{className:"w-3 h-3"})," ",a.date]})]})]},a.id))})]})]})},X1=()=>{const{progress:s}=Rn();return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/20 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 w-full max-w-3xl glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/20",children:[w.jsxs("div",{className:"mb-6",children:[w.jsxs("h2",{className:"text-3xl font-extrabold font-orbitron neon-text-pink tracking-wider flex items-center gap-2",children:[w.jsx(pf,{className:"w-7 h-7 text-amber-400"})," ACHIEVEMENTS & BADGES"]}),w.jsxs("p",{className:"text-xs font-mono text-pink-300/70 uppercase mt-1",children:["UNLOCKED ",Object.keys(s.achievements).length," OF ",dd.length," BADGES"]})]}),w.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 font-mono",children:dd.map(e=>{const t=!!s.achievements[e.id]?.unlocked;return w.jsxs("div",{className:`p-4 rounded-xl border flex items-start gap-3 transition-all ${t?"border-amber-500/40 bg-amber-500/10 text-amber-200":"border-gray-800 bg-gray-900/40 text-gray-500 opacity-70"}`,children:[w.jsx("div",{className:`p-2.5 rounded-lg ${t?"bg-amber-500/20 text-amber-400":"bg-gray-800 text-gray-600"}`,children:t?w.jsx(A1,{className:"w-6 h-6"}):w.jsx(vf,{className:"w-6 h-6"})}),w.jsxs("div",{className:"flex-1",children:[w.jsxs("div",{className:"flex justify-between items-center mb-1",children:[w.jsx("h4",{className:"font-bold font-orbitron text-sm text-white",children:e.title}),w.jsxs("span",{className:"text-xs font-mono text-amber-400 flex items-center gap-1",children:[w.jsx(Ql,{className:"w-3 h-3"})," +",e.rewardCoins]})]}),w.jsx("p",{className:"text-xs text-gray-400 leading-relaxed",children:e.description})]})]},e.id)})})]})]})},Y1=()=>{const{setScreen:s,setGameMode:e,progress:t}=Rn(),r=new Date().toISOString().split("T")[0],a=t.dailyChallenge.lastCompletedDate===r,l=()=>{e("DAILY_CHALLENGE"),s("PLAYING")};return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-950/30 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 w-full max-w-lg glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/30 text-center space-y-4 font-mono",children:[w.jsx("div",{className:"inline-block p-3 rounded-2xl bg-pink-500/20 text-pink-400 border border-pink-500/40 mx-auto",children:w.jsx(mf,{className:"w-8 h-8"})}),w.jsx("h2",{className:"text-3xl font-extrabold font-orbitron neon-text-pink tracking-wider",children:"DAILY CHALLENGE"}),w.jsxs("p",{className:"text-xs text-pink-300/70 uppercase font-mono",children:["DATE: ",r," // SEEDED PROCEDURAL RACEWAY"]}),w.jsxs("div",{className:"p-4 rounded-xl glass-panel border border-pink-500/30 text-left space-y-2 text-sm",children:[w.jsxs("div",{className:"flex justify-between items-center text-xs text-pink-400 font-orbitron font-bold",children:[w.jsx("span",{children:"TARGET GOAL"}),w.jsx("span",{children:"20,000 PTS"})]}),w.jsx("p",{className:"text-xs text-gray-300 leading-relaxed",children:"Race on today's unique seed map without crashing. Clear the course to earn 200 Bonus Coins!"})]}),a?w.jsxs("div",{className:"py-4 px-6 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-orbitron font-bold text-sm flex items-center justify-center gap-2",children:[w.jsx(W0,{className:"w-5 h-5 text-amber-400"})," DAILY CHALLENGE COMPLETED TODAY!"]}):w.jsxs("button",{onClick:l,className:"w-full py-4 rounded-xl bg-pink-500 text-white font-orbitron font-bold text-sm hover:bg-pink-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_#ff007f]",children:[w.jsx(ra,{className:"w-5 h-5 fill-current"})," START DAILY RACE"]}),w.jsxs("div",{className:"pt-2 text-xs text-gray-400 flex items-center justify-center gap-2",children:[w.jsx(ss,{className:"w-4 h-4 text-amber-400"}),w.jsxs("span",{children:["YOUR DAILY BEST: ",t.dailyChallenge.highScore.toLocaleString()," PTS"]})]})]})]})},q1=()=>{const{progress:s,updateSettings:e,resetAllProgress:t,setScreen:r}=Rn(),a=h=>{const p=parseFloat(h.target.value);Kt.setVolumes(p,s.settings.sfxVolume,s.settings.musicVolume),e({masterVolume:p})},l=h=>{const p=parseFloat(h.target.value);Kt.setVolumes(s.settings.masterVolume,p,s.settings.musicVolume),e({sfxVolume:p})},u=h=>{const p=parseFloat(h.target.value);Kt.setVolumes(s.settings.masterVolume,s.settings.sfxVolume,p),e({musicVolume:p})},d=async()=>{confirm("Are you sure you want to reset all progress, scores, and unlocked vehicles?")&&(await t(),alert("Progress reset complete."))};return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 w-full max-w-xl glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/30 font-mono space-y-6",children:[w.jsxs("div",{className:"flex justify-between items-center border-b border-cyan-500/20 pb-4",children:[w.jsxs("h2",{className:"text-2xl font-extrabold font-orbitron neon-text-cyan tracking-wider flex items-center gap-2",children:[w.jsx(_f,{className:"w-6 h-6"})," SYSTEM SETTINGS"]}),w.jsxs("button",{onClick:()=>r("MENU"),className:"p-2 rounded-lg glass-panel border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs flex items-center gap-1.5 font-orbitron",children:[w.jsx(E1,{className:"w-4 h-4"})," BACK"]})]}),w.jsxs("div",{className:"space-y-4",children:[w.jsxs("h3",{className:"text-xs uppercase tracking-widest text-cyan-400 font-orbitron flex items-center gap-2",children:[w.jsx($0,{className:"w-4 h-4"})," AUDIO SYNTHESIZER"]}),w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between text-xs text-gray-300 mb-1",children:[w.jsx("span",{children:"MASTER VOLUME"}),w.jsxs("span",{children:[Math.round(s.settings.masterVolume*100),"%"]})]}),w.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.settings.masterVolume,onChange:a,className:"w-full accent-cyan-400 cursor-pointer"})]}),w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between text-xs text-gray-300 mb-1",children:[w.jsx("span",{children:"SFX VOLUME"}),w.jsxs("span",{children:[Math.round(s.settings.sfxVolume*100),"%"]})]}),w.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.settings.sfxVolume,onChange:l,className:"w-full accent-purple-400 cursor-pointer"})]}),w.jsxs("div",{children:[w.jsxs("div",{className:"flex justify-between text-xs text-gray-300 mb-1",children:[w.jsx("span",{children:"SYNTHWAVE MUSIC VOLUME"}),w.jsxs("span",{children:[Math.round(s.settings.musicVolume*100),"%"]})]}),w.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.settings.musicVolume,onChange:u,className:"w-full accent-pink-400 cursor-pointer"})]})]}),w.jsxs("div",{className:"space-y-3 pt-2 border-t border-cyan-500/20",children:[w.jsxs("h3",{className:"text-xs uppercase tracking-widest text-cyan-400 font-orbitron flex items-center gap-2",children:[w.jsx(R1,{className:"w-4 h-4"})," VISUAL EFFECTS"]}),w.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[w.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[w.jsx("span",{children:"NEON BLOOM GLOW"}),w.jsx("input",{type:"checkbox",checked:s.settings.bloomEnabled,onChange:h=>e({bloomEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]}),w.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[w.jsx("span",{children:"PARTICLE SMOKE & NITRO"}),w.jsx("input",{type:"checkbox",checked:s.settings.particlesEnabled,onChange:h=>e({particlesEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]}),w.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[w.jsx("span",{children:"SCREEN SHAKE IMPULSE"}),w.jsx("input",{type:"checkbox",checked:s.settings.screenShakeEnabled,onChange:h=>e({screenShakeEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]}),w.jsxs("label",{className:"flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer",children:[w.jsx("span",{children:"ON-SCREEN TOUCH CONTROLS"}),w.jsx("input",{type:"checkbox",checked:s.settings.touchControlsEnabled,onChange:h=>e({touchControlsEnabled:h.target.checked}),className:"accent-cyan-400 w-4 h-4 cursor-pointer"})]})]})]}),w.jsx("div",{className:"pt-2 border-t border-red-500/20",children:w.jsxs("button",{onClick:d,className:"w-full py-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30 text-xs font-orbitron font-bold flex items-center justify-center gap-2 transition-all",children:[w.jsx(L1,{className:"w-4 h-4"})," RESET ALL PLAYER DATA & HIGH SCORES"]})})]})]})},i0=[{id:"cup_1",name:"NEON INITIATION CUP",description:"Beginner circuit on Neon City Highway. Reach 15,000 pts to qualify.",targetScore:15e3,rewardCoins:200,trackId:"neon_highway"},{id:"cup_2",name:"SYNTHWAVE CIRCUIT",description:"High-velocity grid raceway. Reach 35,000 pts to claim the silver cup.",targetScore:35e3,rewardCoins:350,trackId:"cyber_grid"},{id:"cup_3",name:"OVERDRIVE GRAND PRIX",description:"Coastal sunset boulevard with tight curves. Target score: 60,000 pts.",targetScore:6e4,rewardCoins:500,trackId:"outrun_sunset"},{id:"cup_4",name:"CYBER APEX CHAMPIONSHIP",description:"Underground subterranean tunnel with heavy traffic. Target: 100,000 pts.",targetScore:1e5,rewardCoins:800,trackId:"techno_tunnel"},{id:"cup_5",name:"HYPERION LEGENDS CUP",description:"The ultimate drifter championship. Score 150,000 pts for total glory.",targetScore:15e4,rewardCoins:1200,trackId:"neon_highway"}],$1=()=>{const{setScreen:s,setGameMode:e,selectTrack:t,progress:r}=Rn(),a=u=>{t(u.trackId),e("CAREER"),s("PLAYING")},l=r.highScores.ENDLESS||0;return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6",children:[w.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/30 via-black to-black pointer-events-none"}),w.jsxs("div",{className:"z-10 w-full max-w-4xl glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/20 font-mono",children:[w.jsxs("div",{className:"flex justify-between items-center mb-6",children:[w.jsxs("div",{children:[w.jsxs("h2",{className:"text-3xl font-extrabold font-orbitron neon-text-cyan tracking-wider flex items-center gap-2",children:[w.jsx(ss,{className:"w-7 h-7 text-amber-400"})," CAREER GRAND PRIX"]}),w.jsx("p",{className:"text-xs text-cyan-300/70 uppercase",children:"PROGRESSED TROPHY CHAMPIONSHIPS"})]}),w.jsxs("div",{className:"px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center gap-2",children:[w.jsx(pf,{className:"w-4 h-4 text-amber-400"})," MAX SCORE: ",l.toLocaleString()]})]}),w.jsx("div",{className:"space-y-3 max-h-96 overflow-y-auto pr-1",children:i0.map((u,d)=>{const h=d===0||l>=i0[d-1].targetScore,p=l>=u.targetScore;return w.jsxs("div",{className:`p-4 rounded-xl border flex items-center justify-between transition-all ${p?"border-amber-500/50 bg-amber-500/10 text-amber-200":h?"border-cyan-500/40 bg-cyan-950/30 text-white":"border-gray-800 bg-gray-900/40 text-gray-500 opacity-60"}`,children:[w.jsxs("div",{className:"flex items-center gap-4",children:[w.jsx("div",{className:`p-3 rounded-xl border ${p?"bg-amber-500/20 border-amber-500/40 text-amber-400":"bg-cyan-950/40 border-cyan-500/30 text-cyan-400"}`,children:p?w.jsx(W0,{className:"w-6 h-6"}):h?w.jsx(ss,{className:"w-6 h-6"}):w.jsx(vf,{className:"w-6 h-6"})}),w.jsxs("div",{children:[w.jsx("h4",{className:"font-bold font-orbitron text-base text-white",children:u.name}),w.jsx("p",{className:"text-xs text-gray-300",children:u.description}),w.jsxs("span",{className:"text-[10px] text-amber-400 mt-1 block",children:["REWARD: +",u.rewardCoins," COINS"]})]})]}),w.jsx("div",{children:h?w.jsxs("button",{onClick:()=>a(u),className:"px-5 py-2.5 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-xs hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-[0_0_15px_#00f3ff]",children:[w.jsx(ra,{className:"w-4 h-4 fill-current"})," ENTER CUP"]}):w.jsx("span",{className:"text-xs text-gray-500 font-bold font-orbitron",children:"LOCKED"})})]},u.id)})})]})]})};function K1(){const{currentScreen:s,setScreen:e,gameMode:t,selectedVehicleId:r,selectedTrackId:a,updateLiveTelemetry:l,addRunCoins:u,finishRun:d,progress:h}=Rn(),p=Bt.useRef(null),g=Bt.useRef(null),[_,x]=Bt.useState(!1),[S,E]=Bt.useState(60);Bt.useEffect(()=>{if(s==="PLAYING"&&p.current){const I=ns.find(k=>k.id===r)||ns[0],D=Vl.find(k=>k.id===a)||Vl[0],P=new x1(I,D);g.current=P;const j=t==="DAILY_CHALLENGE"?new Date().toISOString().split("T")[0]:Date.now();P.init(p.current,t,j),P.setCallbacks({onScoreUpdate:(k,F,W,R)=>{l(k,F,W,R),t==="TIME_TRIAL"&&E(P.getTimeRemaining())},onCoinCollected:()=>{u(1)},onGameOver:(k,F,W)=>{d(k,F,W)}}),P.start(),x(!1)}return()=>{g.current&&(g.current.destroy(),g.current=null)}},[s,r,a,t,l,u,d]);const T=()=>{g.current&&(g.current.pause(),x(!0))},y=()=>{g.current&&(g.current.resume(),x(!1))},v=()=>{g.current&&(g.current.destroy(),g.current=null),e("PLAYING")};return w.jsxs("div",{className:"w-screen h-screen bg-[#05050d] text-white relative overflow-hidden select-none",children:[w.jsx(U1,{}),w.jsx(F1,{}),s==="LOADING"&&w.jsx(O1,{}),s==="MENU"&&w.jsx(z1,{}),s==="GARAGE"&&w.jsx(B1,{}),s==="MAP_SELECT"&&w.jsx(V1,{}),s==="PLAYING"&&w.jsxs("div",{className:"w-full h-full relative",children:[w.jsx("div",{ref:p,className:"w-full h-full"}),w.jsx(G1,{onPause:T,timeRemaining:S}),h.settings.touchControlsEnabled&&w.jsx(k1,{}),_&&w.jsx(H1,{onResume:y,onRestart:v})]}),s==="GAME_OVER"&&w.jsx(W1,{onPlayAgain:v}),s==="LEADERBOARD"&&w.jsx(j1,{}),s==="ACHIEVEMENTS"&&w.jsx(X1,{}),s==="DAILY_CHALLENGE"&&w.jsx(Y1,{}),s==="CAREER"&&w.jsx($1,{}),s==="SETTINGS"&&w.jsx(q1,{})]})}kv.createRoot(document.getElementById("root")).render(w.jsx(K1,{}));
