const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-n1B9Lte6.js","assets/index-Cyc1pByQ.js","assets/index-B_W8uQbr.css","assets/highlight-enCa5hPd.js"])))=>i.map(i=>d[i]);
import{_ as Ht,ag as Cr,r as Tu,b as Ct,Q as Ar,h as Dr,ah as Tr,w as Fr,a6 as Sr,d as en,o as qe,j as fe,m as zr,e as At,t as pn,u as Mr,aa as Rr,F as Fu,k as Lr,n as Ir,ai as Or}from"./index-Cyc1pByQ.js";/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */function Su(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,u=Array(n);t<n;t++)u[t]=e[t];return u}function Nr(e,n){var t=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(t==null||t===(typeof Symbol<"u"&&[][Symbol.iterator])||t===[]["@@iterator"]))return e;if(t!=null){var u,o,r,i,a=[],s=!0,l=!1;try{if(r=(t=t.call(e)).next,n!==0)for(;!(s=(u=r.call(t)).done)&&(a.push(u.value),a.length!==n);s=!0);}catch(d){l=!0,o=d}finally{try{if(!s&&(i=t.return)!=null&&(i=i.call(t),Object(i)!==i))return}finally{if(l)throw o}}return a}}function Pr(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function Br(e,n){return Nr(e,n)||qr(e,n)||Pr()}function qr(e,n){if(e){if(typeof e=="string")return Su(e,n);var t={}.toString.call(e).slice(8,-1);return t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set"?Array.from(e):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Su(e,n):void 0}}const jr=Object.entries,Hr=Object.keys,Ur=Object.setPrototypeOf,ho=Object.getPrototypeOf,bo=Object.getOwnPropertyDescriptor,ae=Object.freeze,X=Object.seal,nn=Object.create,mo=Reflect.apply,$r=Reflect.construct,H={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},oe=$(Array.prototype.forEach),Vr=$(Array.prototype.lastIndexOf),zu=$(Array.prototype.pop),tn=$(Array.prototype.push),Ut=$(Array.prototype.slice),Gr=$(Array.prototype.splice),mn=Array.isArray,Jn=Wt(Set),Qn=$(Set.prototype.add),bn=$(Set.prototype.has),Wr=$(Set.prototype.delete),Zr=Wt(Map),Mu=$(Map.prototype.get),Ru=$(Map.prototype.set),_e=$(String.prototype.toLowerCase),Dt=$(String.prototype.toString),Xr=$(String.prototype.match),fn=$(String.prototype.replace),le=$(String.prototype.indexOf),Yr=$(String.prototype.trim),Kr=$(Number.prototype.toString),Jr=$(Boolean.prototype.toString),Lu=typeof BigInt>"u"?null:$(BigInt.prototype.toString),Iu=typeof Symbol>"u"?null:$(Symbol.prototype.toString),de=$(Object.prototype.hasOwnProperty),Dn=$(Object.prototype.toString),Qr=RegExp.prototype.test,Q=function(n,t){return n instanceof RegExp&&(n.lastIndex=0),mo(Qr,n,[t])},Te=Wt(TypeError);function $(e){return function(n){for(var t=arguments.length,u=new Array(t>1?t-1:0),o=1;o<t;o++)u[o-1]=arguments[o];return mo(e,n,u)}}function Wt(e){return function(){for(var n=arguments.length,t=new Array(n),u=0;u<n;u++)t[u]=arguments[u];return $r(e,t)}}function O(e,n){let t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:_e;if(Ur(e,null),!mn(n))return e;let u=n.length;for(;u--;){const o=n[u];e[typeof o=="string"?t(o):o]=!0}return e}function ea(e){const n=[];for(let t=0;t<e.length;t++)n[t]=de(e,t)?e[t]:null;return n}function et(e){const n=nn(null);for(const u of jr(e)){var t=Br(u,2);const o=t[0],r=t[1];mn(r)?n[o]=ea(r):r&&typeof r=="object"&&r.constructor===Object?n[o]=et(r):n[o]=r}return n}function Tn(e){const n=nn(null),t=Hr(e);let u=t.length;for(;u--;)n[t[u]]=e[t[u]];return n}function na(e){switch(typeof e){case"string":return e;case"number":return Kr(e);case"boolean":return Jr(e);case"bigint":return Lu?Lu(e):"0";case"symbol":return Iu?Iu(e):"Symbol()";case"undefined":return Dn(e);case"function":case"object":{if(e===null)return Dn(e);const n=e,t=ve(n,"toString");if(typeof t=="function"){const u=t(n);return typeof u=="string"?u:Dn(u)}return Dn(e)}default:return Dn(e)}}function ve(e,n){for(;e!==null;){const u=bo(e,n);if(u){if(u.get)return $(u.get);if(typeof u.value=="function")return $(u.value)}e=ho(e)}function t(){return null}return t}function ta(e,n){for(;e!==null;){const t=bo(e,n);if(t)return t.get?$(t.get):null;e=ho(e)}return null}function ua(e){if(!e)return!1;try{return Q(e,""),!0}catch{return!1}}const Ou=ae(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Tt=ae(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Ft=ae(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),oa=ae(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),St=ae(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),ra=ae(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","none"]),Nu=ae(["#text"]),Pu=ae(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),zt=ae(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Bu=ae(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Xn=ae(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),aa=X(/{{[\w\W]*|^[\w\W]*}}/g),ia=X(/<%[\w\W]*|^[\w\W]*%>/g),ca=X(/\${[\w\W]*/g),qu=X(/{{|}}|\${|<%|%>/),sa=X(/[{}%$<]+$/g),la=X(/[^\t\n\f\r ]/),ju=X(/\u0000/g),da=X(/^data-[\-\w.\u00B7-\uFFFF]+$/),pa=X(/^aria-[\-\w]+$/),Hu=X(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),fa=X(/^(?:\w+script|data):/i),ha=X(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),ba=X(/^html$/i),ma=X(/^[a-z][.\w]*(-[.\w]+)+$/i),Mt=X(/<[/\w!]/g),ga=X(/<[/\w]/g),_a=X(/<[/\w]|^-?>|--!?>|<!-$/g),va=X(/<\/no(script|embed|frames)/i),Uu=X(/\/>/i),xa=X(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),ka=X(/^[\r\n\t ]+/);function wa(e){const n=e.getAttributes,t=e.getChildNodes,u=e.getParentNode,o=e.getShadowRoot,r=e.removeChild,i=e.MutationObserver,a=e.readNodeType,s=e.readNodeName,l=e.isDocumentFragment,d=e.stripAttributeNode,f=e.isPatchLinkageAttribute,g=e.transformCase,m=e.isAllowedAttribute,h=e.isSafeForXml,y=e.getRemoved,k=e.createNodeIterator,w=e.sanitizeNode,E=e.runShadowNodeHooks;let A=null,C=null;const _=function(){return{visitedNodes:A,returnCounts:C}},T=function(){A=Jn(),C=Zr()},I=function(F){A=F.visitedNodes,C=F.returnCounts},P=function(F,S){let N=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const L=[F];for(;L.length>0;){const ie=L.pop();if(S(ie)===!1)continue;if(N&&a(ie)===H.element){const Ce=o(ie);l(Ce)&&L.push(Ce)}const K=t(ie);if(K)for(let Ce=K.length-1;Ce>=0;--Ce)L.push(K[Ce])}},Y=function(F,S){const N=n(F);if(N)for(let L=N.length-1;L>=0;--L){const ie=N[L],K=ie&&ie.name;typeof K=="string"&&!(S&&m(K))&&d(F,ie,K)}},Z=function(F){P(F,S=>{a(S)===H.element&&Y(S,!0)})},ce=function(F){Z(F);const S=t(F);S&&oe(Ut(S),N=>{try{r(F,N)}catch{}}),a(F)===H.element&&Y(F,!1)},ne=function(F){const S=[];return P(F,N=>{S.push(N)},!0),S},q=function(F){let S=null;return i&&oe(F,N=>{a(N)===H.element&&g(s(N))==="selectedcontent"&&(S=S||new i(()=>{}),S.observe(N,{childList:!0}))}),S},B=function(F){oe(F.takeRecords(),S=>{oe(S.addedNodes,Z),oe(S.removedNodes,Z)}),F.disconnect()},te=function(F,S){const N=Jn();oe(ne(F),L=>{a(L)===H.element&&Qn(N,L)}),oe(S,L=>{a(L)===H.element&&!bn(N,L)&&Y(L,!0)})},ke=function(F,S){let N=!1;return oe(y(),L=>{L.element&&(N=N||L.element===F,Z(L.element))}),te(F,S),N},Ge=function(F,S){ce(F),ke(F,S)},pe=8,Ie="the tree kept changing during in-place sanitization; refusing to return it",We=function(F){if(!A)return;Qn(A,F);const S=Mu(C,F);if(S!==void 0){if(S>=pe)throw Te(Ie);Ru(C,F,S+1)}},ge=function(F){A&&(Wr(A,F),Mu(C,F)===void 0&&Ru(C,F,0))},on=function(F,S,N,L){const ie=k(F);let K;for(;K=ie.nextNode();)!bn(L,K)||bn(A,K)||(S&&E(K),w(K,N))};return{saveTracking:_,startTracking:T,restoreTracking:I,markVisited:We,unmarkVisited:ge,neutralizeSubtree:Z,neutralizePatchLinkage:function(F){h()&&P(F,S=>{const N=a(S);if(N===H.processingInstruction||N===H.comment&&Q(ga,S.data)){const L=S===F?null:u(S);return L&&(tn(y(),{element:S}),r(L,S)),!1}if(N===H.element){const L=S,ie=g(s(S));try{L.hasAttribute&&L.hasAttribute("patchsrc")&&L.removeAttribute("patchsrc"),L.hasAttribute&&L.hasAttribute("for")&&f("for",ie)&&L.removeAttribute("for")}catch{}}return!0})},collectLiveNodes:ne,observeMirrorTargets:q,neutralizeMirrorCopies:B,sanitizeUnvisitedNodes:function(F,S){const N=A;let L=null;const ie=()=>(L||(L=Jn(),oe(S,K=>{Qn(L,K)})),L);for(let K=0;;K++){const Ce=ne(F),G=[F];let kn=!1;if(oe(Ce,Oe=>{a(Oe)===H.documentFragment?tn(G,Oe):!kn&&!bn(N,Oe)&&(kn=bn(ie(),Oe))}),!kn)return;if(K>=pe)throw Te(Ie);oe(G,(Oe,lt)=>{on(Oe,lt>0,F,ie())})}},neutralizeDiscarded:ke,failClosed:Ge}}const ya=ae(O({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),Ea=ae(O({},["textarea","title"])),Ca=ae(O({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),Aa=function(){return typeof window>"u"?null:window},Da=function(n,t){if(typeof n!="object"||typeof n.createPolicy!="function")return null;let u=null;const o="data-tt-policy-suffix";t&&t.hasAttribute(o)&&(u=t.getAttribute(o));const r="dompurify"+(u?"#"+u:"");try{return n.createPolicy(r,{createHTML(i){return i},createScriptURL(i){return i}})}catch{return console.warn("TrustedTypes policy "+r+" could not be created."),null}},$u=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},je=function(n,t,u,o){return de(n,t)&&mn(n[t])?O(o.base?Tn(o.base):{},n[t],o.transform):u},Rt=function(n,t,u){const o=de(n,t)?n[t]:void 0;return o&&typeof o=="object"?et(o):u};function go(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Aa();const n=x=>go(x);if(n.version="3.5.2",n.removed=[],!e||!e.document||e.document.nodeType!==H.document||!e.Element)return n.isSupported=!1,n;let t=e.document;const u=t,o=e.HTMLTemplateElement,r=e.Node,i=e.Element,a=e.NodeFilter,s=e.DOMParser,l=e.MutationObserver,d=e.trustedTypes,f=i.prototype,g=ve(f,"removeChild"),m=ve(f,"removeAttributeNode"),h=ve(f,"nextSibling"),y=ve(f,"closest"),k=ve(f,"childNodes"),w=ve(f,"parentNode"),E=ve(f,"shadowRoot"),A=ve(f,"attributes"),C=r&&r.prototype?ve(r.prototype,"nodeType"):null,_=r&&r.prototype?ve(r.prototype,"nodeName"):null,T=r&&r.prototype?ve(r.prototype,"ownerDocument"):null,I=function(c){return C?C(c):c.nodeType},P=function(c){return _?_(c):c.nodeName},Y=u.currentScript,Z=Y&&_&&_e(_(Y))==="script"?Y:null,ce=ta(f,"namespaceURI"),ne=function(c){return ce?ce(c):c.namespaceURI},q=function(c){return I(c)===H.element?A(c):null};if(typeof o=="function"){const x=t.createElement("template");x.content&&x.content.ownerDocument&&(t=x.content.ownerDocument)}let B,te="",ke,Ge=!1,pe=0;const Ie=function(){if(pe>0)throw Te('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},We=function(c,p){Ie(),pe++;try{return B[c](p)}finally{pe--}},ge=function(c){return We("createHTML",c)},on=function(c){return We("createScriptURL",c)},ee=function(c){return B&&mt?ge(c):c},F=function(){return Ge||(ke=Da(d,Z),Ge=!0),ke},S=t,N=S.implementation,L=S.createNodeIterator,ie=S.createDocumentFragment,K=S.getElementsByTagName,Ce=u.importNode;let G=$u();n.isSupported=!!N&&typeof N.createDocument=="function";const kn=aa,Oe=ia,lt=ca,$o=da,Vo=pa,Go=fa,Wo=ha,Zo=ma;let tu=Hu,V=null;const dt=O({},[...Ou,...Tt,...Ft,...St,...Nu]);let W=null;const pt=O({},[...Pu,...zt,...Bu,...Xn]);let Ae=null,wn=null,uu=null,yn=null,On=null,ou=!0,ft=!0,ru=!1,ht=!0,Re=!1,Ze=!0,Xe=!1,Nn=!1,Pn=null,Bn=null,bt=!1,rn=!1,qn=!1,mt=!1,au=!0,iu=!1;const cu="user-content-";let gt=!0,_t=!1,Ye=null,an=!1,Ke=null;const su=O({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let lu=null;const du=O({},["audio","video","img","source","image","track"]);let pu=null;const fu=O({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),jn="http://www.w3.org/1998/Math/MathML",Hn="http://www.w3.org/2000/svg",we="http://www.w3.org/1999/xhtml";let cn=we,hu=null;const Xo=O({},[jn,Hn,we],Dt),Yo=ae(O({},["mi","mo","mn","ms","mtext"]));let vt=null;const Ko=ae(O({},["annotation-xml"]));let xt=null;const Jo=ae(nn(null)),Qo=O({},["title","style","font","a","script"]);let Je=null;const er=["application/xhtml+xml","text/html"],nr="text/html";let J=null,En=null,Un=null;const tr=t.createElement("form"),bu=function(c){return c instanceof RegExp||c instanceof Function},$n=function(){let c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!c||typeof c!="object")&&(c={}),c=et(c),Je=er.indexOf(c.PARSER_MEDIA_TYPE)===-1?nr:c.PARSER_MEDIA_TYPE,J=Je==="application/xhtml+xml"?Dt:_e,V=je(c,"ALLOWED_TAGS",dt,{transform:J}),W=je(c,"ALLOWED_ATTR",pt,{transform:J}),hu=je(c,"ALLOWED_NAMESPACES",Xo,{transform:Dt}),pu=je(c,"ADD_URI_SAFE_ATTR",fu,{transform:J,base:fu}),lu=je(c,"ADD_DATA_URI_TAGS",du,{transform:J,base:du}),Ke=je(c,"FORBID_CONTENTS",su,{transform:J}),wn=je(c,"FORBID_TAGS",nn(null),{transform:J}),uu=je(c,"FORBID_ATTR",nn(null),{transform:J}),an=de(c,"USE_PROFILES")?c.USE_PROFILES&&typeof c.USE_PROFILES=="object"?et(c.USE_PROFILES):c.USE_PROFILES:!1,ou=c.ALLOW_ARIA_ATTR!==!1,ft=c.ALLOW_DATA_ATTR!==!1,ru=c.ALLOW_UNKNOWN_PROTOCOLS||!1,ht=c.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Re=c.SAFE_FOR_TEMPLATES||!1,Ze=c.SAFE_FOR_XML!==!1,Xe=c.WHOLE_DOCUMENT||!1,rn=c.RETURN_DOM||!1,qn=c.RETURN_DOM_FRAGMENT||!1,mt=c.RETURN_TRUSTED_TYPE||!1,bt=c.FORCE_BODY||!1,au=c.SANITIZE_DOM!==!1,iu=c.SANITIZE_NAMED_PROPS||!1,gt=c.KEEP_CONTENT!==!1,_t=c.IN_PLACE||!1,tu=ua(c.ALLOWED_URI_REGEXP)?c.ALLOWED_URI_REGEXP:Hu,cn=typeof c.NAMESPACE=="string"?c.NAMESPACE:we,vt=Rt(c,"MATHML_TEXT_INTEGRATION_POINTS",Yo),xt=Rt(c,"HTML_INTEGRATION_POINTS",Ko);const p=Rt(c,"CUSTOM_ELEMENT_HANDLING",Jo);if(Ae=nn(null),de(p,"tagNameCheck")&&bu(p.tagNameCheck)&&(Ae.tagNameCheck=p.tagNameCheck),de(p,"attributeNameCheck")&&bu(p.attributeNameCheck)&&(Ae.attributeNameCheck=p.attributeNameCheck),de(p,"allowCustomizedBuiltInElements")&&typeof p.allowCustomizedBuiltInElements=="boolean"&&(Ae.allowCustomizedBuiltInElements=p.allowCustomizedBuiltInElements),X(Ae),Re&&(ft=!1),qn&&(rn=!0),an&&((de(c,"ALLOWED_TAGS")||de(c,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),V=O({},Nu),W=nn(null),an.html===!0&&(O(V,Ou),O(W,Pu)),an.svg===!0&&(O(V,Tt),O(W,zt),O(W,Xn)),an.svgFilters===!0&&(O(V,Ft),O(W,zt),O(W,Xn)),an.mathMl===!0&&(O(V,St),O(W,Bu),O(W,Xn))),yn=null,On=null,de(c,"ADD_TAGS")&&(typeof c.ADD_TAGS=="function"?yn=c.ADD_TAGS:mn(c.ADD_TAGS)&&(V===dt&&(V=Tn(V)),O(V,c.ADD_TAGS,J))),de(c,"ADD_ATTR")&&(typeof c.ADD_ATTR=="function"?On=c.ADD_ATTR:mn(c.ADD_ATTR)&&(W===pt&&(W=Tn(W)),O(W,c.ADD_ATTR,J))),de(c,"ADD_FORBID_CONTENTS")&&mn(c.ADD_FORBID_CONTENTS)&&(Ke===su&&(Ke=Tn(Ke)),O(Ke,c.ADD_FORBID_CONTENTS,J)),gt&&(V["#text"]=!0),Xe&&O(V,["html","head","body"]),V.table&&(V.tbody=!0,delete wn.tbody),c.TRUSTED_TYPES_POLICY){if(typeof c.TRUSTED_TYPES_POLICY.createHTML!="function")throw Te('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof c.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Te('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const b=B;B=c.TRUSTED_TYPES_POLICY;try{te=ge("")}catch(v){throw B=b,v}}else c.TRUSTED_TYPES_POLICY===null?(B=void 0,te=""):(B===void 0&&(B=F()),B&&typeof te=="string"&&(te=ge("")));En=ae(c)},mu=O({},[...Tt,...Ft,...oa]),gu=O({},[...St,...ra]),ur=function(c,p,b){return p===we?c==="svg":p===jn?c==="svg"&&(b==="annotation-xml"||vt[b]):!!mu[c]},or=function(c,p,b){return p===we?c==="math":p===Hn?c==="math"&&xt[b]:!!gu[c]},rr=function(c,p,b){return p===Hn&&!xt[b]||p===jn&&!vt[b]?!1:!gu[c]&&(Qo[c]||!mu[c])},ar=function(c){const p=ne(c),b=_e(P(c)),v=w(c);let z=cn,M="template";return v&&I(v)===H.element&&(z=ne(v),M=_e(P(v))),hu[p]?p===Hn?ur(b,z,M):p===jn?or(b,z,M):p===we?rr(b,z,M):Je==="application/xhtml+xml":!1},Ne=function(c){tn(n.removed,{element:c}),se.unmarkVisited(c);const p=c?w(c):null;if(!p)throw Te("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");g(p,c)},_u=function(c,p,b){try{m(c,p)}catch{try{c.removeAttribute(b)}catch{}}},sn=function(c,p,b){if(!b)try{b=p.getAttributeNode(c)}catch{b=null}if(tn(n.removed,{attribute:b||null,from:p}),b)_u(p,b,c);else try{p.removeAttribute(c)}catch{}if(c==="is")if(rn||qn)try{Ne(p)}catch{}else try{p.setAttribute(c,"")}catch{}},vu=function(c,p){return Ze?c==="patchsrc"?!0:c==="for"&&p!=="label"&&p!=="output":!1},se=wa({getAttributes:A,getChildNodes:k,getParentNode:w,getShadowRoot:E,removeChild:g,MutationObserver:l,readNodeType:I,readNodeName:P,isDocumentFragment:x=>ln(x),stripAttributeNode:_u,isPatchLinkageAttribute:vu,transformCase:x=>J(x),isAllowedAttribute:x=>!!W[J(x)],isSafeForXml:()=>Ze,getRemoved:()=>n.removed,createNodeIterator:x=>Cn(x),sanitizeNode(x,c){Zn(x,c)},runShadowNodeHooks(x){De(G.uponSanitizeShadowNode,x,null)}}),ir=function(c){const p=k(c)[0];p&&_e(P(p))==="remove"&&Ne(p)},xu=function(c){let p=null,b=null;if(bt)c="<remove></remove>"+c;else{const M=Xr(c,ka);b=M&&M[0]}Je==="application/xhtml+xml"&&cn===we&&(c='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+c+"</body></html>");const v=B?ge(c):c;if(cn===we)try{p=new s().parseFromString(v,Je)}catch{}if(!p||!p.documentElement){p=N.createDocument(cn,"template",null);try{p.documentElement.innerHTML=v}catch{}}const z=p.body||p.documentElement;return bt&&ir(z),c&&b&&z.insertBefore(t.createTextNode(b),z.childNodes[0]||null),cn===we?K.call(p,Xe?"html":"body")[0]:Xe?p.documentElement:z},Cn=function(c){let p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const b=T?T(c):c.ownerDocument;return L.call(b||c,c,(p?0:a.SHOW_ELEMENT)|a.SHOW_COMMENT|a.SHOW_TEXT|a.SHOW_PROCESSING_INSTRUCTION|a.SHOW_CDATA_SECTION,null)},Vn=function(c){return c=fn(c,kn," "),c=fn(c,Oe," "),c=fn(c,lt," "),c},kt=function(c){var p;wt(c);const b=(p=c.querySelectorAll)===null||p===void 0?void 0:p.call(c,"template");b&&oe(b,v=>{ln(v.content)&&kt(v.content)})},cr="table,tbody,thead,tfoot,tr,colgroup",sr="caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr",lr=O({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),dr=function(c){var p;if(Je==="application/xhtml+xml")return;const b=(p=c.querySelectorAll)===null||p===void 0?void 0:p.call(c,cr);!b||b.length===0||oe(b,v=>{oe(Ut(k(v)),z=>{const M=I(z);if(!(M===H.text?Q(la,z.data):M===H.element&&!lr[_e(P(z))]))return;let D=v;for(;D&&_e(P(D))!=="table";)D=D===c?null:w(D);const R=D&&D!==c?w(D):null;if(R)try{R.insertBefore(z,D)}catch{}})})},pr=function(c){var p;if(Je==="application/xhtml+xml")return!1;const b=(p=c.querySelectorAll)===null||p===void 0?void 0:p.call(c,sr);if(!b||b.length===0)return!1;let v=!1;return oe(b,z=>{if(v)return;const M=w(z),D=M&&I(M)===H.element?y(M,"table,caption,td,th"):null;D&&_e(P(D))!=="table"&&(v=!0)}),v},fr="{}%$<",hr="{}%>",br=function(c,p){return le(c,"{")!==-1&&le(p,"{")!==-1||le(c,"}")!==-1&&le(p,"}")!==-1||le(c,"$")!==-1&&le(p,"{")!==-1||le(c,"<")!==-1&&le(p,"%")!==-1||le(c,"%")!==-1&&le(p,">")!==-1},wt=function(c){dr(c),c.normalize();const p=Cn(c,!0);let b=null;const v=[];let z="",M="",D=p.nextNode();for(;D;){let R=D.data;if(Q(ju,R)&&(R=fn(R,ju,""),D.data=R),Q(qu,R)&&(R=Vn(R),D.data=R),R&&I(D)===H.text){const Pe=R[0],Qe=R.slice(-1);if(le(fr,Qe)!==-1&&(z+=Qe,tn(v,D)),le(hr,Pe)!==-1&&(M+=Pe),b){const be=b.data,Le=be[be.length-1]+R[0];Q(qu,Le)&&(b.data=Vn(be+R[0]))}b=D}D=p.nextNode()}br(z,M)&&pr(c)&&oe(v,R=>{R.data=fn(R.data,sa,"")})},Gn=function(c){const p=_?_(c):null;return typeof p!="string"||J(p)!=="form"?!1:typeof c.nodeName!="string"||typeof c.textContent!="string"||typeof c.removeChild!="function"||c.attributes!==A(c)||typeof c.removeAttribute!="function"||typeof c.removeAttributeNode!="function"||typeof c.getAttributeNode!="function"||typeof c.setAttribute!="function"||typeof c.namespaceURI!="string"||typeof c.insertBefore!="function"||typeof c.hasChildNodes!="function"||c.nodeType!==C(c)||c.childNodes!==k(c)},ku=function(c){if(!C||typeof c!="object"||c===null)return null;try{const p=C(c);return typeof p=="number"?p:null}catch{return null}},ln=function(c){return ku(c)===H.documentFragment},dn=function(c){return ku(c)!==null};function De(x,c,p){x.length!==0&&oe(x,b=>{b.call(n,c,p,En)})}const mr=function(c,p){const b=!!Ca[p],v=!!ya[p];return!b&&!v&&!Ea[p]||ne(c)!==we?!1:b?c.hasChildNodes():dn(c.firstElementChild)?!0:v&&typeof c.textContent=="string"&&Q(Mt,c.textContent)},gr=function(c,p,b,v){return!!(Ze&&b===H.element&&!(p==="body"&&w(c)===v)&&c.hasChildNodes()&&!dn(c.firstElementChild)&&Q(Mt,c.textContent)&&Q(Mt,c.innerHTML)||Ze&&b===H.element&&mr(c,p)||b===H.processingInstruction||Ze&&b===H.comment&&Q(_a,c.data))},Wn=function(c,p){if(c instanceof RegExp)return Q(c,p);if(c instanceof Function){for(var b=arguments.length,v=new Array(b>2?b-2:0),z=2;z<b;z++)v[z-2]=arguments[z];return!!c(p,...v)}return!1},_r=function(c,p,b){if(!wn[p]&&Eu(p)&&Wn(Ae.tagNameCheck,p))return!1;if(gt&&!Ke[p]&&!Ke[_e(p)]){const v=w(c),z=k(c);if(z&&v&&c!==b){const M=z.length;for(let D=M-1;D>=0;--D)v.insertBefore(z[D],h(c))}}return Ne(c),!0},wu=function(c,p,b,v){return c.length===0?p:p===b||p===v?Tn(p):p},An=function(c,p){return c===p||w(c)!==null?!1:(_t&&se.neutralizeSubtree(c),se.unmarkVisited(c),!0)},vr=function(c,p){if(se.markVisited(c),De(G.beforeSanitizeElements,c,null),An(c,p))return!0;if(Gn(c))return Ne(c),!0;const b=J(P(c)),v=I(c);if(V=wu(G.uponSanitizeElement,V,dt,Pn),De(G.uponSanitizeElement,c,{tagName:b,allowedTags:V}),An(c,p))return!0;if(gr(c,b,v,p))return Ne(c),!0;if((wn[b]||!V[b]&&!(yn&&yn(b)))&&_r(c,b,p))return!0;if(v===H.element&&!ar(c)||(b==="noscript"||b==="noembed"||b==="noframes")&&Q(va,c.innerHTML))return Ne(c),!0;if(Re&&v===H.text){const z=c.textContent,M=Vn(z);z!==M&&(tn(n.removed,{element:c.cloneNode()}),c.textContent=M)}return De(G.afterSanitizeElements,c,null),An(c,p)},yu=function(c,p,b){if(uu[p]||vu(p,c)||au&&(p==="id"||p==="name")&&(b in t||b in tr))return!1;if(ft&&Q($o,p)||ou&&Q(Vo,p))return!0;if(!(W[p]||On&&On(p,c)))return Eu(c)&&Wn(Ae.tagNameCheck,c)&&Wn(Ae.attributeNameCheck,p,c)||p==="is"&&Ae.allowCustomizedBuiltInElements&&Wn(Ae.tagNameCheck,b);if(pu[p])return!0;const v=fn(b,Wo,"");return Q(tu,v)||(p==="src"||p==="xlink:href"||p==="href")&&c!=="script"&&le(b,"data:")===0&&lu[c]||ru&&!Q(Go,v)?!0:!b},xr=O({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Eu=function(c){return!xr[_e(c)]&&Q(Zo,c)},kr=function(c,p,b,v){if(B&&typeof d=="object"&&typeof d.getAttributeType=="function"&&!b)switch(d.getAttributeType(c,p)){case"TrustedHTML":return ge(v);case"TrustedScriptURL":return on(v)}return v},wr=function(c,p,b,v){try{return b?c.setAttributeNS(b,p,v):c.setAttribute(p,v),Gn(c)?(Ne(c),!1):!0}catch{return sn(p,c),!1}},Cu=function(c,p){return Ze&&Q(xa,p)?!0:_e(c)==="attributename"&&le(p,"href")!==-1},yr=function(c,p){if(De(G.beforeSanitizeAttributes,c,null),An(c,p))return;const b=q(c);if(!b||Gn(c))return;W=wu(G.uponSanitizeAttribute,W,pt,Bn);const v={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:W,forceKeepAttr:void 0};let z=b.length;const M=J(P(c));for(;z--;){const D=b[z];if(!D)continue;const R=D.name,Pe=D.namespaceURI,Qe=D.value,be=J(R),Le=Qe;let j=R==="value"?Le:Yr(Le),Be=!1;if(v.attrName=be,v.attrValue=j,v.keepAttr=!0,v.forceKeepAttr=void 0,De(G.uponSanitizeAttribute,c,v),j=v.attrValue,iu&&(be==="id"||be==="name")&&le(j,cu)!==0&&(sn(R,c,D),j=cu+j,Be=!0),Cu(R,j)){sn(R,c,D);continue}if(!v.forceKeepAttr){if(!v.keepAttr){sn(R,c,D);continue}if(!ht&&Q(Uu,j)){sn(R,c,D);continue}if(Re&&(j=Vn(j)),!yu(M,be,j)){sn(R,c,D);continue}j=kr(M,be,Pe,j),j!==Le&&wr(c,R,Pe,j)&&Be&&zu(n.removed)}}De(G.afterSanitizeAttributes,c,null),An(c,p)},Zn=function(c,p){vr(c,p),yr(c,p),ln(c.content)&&yt(c.content)},Au=function(c){var p;if(!V.selectedcontent&&!yn)return;const b=(p=c.querySelectorAll)===null||p===void 0?void 0:p.call(c,"selectedcontent");!b||b.length===0||oe(Ut(b),v=>{const z=Cn(v);let M=z.nextNode();for(;M=z.nextNode();)Zn(M,v)})},Du=function(c){return Ye!==null&&bn(Ye,c)},yt=function(c){Ye&&Qn(Ye,c);let p=null;const b=Cn(c);for(De(G.beforeSanitizeShadowDOM,c,null);p=b.nextNode();)if(De(G.uponSanitizeShadowNode,p,null),Zn(p,c),I(p)===H.element){const v=E(p);ln(v)&&!Du(v)&&(Et(v),yt(v))}Au(c),Re&&wt(c),De(G.afterSanitizeShadowDOM,c,null)},Et=function(c){const p=[{node:c,shadow:null}];for(;p.length>0;){const b=p.pop();if(b.shadow){Du(b.shadow)||yt(b.shadow);continue}const v=b.node,z=I(v)===H.element,M=k(v);if(M)for(let D=M.length-1;D>=0;--D)p.push({node:M[D],shadow:null});if(z){const D=_?_(v):null;if(typeof D=="string"&&J(D)==="template"){const R=v.content;ln(R)&&p.push({node:R,shadow:null})}}if(z){const D=E(v);ln(D)&&p.push({node:null,shadow:D},{node:D,shadow:null})}}},Er=function(c){let p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},b=null,v=null,z=null,M=null;if(c||(c=""),typeof c!="string"&&!dn(c)&&(c=na(c),typeof c!="string"))throw Te("dirty is not a string, aborting");if(!n.isSupported)return c;Nn?(V=Pn,W=Bn):$n(p),Un=En,n.removed=[];const D=_t&&typeof c!="string"&&dn(c);let R=[];const Pe=se.saveTracking();if(Ye=dn(c)?Jn():null,D){se.neutralizePatchLinkage(c),R=se.collectLiveNodes(c);const j=P(c);if(typeof j=="string"){const Be=J(j);if(!V[Be]||wn[Be])throw se.failClosed(c,R),Te("root node is forbidden and cannot be sanitized in-place")}if(Gn(c))throw se.failClosed(c,R),Te("root node is clobbered and cannot be sanitized in-place");se.startTracking()}else if(dn(c)){b=xu("<!---->");const j=b.ownerDocument;v=j.importNode(c,!0);const Be=v.nodeType===H.element&&ne(v)===we;Be&&j.body&&v.nodeName==="BODY"?(j.documentElement.replaceChild(v,j.body),b=v):Be&&v.nodeName==="HTML"?(j.replaceChild(v,j.documentElement),b=v):b.appendChild(v),Et(b)}else{if(!rn&&!Re&&!Xe&&c.indexOf("<")===-1)return ee(c);if(b=xu(c),!b)return rn?null:mt?te:""}const Qe=D?c:b;let be=null;try{D&&(be=se.observeMirrorTargets(R),Et(c));const j=Cn(Qe);for(;z=j.nextNode();)Zn(z,Qe);D?se.sanitizeUnvisitedNodes(c,R):Au(b)}catch(j){throw D&&se.failClosed(c,R),j}finally{be&&se.neutralizeMirrorCopies(be),se.restoreTracking(Pe)}if(D){if(se.neutralizeDiscarded(c,R))throw Te("a node selected for removal could not be safely returned; refusing to sanitize in place");return Re&&kt(c),c}if(rn){if(Re&&kt(b),qn)for(M=ie.call(b.ownerDocument);b.firstChild;)M.appendChild(b.firstChild);else M=b;return(W.shadowroot||W.shadowrootmode)&&(M=Ce.call(u,M,!0)),M}Re&&wt(b);let Le=Xe?b.outerHTML:b.innerHTML;return Xe&&V["!doctype"]&&b.ownerDocument&&b.ownerDocument.doctype&&b.ownerDocument.doctype.name&&Q(ba,b.ownerDocument.doctype.name)&&(Le="<!DOCTYPE "+b.ownerDocument.doctype.name+`>
`+Le),ee(Le)};return n.sanitize=function(x){let c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const p=Un,b=V,v=W,z=n.removed,M=Ye;Un=null;try{return Er(x,c)}finally{Un=p,Ye=M,p&&(Nn||$n(p),V=b,W=v,n.removed=z)}},n.setConfig=function(){let x=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};$n(x),Nn=!0,Pn=V,Bn=W},n.clearConfig=function(){En=null,Nn=!1,Pn=null,Bn=null,B=ke,te=""},n.isValidAttribute=function(x,c,p){En||$n({});const b=J(x),v=J(c);return typeof p=="string"&&(Cu(c,p)||!ht&&Q(Uu,p))?!1:yu(b,v,p)},n.addHook=function(x,c){typeof c=="function"&&de(G,x)&&tn(G[x],c)},n.removeHook=function(x,c){if(de(G,x)){if(c!==void 0){const p=Vr(G[x],c);return p===-1?void 0:Gr(G[x],p,1)[0]}return zu(G[x])}},n.removeHooks=function(x){de(G,x)&&(G[x]=[])},n.removeAllHooks=function(){G=$u()},n}var Ta=go();const Fa=`/**
 * Colors: Solid
 * -------------------------------------------------------------------------- */
:root {
  --vp-c-white: #fff;
  --vp-c-black: #000;
  --vp-c-neutral: var(--vp-c-black);
  --vp-c-neutral-inverse: var(--vp-c-white);
}

[data-theme="dark"] {
  --vp-c-neutral: var(--vp-c-white);
  --vp-c-neutral-inverse: var(--vp-c-black);
}

/**
 * Colors: Palette
 *
 * The primitive colors used for accent colors. These colors are referenced
 * by functional colors such as "Text", "Background", or "Brand".
 *
 * Each colors have exact same color scale system with 3 levels of solid
 * colors with different brightness, and 1 soft color.
 *
 * - \`XXX-1\`: The most solid color used mainly for colored text. It must
 *   satisfy the contrast ratio against when used on top of \`XXX-soft\`.
 *
 * - \`XXX-2\`: The color used mainly for hover state of the button.
 *
 * - \`XXX-3\`: The color for solid background, such as bg color of the button.
 *    It must satisfy the contrast ratio with pure white (#ffffff) text on
 *    top of it.
 *
 * - \`XXX-soft\`: The color used for subtle background such as custom container
 *    or badges. It must satisfy the contrast ratio when putting \`XXX-1\` colors
 *    on top of it.
 *
 *    The soft color must be semi transparent alpha channel. This is crucial
 *    because it allows adding multiple "soft" colors on top of each other
 *    to create a accent, such as when having inline code block inside
 *    custom containers.
 * -------------------------------------------------------------------------- */
:root {
  --vp-c-gray-1: #dddde3;
  --vp-c-gray-2: #e4e4e9;
  --vp-c-gray-3: #ebebef;
  --vp-c-gray-soft: rgb(142 150 170 / 0.14);

  --vp-c-turquoise-1: #5086a1;
  --vp-c-turquoise-2: #6aa1b7;
  --vp-c-turquoise-3: #8cccd5;
  --vp-c-turquoise-soft: rgb(131 208 218 / 0.314);

  --vp-c-green-1: #18794e;
  --vp-c-green-2: #299764;
  --vp-c-green-3: #30a46c;
  --vp-c-green-soft: rgb(16 185 129 / 0.14);

  --vp-c-yellow-1: #915930;
  --vp-c-yellow-2: #946300;
  --vp-c-yellow-3: #9f6a00;
  --vp-c-yellow-soft: rgb(234 179 8 / 0.14);

  --vp-c-red-1: #b8272c;
  --vp-c-red-2: #d5393e;
  --vp-c-red-3: #e0575b;
  --vp-c-red-soft: rgb(244 63 94 / 0.14);

  --vp-c-purple-1: #6f42c1;
  --vp-c-purple-2: #7e4cc9;
  --vp-c-purple-3: #8e5cd9;
  --vp-c-purple-soft: rgb(159 122 234 / 0.14);

  --vp-c-sponsor: #db2777;
}

[data-theme="dark"] {
  --vp-c-gray-1: #515c67;
  --vp-c-gray-2: #414853;
  --vp-c-gray-3: #32363f;
  --vp-c-gray-soft: rgb(101 117 133 / 0.16);

  --vp-c-turquoise-1: #8cccd5;
  --vp-c-turquoise-2: #6aa1b7;
  --vp-c-turquoise-3: #5086a1;
  --vp-c-turquoise-soft: rgb(131 208 218 / 0.314);

  --vp-c-green-1: #3dd68c;
  --vp-c-green-2: #30a46c;
  --vp-c-green-3: #298459;
  --vp-c-green-soft: rgb(16 185 129 / 0.16);

  --vp-c-yellow-1: #f9b44e;
  --vp-c-yellow-2: #da8b17;
  --vp-c-yellow-3: #a46a0a;
  --vp-c-yellow-soft: rgb(234 179 8 / 0.16);

  --vp-c-red-1: #f66f81;
  --vp-c-red-2: #f14158;
  --vp-c-red-3: #b62a3c;
  --vp-c-red-soft: rgb(244 63 94 / 0.16);

  --vp-c-purple-1: #c8abfa;
  --vp-c-purple-2: #a879e6;
  --vp-c-purple-3: #8e5cd9;
  --vp-c-purple-soft: rgb(159 122 234 / 0.16);
}

/**
 * Colors: Background
 *
 * - \`bg\`: The bg color used for main screen.
 *
 * - \`bg-alt\`: The alternative bg color used in places such as "sidebar",
 *   or "code block".
 *
 * - \`bg-elv\`: The elevated bg color. This is used at parts where it "floats",
 *   such as "dialog".
 *
 * - \`bg-soft\`: The bg color to slightly distinguish some components from
 *   the page. Used for things like "carbon ads" or "table".
 * -------------------------------------------------------------------------- */
:root {
  --vp-c-bg: #fff;
  --vp-c-bg-alt: #f6f6f7;
  --vp-c-bg-elv: #fff;
  --vp-c-bg-soft: #f6f6f7;
  --vp-c-bg-safe: #f6f8fa;
}

[data-theme="dark"] {
  --vp-c-bg: #1b1b1f;
  --vp-c-bg-alt: #161618;
  --vp-c-bg-elv: #202127;
  --vp-c-bg-soft: #202127;
  --vp-c-bg-safe: #202127;
}

/**
 * Colors: Borders
 *
 * - \`divider\`: This is used for separators. This is used to divide sections
 *   within the same components, such as having separator on "h2" heading.
 *
 * - \`border\`: This is designed for borders on interactive components.
 *   For example this should be used for a button outline.
 *
 * - \`gutter\`: This is used to divide components in the page. For example
 *   the header and the lest of the page.
 * -------------------------------------------------------------------------- */
:root {
  --vp-c-border: #c2c2c4;
  --vp-c-divider: #e2e2e3;
  --vp-c-gutter: #e2e2e3;
}

[data-theme="dark"] {
  --vp-c-border: #3c3f44;
  --vp-c-divider: #2e2e32;
  --vp-c-gutter: #000;
}

/**
 * Colors: Text
 *
 * - \`text-1\`: Used for primary text.
 *
 * - \`text-2\`: Used for muted texts, such as "inactive menu" or "info texts".
 *
 * - \`text-3\`: Used for subtle texts, such as "placeholders" or "caret icon".
 * -------------------------------------------------------------------------- */
:root {
  --vp-c-text-1: rgb(60 60 67);
  --vp-c-text-2: rgb(60 60 67 / 0.78);
  --vp-c-text-3: rgb(60 60 67 / 0.56);

  --vp-c-text-dark-1: rgb(255 255 245 / 0.86);
  --vp-c-text-dark-2: rgb(235 235 245 / 0.6);
  --vp-c-text-dark-3: rgb(235 235 245 / 0.38);
}

[data-theme="dark"] {
  --vp-c-text-1: rgb(255 255 245 / 0.86);
  --vp-c-text-2: rgb(235 235 245 / 0.6);
  --vp-c-text-3: rgb(235 235 245 / 0.38);
}

/**
 * Colors: Function
 *
 * - \`default\`: The color used purely for subtle indication without any
 *   special meanings attached to it such as bg color for menu hover state.
 *
 * - \`brand\`: Used for primary brand colors, such as link text, button with
 *   brand theme, etc.
 *
 * - \`tip\`: Used to indicate useful information. The default theme uses the
 *   brand color for this by default.
 *
 * - \`warning\`: Used to indicate warning to the users. Used in custom
 *   container, badges, etc.
 *
 * - \`danger\`: Used to show error, or dangerous message to the users. Used
 *   in custom container, badges, etc.
 *
 * To understand the scaling system, refer to "Colors: Palette" section.
 * -------------------------------------------------------------------------- */
:root {
  --vp-c-default-1: var(--vp-c-gray-1);
  --vp-c-default-2: var(--vp-c-gray-2);
  --vp-c-default-3: var(--vp-c-gray-3);
  --vp-c-default-soft: var(--vp-c-gray-soft);

  --vp-c-brand-1: var(--vp-c-turquoise-1);
  --vp-c-brand-2: var(--vp-c-turquoise-2);
  --vp-c-brand-3: var(--vp-c-turquoise-3);
  --vp-c-brand-soft: var(--vp-c-turquoise-soft);

  /* DEPRECATED: Use \`--vp-c-brand-1\` instead. */
  --vp-c-brand: var(--vp-c-brand-1);

  --vp-c-tip-1: var(--vp-c-brand-1);
  --vp-c-tip-2: var(--vp-c-brand-2);
  --vp-c-tip-3: var(--vp-c-brand-3);
  --vp-c-tip-soft: var(--vp-c-brand-soft);

  --vp-c-note-1: var(--vp-c-brand-1);
  --vp-c-note-2: var(--vp-c-brand-2);
  --vp-c-note-3: var(--vp-c-brand-3);
  --vp-c-note-soft: var(--vp-c-brand-soft);

  --vp-c-success-1: var(--vp-c-green-1);
  --vp-c-success-2: var(--vp-c-green-2);
  --vp-c-success-3: var(--vp-c-green-3);
  --vp-c-success-soft: var(--vp-c-green-soft);

  --vp-c-important-1: var(--vp-c-purple-1);
  --vp-c-important-2: var(--vp-c-purple-2);
  --vp-c-important-3: var(--vp-c-purple-3);
  --vp-c-important-soft: var(--vp-c-purple-soft);

  --vp-c-warning-1: var(--vp-c-yellow-1);
  --vp-c-warning-2: var(--vp-c-yellow-2);
  --vp-c-warning-3: var(--vp-c-yellow-3);
  --vp-c-warning-soft: var(--vp-c-yellow-soft);

  --vp-c-danger-1: var(--vp-c-red-1);
  --vp-c-danger-2: var(--vp-c-red-2);
  --vp-c-danger-3: var(--vp-c-red-3);
  --vp-c-danger-soft: var(--vp-c-red-soft);

  --vp-c-caution-1: var(--vp-c-red-1);
  --vp-c-caution-2: var(--vp-c-red-2);
  --vp-c-caution-3: var(--vp-c-red-3);
  --vp-c-caution-soft: var(--vp-c-red-soft);
}

/**
 * Typography
 * -------------------------------------------------------------------------- */
:root {
  --vp-font-family-base:
    "Inter",
    ui-sans-serif,
    system-ui,
    sans-serif,
    "Apple Color Emoji",
    "Segoe UI Emoji",
    "Segoe UI Symbol",
    "Noto Color Emoji";
  --vp-font-family-mono:
    ui-monospace,
    "Menlo",
    "Monaco",
    "Consolas",
    "Liberation Mono",
    "Courier New",
    monospace;

  font-optical-sizing: auto;
}

:root:where(:lang(zh)),
:root:where(:lang(zh-CN)) {
  --vp-font-family-base:
    "Punctuation SC",
    "Inter",
    ui-sans-serif,
    system-ui,
    sans-serif,
    "Apple Color Emoji",
    "Segoe UI Emoji",
    "Segoe UI Symbol",
    "Noto Color Emoji";
}

/**
 * Shadows
 * -------------------------------------------------------------------------- */
:root {
  --vp-shadow-1: 0 1px 2px rgb(0 0 0 / 0.04), 0 1px 2px rgb(0 0 0 / 0.06);
  --vp-shadow-2: 0 3px 12px rgb(0 0 0 / 0.07), 0 1px 4px rgb(0 0 0 / 0.07);
  --vp-shadow-3: 0 12px 32px rgb(0 0 0 / 0.1), 0 2px 6px rgb(0 0 0 / 0.08);
  --vp-shadow-4: 0 14px 44px rgb(0 0 0 / 0.12), 0 3px 9px rgb(0 0 0 / 0.12);
  --vp-shadow-5: 0 18px 56px rgb(0 0 0 / 0.16), 0 4px 12px rgb(0 0 0 / 0.16);
}

[data-theme="dark"] {
  --vp-shadow-1: 0 1px 2px rgb(0 0 0 / 0.27), 0 1px 2px rgb(0 0 0 / 0.22);
  --vp-shadow-2: 0 3px 12px rgb(0 0 0 / 0.3), 0 1px 4px rgb(0 0 0 / 0.27);
  --vp-shadow-3: 0 12px 32px rgb(0 0 0 / 0.35), 0 2px 6px rgb(0 0 0 / 0.3);
  --vp-shadow-4: 0 14px 44px rgb(0 0 0 / 0.39), 0 3px 9px rgb(0 0 0 / 0.35);
  --vp-shadow-5: 0 18px 56px rgb(0 0 0 / 0.42), 0 4px 12px rgb(0 0 0 / 0.38);
}

/**
 * Transitions
 * -------------------------------------------------------------------------- */
:root {
  --vp-t-color: 250ms ease;
  --vp-t-transform: var(--vp-t-color);
}

/**
 * Z-indexes
 * -------------------------------------------------------------------------- */
:root {
  --vp-z-index-footer: 10;
  --vp-z-index-local-nav: 20;
  --vp-z-index-nav: 30;
  --vp-z-index-layout-top: 40;
  --vp-z-index-backdrop: 50;
  --vp-z-index-sidebar: 60;
  --vp-z-index-back-to-top: 70;
  --vp-z-index-overlay: 80;
  --vp-z-index-bulletin: 90;
}

/**
 * Layouts
 * -------------------------------------------------------------------------- */
:root {
  --vp-layout-max-width: 1440px;
  --content-width: var(--vp-layout-max-width);
}

/**
 * Component: Header Anchor
 * -------------------------------------------------------------------------- */
:root {
  --vp-header-anchor-symbol: "#";
}

/**
 * Component: Code
 * -------------------------------------------------------------------------- */
:root {
  --vp-code-line-height: 1.7;
  --vp-code-font-size: 0.875em;
  --vp-code-color: var(--vp-c-brand-1);
  --vp-code-link-color: var(--vp-c-brand-1);
  --vp-code-link-hover-color: var(--vp-c-brand-2);
  --vp-code-bg: var(--vp-c-default-soft);

  --vp-code-block-color: var(--vp-c-text-2);
  --vp-code-block-bg: var(--vp-c-bg-safe);
  --vp-code-block-divider-color: var(--vp-c-gutter);
  --vp-code-lang-color: var(--vp-c-text-3);

  --vp-code-line-highlight-color: var(--vp-c-default-soft);
  --vp-code-line-number-color: var(--vp-c-text-3);
  --vp-code-line-diff-add-color: var(--vp-c-green-soft);
  --vp-code-line-diff-add-symbol-color: var(--vp-c-green-1);
  --vp-code-line-diff-remove-color: var(--vp-c-red-soft);
  --vp-code-line-diff-remove-symbol-color: var(--vp-c-red-1);
  --vp-code-line-warning-color: var(--vp-c-yellow-soft);
  --vp-code-line-error-color: var(--vp-c-red-soft);

  --vp-code-tab-divider: var(--vp-code-block-divider-color);
  --vp-code-tab-text-color: var(--vp-c-text-2);
  --vp-code-tab-bg: var(--vp-code-block-bg);
  --vp-code-tab-hover-text-color: var(--vp-c-text-1);
  --vp-code-tab-active-text-color: var(--vp-c-text-1);
  --vp-code-tab-active-bar-color: var(--vp-c-brand-1);
}

/**
 * Component: Button
 * -------------------------------------------------------------------------- */
:root {
  --vp-button-brand-border: transparent;
  --vp-button-brand-text: var(--vp-c-white);
  --vp-button-brand-bg: var(--vp-c-brand-1);
  --vp-button-brand-hover-border: transparent;
  --vp-button-brand-hover-text: var(--vp-c-white);
  --vp-button-brand-hover-bg: var(--vp-c-brand-2);
  --vp-button-brand-active-border: transparent;
  --vp-button-brand-active-text: var(--vp-c-white);
  --vp-button-brand-active-bg: var(--vp-c-brand-1);
  --vp-button-alt-border: transparent;
  --vp-button-alt-text: var(--vp-c-text-1);
  --vp-button-alt-bg: var(--vp-c-default-3);
  --vp-button-alt-hover-border: transparent;
  --vp-button-alt-hover-text: var(--vp-c-text-1);
  --vp-button-alt-hover-bg: var(--vp-c-default-2);
  --vp-button-alt-active-border: transparent;
  --vp-button-alt-active-text: var(--vp-c-text-1);
  --vp-button-alt-active-bg: var(--vp-c-default-1);
}

[data-theme="dark"] {
  --vp-button-brand-bg: var(--vp-c-brand-2);
  --vp-button-brand-hover-bg: var(--vp-c-brand-1);
  --vp-button-brand-active-bg: var(--vp-c-brand-3);
}

/**
 * Component: Custom Block
 * -------------------------------------------------------------------------- */
:root {
  --vp-custom-block-font-size: 14px;
  --vp-custom-block-line-height: 24px;
  --vp-custom-block-code-font-size: 13px;

  --vp-custom-block-info-border: transparent;
  --vp-custom-block-info-text: var(--vp-c-text-1);
  --vp-custom-block-info-bg: var(--vp-c-default-soft);
  --vp-custom-block-info-code-bg: var(--vp-c-default-soft);

  --vp-custom-block-note-border: transparent;
  --vp-custom-block-note-text: var(--vp-c-text-1);
  --vp-custom-block-note-bg: var(--vp-c-default-soft);
  --vp-custom-block-note-code-bg: var(--vp-c-default-soft);

  --vp-custom-block-tip-border: transparent;
  --vp-custom-block-tip-text: var(--vp-c-text-1);
  --vp-custom-block-tip-bg: var(--vp-c-tip-soft);
  --vp-custom-block-tip-code-bg: var(--vp-c-tip-soft);

  --vp-custom-block-important-border: transparent;
  --vp-custom-block-important-text: var(--vp-c-text-1);
  --vp-custom-block-important-bg: var(--vp-c-important-soft);
  --vp-custom-block-important-code-bg: var(--vp-c-important-soft);

  --vp-custom-block-warning-border: transparent;
  --vp-custom-block-warning-text: var(--vp-c-text-1);
  --vp-custom-block-warning-bg: var(--vp-c-warning-soft);
  --vp-custom-block-warning-code-bg: var(--vp-c-warning-soft);

  --vp-custom-block-danger-border: transparent;
  --vp-custom-block-danger-text: var(--vp-c-text-1);
  --vp-custom-block-danger-bg: var(--vp-c-danger-soft);
  --vp-custom-block-danger-code-bg: var(--vp-c-danger-soft);

  --vp-custom-block-caution-border: transparent;
  --vp-custom-block-caution-text: var(--vp-c-text-1);
  --vp-custom-block-caution-bg: var(--vp-c-caution-soft);
  --vp-custom-block-caution-code-bg: var(--vp-c-caution-soft);

  --vp-custom-block-details-border: var(--vp-custom-block-info-border);
  --vp-custom-block-details-text: var(--vp-custom-block-info-text);
  --vp-custom-block-details-bg: var(--vp-custom-block-info-bg);
  --vp-custom-block-details-code-bg: var(--vp-custom-block-info-code-bg);
}

/**
 * Component: Input
 * -------------------------------------------------------------------------- */
:root {
  --vp-input-border-color: var(--vp-c-border);
  --vp-input-bg-color: var(--vp-c-bg-alt);
  --vp-input-switch-bg-color: var(--vp-c-default-soft);
}

/**
 * Component: Nav
 * -------------------------------------------------------------------------- */
:root {
  --vp-nav-height: 64px;
  --vp-nav-bg-color: var(--vp-c-bg);
  --vp-nav-screen-bg-color: var(--vp-c-bg);
  --vp-nav-logo-height: 24px;
}

.hide-nav {
  --vp-nav-height: 0px;
}

.hide-nav .vp-sidebar {
  --vp-nav-height: 22px;
}

/**
 * Component: Local Nav
 * -------------------------------------------------------------------------- */
:root {
  --vp-local-nav-bg-color: var(--vp-c-bg);
}

/**
 * Component: Sidebar
 * -------------------------------------------------------------------------- */
:root {
  --vp-sidebar-width: 272px;
  --vp-sidebar-bg-color: var(--vp-c-bg-alt);
}

/**
 * Colors Backdrop
 * -------------------------------------------------------------------------- */
:root {
  --vp-backdrop-bg-color: rgb(0 0 0 / 0.6);
}

/**
 * Component: Home
 * -------------------------------------------------------------------------- */
:root {
  --vp-home-hero-name-color: var(--vp-c-brand-1);
  --vp-home-hero-name-background: transparent;
  --vp-home-hero-image-background-image: none;
  --vp-home-hero-image-filter: none;
  --vp-c-text-hero-name: var(--vp-c-text-dark-1);
  --vp-c-text-hero-tagline: var(--vp-c-text-dark-2);
  --vp-c-text-hero-text: var(--vp-c-text-dark-1);
}

/**
 * Component: Friends
 * -------------------------------------------------------------------------- */
:root {
  --vp-friends-text-color: var(--vp-c-text-1);
  --vp-friends-bg-color: var(--vp-c-bg-alt);
  --vp-friends-name-color: var(--vp-c-text-2);
}

/**
 * Component: Badge
 * -------------------------------------------------------------------------- */
:root {
  --vp-badge-info-border: transparent;
  --vp-badge-info-text: var(--vp-c-text-2);
  --vp-badge-info-bg: var(--vp-c-default-soft);
  --vp-badge-tip-border: transparent;
  --vp-badge-tip-text: var(--vp-c-brand-1);
  --vp-badge-tip-bg: var(--vp-c-brand-soft);
  --vp-badge-warning-border: transparent;
  --vp-badge-warning-text: var(--vp-c-warning-1);
  --vp-badge-warning-bg: var(--vp-c-warning-soft);
  --vp-badge-danger-border: transparent;
  --vp-badge-danger-text: var(--vp-c-danger-1);
  --vp-badge-danger-bg: var(--vp-c-danger-soft);
}

/**
  * Component: Local Search
  * -------------------------------------------------------------------------- */
:root {
  --search-bg-color: var(--vp-c-default-soft);
  --search-text-color: var(--vp-c-text-2);
  --search-item-text-color: var(--vp-c-text-1);
  --search-item-focus-bg-color: var(--vp-c-bg-alt);
  --search-input-width: 8rem;
  --search-result-width: 20rem;
  --search-border-color: transparent;
  --search-accent-color: var(--vp-c-brand-1);
}

/**
 * Component: Bulletin
 * -------------------------------------------------------------------------- */
:root {
  --vp-bulletin-bg-color: var(--vp-c-bg);
  --vp-bulletin-text-color: var(--vp-c-text-1);
  --vp-bulletin-title-color: var(--vp-c-text-1);
  --vp-bulletin-font-size: 16px;
  --vp-bulletin-title-font-size: 18px;
  --vp-bulletin-line-height: 24px;
  --vp-bulletin-border-width: 2px;
  --vp-bulletin-border: conic-gradient(var(--vp-c-important-3), var(--vp-c-danger-3), var(--vp-c-success-3), var(--vp-c-important-3));
  --vp-bulletin-width: 320px;
}

/* md enhance code-tabs */
:root {
  --code-tabs-nav-text-color: var(--vp-c-text-1);
  --code-tabs-nav-bg-color: #eaeef1;
  --code-tabs-nav-hover-color: var(--vp-code-block-bg);
}

[data-theme="dark"] {
  --code-tabs-nav-bg-color: #3a404c;
  --code-tabs-nav-hover-color: #434a57;
}

/* md enhance hints */
:root,
[data-theme="dark"] {
  /* important */
  --important-title-color: var(--vp-c-text-1);
  --important-bg-color: var(--vp-c-purple-soft);
  --important-border-color: transparent;
  --important-code-bg-color: var(--vp-c-purple-soft);

  --info-title-color: var(--vp-c-text-1);
  --info-bg-color: var(--vp-custom-block-info-bg);
  --info-border-color: var(--vp-custom-block-info-border);
  --info-code-bg-color: var(--vp-custom-block-info-code-bg);

  --note-title-color: var(--vp-c-text-3);
  --note-bg-color: var(--vp-c-bg);
  --note-border-color: var(--vp-c-divider);
  --note-code-bg-color: var(--vp-c-default-soft);

  --tip-title-color: var(--vp-c-text-1);
  --tip-bg-color: var(--vp-custom-block-tip-bg);
  --tip-border-color: var(--vp-custom-block-tip-border);
  --tip-code-bg-color: var(--vp-custom-block-tip-code-bg);

  --warning-title-color: var(--vp-c-text-1);
  --warning-bg-color: var(--vp-custom-block-warning-bg);
  --warning-border-color: var(--vp-custom-block-warning-border);
  --warning-code-bg-color: var(--vp-custom-block-warning-code-bg);

  --caution-title-color: var(--vp-c-text-1);
  --caution-bg-color: var(--vp-custom-block-danger-bg);
  --caution-border-color: var(--vp-custom-block-danger-border);
  --caution-code-bg-color: var(--vp-custom-block-danger-code-bg);

  --detail-bg-color: var(--vp-custom-block-details-bg);
  --detail-text-color: inherit;
  --detail-code-bg-color: var(--vp-custom-block-details-code-bg);
}

/* md enhance code-demo */
:root {
  --code-demo-header-bg-color: var(--vp-c-bg-soft);
}

/* md enhance tabs */
:root {
  --tab-bg-color: var(--vp-c-bg);
  --tab-nav-bg-color: var(--vp-c-bg-soft);
  --tab-nav-hover-color: var(--tab-bg-color);
  --tab-nav-text-color: var(--vp-c-text-1);
}

:root {
  --code-bg-color: var(--vp-code-block-bg);
  --medium-zoom-bg-color: var(--vp-c-bg);
}

/* md power plot */
:root {
  --vp-c-plot-light: var(--vp-c-bg);
  --vp-c-bg-plot-light: var(--vp-c-text-1);
  --vp-c-plot-dark: var(--vp-c-bg);
  --vp-c-bg-plot-dark: var(--vp-c-text-2);
}

/**
 * plugin-photo-swipe
 * -------------------------------------------------------------------------- */
:root {
  --photo-swipe-bullet: var(--vp-c-bg);
  --photo-swipe-bullet-active: var(--vp-c-brand-1);
}

/**
 * post tag
 * -------------------------------------------------------------------------- */
.tag:not([class*="vp-tag-"]),
.tag.tag-gray {
  --vp-tag-color: var(--vp-c-text-3);
  --vp-tag-bg: var(--vp-c-default-soft);
  --vp-tag-hover-color: var(--vp-c-text-3);
}

.tag.tag-brand {
  --vp-tag-color: var(--vp-c-brand-1);
  --vp-tag-bg: var(--vp-c-brand-soft);
  --vp-tag-hover-color: var(--vp-c-brand-2);
}

/**
 * Compatible with \`vuepress\` guidelines
 * -------------------------------------------------------------------------- */
:root {
  --vp-c-accent: var(--vp-c-brand-1);
  --vp-c-accent-hover: var(--vp-c-brand-2);
  --vp-c-accent-bg: var(--vp-c-brand-3);
  --vp-c-accent-text: var(--vp-c-brand-1);
  --vp-c-accent-soft: var(--vp-c-brand-soft);

  --vp-c-text: var(--vp-c-text-1);
  --vp-c-text-mute: var(--vp-c-text-2);
  --vp-c-text-subtle: var(--vp-c-text-3);

  --vp-c-shadow: var(--vp-shadow-3);
  --vp-c-border-hard: var(--vp-c-border);

  --vp-c-control: var(--vp-c-default-3);
  --vp-c-control-hover: var(--vp-c-default-2);
  --vp-c-control-disabled: var(--vp-c-default-soft);
}

@media (prefers-reduced-motion: reduce) {
  *,
  ::before,
  ::after {
    background-attachment: initial !important;
    transition-delay: 0s !important;
    transition-duration: 0s !important;
    animation-duration: 1ms !important;
    animation-delay: -1ms !important;
    animation-iteration-count: 1 !important;

    scroll-behavior: auto !important;
  }
}

:where(#app) *,
:where(#app) ::before,
:where(#app) ::after {
  box-sizing: border-box;
}

html {
  font-size: 16px;
  line-height: 1.4;

  scroll-padding-top: 48px;
}

@media (min-width: 960px) {
  html {
    scroll-padding-top: 112px;
  }
}

@media (min-width: 1120px) {
  html {
    scroll-padding-top: 64px;
  }
}

body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-synthesis: style weight;
  text-rendering: optimizelegibility;
  -webkit-text-size-adjust: 100%;
}

html[data-theme="dark"] {
  color-scheme: dark;
}

body {
  width: 100%;
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
  font-family: var(--vp-font-family-base);
  font-weight: 400;
  line-height: 24px;
  background-color: var(--vp-c-bg);

  direction: ltr;
}

html,
body {
  color: var(--vp-c-text-1);
  transition: var(--vp-t-color);
  transition-property: color, background-color;

  scrollbar-width: thin;
}

html.bg-gray body {
  background-color: var(--vp-c-bg-alt);
}

main {
  display: block;
}

:where(#app) h1,
:where(#app) h2,
:where(#app) h3,
:where(#app) h4,
:where(#app) h5,
:where(#app) h6 {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
}

:where(#app) p {
  margin: 0;
}

:where(#app) strong,
:where(#app) b {
  font-weight: 600;
}

/**
 * Avoid 300ms click delay on touch devices that support the \`touch-action\`
 * CSS property.
 *
 * In particular, unlike most other browsers, IE11+Edge on Windows 10 on
 * touch devices and IE Mobile 10-11 DON'T remove the click delay when
 * \`<meta name="viewport" content="width=device-width">\` is present.
 * However, they DO support removing the click delay via
 * \`touch-action: manipulation\`.
 *
 * See:
 * - http://v4-alpha.getbootstrap.com/content/reboot/#click-delay-optimization-for-touch
 * - http://caniuse.com/#feat=css-touch-action
 * - http://patrickhlauke.github.io/touch/tests/results/#suppressing-300ms-delay
 */
a,
area,
button,
[role="button"],
input,
label,
select,
summary,
textarea {
  touch-action: manipulation;
}

a {
  color: inherit;
  text-decoration: inherit;
}

:where(#app) ol,
:where(#app) ul {
  padding: 0;
  margin: 0;
  list-style: none;
}

blockquote {
  margin: 0;
}

:where(#app) pre,
:where(#app) code,
:where(#app) kbd,
:where(#app) samp {
  font-family: var(--vp-font-family-mono);
}

:where(#app) img,
:where(#app) svg,
video,
canvas,
audio,
:where(#app) iframe,
embed,
object {
  display: block;
}

figure {
  margin: 0;
}

:where(#app) img,
:where(#app) video {
  max-width: 100%;
  height: auto;
}

:where(#app) button,
:where(#app) input,
:where(#app) optgroup,
:where(#app) select,
:where(#app) textarea {
  padding: 0;
  line-height: inherit;
  color: inherit;
  border: 0;
}

:where(#app) textarea {
  resize: vertical;
}

:where(#app) select {
  -webkit-appearance: none;
  appearance: none;
}

:where(#app) input {
  background-color: transparent;
}

:where(#app) button {
  padding: 0;
  font-family: inherit;
  background-color: transparent;
  background-image: none;
}

:where(#app) button:enabled,
:where(#app) [role="button"]:enabled {
  cursor: pointer;
}

:where(#app) button:focus,
:where(#app) button:focus-visible {
  outline: 1px dotted;
  outline: 4px auto -webkit-focus-ring-color;
}

:where(#app) button:focus:not(:focus-visible) {
  outline: none !important;
}

:where(#app) input:focus,
:where(#app) textarea:focus,
:where(#app) select:focus {
  outline: none;
}

:where(#app) table {
  border-collapse: collapse;
}

:where(#app) input:-ms-input-placeholder,
:where(#app) textarea:-ms-input-placeholder {
  color: var(--vp-c-text-3);
  transition: color var(--vp-t-color);
}

:where(#app) input::-ms-input-placeholder,
:where(#app) textarea::-ms-input-placeholder {
  color: var(--vp-c-text-3);
  transition: color var(--vp-t-color);
}

:where(#app) input::placeholder,
:where(#app) textarea::placeholder {
  color: var(--vp-c-text-3);
  transition: color var(--vp-t-color);
}

:where(#app) input::-webkit-outer-spin-button,
:where(#app) input::-webkit-inner-spin-button {
  margin: 0;
  -webkit-appearance: none;
}

:where(#app) input[type="number"] {
  -moz-appearance: textfield;
  appearance: textfield;
}

:where(#app) fieldset {
  padding: 0;
  margin: 0;
}

h1,
h2,
h3,
h4,
h5,
h6,
li,
p {
  overflow-wrap: break-word;
}

vite-error-overlay {
  z-index: 9999;
}

mjx-container {
  display: inline-block;
  margin: auto 2px;
  vertical-align: middle;
}

mjx-container > svg {
  display: inline-block;
  margin: auto;
}

[class^="vpi-"],
[class*=" vpi-"],
.vp-icon {
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: middle;
}

[class^="vpi-"].bg,
[class*=" vpi-"].bg {
  background-color: transparent;
  background-image: var(--icon);
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

[class^="vpi-"]:not(.bg),
[class*=" vpi-"]:not(.bg) {
  color: inherit;
  background-color: currentcolor;
  -webkit-mask: var(--icon) no-repeat;
  mask: var(--icon) no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
}

.vp-icon.iconify {
  background-color: unset;
}

.vp-icon.iconfont::before {
  display: block;
  line-height: 1;
}

/* internal icons - used under ISC from https://lucide.dev/ */
.vpi-align-left {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M21 6H3M15 12H3M17 18H3'/%3E%3C/svg%3E");
}

.vpi-arrow-right,
.vpi-arrow-down,
.vpi-arrow-left,
.vpi-arrow-up {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M5 12h14M12 5l7 7-7 7'/%3E%3C/svg%3E");
}

.vpi-chevron-right,
.vpi-chevron-down,
.vpi-chevron-left,
.vpi-chevron-up {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m9 18 6-6-6-6'/%3E%3C/svg%3E");
}

.vpi-chevron-down,
.vpi-arrow-down {
  transform: rotate(90deg);
}

.vpi-chevron-left,
.vpi-arrow-left {
  transform: rotate(180deg);
}

.vpi-chevron-up,
.vpi-arrow-up {
  transform: rotate(-90deg);
}

.vpi-square-pen {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7'/%3E%3Cpath d='M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z'/%3E%3C/svg%3E");
}

.vpi-plus {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M5 12h14M12 5v14'/%3E%3C/svg%3E");
}

.vpi-sun {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3Cpath d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'/%3E%3C/svg%3E");
}

.vpi-moon {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'/%3E%3C/svg%3E");
}

.vpi-more-horizontal {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='1'/%3E%3Ccircle cx='19' cy='12' r='1'/%3E%3Ccircle cx='5' cy='12' r='1'/%3E%3C/svg%3E");
}

.vpi-languages {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6'/%3E%3C/svg%3E");
}

.vpi-external-link {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' aria-hidden='true' focusable='false' viewBox='0 0 24 24' %3E %3Cpath d='M0 0h24v24H0V0z' fill='none' /%3E %3Cpath d='M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5H9z' fill='currentColor' /%3E %3C/svg%3E");
}

.vpi-lock {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E %3Cpath fill='currentColor' d='M18 8h-1V7c0-2.757-2.243-5-5-5S7 4.243 7 7v1H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2M9 7c0-1.654 1.346-3 3-3s3 1.346 3 3v1H9zm4 8.723V18h-2v-2.277c-.595-.346-1-.984-1-1.723a2 2 0 1 1 4 0c0 .738-.405 1.376-1 1.723' /%3E %3C/svg%3E");
}

.vpi-loading {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'%3E%3Ccircle cx='18' cy='12' r='0' fill='%23000'%3E%3Canimate attributeName='r' begin='.67' calcMode='spline' dur='1.5s' keySplines='0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8' repeatCount='indefinite' values='0;2;0;0'/%3E%3C/circle%3E%3Ccircle cx='12' cy='12' r='0' fill='%23000'%3E%3Canimate attributeName='r' begin='.33' calcMode='spline' dur='1.5s' keySplines='0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8' repeatCount='indefinite' values='0;2;0;0'/%3E%3C/circle%3E%3Ccircle cx='6' cy='12' r='0' fill='%23000'%3E%3Canimate attributeName='r' begin='0' calcMode='spline' dur='1.5s' keySplines='0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8;0.2 0.2 0.4 0.8' repeatCount='indefinite' values='0;2;0;0'/%3E%3C/circle%3E%3C/svg%3E");
}

.vpi-print {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='currentColor' d='M16 8V5H8v3H6V3h12v5zM4 10h16zm14 2.5q.425 0 .713-.288T19 11.5q0-.425-.288-.712T18 10.5q-.425 0-.712.288T17 11.5q0 .425.288.713T18 12.5M16 19v-4H8v4zm2 2H6v-4H2v-6q0-1.275.875-2.137T5 8h14q1.275 0 2.138.863T22 11v6h-4zm2-6v-4q0-.425-.288-.712T19 10H5q-.425 0-.712.288T4 11v4h2v-2h12v2z' /%3E%3C/svg%3E");
}

.vpi-books {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='32' d='M256 160c16-63.16 76.43-95.41 208-96a15.94 15.94 0 0 1 16 16v288a16 16 0 0 1-16 16c-128 0-177.45 25.81-208 64c-30.37-38-80-64-208-64c-9.88 0-16-8.05-16-17.93V80a15.94 15.94 0 0 1 16-16c131.57.59 192 32.84 208 96m0 0v288' /%3E%3C/svg%3E");
}

.vpi-clock {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E %3Cpath fill='currentColor' d='M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z' /%3E %3C/svg%3E");
}

.vpi-tag {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E %3Cg fill='currentColor'%3E %3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z' /%3E %3C/g%3E %3C/svg%3E");
}

.vpi-user {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 256 256'%3E %3Cpath fill='currentColor' d='M230.92 212c-15.23-26.33-38.7-45.21-66.09-54.16a72 72 0 1 0-73.66 0c-27.39 8.94-50.86 27.82-66.09 54.16a8 8 0 1 0 13.85 8c18.84-32.56 52.14-52 89.07-52s70.23 19.44 89.07 52a8 8 0 1 0 13.85-8M72 96a56 56 0 1 1 56 56a56.06 56.06 0 0 1-56-56' /%3E %3C/svg%3E");
}

.vpi-folder {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E %3Cg fill='currentColor'%3E %3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z' /%3E %3C/g%3E %3C/svg%3E");
}

.vpi-archive {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cpath fill='currentColor' d='m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h36a4 4 0 0 0 4-4v-20h-7.73a8.17 8.17 0 0 1-8.27-7.47a8 8 0 0 1 8-8.53h8v-16h-7.73a8.17 8.17 0 0 1-8.27-7.47a8 8 0 0 1 8-8.53h8v-16h-7.73a8.17 8.17 0 0 1-8.27-7.47a8 8 0 0 1 8-8.53h8v-7.73a8.18 8.18 0 0 1 7.47-8.25a8 8 0 0 1 8.53 8v8h7.73a8.17 8.17 0 0 1 8.25 7.47a8 8 0 0 1-8 8.53h-8v16h7.73a8.17 8.17 0 0 1 8.25 7.47a8 8 0 0 1-8 8.53h-8v16h7.73a8.17 8.17 0 0 1 8.25 7.47a8 8 0 0 1-8 8.53h-8v20a4 4 0 0 0 4 4h84a16 16 0 0 0 16-16V88a8 8 0 0 0-2.28-5.66M152 88V44l44 44Z' /%3E%3C/svg%3E");
}

.vpi-category {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 20 20'%3E%3Cpath fill='%23000' d='M5 7h13v10H2V4h7l2 2H4v9h1z'/%3E%3C/svg%3E");
}

.vpi-posts-ext {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='currentColor' d='M22 3H5a2 2 0 0 0-2 2v4h2V5h17v14H5v-4H3v4a2 2 0 0 0 2 2h17a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2M7 15v-2H0v-2h7V9l4 3zm13-2h-7v-2h7zm0-4h-7V7h7zm-3 8h-4v-2h4z' /%3E%3C/svg%3E");
}

.vpi-location {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E %3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E %3Ccircle cx='12' cy='10' r='3' /%3E %3Cpath d='M12 2a8 8 0 0 0-8 8c0 1.892.402 3.13 1.5 4.5L12 22l6.5-7.5c1.098-1.37 1.5-2.608 1.5-4.5a8 8 0 0 0-8-8' /%3E %3C/g%3E %3C/svg%3E");
}

.vpi-organization {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E %3Cpath fill='currentColor' d='M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5M3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75m4 3A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75M7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5M3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75M7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5' /%3E %3C/svg%3E");
}

.vpi-back-to-top {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' d='M24.008 14.1V42M12 26l12-12l12 12M12 6h24' /%3E%3C/svg%3E");
}

.vpi-folder {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 1024 1024'%3E%3Cpath fill='%23000' d='M880 298.4H521L403.7 186.2a8.15 8.15 0 0 0-5.5-2.2H144c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V330.4c0-17.7-14.3-32-32-32'/%3E%3C/svg%3E");
}

.vpi-folder-open {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 1024 1024'%3E%3Cpath fill='%23000' d='M928 444H820V330.4c0-17.7-14.3-32-32-32H473L355.7 186.2a8.15 8.15 0 0 0-5.5-2.2H96c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h698c13 0 24.8-7.9 29.7-20l134-332c1.5-3.8 2.3-7.9 2.3-12c0-17.7-14.3-32-32-32m-180 0H238c-13 0-24.8 7.9-29.7 20L136 643.2V256h188.5l119.6 114.4H748z'/%3E%3C/svg%3E");
}

.vpi-post {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'%3E%3Cpath fill='%23000' d='M20 22H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1m-1-2V4H5v16zM7 6h4v4H7zm0 6h10v2H7zm0 4h10v2H7zm6-9h4v2h-4z'/%3E%3C/svg%3E");
}

.vpi-close {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z'/%3E%3Cpath fill='%23000' d='m12 14.122l5.303 5.303a1.5 1.5 0 0 0 2.122-2.122L14.12 12l5.304-5.303a1.5 1.5 0 1 0-2.122-2.121L12 9.879L6.697 4.576a1.5 1.5 0 1 0-2.122 2.12L9.88 12l-5.304 5.304a1.5 1.5 0 1 0 2.122 2.12z'/%3E%3C/g%3E%3C/svg%3E");
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.vp-icon {
  margin: 0 0.3em;
}

.smooth {
  scroll-behavior: smooth;
}

/* ----------------- Transition ------------------------ */
.fade-slide-y-enter-active {
  transition: 0.15s ease !important;
  transition-property: opacity, transform;
}

.fade-slide-y-leave-active {
  transition: 0.15s cubic-bezier(0, 1, 0.3, 1) !important;
  transition-property: opacity, transform;
}

.fade-slide-y-enter-from,
.fade-slide-y-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.fade-slide-x-enter-active {
  transition: 0.15s ease !important;
  transition-property: opacity, transform;
}

.fade-slide-x-leave-active {
  transition: 0.25s cubic-bezier(0, 1, 0.3, 1) !important;
  transition-property: opacity, transform;
}

.fade-slide-x-enter-from,
.fade-slide-x-leave-to {
  opacity: 0 !important;
  transform: translateX(-10px) !important;
}

/* ----------------- Image Display Light / Dark Mode ------------------ */
[data-theme="dark"] .vp-doc img:where(.github-light, .light) {
  display: none;
}

[data-theme="light"] .vp-doc img:where(.github-dark, .dark) {
  display: none;
}

/* ----------------- Read More Link ------------------ */
.vp-doc a.read-more,
.vp-doc a.readmore {
  position: relative;
  display: block;
  padding: 8px 22px 8px calc(1.25em + 16px);
  margin: 16px 0;
  font-size: inherit;
  font-size: 14px;
  font-weight: inherit;
  color: currentcolor;
  text-decoration: none;
  background-color: var(--vp-c-bg-safe);
  border: dashed 1px var(--vp-c-divider);
  border-radius: 8px;
  transition: border-color var(--vp-t-color), background-color var(--vp-t-color);
}

.vp-doc a.read-more:hover,
.vp-doc a.readmore:hover {
  color: currentcolor;
  background-color: var(--vp-c-bg-soft);
  border: solid 1px var(--vp-c-brand-2);
}

.vp-doc a.read-more::before,
.vp-doc a.readmore::before {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%23000' d='M20 22H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1M7 4H5v16h14V4h-5v9l-3.5-2L7 13z'/%3E%3C/svg%3E");

  position: absolute;
  top: 50%;
  left: 16px;
  display: inline-block;
  width: 1em;
  height: 1em;
  color: var(--vp-c-brand-1);
  vertical-align: middle;
  content: "";
  background-color: currentcolor;
  -webkit-mask: var(--icon) no-repeat;
  mask: var(--icon) no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  transform: translateY(-50%);
}

.vp-doc a.read-more[href*="://"]::after,
.vp-doc a.readmore[target=_blank]::after {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 14px !important;
  height: 14px !important;
  margin: 0 !important;
  color: var(--vp-c-text-3) !important;
}

.vp-doc a.read-more[href*="://"]:hover::after,
.vp-doc a.readmore[target=_blank]:hover::after {
  color: var(--vp-c-brand-2) !important;
}

.vp-doc a.read-more :where(strong),
.vp-doc a.readmore :where(strong) {
  color: var(--vp-c-brand-1);
}

.vp-doc {
  position: relative;
}

/**
 * Headings
 * -------------------------------------------------------------------------- */
.vp-doc h1,
.vp-doc h2,
.vp-doc h3,
.vp-doc h4,
.vp-doc h5,
.vp-doc h6 {
  position: relative;
  font-weight: 600;
  color: var(--vp-c-text-1);
  overflow-wrap: break-word;
  outline: none;
}

.vp-doc h1 {
  font-size: 28px;
  line-height: 40px;
  letter-spacing: -0.02em;
}

.vp-doc h2 {
  padding-top: 24px;
  margin: 48px 0 16px;
  font-size: 24px;
  line-height: 32px;
  letter-spacing: -0.02em;
  border-top: 1px solid var(--vp-c-divider);
  transition: border-top var(--vp-t-color), color var(--vp-t-color);
}

.vp-doc h2:first-of-type {
  padding-top: 12px;
  margin-top: 32px;
  border-top: none;
}

.vp-doc h3 {
  margin: 32px 0 16px;
  font-size: 20px;
  line-height: 28px;
  letter-spacing: -0.01em;
}

.vp-doc h4 {
  margin: 24px 0 16px;
  font-size: 18px;
  line-height: 24px;
  letter-spacing: -0.01em;
}

.vp-doc h5,
.vp-doc h6 {
  margin: 24px 0 16px;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: -0.01em;
}

.vp-doc .header-anchor {
  position: relative;
  color: currentcolor;
  text-decoration: none;
}

.vp-doc .header-anchor::before {
  position: absolute;
  left: -0.75em;
  font-size: 0.8em;
  color: var(--vp-c-brand-1);
  content: var(--vp-header-anchor-symbol);
  opacity: 0;
  transition: color var(--vp-t-color);
}

.vp-doc .header-anchor:hover {
  color: inherit;
}

.vp-doc .header-anchor:hover::before {
  opacity: 1;
}

.vp-doc .header-anchor:focus-visible {
  outline: none;
}

.vp-doc .header-anchor:focus-visible::before {
  position: absolute;
  left: -0.75em;
  color: var(--vp-c-brand-1);
  content: var(--vp-header-anchor-symbol);
  outline: auto;
}

@media (min-width: 768px) {
  .vp-doc h1 {
    font-size: 32px;
    line-height: 40px;
    letter-spacing: -0.02em;
  }
}

.vp-doc img {
  display: inline-block;
}

.vp-doc a img + span {
  margin-left: 0.2rem;
}

/**
 * Paragraph and inline elements
 * -------------------------------------------------------------------------- */
.vp-doc p,
.vp-doc summary {
  margin: 16px 0;
  color: var(--vp-c-text-1);
  transition: color var(--vp-t-color);
}

.vp-doc p {
  line-height: 28px;
}

.vp-doc blockquote {
  position: relative;
  padding: 8px 20px 8px 36px;
  margin: 16px 0;
  color: var(--vp-c-text-3);
  background-color: var(--vp-c-default-soft);
  border-radius: 8px;
  transition: background-color var(--vp-t-color), color var(--vp-t-color);
}

.vp-doc blockquote::before {
  position: absolute;
  top: 0;
  left: 4px;
  font-size: 32px;
  color: var(--vp-c-text-1);
  content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%23000' d='M3.691 6.292C5.094 4.771 7.217 4 10 4h1v2.819l-.804.161c-1.37.274-2.323.813-2.833 1.604A2.9 2.9 0 0 0 6.925 10H10a1 1 0 0 1 1 1v7c0 1.103-.897 2-2 2H3a1 1 0 0 1-1-1v-5l.003-2.919c-.009-.111-.199-2.741 1.688-4.789M20 20h-6a1 1 0 0 1-1-1v-5l.003-2.919c-.009-.111-.199-2.741 1.688-4.789C16.094 4.771 18.217 4 21 4h1v2.819l-.804.161c-1.37.274-2.323.813-2.833 1.604A2.9 2.9 0 0 0 17.925 10H21a1 1 0 0 1 1 1v7c0 1.103-.897 2-2 2'/%3E%3C/svg%3E");
  opacity: 0.3;
}

.vp-doc blockquote > p {
  margin: 0;
  font-size: 16px;
  color: inherit;
}

.vp-doc a {
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color var(--vp-t-color), opacity var(--vp-t-color), text-underline-offset var(--vp-t-color);
}

@media print {
  .vp-doc a[href^="http://"]::after, .vp-doc a[href^="https://"]::after {
    content: " (" attr(href) ") ";
  }
}

.vp-doc :not(h1, h2, h3, h4, h5, h6) a:hover {
  color: var(--vp-c-brand-2);
  text-underline-offset: 5px;
}

.vp-doc strong {
  font-weight: 600;
}

/**
 * Lists
 * -------------------------------------------------------------------------- */
.vp-doc ul,
.vp-doc ol {
  padding-left: 1.25rem;
  margin: 16px 0;
}

.vp-doc ul {
  list-style: disc;
}

.vp-doc ol {
  list-style: decimal;
}

.vp-doc li + li {
  margin-top: 8px;
}

.vp-doc li > ol,
.vp-doc li > ul {
  margin: 8px 0 0;
}

/**
 * Table
 * -------------------------------------------------------------------------- */
.vp-doc table {
  display: table;
  margin: 20px 0;
  overflow-x: auto;
  border-collapse: collapse;
}

.vp-doc tr {
  background-color: var(--vp-c-bg);
  border-top: 1px solid var(--vp-c-divider);
  transition: var(--vp-t-color);
  transition-property: background-color, border-top;
}

.vp-doc tr:nth-child(2n) {
  background-color: var(--vp-c-bg-soft);
}

.vp-doc th,
.vp-doc td {
  padding: 8px 16px;
  border: 1px solid var(--vp-c-divider);
  transition: border var(--vp-t-color);
}

.vp-doc th {
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-align: left;
  background-color: var(--vp-c-bg-soft);
  transition: var(--vp-t-color);
  transition-property: color, background-color, border;
}

.vp-doc td {
  font-size: 14px;
}

/**
 * Decorational elements
 * -------------------------------------------------------------------------- */
.vp-doc hr {
  margin: 16px 0;
  border: none;
  border-top: 1px solid var(--vp-c-divider);
  transition: border-top var(--vp-t-color);
}

/**
 * inline Code
 * -------------------------------------------------------------------------- */

.vp-doc :not(pre, h1, h2, h3, h4, h5, h6) > code {
  font-size: var(--vp-code-font-size);
  color: var(--vp-code-color);
  transition: color var(--vp-t-color);
}

.vp-doc :not(pre) > code {
  padding: 3px 6px;
  background-color: var(--vp-code-bg);
  border-radius: 4px;
  transition: color var(--vp-t-color), background-color var(--vp-t-color);
}

.vp-doc h1 > code,
.vp-doc h2 > code,
.vp-doc h3 > code,
.vp-doc h4 > code {
  font-size: 0.9em;
}

.vp-doc a > code {
  color: var(--vp-code-link-color);
  transition: color var(--vp-t-color);
}

.vp-doc a:hover > code {
  color: var(--vp-code-link-hover-color);
}

/**
 * External links
 * -------------------------------------------------------------------------- */
:is(.vp-external-link-icon, .vp-doc a[href*="://"],
.vp-doc a[target=_blank])::after {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' aria-hidden='true' focusable='false' viewBox='0 0 24 24' %3E %3Cpath d='M0 0h24v24H0V0z' fill='none' /%3E %3Cpath d='M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5H9z' fill='currentColor' /%3E %3C/svg%3E");

  display: inline-block;
  flex-shrink: 0;
  width: 11px;
  height: 11px;
  margin-top: -1px;
  margin-left: 4px;
  color: var(--vp-c-text-3);
  background: currentcolor;
  -webkit-mask-image: var(--icon);
  mask-image: var(--icon);
}

.vp-external-link-icon:not(.no-icon)::after {
  content: "";
}

/* prettier-ignore */
.external-link-icon-enabled :is(.vp-doc a[href*='://'],
.vp-doc a[target='_blank']):not(:is(.no-icon, svg a, :has(img, svg)))::after {
  color: currentcolor;
  content: "";
}

.vp-doc a[href*="://"]:has(img:only-child)::after,
.vp-doc a[target=_blank]:has(img:only-child)::after {
  display: none;
}

.vp-doc :not(a) > img {
  cursor: zoom-in;
}

.vp-doc img + img:not(.light, .dark, .github-light, .github-dark) {
  margin-left: 0.5rem;
}

/**
 * Mark
 * -------------------------------------------------------------------------- */
mark {
  --vp-mark-text: currentcolor;
  --vp-mark-bg: transparent;
  --vp-mark-bg-shift: 0.55lh;
  --vp-mark-linear-color: var(--vp-c-brand-3);
  --vp-mark-bg-image: linear-gradient(to right, var(--vp-mark-linear-color) 50%, transparent 50%);

  padding: 2px;
  color: var(--vp-mark-text);
  background-color: var(--vp-mark-bg);
  background-image: var(--vp-mark-bg-image);
  background-repeat: no-repeat;
  background-position: 100% var(--vp-mark-bg-shift);
  background-size: 200%;
  animation: var(--vp-mark-animation, mark-highlight 1.5s 0.5s forwards);
}

mark:where(.note) {
  --vp-mark-linear-color: #ff0;
}

mark:where(.info) {
  --vp-mark-linear-color: var(--vp-c-default-1);
}

mark:where(.tip) {
  --vp-mark-linear-color: #39ff14;
}

mark:where(.warning) {
  --vp-mark-linear-color: #fc0;
}

mark:where(.caution, .danger) {
  --vp-mark-linear-color: #f99;
}

mark:where(.important) {
  --vp-mark-linear-color: #ccf;
}

:not(h1,h2,h3,h4,h5,h6) mark {
  font-weight: 500;
}

[data-theme="dark"] mark:where(.note) {
  --vp-mark-linear-color: #660;
}

[data-theme="dark"] mark:where(.tip) {
  --vp-mark-linear-color: #063;
}

[data-theme="dark"] mark:where(.warning) {
  --vp-mark-linear-color: #c60;
}

[data-theme="dark"] mark:where(.caution, .danger) {
  --vp-mark-linear-color: #c66;
}

[data-theme="dark"] mark:where(.important) {
  --vp-mark-linear-color: #66c;
}

[data-mark-mode="lazy"] mark {
  --vp-mark-animation: none;
}

[data-mark-mode="lazy"] mark.vp-mark-visible {
  animation: mark-highlight 1.5s 0.2s forwards;
}

@keyframes mark-highlight {
  0% {
    color: inherit;
    background-position: 100% var(--vp-mark-bg-shift);
  }

  100% {
    color: currentcolor;
    background-position: 0 var(--vp-mark-bg-shift);
  }
}

[data-theme="dark"] .vp-code span {
  color: var(--shiki-dark, rgb(235 235 245 / 0.6));
}

html:not([data-theme="dark"]) .vp-code span {
  color: var(--shiki-light, rgb(60 60 67 / 0.78));
}

.vp-doc div[class*="language-"],
.vp-block {
  position: relative;
  margin: 16px -24px;
  overflow-x: auto;
  background-color: var(--vp-code-block-bg);
  transition: background-color var(--vp-t-color);

  scrollbar-width: thin;
}

@media (min-width: 640px) {
  .vp-doc div[class*="language-"],
  .vp-block {
    margin: 16px 0;
    border-radius: 8px;
  }
}

@media (max-width: 639px) {
  .vp-doc li div[class*="language-"] {
    border-radius: 8px 0 0 8px;
  }
}

.vp-doc div[class*="language-"] + div[class*="language-"] {
  margin-top: -8px;
}

.vp-doc div[class*="language-"]::before {
  position: absolute;
  top: 5px;
  right: 1em;
  z-index: 3;
  font-size: 0.75rem;
  color: var(--vp-code-line-number-color);
  content: attr(data-ext);
  transition: color var(--vp-t-color);
}

.vp-doc div[class*="language-"] code {
  display: block;
  width: fit-content;
  min-width: 100%;
  padding: 0 24px;
  font-size: var(--vp-code-font-size);
  line-height: var(--vp-code-line-height);
  color: var(--vp-code-block-color);
  transition: background-color var(--vp-t-color), color var(--vp-t-color);

  -webkit-font-smoothing: auto;
  -moz-osx-font-smoothing: auto;
}

.vp-doc div[class*="language-"] pre {
  position: relative;
  z-index: 1;
  padding: 20px 0;
  margin: 0;
  overflow-x: auto;
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  background: transparent;
}

@media (min-width: 640px) {
  .vp-doc div[class*="language-"] pre {
    border-radius: 6px;
  }
}

.vp-doc div[class*="language-"] pre,
.vp-doc div[class*="language-"] code {
  -webkit-hyphens: none;
  -moz-hyphens: none;
  -ms-hyphens: none;
  hyphens: none;

  /* rtl:ignore */
  text-align: left;
  word-break: normal;
  overflow-wrap: normal;
  -moz-tab-size: 4;
  -o-tab-size: 4;
  tab-size: 4;
  white-space: pre;
  word-spacing: normal;

  /* rtl:ignore */
  direction: ltr;
}

.vp-doc div[class*="language-"]:not(.line-numbers-mode) .line-numbers {
  display: none;
}

.vp-doc div[class*="language-"].line-numbers-mode::after {
  display: none;
}

.vp-doc div[class*="language-"].line-numbers-mode {
  /* rtl:ignore */
  padding-left: 32px;
}

.vp-doc div[class*="language-"].line-numbers-mode .line-numbers {
  position: absolute;
  top: 0;

  /* rtl:ignore */
  left: 0;
  z-index: 3;
  width: 32px;
  height: fit-content;
  min-height: 100%;
  padding-top: 20px;
  padding-bottom: 20px;
  font-family: var(--vp-font-family-mono);
  font-size: var(--vp-code-font-size);
  line-height: var(--vp-code-line-height);
  color: var(--vp-code-line-number-color);
  text-align: center;

  /* rtl:ignore */
  border-right: 1px solid var(--vp-code-block-divider-color);
  transition: border-right var(--vp-t-color), color var(--vp-t-color);
}

.vp-doc div[class*="language-"].line-numbers-mode .line-numbers .line-number {
  position: relative;
  z-index: 3;
  font-family: var(--vp-font-family-mono);
  user-select: none;
}

.vp-doc div[class*="language-"].line-numbers-mode .line-numbers .line-number::before {
  content: counter(line-number);
  counter-increment: line-number;
}

@media print {
  .vp-doc div[class*="language-"].line-numbers-mode {
    padding-left: 0;
  }

  .vp-doc div[class*="language-"].line-numbers-mode .line-numbers {
    display: none;
  }
}

@media (max-width: 639px) {
  .vp-doc li div[class*="language-"] {
    border-radius: 8px 0 0 8px;
  }
}

.vp-doc div[class*="language-"] code .highlighted {
  z-index: 2;
  display: inline-block;
  width: calc(100% + 48px);
  padding: 0 24px;
  margin: 0 -24px;
  background-color: var(--vp-code-line-highlight-color);
  transition: background-color var(--vp-t-color);
}

.vp-doc div[class*="language-"] code .highlighted.error {
  background-color: var(--vp-code-line-error-color);
}

.vp-doc div[class*="language-"] code .highlighted.warning {
  background-color: var(--vp-code-line-warning-color);
}

.vp-doc div[class*="language-"] code .highlighted-word {
  padding: 1px 2px;
  margin: -1px -2px;
  background-color: var(--vp-c-gray-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
}

.vp-doc div[class*="language-"] code .highlighted-word:has(+ .highlighted-word) {
  padding-right: 0;
  margin-right: 0;
  border-right: 0;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.vp-doc div[class*="language-"] code .highlighted-word + .highlighted-word {
  padding-left: 0;
  margin-left: 0;
  border-left: 0;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

.vp-doc div[class*="language-"] code .tab,
.vp-doc div[class*="language-"] code .space {
  position: relative;
}

.vp-doc div[class*="language-"] code .tab::before {
  position: absolute;
  content: "⇥";
  opacity: 0.3;
}

.vp-doc div[class*="language-"] code .space::before {
  position: absolute;
  content: "·";
  opacity: 0.3;
}

.vp-doc div[class*="language-"] code .diff {
  display: inline-block;
  width: calc(100% + 48px);
  padding: 0 24px;
  margin: 0 -24px;
  transition: background-color var(--vp-t-color);
}

.vp-doc div[class*="language-"] code .diff::before {
  position: absolute;
  left: 10px;
}

.vp-doc div[class*="language-"] code .diff.remove {
  background-color: var(--vp-code-line-diff-remove-color);
  opacity: 0.7;
}

.vp-doc div[class*="language-"] code .diff.remove::before {
  color: var(--vp-code-line-diff-remove-symbol-color);
  content: "-";
}

.vp-doc div[class*="language-"] code .diff.add {
  background-color: var(--vp-code-line-diff-add-color);
}

.vp-doc div[class*="language-"] code .diff.add::before {
  color: var(--vp-code-line-diff-add-symbol-color);
  content: "+";
}

/*
  Copy Code Button
  --------------------------------------------------------------------------
 */
.vp-copy-code-button {
  --copy-code-c-text: var(--vp-code-block-color);

  top: 1em;
  line-height: initial;
  transition: opacity var(--vp-t-color), background-color var(--vp-t-color);
}

.vp-copy-code-button.copied::after {
  height: 2.5rem;
}

/*
  Collapsed lines
  --------------------------------------------------------------------------
 */

.vp-doc div[class*="language-"].has-collapsed-lines .collapsed-lines,
[data-theme="dark"] .vp-doc div[class*="language-"].has-collapsed-lines .collapsed-lines {
  --vp-collapsed-lines-bg: var(--vp-code-block-bg);

  height: 44px;
  background: linear-gradient(to bottom, transparent 0%, var(--vp-collapsed-lines-bg) 50%, var(--vp-collapsed-lines-bg) 100%);
}

.vp-doc div[class*="language-"].has-collapsed-lines .collapsed-lines:hover,
[data-theme="dark"] .vp-doc div[class*="language-"].has-collapsed-lines .collapsed-lines:hover {
  --vp-collapsed-lines-bg: var(--vp-c-default-soft);
}

.vp-doc div[class*="language-"].has-collapsed-lines.collapsed {
  height: calc(var(--vp-collapsed-lines) * var(--vp-code-line-height) * var(--vp-code-font-size) + 62px);
}

.vp-doc div[class*="language-"].has-collapsed-lines:not(.collapsed) code {
  padding-bottom: 20px;
}

.vp-doc div[class*="language-"].has-collapsed-lines:not(.collapsed) .collapsed-lines:hover {
  --vp-collapsed-lines-bg: transparent;
}

/*
  Code Block Title
  ---------------------------------------------------------------
 */
:root {
  --code-title-c-bg: var(--vp-code-block-bg);
  --code-title-divider: var(--vp-c-divider);
  --code-title-c-text: var(--vp-c-text-1);
}

/* stylelint-disable-next-line no-descending-specificity */
.vp-doc .code-block-title div[class*="language-"] {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}

.code-block-title .code-block-title-bar {
  position: relative;
  margin-bottom: -16px;
  border-bottom: none;
}

.code-block-title .code-block-title-bar::before {
  position: absolute;
  bottom: 0;
  left: 0;
  display: inline-block;
  width: 100%;
  height: 1px;
  content: "";
  background-color: var(--code-title-divider);
}

.code-block-title .code-block-title-bar .title {
  position: relative;
  padding: 11px 12px;
}

.code-block-title .code-block-title-bar .title::before {
  position: absolute;
  right: 8px;
  bottom: 0;
  left: 8px;
  display: inline-block;
  height: 2px;
  content: "";
  background-color: var(--vp-c-brand-2);
  border-radius: 2px;
}

.code-block-title .code-block-title-bar .title .vp-icon {
  width: 18px;
  height: 18px;
  margin-left: 0;
}

@media (max-width: 419px) {
  .code-block-title-bar {
    margin-inline: -24px;
  }
}

/* stylelint-disable no-descending-specificity */
.vp-doc .hint-container {
  padding: 16px 16px 8px;
  margin: 16px auto;
  font-size: var(--vp-custom-block-font-size);
  line-height: var(--vp-custom-block-line-height);
  color: var(--vp-c-text-2);
  border: 1px solid transparent;
  border-radius: 8px;
}

.vp-doc .hint-container.info {
  color: var(--vp-custom-block-info-text);
  background-color: var(--vp-custom-block-info-bg);
  border-color: var(--vp-custom-block-info-border);
}

.vp-doc .hint-container.info a,
.vp-doc .hint-container.info code {
  color: var(--vp-c-brand-1);
}

.vp-doc .hint-container.info a:hover,
.vp-doc .hint-container.info a:hover > code {
  color: var(--vp-c-brand-2);
}

.vp-doc .hint-container.info code {
  background-color: var(--vp-custom-block-info-code-bg);
}

.vp-doc .hint-container.note {
  color: var(--vp-custom-block-note-text);
  background-color: var(--vp-custom-block-note-bg);
  border-color: var(--vp-custom-block-note-border);
}

.vp-doc .hint-container.note a,
.vp-doc .hint-container.note code {
  color: var(--vp-c-brand-1);
}

.vp-doc .hint-container.note a:hover,
.vp-doc .hint-container.note a:hover > code {
  color: var(--vp-c-brand-2);
}

.vp-doc .hint-container.note code {
  background-color: var(--vp-custom-block-note-code-bg);
}

.vp-doc .hint-container.tip {
  color: var(--vp-custom-block-tip-text);
  background-color: var(--vp-custom-block-tip-bg);
  border-color: var(--vp-custom-block-tip-border);
}

.vp-doc .hint-container.tip a,
.vp-doc .hint-container.tip code {
  color: var(--vp-c-tip-1);
}

.vp-doc .hint-container.tip a:hover,
.vp-doc .hint-container.tip a:hover > code {
  color: var(--vp-c-tip-2);
}

.vp-doc .hint-container.tip code {
  background-color: var(--vp-custom-block-tip-code-bg);
}

.vp-doc .hint-container.important {
  color: var(--vp-custom-block-important-text);
  background-color: var(--vp-custom-block-important-bg);
  border-color: var(--vp-custom-block-important-border);
}

.vp-doc .hint-container.important a,
.vp-doc .hint-container.important code {
  color: var(--vp-c-important-1);
}

.vp-doc .hint-container.important a:hover,
.vp-doc .hint-container.important a:hover > code {
  color: var(--vp-c-important-2);
}

.vp-doc .hint-container.important code {
  background-color: var(--vp-custom-block-important-code-bg);
}

.vp-doc .hint-container.warning {
  color: var(--vp-custom-block-warning-text);
  background-color: var(--vp-custom-block-warning-bg);
  border-color: var(--vp-custom-block-warning-border);
}

.vp-doc .hint-container.warning a,
.vp-doc .hint-container.warning code {
  color: var(--vp-c-warning-1);
}

.vp-doc .hint-container.warning a:hover,
.vp-doc .hint-container.warning a:hover > code {
  color: var(--vp-c-warning-2);
}

.vp-doc .hint-container.warning code {
  background-color: var(--vp-custom-block-warning-code-bg);
}

.vp-doc .hint-container.danger {
  color: var(--vp-custom-block-danger-text);
  background-color: var(--vp-custom-block-danger-bg);
  border-color: var(--vp-custom-block-danger-border);
}

.vp-doc .hint-container.danger a,
.vp-doc .hint-container.danger code {
  color: var(--vp-c-danger-1);
}

.vp-doc .hint-container.danger a:hover,
.vp-doc .hint-container.danger a:hover > code {
  color: var(--vp-c-danger-2);
}

.vp-doc .hint-container.danger code {
  background-color: var(--vp-custom-block-danger-code-bg);
}

.vp-doc .hint-container.caution {
  color: var(--vp-custom-block-caution-text);
  background-color: var(--vp-custom-block-caution-bg);
  border-color: var(--vp-custom-block-caution-border);
}

.vp-doc .hint-container.caution a,
.vp-doc .hint-container.caution code {
  color: var(--vp-c-caution-1);
}

.vp-doc .hint-container.caution a:hover,
.vp-doc .hint-container.caution a:hover > code {
  color: var(--vp-c-caution-2);
}

.vp-doc .hint-container.caution code {
  background-color: var(--vp-custom-block-caution-code-bg);
}

.vp-doc .hint-container.details {
  color: var(--vp-custom-block-details-text);
  background-color: var(--vp-custom-block-details-bg);
  border-color: var(--vp-custom-block-details-border);
}

.vp-doc .hint-container.details a {
  color: var(--vp-c-brand-1);
}

.vp-doc .hint-container.details a:hover,
.vp-doc .hint-container.details a:hover > code {
  color: var(--vp-c-brand-2);
}

.vp-doc .hint-container.details code {
  background-color: var(--vp-custom-block-details-code-bg);
}

.vp-doc .hint-container-title {
  font-weight: 600;
}

.vp-doc .hint-container p + p {
  margin: 8px 0;
}

.vp-doc .hint-container.details summary {
  margin: 0 0 8px;
  font-weight: 700;
  cursor: pointer;
  user-select: none;
}

.vp-doc .hint-container.details summary + p {
  margin: 16px 0 8px;
}

.vp-doc .hint-container a:hover {
  opacity: 0.75;
}

.vp-doc .hint-container code {
  font-size: var(--vp-custom-block-code-font-size);
}

.vp-doc .hint-container.vp-doc .hint-container th,
.vp-doc .hint-container.vp-doc .hint-container blockquote > p {
  font-size: var(--vp-custom-block-font-size);
  color: inherit;
}

/* ---------------------------------------- */

.vp-doc .hint-container p {
  line-height: var(--vp-custom-block-line-height);
}

.vp-doc .hint-container p + p {
  margin: 8px 0;
}

.vp-doc .hint-container > :not(summary):first-child {
  margin-top: 0 !important;
}

.vp-doc .hint-container > :not(summary):last-child {
  margin-bottom: 8px !important;
}

.vp-doc .hint-container th,
.vp-doc .hint-container blockquote > p {
  font-size: var(--vp-custom-block-font-size);
  color: inherit;
}

.vp-doc .hint-container div[class*="language-"] {
  margin: 16px 0;
}

.vp-doc .hint-container .vp-code-tab div[class*="language-"] {
  margin: 0 0 8px;
}

.vp-doc .hint-container div[class*="language-"] code {
  font-size: var(--vp-custom-block-code-font-size);
  font-weight: 400;
  background-color: transparent;
}

.vp-doc .hint-container div[class*="language-"].line-numbers-mode .line-numbers {
  font-size: var(--vp-custom-block-code-font-size);
}

@media (max-width: 419px) {
  .vp-doc .hint-container {
    margin: 16px -16px;
  }

  .vp-doc .hint-container div[class*="language-"] {
    margin: 0.75rem -0.75rem;
  }

  .vp-doc .hint-container .vp-code-tabs-nav {
    border-radius: 6px 6px 0 0;
  }

  .vp-doc .hint-container .vp-code-tab div[class*="language-"] {
    margin: 0 -0.75rem;
    border-radius: 0 0 6px 6px;
  }
}

.vp-doc .hint-container-title::before {
  display: inline-block;
  width: 1.25em;
  height: 1.25em;
  margin-right: 4px;
  vertical-align: middle;
  content: "";
  background-image: var(--icon);
  background-repeat: no-repeat;
  background-size: 100%;
  transform: translateY(-1px);
}

@media print {
  .vp-doc .hint-container-title::before {
    display: none;
  }
}

.vp-doc .hint-container.note .hint-container-title::before {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'%3E%3Cpath fill='%235da1a2' d='M9 22c-.6 0-1-.4-1-1v-3H4c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2h-6.1l-3.7 3.7c-.2.2-.4.3-.7.3zm1-6v3.1l3.1-3.1H20V4H4v12zm6.3-10l-1.4 3H17v4h-4V8.8L14.3 6zm-6 0L8.9 9H11v4H7V8.8L8.3 6z'/%3E%3C/svg%3E");
}

.vp-doc .hint-container.info .hint-container-title::before {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='21' fill='%232196f3'/%3E%3Cpath fill='%23fff' d='M22 22h4v11h-4z'/%3E%3Ccircle cx='24' cy='16.5' r='2.5' fill='%23fff'/%3E%3C/svg%3E");
}

.vp-doc .hint-container.tip .hint-container-title::before {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 512 512'%3E%3Cpath fill='%2330a46c' d='M208 464h96v32h-96zm-16-48h128v32H192zM369.42 62.69C339.35 32.58 299.07 16 256 16A159.62 159.62 0 0 0 96 176c0 46.62 17.87 90.23 49 119.64l4.36 4.09C167.37 316.57 192 339.64 192 360v40h48V269.11L195.72 244L214 217.72L256 240l41.29-22.39l19.1 25.68l-44.39 26V400h48v-40c0-19.88 24.36-42.93 42.15-59.77l4.91-4.66C399.08 265 416 223.61 416 176a159.16 159.16 0 0 0-46.58-113.31'/%3E%3C/svg%3E");
}

.vp-doc .hint-container.warning .hint-container-title::before {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 16 16'%3E%3Cpath fill='%23da8b17' fill-rule='evenodd' d='M6.285 1.975C7.06.68 8.939.68 9.715 1.975l5.993 9.997c.799 1.333-.161 3.028-1.716 3.028H2.008C.453 15-.507 13.305.292 11.972zM8 5a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 5m1 6.5a1 1 0 1 1-2 0a1 1 0 0 1 2 0' clip-rule='evenodd'/%3E%3C/svg%3E");
}

.vp-doc .hint-container.danger .hint-container-title::before,
.vp-doc .hint-container.caution .hint-container-title::before {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'%3E%3Cpath fill='%23b62a3c' d='M8.27 3L3 8.27v7.46L8.27 21h7.46L21 15.73V8.27L15.73 3M8.41 7L12 10.59L15.59 7L17 8.41L13.41 12L17 15.59L15.59 17L12 13.41L8.41 17L7 15.59L10.59 12L7 8.41'/%3E%3C/svg%3E");

  width: 1.4em;
  height: 1.4em;
}

.vp-doc .hint-container.important .hint-container-title::before {
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'%3E%3Cpath fill='%238e5cd9' d='M5 19q-.425 0-.712-.288T4 18t.288-.712T5 17h1v-7q0-2.075 1.25-3.687T10.5 4.2v-.7q0-.625.438-1.062T12 2t1.063.438T13.5 3.5v.7q2 .5 3.25 2.113T18 10v7h1q.425 0 .713.288T20 18t-.288.713T19 19zm7 3q-.825 0-1.412-.587T10 20h4q0 .825-.587 1.413T12 22m0-9q.425 0 .713-.288T13 12V9q0-.425-.288-.712T12 8t-.712.288T11 9v3q0 .425.288.713T12 13m0 3q.425 0 .713-.288T13 15t-.288-.712T12 14t-.712.288T11 15t.288.713T12 16'/%3E%3C/svg%3E");
}

/* stylelint-disable no-descending-specificity */

/* ----------------------  Markdown: Task List ---------------------- */
.vp-doc .task-list-container {
  padding-left: 0;
  list-style: none;
}

.vp-doc .task-list-container .task-list-item {
  position: relative;
}

.vp-doc .task-list-container .task-list-item input {
  position: absolute;
  top: 0.1em;
  left: -0.15em;
  z-index: 1;
  opacity: 0;
}

.vp-doc .task-list-container .task-list-item label {
  margin-left: 1.2em;
}

.vp-doc .task-list-container .task-list-item label::before {
  position: absolute;
  top: -0.1em;
  left: -0.15em;
  display: inline-block;
  width: 1.2em;
  height: 1.2em;
  content: "";
  background-image: var(--icon);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100% 100%;
  transform: translateY(4px);
}


.vp-doc .task-list-container .task-list-item label::before {
  --icon: url('data:image/svg+xml,%3Csvg xmlns="http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg" width="1em" height="1em" viewBox="0 0 32 32"%3E%3Cpath fill="%23c2c2c4" d="M26 27.5H6A1.5 1.5 0 0 1 4.5 26V6c0-.83.67-1.5 1.5-1.5h20c.828 0 1.5.67 1.5 1.5v20a1.5 1.5 0 0 1-1.5 1.5m-18.5-3h17v-17h-17z"%2F%3E%3C%2Fsvg%3E');
}

.vp-doc .task-list-container .task-list-item input:checked[disabled] + label::before {
  --icon: url('data:image/svg+xml,%3Csvg xmlns="http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg" width="1em" height="1em" viewBox="0 0 32 32"%3E%3Cpath fill="%23299764" d="M29.548 3.043a2.5 2.5 0 0 0-3.513.4L16 16.067l-3.508-4.414a2.5 2.5 0 0 0-3.915 3.112l5.465 6.875c.474.597 1.195.943 1.957.943s1.482-.35 1.957-.944L29.95 6.555c.86-1.08.68-2.654-.402-3.513zM24.5 24.5h-17v-17h12.756l2.385-3H6c-.83 0-1.5.67-1.5 1.5v20c0 .828.67 1.5 1.5 1.5h20a1.5 1.5 0 0 0 1.5-1.5V12.85l-3 3.774z"%2F%3E%3C%2Fsvg%3E');
}

/* --------------------- Markdown: Footnote -------------------------------- */
.vp-doc .footnotes-sep {
  /* display: none; */
  margin-top: 32px;
}

.vp-doc .footnotes {
  position: relative;
  padding: 12px 0 12px 16px;
  margin-top: 16px;
  font-size: 14px;

  background-color: var(--vp-c-bg-safe);
  border-radius: 6px;
  opacity: 0.7;
  transition: background var(--vp-t-color);
}

@media (max-width: 419px) {
  .vp-doc .footnotes {
    margin: 16px -24px;
    border-radius: 0;
  }
}

.vp-doc .footnotes p {
  line-height: 24px;
}

.vp-doc .footnotes ol {
  margin: 0;
}

.vp-doc .footnotes ol p {
  margin: 8px 0;
}

.vp-doc .footnotes ol li:first-of-type p:first-of-type {
  margin-top: 0;
}

.vp-doc .footnotes ol li:last-of-type p:last-of-type {
  margin-bottom: 0;
}

.vp-doc .footnote-item {
  padding-top: 0;
  margin-top: 0;
}

.vp-doc .footnote-item > p {
  margin-bottom: 0;
}

.vp-doc .footnote-backref {
  position: relative;
  color: transparent;
  text-decoration: none;
}

.vp-doc .footnote-backref:hover {
  color: transparent;
}

.vp-doc .footnote-backref::before {
  position: absolute;
  top: -0.4em;
  left: 0;
  font-size: 1em;
  content: url('data:image/svg+xml,%3Csvg xmlns="http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg" width="1em" height="1em" viewBox="0 0 48 48"%3E%3Cg fill="none" stroke="%23c2c2c4" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"%3E%3Cpath d="m13 8l-7 6l7 7"%2F%3E%3Cpath d="M6 14h22.994c6.883 0 12.728 5.62 12.996 12.5c.284 7.27-5.723 13.5-12.996 13.5H11.998"%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E');
}

.vp-doc .footnote-anchor {
  top: 0;
}

/* --------------  Markdown: Image Figure --------------------- */
.vp-doc figure {
  position: relative;
  display: flex;
  flex-direction: column;
  width: auto;
  margin: 1rem auto;
  text-align: center;
}

.vp-doc figure img {
  margin: 0 auto;
  overflow: hidden;
}

@media print {
  .vp-doc figure > a[href^="http://"]::after, .vp-doc figure > a[href^="https://"]::after {
    content: "";
  }
}

.vp-doc figure > a .external-icon {
  display: none;
}

.vp-doc figure figcaption {
  display: inline-block;
  margin: 6px auto;
  font-size: 0.8rem;
}

/* --------------------- Markdown Chart: Mermaid ------------------------  */
.mermaid-actions {
  padding-right: 20px;
}

.mermaid-actions .preview-button,
.mermaid-actions .download-button {
  color: var(--vp-c-text-2);
  transition: color var(--vp-t-color), background-color var(--vp-t-color);
}

.mermaid-actions .preview-button:hover,
.mermaid-actions .download-button:hover {
  color: var(--vp-c-brand-1);
}

.mermaid-wrapper svg {
  display: inline-block;
}

.mermaid-wrapper p {
  line-height: inherit;
}

.mermaid-preview {
  background-color: rgb(0 0 0 / 0.45);
}

.mermaid-preview > svg {
  background-color: var(--vp-c-bg);
}

@media (min-width: 960px) {
  .mermaid-preview > svg {
    padding: 16px 24px;
    margin: 0 16px;
    border-radius: 8px;
    box-shadow: var(--vp-shadow-2);
  }
}

/* --------------------- Markdown Chart: Flowchart ------------------------  */

.flowchart-wrapper svg {
  display: inline-block;
}


@media (min-width: 768px) {
  .vp-doc-title {
    display: flex;
    gap: 16px;
    align-items: center;
    justify-content: flex-start;
  }
}

.page-title {
  flex: 1;
  min-width: 0;
  margin-bottom: 0.7rem;
  font-size: 28px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--vp-c-text-1);
  transition: color var(--vp-t-color);
}

.page-title.padding {
  padding-bottom: 4rem;
}

.vp-doc-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  align-items: center;
  justify-content: flex-start;
  padding: 1rem 0 0.5rem;
  margin-bottom: 2rem;
  font-size: 14px;
  color: var(--vp-c-text-3);
  border-bottom: solid 1px var(--vp-c-divider);
  transition: color var(--vp-t-color), border-bottom var(--vp-t-color);
}

.vp-doc-meta p {
  display: flex;
  gap: 6px;
  align-items: center;
}

.vp-doc-meta .icon {
  width: 14px;
  height: 14px;
}

.vp-doc-meta .tag {
  display: inline-block;
  padding: 3px 5px;
  font-size: 12px;
  line-height: 1;
  color: var(--vp-tag-color);
  background-color: var(--vp-tag-bg);
  border-radius: 3px;
}

.vp-doc-meta .create-time {
  text-align: right;
}

@media (min-width: 768px) {
  .vp-doc-meta .create-time {
    flex: 1 2;
    justify-content: right;
  }
}


.vp-link-card {
  position: relative;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  width: 100%;
  padding: 16px 20px;
  margin: 16px 0;
  background-color: transparent;
  border: solid 1px var(--vp-c-divider);
  border-radius: 8px;
  box-shadow: var(--vp-shadow-1);
  transition: border-color var(--vp-t-color), box-shadow var(--vp-t-color), background-color var(--vp-t-color);
}

.vp-link-card:hover {
  background-color: var(--vp-c-bg-soft);
  border-color: var(--vp-c-brand-2);
  box-shadow: var(--vp-shadow-2);
}

.vp-link-card .vp-icon,
.vp-link-card .vp-icon-img {
  margin: 0;
}

.vp-link-card .body {
  display: flex;
  flex: 1 2;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
  width: 1px;
}

.vp-link-card .body > * {
  margin: 0;
}

.vp-link-card .link {
  display: flex;
  gap: 8px;
  align-items: center;
  max-width: 100%;
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: color var(--vp-t-color);
}

.vp-link-card .link::before {
  position: absolute;
  inset: 0;
  z-index: 1;
  content: "";
}

.vp-link-card .link .vp-icon,
.vp-link-card .link .vp-icon-img {
  margin: 0;
}

.vp-link-card .link .text {
  display: inline-block;
  flex: 1 2;
  min-width: 0;
  overflow-wrap: break-word;
}

.vpi-arrow-right {
  margin-top: 2px;
  font-size: 20px;
}
`,Vu={};function Sa(e){let n=Vu[e];if(n)return n;n=Vu[e]=[];for(let t=0;t<128;t++){const u=String.fromCharCode(t);n.push(u)}for(let t=0;t<e.length;t++){const u=e.charCodeAt(t);n[u]="%"+("0"+u.toString(16).toUpperCase()).slice(-2)}return n}function _n(e,n){typeof n!="string"&&(n=_n.defaultChars);const t=Sa(n);return e.replace(/(%[a-f0-9]{2})+/gi,function(u){let o="";for(let r=0,i=u.length;r<i;r+=3){const a=parseInt(u.slice(r+1,r+3),16);if(a<128){o+=t[a];continue}if((a&224)===192&&r+3<i){const s=parseInt(u.slice(r+4,r+6),16);if((s&192)===128){const l=a<<6&1984|s&63;l<128?o+="��":o+=String.fromCharCode(l),r+=3;continue}}if((a&240)===224&&r+6<i){const s=parseInt(u.slice(r+4,r+6),16),l=parseInt(u.slice(r+7,r+9),16);if((s&192)===128&&(l&192)===128){const d=a<<12&61440|s<<6&4032|l&63;d<2048||d>=55296&&d<=57343?o+="���":o+=String.fromCharCode(d),r+=6;continue}}if((a&248)===240&&r+9<i){const s=parseInt(u.slice(r+4,r+6),16),l=parseInt(u.slice(r+7,r+9),16),d=parseInt(u.slice(r+10,r+12),16);if((s&192)===128&&(l&192)===128&&(d&192)===128){let f=a<<18&1835008|s<<12&258048|l<<6&4032|d&63;f<65536||f>1114111?o+="����":(f-=65536,o+=String.fromCharCode(55296+(f>>10),56320+(f&1023))),r+=9;continue}}o+="�"}return o})}_n.defaultChars=";/?:@&=+$,#";_n.componentChars="";const Gu={};function za(e){let n=Gu[e];if(n)return n;n=Gu[e]=[];for(let t=0;t<128;t++){const u=String.fromCharCode(t);/^[0-9a-z]$/i.test(u)?n.push(u):n.push("%"+("0"+t.toString(16).toUpperCase()).slice(-2))}for(let t=0;t<e.length;t++)n[e.charCodeAt(t)]=e[t];return n}function Rn(e,n,t){typeof n!="string"&&(t=n,n=Rn.defaultChars),typeof t>"u"&&(t=!0);const u=za(n);let o="";for(let r=0,i=e.length;r<i;r++){const a=e.charCodeAt(r);if(t&&a===37&&r+2<i&&/^[0-9a-f]{2}$/i.test(e.slice(r+1,r+3))){o+=e.slice(r,r+3),r+=2;continue}if(a<128){o+=u[a];continue}if(a>=55296&&a<=57343){if(a>=55296&&a<=56319&&r+1<i){const s=e.charCodeAt(r+1);if(s>=56320&&s<=57343){o+=encodeURIComponent(e[r]+e[r+1]),r++;continue}}o+="%EF%BF%BD";continue}o+=encodeURIComponent(e[r])}return o}Rn.defaultChars=";/?:@&=+$,-_.!~*'()#";Rn.componentChars="-_.!~*'()";function Zt(e){let n="";return n+=e.protocol||"",n+=e.slashes?"//":"",n+=e.auth?e.auth+"@":"",e.hostname&&e.hostname.indexOf(":")!==-1?n+="["+e.hostname+"]":n+=e.hostname||"",n+=e.port?":"+e.port:"",n+=e.pathname||"",n+=e.search||"",n+=e.hash||"",n}function nt(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}const Ma=/^([a-z0-9.+-]+:)/i,Ra=/:[0-9]*$/,La=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,Ia=["<",">",'"',"`"," ","\r",`
`,"	"],Oa=["{","}","|","\\","^","`"].concat(Ia),Na=["'"].concat(Oa),Wu=["%","/","?",";","#"].concat(Na),Zu=["/","?","#"],Pa=255,Xu=/^[+a-z0-9A-Z_-]{0,63}$/,Ba=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,Yu={javascript:!0,"javascript:":!0},Ku={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};function Xt(e,n){if(e&&e instanceof nt)return e;const t=new nt;return t.parse(e,n),t}nt.prototype.parse=function(e,n){let t,u,o,r=e;if(r=r.trim(),!n&&e.split("#").length===1){const l=La.exec(r);if(l)return this.pathname=l[1],l[2]&&(this.search=l[2]),this}let i=Ma.exec(r);if(i&&(i=i[0],t=i.toLowerCase(),this.protocol=i,r=r.substr(i.length)),(n||i||r.match(/^\/\/[^@\/]+@[^@\/]+/))&&(o=r.substr(0,2)==="//",o&&!(i&&Yu[i])&&(r=r.substr(2),this.slashes=!0)),!Yu[i]&&(o||i&&!Ku[i])){let l=-1;for(let h=0;h<Zu.length;h++)u=r.indexOf(Zu[h]),u!==-1&&(l===-1||u<l)&&(l=u);let d,f;l===-1?f=r.lastIndexOf("@"):f=r.lastIndexOf("@",l),f!==-1&&(d=r.slice(0,f),r=r.slice(f+1),this.auth=d),l=-1;for(let h=0;h<Wu.length;h++)u=r.indexOf(Wu[h]),u!==-1&&(l===-1||u<l)&&(l=u);l===-1&&(l=r.length),r[l-1]===":"&&l--;const g=r.slice(0,l);r=r.slice(l),this.parseHost(g),this.hostname=this.hostname||"";const m=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!m){const h=this.hostname.split(/\./);for(let y=0,k=h.length;y<k;y++){const w=h[y];if(w&&!w.match(Xu)){let E="";for(let A=0,C=w.length;A<C;A++)w.charCodeAt(A)>127?E+="x":E+=w[A];if(!E.match(Xu)){const A=h.slice(0,y),C=h.slice(y+1),_=w.match(Ba);_&&(A.push(_[1]),C.unshift(_[2])),C.length&&(r=C.join(".")+r),this.hostname=A.join(".");break}}}}this.hostname.length>Pa&&(this.hostname=""),m&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}const a=r.indexOf("#");a!==-1&&(this.hash=r.substr(a),r=r.slice(0,a));const s=r.indexOf("?");return s!==-1&&(this.search=r.substr(s),r=r.slice(0,s)),r&&(this.pathname=r),Ku[t]&&this.hostname&&!this.pathname&&(this.pathname=""),this};nt.prototype.parseHost=function(e){let n=Ra.exec(e);n&&(n=n[0],n!==":"&&(this.port=n.substr(1)),e=e.substr(0,e.length-n.length)),e&&(this.hostname=e)};const qa=Object.freeze(Object.defineProperty({__proto__:null,decode:_n,encode:Rn,format:Zt,parse:Xt},Symbol.toStringTag,{value:"Module"})),_o=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,vo=/[\0-\x1F\x7F-\x9F]/,ja=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,Yt=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/,xo=/[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/,ko=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,Ha=Object.freeze(Object.defineProperty({__proto__:null,Any:_o,Cc:vo,Cf:ja,P:Yt,S:xo,Z:ko},Symbol.toStringTag,{value:"Module"})),Ua=new Uint16Array('ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻 ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌'.split("").map(e=>e.charCodeAt(0))),$a=new Uint16Array("Ȁaglq	\x1Bɭ\0\0p;䀦os;䀧t;䀾t;䀼uot;䀢".split("").map(e=>e.charCodeAt(0)));var Lt;const Va=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),Ga=(Lt=String.fromCodePoint)!==null&&Lt!==void 0?Lt:function(e){let n="";return e>65535&&(e-=65536,n+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),n+=String.fromCharCode(e),n};function Wa(e){var n;return e>=55296&&e<=57343||e>1114111?65533:(n=Va.get(e))!==null&&n!==void 0?n:e}var re;(function(e){e[e.NUM=35]="NUM",e[e.SEMI=59]="SEMI",e[e.EQUALS=61]="EQUALS",e[e.ZERO=48]="ZERO",e[e.NINE=57]="NINE",e[e.LOWER_A=97]="LOWER_A",e[e.LOWER_F=102]="LOWER_F",e[e.LOWER_X=120]="LOWER_X",e[e.LOWER_Z=122]="LOWER_Z",e[e.UPPER_A=65]="UPPER_A",e[e.UPPER_F=70]="UPPER_F",e[e.UPPER_Z=90]="UPPER_Z"})(re||(re={}));const Za=32;var $e;(function(e){e[e.VALUE_LENGTH=49152]="VALUE_LENGTH",e[e.BRANCH_LENGTH=16256]="BRANCH_LENGTH",e[e.JUMP_TABLE=127]="JUMP_TABLE"})($e||($e={}));function $t(e){return e>=re.ZERO&&e<=re.NINE}function Xa(e){return e>=re.UPPER_A&&e<=re.UPPER_F||e>=re.LOWER_A&&e<=re.LOWER_F}function Ya(e){return e>=re.UPPER_A&&e<=re.UPPER_Z||e>=re.LOWER_A&&e<=re.LOWER_Z||$t(e)}function Ka(e){return e===re.EQUALS||Ya(e)}var ue;(function(e){e[e.EntityStart=0]="EntityStart",e[e.NumericStart=1]="NumericStart",e[e.NumericDecimal=2]="NumericDecimal",e[e.NumericHex=3]="NumericHex",e[e.NamedEntity=4]="NamedEntity"})(ue||(ue={}));var Ue;(function(e){e[e.Legacy=0]="Legacy",e[e.Strict=1]="Strict",e[e.Attribute=2]="Attribute"})(Ue||(Ue={}));class Ja{constructor(n,t,u){this.decodeTree=n,this.emitCodePoint=t,this.errors=u,this.state=ue.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=Ue.Strict}startEntity(n){this.decodeMode=n,this.state=ue.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(n,t){switch(this.state){case ue.EntityStart:return n.charCodeAt(t)===re.NUM?(this.state=ue.NumericStart,this.consumed+=1,this.stateNumericStart(n,t+1)):(this.state=ue.NamedEntity,this.stateNamedEntity(n,t));case ue.NumericStart:return this.stateNumericStart(n,t);case ue.NumericDecimal:return this.stateNumericDecimal(n,t);case ue.NumericHex:return this.stateNumericHex(n,t);case ue.NamedEntity:return this.stateNamedEntity(n,t)}}stateNumericStart(n,t){return t>=n.length?-1:(n.charCodeAt(t)|Za)===re.LOWER_X?(this.state=ue.NumericHex,this.consumed+=1,this.stateNumericHex(n,t+1)):(this.state=ue.NumericDecimal,this.stateNumericDecimal(n,t))}addToNumericResult(n,t,u,o){if(t!==u){const r=u-t;this.result=this.result*Math.pow(o,r)+parseInt(n.substr(t,r),o),this.consumed+=r}}stateNumericHex(n,t){const u=t;for(;t<n.length;){const o=n.charCodeAt(t);if($t(o)||Xa(o))t+=1;else return this.addToNumericResult(n,u,t,16),this.emitNumericEntity(o,3)}return this.addToNumericResult(n,u,t,16),-1}stateNumericDecimal(n,t){const u=t;for(;t<n.length;){const o=n.charCodeAt(t);if($t(o))t+=1;else return this.addToNumericResult(n,u,t,10),this.emitNumericEntity(o,2)}return this.addToNumericResult(n,u,t,10),-1}emitNumericEntity(n,t){var u;if(this.consumed<=t)return(u=this.errors)===null||u===void 0||u.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(n===re.SEMI)this.consumed+=1;else if(this.decodeMode===Ue.Strict)return 0;return this.emitCodePoint(Wa(this.result),this.consumed),this.errors&&(n!==re.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(n,t){const{decodeTree:u}=this;let o=u[this.treeIndex],r=(o&$e.VALUE_LENGTH)>>14;for(;t<n.length;t++,this.excess++){const i=n.charCodeAt(t);if(this.treeIndex=Qa(u,o,this.treeIndex+Math.max(1,r),i),this.treeIndex<0)return this.result===0||this.decodeMode===Ue.Attribute&&(r===0||Ka(i))?0:this.emitNotTerminatedNamedEntity();if(o=u[this.treeIndex],r=(o&$e.VALUE_LENGTH)>>14,r!==0){if(i===re.SEMI)return this.emitNamedEntityData(this.treeIndex,r,this.consumed+this.excess);this.decodeMode!==Ue.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var n;const{result:t,decodeTree:u}=this,o=(u[t]&$e.VALUE_LENGTH)>>14;return this.emitNamedEntityData(t,o,this.consumed),(n=this.errors)===null||n===void 0||n.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(n,t,u){const{decodeTree:o}=this;return this.emitCodePoint(t===1?o[n]&~$e.VALUE_LENGTH:o[n+1],u),t===3&&this.emitCodePoint(o[n+2],u),u}end(){var n;switch(this.state){case ue.NamedEntity:return this.result!==0&&(this.decodeMode!==Ue.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case ue.NumericDecimal:return this.emitNumericEntity(0,2);case ue.NumericHex:return this.emitNumericEntity(0,3);case ue.NumericStart:return(n=this.errors)===null||n===void 0||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case ue.EntityStart:return 0}}}function wo(e){let n="";const t=new Ja(e,u=>n+=Ga(u));return function(o,r){let i=0,a=0;for(;(a=o.indexOf("&",a))>=0;){n+=o.slice(i,a),t.startEntity(r);const l=t.write(o,a+1);if(l<0){i=a+t.end();break}i=a+l,a=l===0?i+1:i}const s=n+o.slice(i);return n="",s}}function Qa(e,n,t,u){const o=(n&$e.BRANCH_LENGTH)>>7,r=n&$e.JUMP_TABLE;if(o===0)return r!==0&&u===r?t:-1;if(r){const s=u-r;return s<0||s>=o?-1:e[t+s]-1}let i=t,a=i+o-1;for(;i<=a;){const s=i+a>>>1,l=e[s];if(l<u)i=s+1;else if(l>u)a=s-1;else return e[s+o]}return-1}const ei=wo(Ua);wo($a);function yo(e,n=Ue.Legacy){return ei(e,n)}function ni(e){return Object.prototype.toString.call(e)}function Kt(e){return ni(e)==="[object String]"}const ti=Object.prototype.hasOwnProperty;function ui(e,n){return ti.call(e,n)}function rt(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){if(t){if(typeof t!="object")throw new TypeError(t+"must be object");Object.keys(t).forEach(function(u){e[u]=t[u]})}}),e}function Eo(e,n,t){return[].concat(e.slice(0,n),t,e.slice(n+1))}function Jt(e){return!(e>=55296&&e<=57343||e>=64976&&e<=65007||(e&65535)===65535||(e&65535)===65534||e>=0&&e<=8||e===11||e>=14&&e<=31||e>=127&&e<=159||e>1114111)}function tt(e){if(e>65535){e-=65536;const n=55296+(e>>10),t=56320+(e&1023);return String.fromCharCode(n,t)}return String.fromCharCode(e)}const Co=/\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,oi=/&([a-z#][a-z0-9]{1,31});/gi,ri=new RegExp(Co.source+"|"+oi.source,"gi"),ai=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;function ii(e,n){if(n.charCodeAt(0)===35&&ai.test(n)){const u=n[1].toLowerCase()==="x"?parseInt(n.slice(2),16):parseInt(n.slice(1),10);return Jt(u)?tt(u):e}const t=yo(e);return t!==e?t:e}function ci(e){return e.indexOf("\\")<0?e:e.replace(Co,"$1")}function vn(e){return e.indexOf("\\")<0&&e.indexOf("&")<0?e:e.replace(ri,function(n,t,u){return t||ii(n,u)})}const si=/[&<>"]/,li=/[&<>"]/g,di={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function pi(e){return di[e]}function Ve(e){return si.test(e)?e.replace(li,pi):e}const fi=/[.?*+^$[\]\\(){}|-]/g;function hi(e){return e.replace(fi,"\\$&")}function U(e){switch(e){case 9:case 32:return!0}return!1}function Fn(e){if(e>=8192&&e<=8202)return!0;switch(e){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1}function Sn(e){return Yt.test(e)||xo.test(e)}function zn(e){switch(e){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}}function at(e){return e=e.trim().replace(/\s+/g," "),"ẞ".toLowerCase()==="Ṿ"&&(e=e.replace(/ẞ/g,"ß")),e.toLowerCase().toUpperCase()}const bi={mdurl:qa,ucmicro:Ha},mi=Object.freeze(Object.defineProperty({__proto__:null,arrayReplaceAt:Eo,assign:rt,escapeHtml:Ve,escapeRE:hi,fromCodePoint:tt,has:ui,isMdAsciiPunct:zn,isPunctChar:Sn,isSpace:U,isString:Kt,isValidEntityCode:Jt,isWhiteSpace:Fn,lib:bi,normalizeReference:at,unescapeAll:vn,unescapeMd:ci},Symbol.toStringTag,{value:"Module"}));function gi(e,n,t){let u,o,r,i;const a=e.posMax,s=e.pos;for(e.pos=n+1,u=1;e.pos<a;){if(r=e.src.charCodeAt(e.pos),r===93&&(u--,u===0)){o=!0;break}if(i=e.pos,e.md.inline.skipToken(e),r===91){if(i===e.pos-1)u++;else if(t)return e.pos=s,-1}}let l=-1;return o&&(l=e.pos),e.pos=s,l}function _i(e,n,t){let u,o=n;const r={ok:!1,pos:0,str:""};if(e.charCodeAt(o)===60){for(o++;o<t;){if(u=e.charCodeAt(o),u===10||u===60)return r;if(u===62)return r.pos=o+1,r.str=vn(e.slice(n+1,o)),r.ok=!0,r;if(u===92&&o+1<t){o+=2;continue}o++}return r}let i=0;for(;o<t&&(u=e.charCodeAt(o),!(u===32||u<32||u===127));){if(u===92&&o+1<t){if(e.charCodeAt(o+1)===32)break;o+=2;continue}if(u===40&&(i++,i>32))return r;if(u===41){if(i===0)break;i--}o++}return n===o||i!==0||(r.str=vn(e.slice(n,o)),r.pos=o,r.ok=!0),r}function vi(e,n,t,u){let o,r=n;const i={ok:!1,can_continue:!1,pos:0,str:"",marker:0};if(u)i.str=u.str,i.marker=u.marker;else{if(r>=t)return i;let a=e.charCodeAt(r);if(a!==34&&a!==39&&a!==40)return i;n++,r++,a===40&&(a=41),i.marker=a}for(;r<t;){if(o=e.charCodeAt(r),o===i.marker)return i.pos=r+1,i.str+=vn(e.slice(n,r)),i.ok=!0,i;if(o===40&&i.marker===41)return i;o===92&&r+1<t&&r++,r++}return i.can_continue=!0,i.str+=vn(e.slice(n,r)),i}const xi=Object.freeze(Object.defineProperty({__proto__:null,parseLinkDestination:_i,parseLinkLabel:gi,parseLinkTitle:vi},Symbol.toStringTag,{value:"Module"})),ze={};ze.code_inline=function(e,n,t,u,o){const r=e[n];return"<code"+o.renderAttrs(r)+">"+Ve(r.content)+"</code>"};ze.code_block=function(e,n,t,u,o){const r=e[n];return"<pre"+o.renderAttrs(r)+"><code>"+Ve(e[n].content)+`</code></pre>
`};ze.fence=function(e,n,t,u,o){const r=e[n],i=r.info?vn(r.info).trim():"";let a="",s="";if(i){const d=i.split(/(\s+)/g);a=d[0],s=d.slice(2).join("")}let l;if(t.highlight?l=t.highlight(r.content,a,s)||Ve(r.content):l=Ve(r.content),l.indexOf("<pre")===0)return l+`
`;if(i){const d=r.attrIndex("class"),f=r.attrs?r.attrs.slice():[];d<0?f.push(["class",t.langPrefix+a]):(f[d]=f[d].slice(),f[d][1]+=" "+t.langPrefix+a);const g={attrs:f};return`<pre><code${o.renderAttrs(g)}>${l}</code></pre>
`}return`<pre><code${o.renderAttrs(r)}>${l}</code></pre>
`};ze.image=function(e,n,t,u,o){const r=e[n];return r.attrs[r.attrIndex("alt")][1]=o.renderInlineAsText(r.children,t,u),o.renderToken(e,n,t)};ze.hardbreak=function(e,n,t){return t.xhtmlOut?`<br />
`:`<br>
`};ze.softbreak=function(e,n,t){return t.breaks?t.xhtmlOut?`<br />
`:`<br>
`:`
`};ze.text=function(e,n){return Ve(e[n].content)};ze.html_block=function(e,n){return e[n].content};ze.html_inline=function(e,n){return e[n].content};function xn(){this.rules=rt({},ze)}xn.prototype.renderAttrs=function(n){let t,u,o;if(!n.attrs)return"";for(o="",t=0,u=n.attrs.length;t<u;t++)o+=" "+Ve(n.attrs[t][0])+'="'+Ve(n.attrs[t][1])+'"';return o};xn.prototype.renderToken=function(n,t,u){const o=n[t];let r="";if(o.hidden)return"";o.block&&o.nesting!==-1&&t&&n[t-1].hidden&&(r+=`
`),r+=(o.nesting===-1?"</":"<")+o.tag,r+=this.renderAttrs(o),o.nesting===0&&u.xhtmlOut&&(r+=" /");let i=!1;if(o.block&&(i=!0,o.nesting===1&&t+1<n.length)){const a=n[t+1];(a.type==="inline"||a.hidden||a.nesting===-1&&a.tag===o.tag)&&(i=!1)}return r+=i?`>
`:">",r};xn.prototype.renderInline=function(e,n,t){let u="";const o=this.rules;for(let r=0,i=e.length;r<i;r++){const a=e[r].type;typeof o[a]<"u"?u+=o[a](e,r,n,t,this):u+=this.renderToken(e,r,n)}return u};xn.prototype.renderInlineAsText=function(e,n,t){let u="";for(let o=0,r=e.length;o<r;o++)switch(e[o].type){case"text":u+=e[o].content;break;case"image":u+=this.renderInlineAsText(e[o].children,n,t);break;case"html_inline":case"html_block":u+=e[o].content;break;case"softbreak":case"hardbreak":u+=`
`;break}return u};xn.prototype.render=function(e,n,t){let u="";const o=this.rules;for(let r=0,i=e.length;r<i;r++){const a=e[r].type;a==="inline"?u+=this.renderInline(e[r].children,n,t):typeof o[a]<"u"?u+=o[a](e,r,n,t,this):u+=this.renderToken(e,r,n,t)}return u};function he(){this.__rules__=[],this.__cache__=null}he.prototype.__find__=function(e){for(let n=0;n<this.__rules__.length;n++)if(this.__rules__[n].name===e)return n;return-1};he.prototype.__compile__=function(){const e=this,n=[""];e.__rules__.forEach(function(t){t.enabled&&t.alt.forEach(function(u){n.indexOf(u)<0&&n.push(u)})}),e.__cache__={},n.forEach(function(t){e.__cache__[t]=[],e.__rules__.forEach(function(u){u.enabled&&(t&&u.alt.indexOf(t)<0||e.__cache__[t].push(u.fn))})})};he.prototype.at=function(e,n,t){const u=this.__find__(e),o=t||{};if(u===-1)throw new Error("Parser rule not found: "+e);this.__rules__[u].fn=n,this.__rules__[u].alt=o.alt||[],this.__cache__=null};he.prototype.before=function(e,n,t,u){const o=this.__find__(e),r=u||{};if(o===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(o,0,{name:n,enabled:!0,fn:t,alt:r.alt||[]}),this.__cache__=null};he.prototype.after=function(e,n,t,u){const o=this.__find__(e),r=u||{};if(o===-1)throw new Error("Parser rule not found: "+e);this.__rules__.splice(o+1,0,{name:n,enabled:!0,fn:t,alt:r.alt||[]}),this.__cache__=null};he.prototype.push=function(e,n,t){const u=t||{};this.__rules__.push({name:e,enabled:!0,fn:n,alt:u.alt||[]}),this.__cache__=null};he.prototype.enable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(u){const o=this.__find__(u);if(o<0){if(n)return;throw new Error("Rules manager: invalid rule name "+u)}this.__rules__[o].enabled=!0,t.push(u)},this),this.__cache__=null,t};he.prototype.enableOnly=function(e,n){Array.isArray(e)||(e=[e]),this.__rules__.forEach(function(t){t.enabled=!1}),this.enable(e,n)};he.prototype.disable=function(e,n){Array.isArray(e)||(e=[e]);const t=[];return e.forEach(function(u){const o=this.__find__(u);if(o<0){if(n)return;throw new Error("Rules manager: invalid rule name "+u)}this.__rules__[o].enabled=!1,t.push(u)},this),this.__cache__=null,t};he.prototype.getRules=function(e){return this.__cache__===null&&this.__compile__(),this.__cache__[e]||[]};function Ee(e,n,t){this.type=e,this.tag=n,this.attrs=null,this.map=null,this.nesting=t,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.meta=null,this.block=!1,this.hidden=!1}Ee.prototype.attrIndex=function(n){if(!this.attrs)return-1;const t=this.attrs;for(let u=0,o=t.length;u<o;u++)if(t[u][0]===n)return u;return-1};Ee.prototype.attrPush=function(n){this.attrs?this.attrs.push(n):this.attrs=[n]};Ee.prototype.attrSet=function(n,t){const u=this.attrIndex(n),o=[n,t];u<0?this.attrPush(o):this.attrs[u]=o};Ee.prototype.attrGet=function(n){const t=this.attrIndex(n);let u=null;return t>=0&&(u=this.attrs[t][1]),u};Ee.prototype.attrJoin=function(n,t){const u=this.attrIndex(n);u<0?this.attrPush([n,t]):this.attrs[u][1]=this.attrs[u][1]+" "+t};function Ao(e,n,t){this.src=e,this.env=t,this.tokens=[],this.inlineMode=!1,this.md=n}Ao.prototype.Token=Ee;const ki=/\r\n?|\n/g,wi=/\0/g;function yi(e){let n;n=e.src.replace(ki,`
`),n=n.replace(wi,"�"),e.src=n}function Ei(e){let n;e.inlineMode?(n=new e.Token("inline","",0),n.content=e.src,n.map=[0,1],n.children=[],e.tokens.push(n)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}function Ci(e){const n=e.tokens;for(let t=0,u=n.length;t<u;t++){const o=n[t];o.type==="inline"&&e.md.inline.parse(o.content,e.md,e.env,o.children)}}function Ai(e){return/^<a[>\s]/i.test(e)}function Di(e){return/^<\/a\s*>/i.test(e)}function Ti(e){const n=e.tokens;if(e.md.options.linkify)for(let t=0,u=n.length;t<u;t++){if(n[t].type!=="inline"||!e.md.linkify.pretest(n[t].content))continue;let o=n[t].children,r=0;for(let i=o.length-1;i>=0;i--){const a=o[i];if(a.type==="link_close"){for(i--;o[i].level!==a.level&&o[i].type!=="link_open";)i--;continue}if(a.type==="html_inline"&&(Ai(a.content)&&r>0&&r--,Di(a.content)&&r++),!(r>0)&&a.type==="text"&&e.md.linkify.test(a.content)){const s=a.content;let l=e.md.linkify.match(s);const d=[];let f=a.level,g=0;l.length>0&&l[0].index===0&&i>0&&o[i-1].type==="text_special"&&(l=l.slice(1));for(let m=0;m<l.length;m++){const h=l[m].url,y=e.md.normalizeLink(h);if(!e.md.validateLink(y))continue;let k=l[m].text;l[m].schema?l[m].schema==="mailto:"&&!/^mailto:/i.test(k)?k=e.md.normalizeLinkText("mailto:"+k).replace(/^mailto:/,""):k=e.md.normalizeLinkText(k):k=e.md.normalizeLinkText("http://"+k).replace(/^http:\/\//,"");const w=l[m].index;if(w>g){const _=new e.Token("text","",0);_.content=s.slice(g,w),_.level=f,d.push(_)}const E=new e.Token("link_open","a",1);E.attrs=[["href",y]],E.level=f++,E.markup="linkify",E.info="auto",d.push(E);const A=new e.Token("text","",0);A.content=k,A.level=f,d.push(A);const C=new e.Token("link_close","a",-1);C.level=--f,C.markup="linkify",C.info="auto",d.push(C),g=l[m].lastIndex}if(g<s.length){const m=new e.Token("text","",0);m.content=s.slice(g),m.level=f,d.push(m)}n[t].children=o=Eo(o,i,d)}}}}const Do=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,Fi=/\((c|tm|r)\)/i,Si=/\((c|tm|r)\)/ig,zi={c:"©",r:"®",tm:"™"};function Mi(e,n){return zi[n.toLowerCase()]}function Ri(e){let n=0;for(let t=e.length-1;t>=0;t--){const u=e[t];u.type==="text"&&!n&&(u.content=u.content.replace(Si,Mi)),u.type==="link_open"&&u.info==="auto"&&n--,u.type==="link_close"&&u.info==="auto"&&n++}}function Li(e){let n=0;for(let t=e.length-1;t>=0;t--){const u=e[t];u.type==="text"&&!n&&Do.test(u.content)&&(u.content=u.content.replace(/\+-/g,"±").replace(/\.{2,}/g,"…").replace(/([?!])…/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---(?=[^-]|$)/mg,"$1—").replace(/(^|\s)--(?=\s|$)/mg,"$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg,"$1–")),u.type==="link_open"&&u.info==="auto"&&n--,u.type==="link_close"&&u.info==="auto"&&n++}}function Ii(e){let n;if(e.md.options.typographer)for(n=e.tokens.length-1;n>=0;n--)e.tokens[n].type==="inline"&&(Fi.test(e.tokens[n].content)&&Ri(e.tokens[n].children),Do.test(e.tokens[n].content)&&Li(e.tokens[n].children))}const Oi=/['"]/,Ju=/['"]/g,Qu="’";function Yn(e,n,t){return e.slice(0,n)+t+e.slice(n+1)}function Ni(e,n){let t;const u=[];for(let o=0;o<e.length;o++){const r=e[o],i=e[o].level;for(t=u.length-1;t>=0&&!(u[t].level<=i);t--);if(u.length=t+1,r.type!=="text")continue;let a=r.content,s=0,l=a.length;e:for(;s<l;){Ju.lastIndex=s;const d=Ju.exec(a);if(!d)break;let f=!0,g=!0;s=d.index+1;const m=d[0]==="'";let h=32;if(d.index-1>=0)h=a.charCodeAt(d.index-1);else for(t=o-1;t>=0&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t--)if(e[t].content){h=e[t].content.charCodeAt(e[t].content.length-1);break}let y=32;if(s<l)y=a.charCodeAt(s);else for(t=o+1;t<e.length&&!(e[t].type==="softbreak"||e[t].type==="hardbreak");t++)if(e[t].content){y=e[t].content.charCodeAt(0);break}const k=zn(h)||Sn(String.fromCharCode(h)),w=zn(y)||Sn(String.fromCharCode(y)),E=Fn(h),A=Fn(y);if(A?f=!1:w&&(E||k||(f=!1)),E?g=!1:k&&(A||w||(g=!1)),y===34&&d[0]==='"'&&h>=48&&h<=57&&(g=f=!1),f&&g&&(f=k,g=w),!f&&!g){m&&(r.content=Yn(r.content,d.index,Qu));continue}if(g)for(t=u.length-1;t>=0;t--){let C=u[t];if(u[t].level<i)break;if(C.single===m&&u[t].level===i){C=u[t];let _,T;m?(_=n.md.options.quotes[2],T=n.md.options.quotes[3]):(_=n.md.options.quotes[0],T=n.md.options.quotes[1]),r.content=Yn(r.content,d.index,T),e[C.token].content=Yn(e[C.token].content,C.pos,_),s+=T.length-1,C.token===o&&(s+=_.length-1),a=r.content,l=a.length,u.length=t;continue e}}f?u.push({token:o,pos:d.index,single:m,level:i}):g&&m&&(r.content=Yn(r.content,d.index,Qu))}}}function Pi(e){if(e.md.options.typographer)for(let n=e.tokens.length-1;n>=0;n--)e.tokens[n].type!=="inline"||!Oi.test(e.tokens[n].content)||Ni(e.tokens[n].children,e)}function Bi(e){let n,t;const u=e.tokens,o=u.length;for(let r=0;r<o;r++){if(u[r].type!=="inline")continue;const i=u[r].children,a=i.length;for(n=0;n<a;n++)i[n].type==="text_special"&&(i[n].type="text");for(n=t=0;n<a;n++)i[n].type==="text"&&n+1<a&&i[n+1].type==="text"?i[n+1].content=i[n].content+i[n+1].content:(n!==t&&(i[t]=i[n]),t++);n!==t&&(i.length=t)}}const It=[["normalize",yi],["block",Ei],["inline",Ci],["linkify",Ti],["replacements",Ii],["smartquotes",Pi],["text_join",Bi]];function Qt(){this.ruler=new he;for(let e=0;e<It.length;e++)this.ruler.push(It[e][0],It[e][1])}Qt.prototype.process=function(e){const n=this.ruler.getRules("");for(let t=0,u=n.length;t<u;t++)n[t](e)};Qt.prototype.State=Ao;function Me(e,n,t,u){this.src=e,this.md=n,this.env=t,this.tokens=u,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType="root",this.level=0;const o=this.src;for(let r=0,i=0,a=0,s=0,l=o.length,d=!1;i<l;i++){const f=o.charCodeAt(i);if(!d)if(U(f)){a++,f===9?s+=4-s%4:s++;continue}else d=!0;(f===10||i===l-1)&&(f!==10&&i++,this.bMarks.push(r),this.eMarks.push(i),this.tShift.push(a),this.sCount.push(s),this.bsCount.push(0),d=!1,a=0,s=0,r=i+1)}this.bMarks.push(o.length),this.eMarks.push(o.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}Me.prototype.push=function(e,n,t){const u=new Ee(e,n,t);return u.block=!0,t<0&&this.level--,u.level=this.level,t>0&&this.level++,this.tokens.push(u),u};Me.prototype.isEmpty=function(n){return this.bMarks[n]+this.tShift[n]>=this.eMarks[n]};Me.prototype.skipEmptyLines=function(n){for(let t=this.lineMax;n<t&&!(this.bMarks[n]+this.tShift[n]<this.eMarks[n]);n++);return n};Me.prototype.skipSpaces=function(n){for(let t=this.src.length;n<t;n++){const u=this.src.charCodeAt(n);if(!U(u))break}return n};Me.prototype.skipSpacesBack=function(n,t){if(n<=t)return n;for(;n>t;)if(!U(this.src.charCodeAt(--n)))return n+1;return n};Me.prototype.skipChars=function(n,t){for(let u=this.src.length;n<u&&this.src.charCodeAt(n)===t;n++);return n};Me.prototype.skipCharsBack=function(n,t,u){if(n<=u)return n;for(;n>u;)if(t!==this.src.charCodeAt(--n))return n+1;return n};Me.prototype.getLines=function(n,t,u,o){if(n>=t)return"";const r=new Array(t-n);for(let i=0,a=n;a<t;a++,i++){let s=0;const l=this.bMarks[a];let d=l,f;for(a+1<t||o?f=this.eMarks[a]+1:f=this.eMarks[a];d<f&&s<u;){const g=this.src.charCodeAt(d);if(U(g))g===9?s+=4-(s+this.bsCount[a])%4:s++;else if(d-l<this.tShift[a])s++;else break;d++}s>u?r[i]=new Array(s-u+1).join(" ")+this.src.slice(d,f):r[i]=this.src.slice(d,f)}return r.join("")};Me.prototype.Token=Ee;const qi=65536;function Ot(e,n){const t=e.bMarks[n]+e.tShift[n],u=e.eMarks[n];return e.src.slice(t,u)}function eo(e){const n=[],t=e.length;let u=0,o=e.charCodeAt(u),r=!1,i=0,a="";for(;u<t;)o===124&&(r?(a+=e.substring(i,u-1),i=u):(n.push(a+e.substring(i,u)),a="",i=u+1)),r=o===92,u++,o=e.charCodeAt(u);return n.push(a+e.substring(i)),n}function ji(e,n,t,u){if(n+2>t)return!1;let o=n+1;if(e.sCount[o]<e.blkIndent||e.sCount[o]-e.blkIndent>=4)return!1;let r=e.bMarks[o]+e.tShift[o];if(r>=e.eMarks[o])return!1;const i=e.src.charCodeAt(r++);if(i!==124&&i!==45&&i!==58||r>=e.eMarks[o])return!1;const a=e.src.charCodeAt(r++);if(a!==124&&a!==45&&a!==58&&!U(a)||i===45&&U(a))return!1;for(;r<e.eMarks[o];){const C=e.src.charCodeAt(r);if(C!==124&&C!==45&&C!==58&&!U(C))return!1;r++}let s=Ot(e,n+1),l=s.split("|");const d=[];for(let C=0;C<l.length;C++){const _=l[C].trim();if(!_){if(C===0||C===l.length-1)continue;return!1}if(!/^:?-+:?$/.test(_))return!1;_.charCodeAt(_.length-1)===58?d.push(_.charCodeAt(0)===58?"center":"right"):_.charCodeAt(0)===58?d.push("left"):d.push("")}if(s=Ot(e,n).trim(),s.indexOf("|")===-1||e.sCount[n]-e.blkIndent>=4)return!1;l=eo(s),l.length&&l[0]===""&&l.shift(),l.length&&l[l.length-1]===""&&l.pop();const f=l.length;if(f===0||f!==d.length)return!1;if(u)return!0;const g=e.parentType;e.parentType="table";const m=e.md.block.ruler.getRules("blockquote"),h=e.push("table_open","table",1),y=[n,0];h.map=y;const k=e.push("thead_open","thead",1);k.map=[n,n+1];const w=e.push("tr_open","tr",1);w.map=[n,n+1];for(let C=0;C<l.length;C++){const _=e.push("th_open","th",1);d[C]&&(_.attrs=[["style","text-align:"+d[C]]]);const T=e.push("inline","",0);T.content=l[C].trim(),T.children=[],e.push("th_close","th",-1)}e.push("tr_close","tr",-1),e.push("thead_close","thead",-1);let E,A=0;for(o=n+2;o<t&&!(e.sCount[o]<e.blkIndent);o++){let C=!1;for(let T=0,I=m.length;T<I;T++)if(m[T](e,o,t,!0)){C=!0;break}if(C||(s=Ot(e,o).trim(),!s)||e.sCount[o]-e.blkIndent>=4||(l=eo(s),l.length&&l[0]===""&&l.shift(),l.length&&l[l.length-1]===""&&l.pop(),A+=f-l.length,A>qi))break;if(o===n+2){const T=e.push("tbody_open","tbody",1);T.map=E=[n+2,0]}const _=e.push("tr_open","tr",1);_.map=[o,o+1];for(let T=0;T<f;T++){const I=e.push("td_open","td",1);d[T]&&(I.attrs=[["style","text-align:"+d[T]]]);const P=e.push("inline","",0);P.content=l[T]?l[T].trim():"",P.children=[],e.push("td_close","td",-1)}e.push("tr_close","tr",-1)}return E&&(e.push("tbody_close","tbody",-1),E[1]=o),e.push("table_close","table",-1),y[1]=o,e.parentType=g,e.line=o,!0}function Hi(e,n,t){if(e.sCount[n]-e.blkIndent<4)return!1;let u=n+1,o=u;for(;u<t;){if(e.isEmpty(u)){u++;continue}if(e.sCount[u]-e.blkIndent>=4){u++,o=u;continue}break}e.line=o;const r=e.push("code_block","code",0);return r.content=e.getLines(n,o,4+e.blkIndent,!1)+`
`,r.map=[n,e.line],!0}function Ui(e,n,t,u){let o=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||o+3>r)return!1;const i=e.src.charCodeAt(o);if(i!==126&&i!==96)return!1;let a=o;o=e.skipChars(o,i);let s=o-a;if(s<3)return!1;const l=e.src.slice(a,o),d=e.src.slice(o,r);if(i===96&&d.indexOf(String.fromCharCode(i))>=0)return!1;if(u)return!0;let f=n,g=!1;for(;f++,!(f>=t||(o=a=e.bMarks[f]+e.tShift[f],r=e.eMarks[f],o<r&&e.sCount[f]<e.blkIndent));)if(e.src.charCodeAt(o)===i&&!(e.sCount[f]-e.blkIndent>=4)&&(o=e.skipChars(o,i),!(o-a<s)&&(o=e.skipSpaces(o),!(o<r)))){g=!0;break}s=e.sCount[n],e.line=f+(g?1:0);const m=e.push("fence","code",0);return m.info=d,m.content=e.getLines(n+1,f,s,!0),m.markup=l,m.map=[n,e.line],!0}function $i(e,n,t,u){let o=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];const i=e.lineMax;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(o)!==62)return!1;if(u)return!0;const a=[],s=[],l=[],d=[],f=e.md.block.ruler.getRules("blockquote"),g=e.parentType;e.parentType="blockquote";let m=!1,h;for(h=n;h<t;h++){const A=e.sCount[h]<e.blkIndent;if(o=e.bMarks[h]+e.tShift[h],r=e.eMarks[h],o>=r)break;if(e.src.charCodeAt(o++)===62&&!A){let _=e.sCount[h]+1,T,I;e.src.charCodeAt(o)===32?(o++,_++,I=!1,T=!0):e.src.charCodeAt(o)===9?(T=!0,(e.bsCount[h]+_)%4===3?(o++,_++,I=!1):I=!0):T=!1;let P=_;for(a.push(e.bMarks[h]),e.bMarks[h]=o;o<r;){const Y=e.src.charCodeAt(o);if(U(Y))Y===9?P+=4-(P+e.bsCount[h]+(I?1:0))%4:P++;else break;o++}m=o>=r,s.push(e.bsCount[h]),e.bsCount[h]=e.sCount[h]+1+(T?1:0),l.push(e.sCount[h]),e.sCount[h]=P-_,d.push(e.tShift[h]),e.tShift[h]=o-e.bMarks[h];continue}if(m)break;let C=!1;for(let _=0,T=f.length;_<T;_++)if(f[_](e,h,t,!0)){C=!0;break}if(C){e.lineMax=h,e.blkIndent!==0&&(a.push(e.bMarks[h]),s.push(e.bsCount[h]),d.push(e.tShift[h]),l.push(e.sCount[h]),e.sCount[h]-=e.blkIndent);break}a.push(e.bMarks[h]),s.push(e.bsCount[h]),d.push(e.tShift[h]),l.push(e.sCount[h]),e.sCount[h]=-1}const y=e.blkIndent;e.blkIndent=0;const k=e.push("blockquote_open","blockquote",1);k.markup=">";const w=[n,0];k.map=w,e.md.block.tokenize(e,n,h);const E=e.push("blockquote_close","blockquote",-1);E.markup=">",e.lineMax=i,e.parentType=g,w[1]=e.line;for(let A=0;A<d.length;A++)e.bMarks[A+n]=a[A],e.tShift[A+n]=d[A],e.sCount[A+n]=l[A],e.bsCount[A+n]=s[A];return e.blkIndent=y,!0}function Vi(e,n,t,u){const o=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let r=e.bMarks[n]+e.tShift[n];const i=e.src.charCodeAt(r++);if(i!==42&&i!==45&&i!==95)return!1;let a=1;for(;r<o;){const l=e.src.charCodeAt(r++);if(l!==i&&!U(l))return!1;l===i&&a++}if(a<3)return!1;if(u)return!0;e.line=n+1;const s=e.push("hr","hr",0);return s.map=[n,e.line],s.markup=Array(a+1).join(String.fromCharCode(i)),!0}function no(e,n){const t=e.eMarks[n];let u=e.bMarks[n]+e.tShift[n];const o=e.src.charCodeAt(u++);if(o!==42&&o!==45&&o!==43)return-1;if(u<t){const r=e.src.charCodeAt(u);if(!U(r))return-1}return u}function to(e,n){const t=e.bMarks[n]+e.tShift[n],u=e.eMarks[n];let o=t;if(o+1>=u)return-1;let r=e.src.charCodeAt(o++);if(r<48||r>57)return-1;for(;;){if(o>=u)return-1;if(r=e.src.charCodeAt(o++),r>=48&&r<=57){if(o-t>=10)return-1;continue}if(r===41||r===46)break;return-1}return o<u&&(r=e.src.charCodeAt(o),!U(r))?-1:o}function Gi(e,n){const t=e.level+2;for(let u=n+2,o=e.tokens.length-2;u<o;u++)e.tokens[u].level===t&&e.tokens[u].type==="paragraph_open"&&(e.tokens[u+2].hidden=!0,e.tokens[u].hidden=!0,u+=2)}function Wi(e,n,t,u){let o,r,i,a,s=n,l=!0;if(e.sCount[s]-e.blkIndent>=4||e.listIndent>=0&&e.sCount[s]-e.listIndent>=4&&e.sCount[s]<e.blkIndent)return!1;let d=!1;u&&e.parentType==="paragraph"&&e.sCount[s]>=e.blkIndent&&(d=!0);let f,g,m;if((m=to(e,s))>=0){if(f=!0,i=e.bMarks[s]+e.tShift[s],g=Number(e.src.slice(i,m-1)),d&&g!==1)return!1}else if((m=no(e,s))>=0)f=!1;else return!1;if(d&&e.skipSpaces(m)>=e.eMarks[s])return!1;if(u)return!0;const h=e.src.charCodeAt(m-1),y=e.tokens.length;f?(a=e.push("ordered_list_open","ol",1),g!==1&&(a.attrs=[["start",g]])):a=e.push("bullet_list_open","ul",1);const k=[s,0];a.map=k,a.markup=String.fromCharCode(h);let w=!1;const E=e.md.block.ruler.getRules("list"),A=e.parentType;for(e.parentType="list";s<t;){r=m,o=e.eMarks[s];const C=e.sCount[s]+m-(e.bMarks[s]+e.tShift[s]);let _=C;for(;r<o;){const te=e.src.charCodeAt(r);if(te===9)_+=4-(_+e.bsCount[s])%4;else if(te===32)_++;else break;r++}const T=r;let I;T>=o?I=1:I=_-C,I>4&&(I=1);const P=C+I;a=e.push("list_item_open","li",1),a.markup=String.fromCharCode(h);const Y=[s,0];a.map=Y,f&&(a.info=e.src.slice(i,m-1));const Z=e.tight,ce=e.tShift[s],ne=e.sCount[s],q=e.listIndent;if(e.listIndent=e.blkIndent,e.blkIndent=P,e.tight=!0,e.tShift[s]=T-e.bMarks[s],e.sCount[s]=_,T>=o&&e.isEmpty(s+1)?e.line=Math.min(e.line+2,t):e.md.block.tokenize(e,s,t,!0),(!e.tight||w)&&(l=!1),w=e.line-s>1&&e.isEmpty(e.line-1),e.blkIndent=e.listIndent,e.listIndent=q,e.tShift[s]=ce,e.sCount[s]=ne,e.tight=Z,a=e.push("list_item_close","li",-1),a.markup=String.fromCharCode(h),s=e.line,Y[1]=s,s>=t||e.sCount[s]<e.blkIndent||e.sCount[s]-e.blkIndent>=4)break;let B=!1;for(let te=0,ke=E.length;te<ke;te++)if(E[te](e,s,t,!0)){B=!0;break}if(B)break;if(f){if(m=to(e,s),m<0)break;i=e.bMarks[s]+e.tShift[s]}else if(m=no(e,s),m<0)break;if(h!==e.src.charCodeAt(m-1))break}return f?a=e.push("ordered_list_close","ol",-1):a=e.push("bullet_list_close","ul",-1),a.markup=String.fromCharCode(h),k[1]=s,e.line=s,e.parentType=A,l&&Gi(e,y),!0}function Zi(e,n,t,u){let o=e.bMarks[n]+e.tShift[n],r=e.eMarks[n],i=n+1;if(e.sCount[n]-e.blkIndent>=4||e.src.charCodeAt(o)!==91)return!1;function a(E){const A=e.lineMax;if(E>=A||e.isEmpty(E))return null;let C=!1;if(e.sCount[E]-e.blkIndent>3&&(C=!0),e.sCount[E]<0&&(C=!0),!C){const I=e.md.block.ruler.getRules("reference"),P=e.parentType;e.parentType="reference";let Y=!1;for(let Z=0,ce=I.length;Z<ce;Z++)if(I[Z](e,E,A,!0)){Y=!0;break}if(e.parentType=P,Y)return null}const _=e.bMarks[E]+e.tShift[E],T=e.eMarks[E];return e.src.slice(_,T+1)}let s=e.src.slice(o,r+1);r=s.length;let l=-1;for(o=1;o<r;o++){const E=s.charCodeAt(o);if(E===91)return!1;if(E===93){l=o;break}else if(E===10){const A=a(i);A!==null&&(s+=A,r=s.length,i++)}else if(E===92&&(o++,o<r&&s.charCodeAt(o)===10)){const A=a(i);A!==null&&(s+=A,r=s.length,i++)}}if(l<0||s.charCodeAt(l+1)!==58)return!1;for(o=l+2;o<r;o++){const E=s.charCodeAt(o);if(E===10){const A=a(i);A!==null&&(s+=A,r=s.length,i++)}else if(!U(E))break}const d=e.md.helpers.parseLinkDestination(s,o,r);if(!d.ok)return!1;const f=e.md.normalizeLink(d.str);if(!e.md.validateLink(f))return!1;o=d.pos;const g=o,m=i,h=o;for(;o<r;o++){const E=s.charCodeAt(o);if(E===10){const A=a(i);A!==null&&(s+=A,r=s.length,i++)}else if(!U(E))break}let y=e.md.helpers.parseLinkTitle(s,o,r);for(;y.can_continue;){const E=a(i);if(E===null)break;s+=E,o=r,r=s.length,i++,y=e.md.helpers.parseLinkTitle(s,o,r,y)}let k;for(o<r&&h!==o&&y.ok?(k=y.str,o=y.pos):(k="",o=g,i=m);o<r;){const E=s.charCodeAt(o);if(!U(E))break;o++}if(o<r&&s.charCodeAt(o)!==10&&k)for(k="",o=g,i=m;o<r;){const E=s.charCodeAt(o);if(!U(E))break;o++}if(o<r&&s.charCodeAt(o)!==10)return!1;const w=at(s.slice(1,l));return w?(u||(typeof e.env.references>"u"&&(e.env.references={}),typeof e.env.references[w]>"u"&&(e.env.references[w]={title:k,href:f}),e.line=i),!0):!1}const Xi=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],Yi="[a-zA-Z_:][a-zA-Z0-9:._-]*",Ki="[^\"'=<>`\\x00-\\x20]+",Ji="'[^']*'",Qi='"[^"]*"',ec="(?:"+Ki+"|"+Ji+"|"+Qi+")",nc="(?:\\s+"+Yi+"(?:\\s*=\\s*"+ec+")?)",To="<[A-Za-z][A-Za-z0-9\\-]*"+nc+"*\\s*\\/?>",Fo="<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",tc="<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->",uc="<[?][\\s\\S]*?[?]>",oc="<![A-Za-z][^>]*>",rc="<!\\[CDATA\\[[\\s\\S]*?\\]\\]>",ac=new RegExp("^(?:"+To+"|"+Fo+"|"+tc+"|"+uc+"|"+oc+"|"+rc+")"),ic=new RegExp("^(?:"+To+"|"+Fo+")"),hn=[[/^<(script|pre|style|textarea)(?=(\s|>|$))/i,/<\/(script|pre|style|textarea)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp("^</?("+Xi.join("|")+")(?=(\\s|/?>|$))","i"),/^$/,!0],[new RegExp(ic.source+"\\s*$"),/^$/,!1]];function cc(e,n,t,u){let o=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4||!e.md.options.html||e.src.charCodeAt(o)!==60)return!1;let i=e.src.slice(o,r),a=0;for(;a<hn.length&&!hn[a][0].test(i);a++);if(a===hn.length)return!1;if(u)return hn[a][2];let s=n+1;if(!hn[a][1].test(i)){for(;s<t&&!(e.sCount[s]<e.blkIndent);s++)if(o=e.bMarks[s]+e.tShift[s],r=e.eMarks[s],i=e.src.slice(o,r),hn[a][1].test(i)){i.length!==0&&s++;break}}e.line=s;const l=e.push("html_block","",0);return l.map=[n,s],l.content=e.getLines(n,s,e.blkIndent,!0),!0}function sc(e,n,t,u){let o=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];if(e.sCount[n]-e.blkIndent>=4)return!1;let i=e.src.charCodeAt(o);if(i!==35||o>=r)return!1;let a=1;for(i=e.src.charCodeAt(++o);i===35&&o<r&&a<=6;)a++,i=e.src.charCodeAt(++o);if(a>6||o<r&&!U(i))return!1;if(u)return!0;r=e.skipSpacesBack(r,o);const s=e.skipCharsBack(r,35,o);s>o&&U(e.src.charCodeAt(s-1))&&(r=s),e.line=n+1;const l=e.push("heading_open","h"+String(a),1);l.markup="########".slice(0,a),l.map=[n,e.line];const d=e.push("inline","",0);d.content=e.src.slice(o,r).trim(),d.map=[n,e.line],d.children=[];const f=e.push("heading_close","h"+String(a),-1);return f.markup="########".slice(0,a),!0}function lc(e,n,t){const u=e.md.block.ruler.getRules("paragraph");if(e.sCount[n]-e.blkIndent>=4)return!1;const o=e.parentType;e.parentType="paragraph";let r=0,i,a=n+1;for(;a<t&&!e.isEmpty(a);a++){if(e.sCount[a]-e.blkIndent>3)continue;if(e.sCount[a]>=e.blkIndent){let m=e.bMarks[a]+e.tShift[a];const h=e.eMarks[a];if(m<h&&(i=e.src.charCodeAt(m),(i===45||i===61)&&(m=e.skipChars(m,i),m=e.skipSpaces(m),m>=h))){r=i===61?1:2;break}}if(e.sCount[a]<0)continue;let g=!1;for(let m=0,h=u.length;m<h;m++)if(u[m](e,a,t,!0)){g=!0;break}if(g)break}if(!r)return!1;const s=e.getLines(n,a,e.blkIndent,!1).trim();e.line=a+1;const l=e.push("heading_open","h"+String(r),1);l.markup=String.fromCharCode(i),l.map=[n,e.line];const d=e.push("inline","",0);d.content=s,d.map=[n,e.line-1],d.children=[];const f=e.push("heading_close","h"+String(r),-1);return f.markup=String.fromCharCode(i),e.parentType=o,!0}function dc(e,n,t){const u=e.md.block.ruler.getRules("paragraph"),o=e.parentType;let r=n+1;for(e.parentType="paragraph";r<t&&!e.isEmpty(r);r++){if(e.sCount[r]-e.blkIndent>3||e.sCount[r]<0)continue;let l=!1;for(let d=0,f=u.length;d<f;d++)if(u[d](e,r,t,!0)){l=!0;break}if(l)break}const i=e.getLines(n,r,e.blkIndent,!1).trim();e.line=r;const a=e.push("paragraph_open","p",1);a.map=[n,e.line];const s=e.push("inline","",0);return s.content=i,s.map=[n,e.line],s.children=[],e.push("paragraph_close","p",-1),e.parentType=o,!0}const Kn=[["table",ji,["paragraph","reference"]],["code",Hi],["fence",Ui,["paragraph","reference","blockquote","list"]],["blockquote",$i,["paragraph","reference","blockquote","list"]],["hr",Vi,["paragraph","reference","blockquote","list"]],["list",Wi,["paragraph","reference","blockquote"]],["reference",Zi],["html_block",cc,["paragraph","reference","blockquote"]],["heading",sc,["paragraph","reference","blockquote"]],["lheading",lc],["paragraph",dc]];function it(){this.ruler=new he;for(let e=0;e<Kn.length;e++)this.ruler.push(Kn[e][0],Kn[e][1],{alt:(Kn[e][2]||[]).slice()})}it.prototype.tokenize=function(e,n,t){const u=this.ruler.getRules(""),o=u.length,r=e.md.options.maxNesting;let i=n,a=!1;for(;i<t&&(e.line=i=e.skipEmptyLines(i),!(i>=t||e.sCount[i]<e.blkIndent));){if(e.level>=r){e.line=t;break}const s=e.line;let l=!1;for(let d=0;d<o;d++)if(l=u[d](e,i,t,!1),l){if(s>=e.line)throw new Error("block rule didn't increment state.line");break}if(!l)throw new Error("none of the block rules matched");e.tight=!a,e.isEmpty(e.line-1)&&(a=!0),i=e.line,i<t&&e.isEmpty(i)&&(a=!0,i++,e.line=i)}};it.prototype.parse=function(e,n,t,u){if(!e)return;const o=new this.State(e,n,t,u);this.tokenize(o,o.line,o.lineMax)};it.prototype.State=Me;function Ln(e,n,t,u){this.src=e,this.env=t,this.md=n,this.tokens=u,this.tokens_meta=Array(u.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending="",this.pendingLevel=0,this.cache={},this.delimiters=[],this._prev_delimiters=[],this.backticks={},this.backticksScanned=!1,this.linkLevel=0}Ln.prototype.pushPending=function(){const e=new Ee("text","",0);return e.content=this.pending,e.level=this.pendingLevel,this.tokens.push(e),this.pending="",e};Ln.prototype.push=function(e,n,t){this.pending&&this.pushPending();const u=new Ee(e,n,t);let o=null;return t<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),u.level=this.level,t>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],o={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(u),this.tokens_meta.push(o),u};Ln.prototype.scanDelims=function(e,n){const t=this.posMax,u=this.src.charCodeAt(e),o=e>0?this.src.charCodeAt(e-1):32;let r=e;for(;r<t&&this.src.charCodeAt(r)===u;)r++;const i=r-e,a=r<t?this.src.charCodeAt(r):32,s=zn(o)||Sn(String.fromCharCode(o)),l=zn(a)||Sn(String.fromCharCode(a)),d=Fn(o),f=Fn(a),g=!f&&(!l||d||s),m=!d&&(!s||f||l);return{can_open:g&&(n||!m||s),can_close:m&&(n||!g||l),length:i}};Ln.prototype.Token=Ee;function pc(e){switch(e){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}function fc(e,n){let t=e.pos;for(;t<e.posMax&&!pc(e.src.charCodeAt(t));)t++;return t===e.pos?!1:(n||(e.pending+=e.src.slice(e.pos,t)),e.pos=t,!0)}const hc=/(?:^|[^a-z0-9.+-])([a-z][a-z0-9.+-]*)$/i;function bc(e,n){if(!e.md.options.linkify||e.linkLevel>0)return!1;const t=e.pos,u=e.posMax;if(t+3>u||e.src.charCodeAt(t)!==58||e.src.charCodeAt(t+1)!==47||e.src.charCodeAt(t+2)!==47)return!1;const o=e.pending.match(hc);if(!o)return!1;const r=o[1],i=e.md.linkify.matchAtStart(e.src.slice(t-r.length));if(!i)return!1;let a=i.url;if(a.length<=r.length)return!1;let s=a.length;for(;s>0&&a.charCodeAt(s-1)===42;)s--;s!==a.length&&(a=a.slice(0,s));const l=e.md.normalizeLink(a);if(!e.md.validateLink(l))return!1;if(!n){e.pending=e.pending.slice(0,-r.length);const d=e.push("link_open","a",1);d.attrs=[["href",l]],d.markup="linkify",d.info="auto";const f=e.push("text","",0);f.content=e.md.normalizeLinkText(a);const g=e.push("link_close","a",-1);g.markup="linkify",g.info="auto"}return e.pos+=a.length-r.length,!0}function mc(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==10)return!1;const u=e.pending.length-1,o=e.posMax;if(!n)if(u>=0&&e.pending.charCodeAt(u)===32)if(u>=1&&e.pending.charCodeAt(u-1)===32){let r=u-1;for(;r>=1&&e.pending.charCodeAt(r-1)===32;)r--;e.pending=e.pending.slice(0,r),e.push("hardbreak","br",0)}else e.pending=e.pending.slice(0,-1),e.push("softbreak","br",0);else e.push("softbreak","br",0);for(t++;t<o&&U(e.src.charCodeAt(t));)t++;return e.pos=t,!0}const eu=[];for(let e=0;e<256;e++)eu.push(0);"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e){eu[e.charCodeAt(0)]=1});function gc(e,n){let t=e.pos;const u=e.posMax;if(e.src.charCodeAt(t)!==92||(t++,t>=u))return!1;let o=e.src.charCodeAt(t);if(o===10){for(n||e.push("hardbreak","br",0),t++;t<u&&(o=e.src.charCodeAt(t),!!U(o));)t++;return e.pos=t,!0}let r=e.src[t];if(o>=55296&&o<=56319&&t+1<u){const a=e.src.charCodeAt(t+1);a>=56320&&a<=57343&&(r+=e.src[t+1],t++)}const i="\\"+r;if(!n){const a=e.push("text_special","",0);o<256&&eu[o]!==0?a.content=r:a.content=i,a.markup=i,a.info="escape"}return e.pos=t+1,!0}function _c(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==96)return!1;const o=t;t++;const r=e.posMax;for(;t<r&&e.src.charCodeAt(t)===96;)t++;const i=e.src.slice(o,t),a=i.length;if(e.backticksScanned&&(e.backticks[a]||0)<=o)return n||(e.pending+=i),e.pos+=a,!0;let s=t,l;for(;(l=e.src.indexOf("`",s))!==-1;){for(s=l+1;s<r&&e.src.charCodeAt(s)===96;)s++;const d=s-l;if(d===a){if(!n){const f=e.push("code_inline","code",0);f.markup=i,f.content=e.src.slice(t,l).replace(/\n/g," ").replace(/^ (.+) $/,"$1")}return e.pos=s,!0}e.backticks[d]=l}return e.backticksScanned=!0,n||(e.pending+=i),e.pos+=a,!0}function vc(e,n){const t=e.pos,u=e.src.charCodeAt(t);if(n||u!==126)return!1;const o=e.scanDelims(e.pos,!0);let r=o.length;const i=String.fromCharCode(u);if(r<2)return!1;let a;r%2&&(a=e.push("text","",0),a.content=i,r--);for(let s=0;s<r;s+=2)a=e.push("text","",0),a.content=i+i,e.delimiters.push({marker:u,length:0,token:e.tokens.length-1,end:-1,open:o.can_open,close:o.can_close});return e.pos+=o.length,!0}function uo(e,n){let t;const u=[],o=n.length;for(let r=0;r<o;r++){const i=n[r];if(i.marker!==126||i.end===-1)continue;const a=n[i.end];t=e.tokens[i.token],t.type="s_open",t.tag="s",t.nesting=1,t.markup="~~",t.content="",t=e.tokens[a.token],t.type="s_close",t.tag="s",t.nesting=-1,t.markup="~~",t.content="",e.tokens[a.token-1].type==="text"&&e.tokens[a.token-1].content==="~"&&u.push(a.token-1)}for(;u.length;){const r=u.pop();let i=r+1;for(;i<e.tokens.length&&e.tokens[i].type==="s_close";)i++;i--,r!==i&&(t=e.tokens[i],e.tokens[i]=e.tokens[r],e.tokens[r]=t)}}function xc(e){const n=e.tokens_meta,t=e.tokens_meta.length;uo(e,e.delimiters);for(let u=0;u<t;u++)n[u]&&n[u].delimiters&&uo(e,n[u].delimiters)}const So={tokenize:vc,postProcess:xc};function kc(e,n){const t=e.pos,u=e.src.charCodeAt(t);if(n||u!==95&&u!==42)return!1;const o=e.scanDelims(e.pos,u===42);for(let r=0;r<o.length;r++){const i=e.push("text","",0);i.content=String.fromCharCode(u),e.delimiters.push({marker:u,length:o.length,token:e.tokens.length-1,end:-1,open:o.can_open,close:o.can_close})}return e.pos+=o.length,!0}function oo(e,n){const t=n.length;for(let u=t-1;u>=0;u--){const o=n[u];if(o.marker!==95&&o.marker!==42||o.end===-1)continue;const r=n[o.end],i=u>0&&n[u-1].end===o.end+1&&n[u-1].marker===o.marker&&n[u-1].token===o.token-1&&n[o.end+1].token===r.token+1,a=String.fromCharCode(o.marker),s=e.tokens[o.token];s.type=i?"strong_open":"em_open",s.tag=i?"strong":"em",s.nesting=1,s.markup=i?a+a:a,s.content="";const l=e.tokens[r.token];l.type=i?"strong_close":"em_close",l.tag=i?"strong":"em",l.nesting=-1,l.markup=i?a+a:a,l.content="",i&&(e.tokens[n[u-1].token].content="",e.tokens[n[o.end+1].token].content="",u--)}}function wc(e){const n=e.tokens_meta,t=e.tokens_meta.length;oo(e,e.delimiters);for(let u=0;u<t;u++)n[u]&&n[u].delimiters&&oo(e,n[u].delimiters)}const zo={tokenize:kc,postProcess:wc};function yc(e,n){let t,u,o,r,i="",a="",s=e.pos,l=!0;if(e.src.charCodeAt(e.pos)!==91)return!1;const d=e.pos,f=e.posMax,g=e.pos+1,m=e.md.helpers.parseLinkLabel(e,e.pos,!0);if(m<0)return!1;let h=m+1;if(h<f&&e.src.charCodeAt(h)===40){for(l=!1,h++;h<f&&(t=e.src.charCodeAt(h),!(!U(t)&&t!==10));h++);if(h>=f)return!1;if(s=h,o=e.md.helpers.parseLinkDestination(e.src,h,e.posMax),o.ok){for(i=e.md.normalizeLink(o.str),e.md.validateLink(i)?h=o.pos:i="",s=h;h<f&&(t=e.src.charCodeAt(h),!(!U(t)&&t!==10));h++);if(o=e.md.helpers.parseLinkTitle(e.src,h,e.posMax),h<f&&s!==h&&o.ok)for(a=o.str,h=o.pos;h<f&&(t=e.src.charCodeAt(h),!(!U(t)&&t!==10));h++);}(h>=f||e.src.charCodeAt(h)!==41)&&(l=!0),h++}if(l){if(typeof e.env.references>"u")return!1;if(h<f&&e.src.charCodeAt(h)===91?(s=h+1,h=e.md.helpers.parseLinkLabel(e,h),h>=0?u=e.src.slice(s,h++):h=m+1):h=m+1,u||(u=e.src.slice(g,m)),r=e.env.references[at(u)],!r)return e.pos=d,!1;i=r.href,a=r.title}if(!n){e.pos=g,e.posMax=m;const y=e.push("link_open","a",1),k=[["href",i]];y.attrs=k,a&&k.push(["title",a]),e.linkLevel++,e.md.inline.tokenize(e),e.linkLevel--,e.push("link_close","a",-1)}return e.pos=h,e.posMax=f,!0}function Ec(e,n){let t,u,o,r,i,a,s,l,d="";const f=e.pos,g=e.posMax;if(e.src.charCodeAt(e.pos)!==33||e.src.charCodeAt(e.pos+1)!==91)return!1;const m=e.pos+2,h=e.md.helpers.parseLinkLabel(e,e.pos+1,!1);if(h<0)return!1;if(r=h+1,r<g&&e.src.charCodeAt(r)===40){for(r++;r<g&&(t=e.src.charCodeAt(r),!(!U(t)&&t!==10));r++);if(r>=g)return!1;for(l=r,a=e.md.helpers.parseLinkDestination(e.src,r,e.posMax),a.ok&&(d=e.md.normalizeLink(a.str),e.md.validateLink(d)?r=a.pos:d=""),l=r;r<g&&(t=e.src.charCodeAt(r),!(!U(t)&&t!==10));r++);if(a=e.md.helpers.parseLinkTitle(e.src,r,e.posMax),r<g&&l!==r&&a.ok)for(s=a.str,r=a.pos;r<g&&(t=e.src.charCodeAt(r),!(!U(t)&&t!==10));r++);else s="";if(r>=g||e.src.charCodeAt(r)!==41)return e.pos=f,!1;r++}else{if(typeof e.env.references>"u")return!1;if(r<g&&e.src.charCodeAt(r)===91?(l=r+1,r=e.md.helpers.parseLinkLabel(e,r),r>=0?o=e.src.slice(l,r++):r=h+1):r=h+1,o||(o=e.src.slice(m,h)),i=e.env.references[at(o)],!i)return e.pos=f,!1;d=i.href,s=i.title}if(!n){u=e.src.slice(m,h);const y=[];e.md.inline.parse(u,e.md,e.env,y);const k=e.push("image","img",0),w=[["src",d],["alt",""]];k.attrs=w,k.children=y,k.content=u,s&&w.push(["title",s])}return e.pos=r,e.posMax=g,!0}const Cc=/^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,Ac=/^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;function Dc(e,n){let t=e.pos;if(e.src.charCodeAt(t)!==60)return!1;const u=e.pos,o=e.posMax;for(;;){if(++t>=o)return!1;const i=e.src.charCodeAt(t);if(i===60)return!1;if(i===62)break}const r=e.src.slice(u+1,t);if(Ac.test(r)){const i=e.md.normalizeLink(r);if(!e.md.validateLink(i))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",i]],a.markup="autolink",a.info="auto";const s=e.push("text","",0);s.content=e.md.normalizeLinkText(r);const l=e.push("link_close","a",-1);l.markup="autolink",l.info="auto"}return e.pos+=r.length+2,!0}if(Cc.test(r)){const i=e.md.normalizeLink("mailto:"+r);if(!e.md.validateLink(i))return!1;if(!n){const a=e.push("link_open","a",1);a.attrs=[["href",i]],a.markup="autolink",a.info="auto";const s=e.push("text","",0);s.content=e.md.normalizeLinkText(r);const l=e.push("link_close","a",-1);l.markup="autolink",l.info="auto"}return e.pos+=r.length+2,!0}return!1}function Tc(e){return/^<a[>\s]/i.test(e)}function Fc(e){return/^<\/a\s*>/i.test(e)}function Sc(e){const n=e|32;return n>=97&&n<=122}function zc(e,n){if(!e.md.options.html)return!1;const t=e.posMax,u=e.pos;if(e.src.charCodeAt(u)!==60||u+2>=t)return!1;const o=e.src.charCodeAt(u+1);if(o!==33&&o!==63&&o!==47&&!Sc(o))return!1;const r=e.src.slice(u).match(ac);if(!r)return!1;if(!n){const i=e.push("html_inline","",0);i.content=r[0],Tc(i.content)&&e.linkLevel++,Fc(i.content)&&e.linkLevel--}return e.pos+=r[0].length,!0}const Mc=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,Rc=/^&([a-z][a-z0-9]{1,31});/i;function Lc(e,n){const t=e.pos,u=e.posMax;if(e.src.charCodeAt(t)!==38||t+1>=u)return!1;if(e.src.charCodeAt(t+1)===35){const r=e.src.slice(t).match(Mc);if(r){if(!n){const i=r[1][0].toLowerCase()==="x"?parseInt(r[1].slice(1),16):parseInt(r[1],10),a=e.push("text_special","",0);a.content=Jt(i)?tt(i):tt(65533),a.markup=r[0],a.info="entity"}return e.pos+=r[0].length,!0}}else{const r=e.src.slice(t).match(Rc);if(r){const i=yo(r[0]);if(i!==r[0]){if(!n){const a=e.push("text_special","",0);a.content=i,a.markup=r[0],a.info="entity"}return e.pos+=r[0].length,!0}}}return!1}function ro(e){const n={},t=e.length;if(!t)return;let u=0,o=-2;const r=[];for(let i=0;i<t;i++){const a=e[i];if(r.push(0),(e[u].marker!==a.marker||o!==a.token-1)&&(u=i),o=a.token,a.length=a.length||0,!a.close)continue;n.hasOwnProperty(a.marker)||(n[a.marker]=[-1,-1,-1,-1,-1,-1]);const s=n[a.marker][(a.open?3:0)+a.length%3];let l=u-r[u]-1,d=l;for(;l>s;l-=r[l]+1){const f=e[l];if(f.marker===a.marker&&f.open&&f.end<0){let g=!1;if((f.close||a.open)&&(f.length+a.length)%3===0&&(f.length%3!==0||a.length%3!==0)&&(g=!0),!g){const m=l>0&&!e[l-1].open?r[l-1]+1:0;r[i]=i-l+m,r[l]=m,a.open=!1,f.end=i,f.close=!1,d=-1,o=-2;break}}}d!==-1&&(n[a.marker][(a.open?3:0)+(a.length||0)%3]=d)}}function Ic(e){const n=e.tokens_meta,t=e.tokens_meta.length;ro(e.delimiters);for(let u=0;u<t;u++)n[u]&&n[u].delimiters&&ro(n[u].delimiters)}function Oc(e){let n,t,u=0;const o=e.tokens,r=e.tokens.length;for(n=t=0;n<r;n++)o[n].nesting<0&&u--,o[n].level=u,o[n].nesting>0&&u++,o[n].type==="text"&&n+1<r&&o[n+1].type==="text"?o[n+1].content=o[n].content+o[n+1].content:(n!==t&&(o[t]=o[n]),t++);n!==t&&(o.length=t)}const Nt=[["text",fc],["linkify",bc],["newline",mc],["escape",gc],["backticks",_c],["strikethrough",So.tokenize],["emphasis",zo.tokenize],["link",yc],["image",Ec],["autolink",Dc],["html_inline",zc],["entity",Lc]],Pt=[["balance_pairs",Ic],["strikethrough",So.postProcess],["emphasis",zo.postProcess],["fragments_join",Oc]];function In(){this.ruler=new he;for(let e=0;e<Nt.length;e++)this.ruler.push(Nt[e][0],Nt[e][1]);this.ruler2=new he;for(let e=0;e<Pt.length;e++)this.ruler2.push(Pt[e][0],Pt[e][1])}In.prototype.skipToken=function(e){const n=e.pos,t=this.ruler.getRules(""),u=t.length,o=e.md.options.maxNesting,r=e.cache;if(typeof r[n]<"u"){e.pos=r[n];return}let i=!1;if(e.level<o){for(let a=0;a<u;a++)if(e.level++,i=t[a](e,!0),e.level--,i){if(n>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}else e.pos=e.posMax;i||e.pos++,r[n]=e.pos};In.prototype.tokenize=function(e){const n=this.ruler.getRules(""),t=n.length,u=e.posMax,o=e.md.options.maxNesting;for(;e.pos<u;){const r=e.pos;let i=!1;if(e.level<o){for(let a=0;a<t;a++)if(i=n[a](e,!1),i){if(r>=e.pos)throw new Error("inline rule didn't increment state.pos");break}}if(i){if(e.pos>=u)break;continue}e.pending+=e.src[e.pos++]}e.pending&&e.pushPending()};In.prototype.parse=function(e,n,t,u){const o=new this.State(e,n,t,u);this.tokenize(o);const r=this.ruler2.getRules(""),i=r.length;for(let a=0;a<i;a++)r[a](o)};In.prototype.State=Ln;function Nc(e){const n={};e=e||{},n.src_Any=_o.source,n.src_Cc=vo.source,n.src_Z=ko.source,n.src_P=Yt.source,n.src_ZPCc=[n.src_Z,n.src_P,n.src_Cc].join("|"),n.src_ZCc=[n.src_Z,n.src_Cc].join("|");const t="[><｜]";return n.src_pseudo_letter="(?:(?!"+t+"|"+n.src_ZPCc+")"+n.src_Any+")",n.src_ip4="(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)",n.src_auth="(?:(?:(?!"+n.src_ZCc+"|[@/\\[\\]()]).)+@)?",n.src_port="(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?",n.src_host_terminator="(?=$|"+t+"|"+n.src_ZPCc+")(?!"+(e["---"]?"-(?!--)|":"-|")+"_|:\\d|\\.-|\\.(?!$|"+n.src_ZPCc+"))",n.src_path="(?:[/?#](?:(?!"+n.src_ZCc+"|"+t+`|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!`+n.src_ZCc+"|\\]).)*\\]|\\((?:(?!"+n.src_ZCc+"|[)]).)*\\)|\\{(?:(?!"+n.src_ZCc+'|[}]).)*\\}|\\"(?:(?!'+n.src_ZCc+`|["]).)+\\"|\\'(?:(?!`+n.src_ZCc+"|[']).)+\\'|\\'(?="+n.src_pseudo_letter+"|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!"+n.src_ZCc+"|[.]|$)|"+(e["---"]?"\\-(?!--(?:[^-]|$))(?:-*)|":"\\-+|")+",(?!"+n.src_ZCc+"|$)|;(?!"+n.src_ZCc+"|$)|\\!+(?!"+n.src_ZCc+"|[!]|$)|\\?(?!"+n.src_ZCc+"|[?]|$))+|\\/)?",n.src_email_name='[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*',n.src_xn="xn--[a-z0-9\\-]{1,59}",n.src_domain_root="(?:"+n.src_xn+"|"+n.src_pseudo_letter+"{1,63})",n.src_domain="(?:"+n.src_xn+"|(?:"+n.src_pseudo_letter+")|(?:"+n.src_pseudo_letter+"(?:-|"+n.src_pseudo_letter+"){0,61}"+n.src_pseudo_letter+"))",n.src_host="(?:(?:(?:(?:"+n.src_domain+")\\.)*"+n.src_domain+"))",n.tpl_host_fuzzy="(?:"+n.src_ip4+"|(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%)))",n.tpl_host_no_ip_fuzzy="(?:(?:(?:"+n.src_domain+")\\.)+(?:%TLDS%))",n.src_host_strict=n.src_host+n.src_host_terminator,n.tpl_host_fuzzy_strict=n.tpl_host_fuzzy+n.src_host_terminator,n.src_host_port_strict=n.src_host+n.src_port+n.src_host_terminator,n.tpl_host_port_fuzzy_strict=n.tpl_host_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_port_no_ip_fuzzy_strict=n.tpl_host_no_ip_fuzzy+n.src_port+n.src_host_terminator,n.tpl_host_fuzzy_test="localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:"+n.src_ZPCc+"|>|$))",n.tpl_email_fuzzy="(^|"+t+'|"|\\(|'+n.src_ZCc+")("+n.src_email_name+"@"+n.tpl_host_fuzzy_strict+")",n.tpl_link_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_fuzzy_strict+n.src_path+")",n.tpl_link_no_ip_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+n.src_ZPCc+"))((?![$+<=>^`|｜])"+n.tpl_host_port_no_ip_fuzzy_strict+n.src_path+")",n}function Vt(e){return Array.prototype.slice.call(arguments,1).forEach(function(t){t&&Object.keys(t).forEach(function(u){e[u]=t[u]})}),e}function ct(e){return Object.prototype.toString.call(e)}function Pc(e){return ct(e)==="[object String]"}function Bc(e){return ct(e)==="[object Object]"}function qc(e){return ct(e)==="[object RegExp]"}function ao(e){return ct(e)==="[object Function]"}function jc(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}const Mo={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1};function Hc(e){return Object.keys(e||{}).reduce(function(n,t){return n||Mo.hasOwnProperty(t)},!1)}const Uc={"http:":{validate:function(e,n,t){const u=e.slice(n);return t.re.http||(t.re.http=new RegExp("^\\/\\/"+t.re.src_auth+t.re.src_host_port_strict+t.re.src_path,"i")),t.re.http.test(u)?u.match(t.re.http)[0].length:0}},"https:":"http:","ftp:":"http:","//":{validate:function(e,n,t){const u=e.slice(n);return t.re.no_http||(t.re.no_http=new RegExp("^"+t.re.src_auth+"(?:localhost|(?:(?:"+t.re.src_domain+")\\.)+"+t.re.src_domain_root+")"+t.re.src_port+t.re.src_host_terminator+t.re.src_path,"i")),t.re.no_http.test(u)?n>=3&&e[n-3]===":"||n>=3&&e[n-3]==="/"?0:u.match(t.re.no_http)[0].length:0}},"mailto:":{validate:function(e,n,t){const u=e.slice(n);return t.re.mailto||(t.re.mailto=new RegExp("^"+t.re.src_email_name+"@"+t.re.src_host_strict,"i")),t.re.mailto.test(u)?u.match(t.re.mailto)[0].length:0}}},$c="a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",Vc="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");function Gc(e){e.__index__=-1,e.__text_cache__=""}function Wc(e){return function(n,t){const u=n.slice(t);return e.test(u)?u.match(e)[0].length:0}}function io(){return function(e,n){n.normalize(e)}}function ut(e){const n=e.re=Nc(e.__opts__),t=e.__tlds__.slice();e.onCompile(),e.__tlds_replaced__||t.push($c),t.push(n.src_xn),n.src_tlds=t.join("|");function u(a){return a.replace("%TLDS%",n.src_tlds)}n.email_fuzzy=RegExp(u(n.tpl_email_fuzzy),"i"),n.link_fuzzy=RegExp(u(n.tpl_link_fuzzy),"i"),n.link_no_ip_fuzzy=RegExp(u(n.tpl_link_no_ip_fuzzy),"i"),n.host_fuzzy_test=RegExp(u(n.tpl_host_fuzzy_test),"i");const o=[];e.__compiled__={};function r(a,s){throw new Error('(LinkifyIt) Invalid schema "'+a+'": '+s)}Object.keys(e.__schemas__).forEach(function(a){const s=e.__schemas__[a];if(s===null)return;const l={validate:null,link:null};if(e.__compiled__[a]=l,Bc(s)){qc(s.validate)?l.validate=Wc(s.validate):ao(s.validate)?l.validate=s.validate:r(a,s),ao(s.normalize)?l.normalize=s.normalize:s.normalize?r(a,s):l.normalize=io();return}if(Pc(s)){o.push(a);return}r(a,s)}),o.forEach(function(a){e.__compiled__[e.__schemas__[a]]&&(e.__compiled__[a].validate=e.__compiled__[e.__schemas__[a]].validate,e.__compiled__[a].normalize=e.__compiled__[e.__schemas__[a]].normalize)}),e.__compiled__[""]={validate:null,normalize:io()};const i=Object.keys(e.__compiled__).filter(function(a){return a.length>0&&e.__compiled__[a]}).map(jc).join("|");e.re.schema_test=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+i+")","i"),e.re.schema_search=RegExp("(^|(?!_)(?:[><｜]|"+n.src_ZPCc+"))("+i+")","ig"),e.re.schema_at_start=RegExp("^"+e.re.schema_search.source,"i"),e.re.pretest=RegExp("("+e.re.schema_test.source+")|("+e.re.host_fuzzy_test.source+")|@","i"),Gc(e)}function Zc(e,n){const t=e.__index__,u=e.__last_index__,o=e.__text_cache__.slice(t,u);this.schema=e.__schema__.toLowerCase(),this.index=t+n,this.lastIndex=u+n,this.raw=o,this.text=o,this.url=o}function Gt(e,n){const t=new Zc(e,n);return e.__compiled__[t.schema].normalize(t,e),t}function me(e,n){if(!(this instanceof me))return new me(e,n);n||Hc(e)&&(n=e,e={}),this.__opts__=Vt({},Mo,n),this.__index__=-1,this.__last_index__=-1,this.__schema__="",this.__text_cache__="",this.__schemas__=Vt({},Uc,e),this.__compiled__={},this.__tlds__=Vc,this.__tlds_replaced__=!1,this.re={},ut(this)}me.prototype.add=function(n,t){return this.__schemas__[n]=t,ut(this),this};me.prototype.set=function(n){return this.__opts__=Vt(this.__opts__,n),this};me.prototype.test=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return!1;let t,u,o,r,i,a,s,l,d;if(this.re.schema_test.test(n)){for(s=this.re.schema_search,s.lastIndex=0;(t=s.exec(n))!==null;)if(r=this.testSchemaAt(n,t[2],s.lastIndex),r){this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+r;break}}return this.__opts__.fuzzyLink&&this.__compiled__["http:"]&&(l=n.search(this.re.host_fuzzy_test),l>=0&&(this.__index__<0||l<this.__index__)&&(u=n.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy))!==null&&(i=u.index+u[1].length,(this.__index__<0||i<this.__index__)&&(this.__schema__="",this.__index__=i,this.__last_index__=u.index+u[0].length))),this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"]&&(d=n.indexOf("@"),d>=0&&(o=n.match(this.re.email_fuzzy))!==null&&(i=o.index+o[1].length,a=o.index+o[0].length,(this.__index__<0||i<this.__index__||i===this.__index__&&a>this.__last_index__)&&(this.__schema__="mailto:",this.__index__=i,this.__last_index__=a))),this.__index__>=0};me.prototype.pretest=function(n){return this.re.pretest.test(n)};me.prototype.testSchemaAt=function(n,t,u){return this.__compiled__[t.toLowerCase()]?this.__compiled__[t.toLowerCase()].validate(n,u,this):0};me.prototype.match=function(n){const t=[];let u=0;this.__index__>=0&&this.__text_cache__===n&&(t.push(Gt(this,u)),u=this.__last_index__);let o=u?n.slice(u):n;for(;this.test(o);)t.push(Gt(this,u)),o=o.slice(this.__last_index__),u+=this.__last_index__;return t.length?t:null};me.prototype.matchAtStart=function(n){if(this.__text_cache__=n,this.__index__=-1,!n.length)return null;const t=this.re.schema_at_start.exec(n);if(!t)return null;const u=this.testSchemaAt(n,t[2],t[0].length);return u?(this.__schema__=t[2],this.__index__=t.index+t[1].length,this.__last_index__=t.index+t[0].length+u,Gt(this,0)):null};me.prototype.tlds=function(n,t){return n=Array.isArray(n)?n:[n],t?(this.__tlds__=this.__tlds__.concat(n).sort().filter(function(u,o,r){return u!==r[o-1]}).reverse(),ut(this),this):(this.__tlds__=n.slice(),this.__tlds_replaced__=!0,ut(this),this)};me.prototype.normalize=function(n){n.schema||(n.url="http://"+n.url),n.schema==="mailto:"&&!/^mailto:/i.test(n.url)&&(n.url="mailto:"+n.url)};me.prototype.onCompile=function(){};const gn=2147483647,Fe=36,nu=1,Mn=26,Xc=38,Yc=700,Ro=72,Lo=128,Io="-",Kc=/^xn--/,Jc=/[^\0-\x7F]/,Qc=/[\x2E\u3002\uFF0E\uFF61]/g,e0={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},Bt=Fe-nu,Se=Math.floor,qt=String.fromCharCode;function He(e){throw new RangeError(e0[e])}function n0(e,n){const t=[];let u=e.length;for(;u--;)t[u]=n(e[u]);return t}function Oo(e,n){const t=e.split("@");let u="";t.length>1&&(u=t[0]+"@",e=t[1]),e=e.replace(Qc,".");const o=e.split("."),r=n0(o,n).join(".");return u+r}function No(e){const n=[];let t=0;const u=e.length;for(;t<u;){const o=e.charCodeAt(t++);if(o>=55296&&o<=56319&&t<u){const r=e.charCodeAt(t++);(r&64512)==56320?n.push(((o&1023)<<10)+(r&1023)+65536):(n.push(o),t--)}else n.push(o)}return n}const t0=e=>String.fromCodePoint(...e),u0=function(e){return e>=48&&e<58?26+(e-48):e>=65&&e<91?e-65:e>=97&&e<123?e-97:Fe},co=function(e,n){return e+22+75*(e<26)-((n!=0)<<5)},Po=function(e,n,t){let u=0;for(e=t?Se(e/Yc):e>>1,e+=Se(e/n);e>Bt*Mn>>1;u+=Fe)e=Se(e/Bt);return Se(u+(Bt+1)*e/(e+Xc))},Bo=function(e){const n=[],t=e.length;let u=0,o=Lo,r=Ro,i=e.lastIndexOf(Io);i<0&&(i=0);for(let a=0;a<i;++a)e.charCodeAt(a)>=128&&He("not-basic"),n.push(e.charCodeAt(a));for(let a=i>0?i+1:0;a<t;){const s=u;for(let d=1,f=Fe;;f+=Fe){a>=t&&He("invalid-input");const g=u0(e.charCodeAt(a++));g>=Fe&&He("invalid-input"),g>Se((gn-u)/d)&&He("overflow"),u+=g*d;const m=f<=r?nu:f>=r+Mn?Mn:f-r;if(g<m)break;const h=Fe-m;d>Se(gn/h)&&He("overflow"),d*=h}const l=n.length+1;r=Po(u-s,l,s==0),Se(u/l)>gn-o&&He("overflow"),o+=Se(u/l),u%=l,n.splice(u++,0,o)}return String.fromCodePoint(...n)},qo=function(e){const n=[];e=No(e);const t=e.length;let u=Lo,o=0,r=Ro;for(const s of e)s<128&&n.push(qt(s));const i=n.length;let a=i;for(i&&n.push(Io);a<t;){let s=gn;for(const d of e)d>=u&&d<s&&(s=d);const l=a+1;s-u>Se((gn-o)/l)&&He("overflow"),o+=(s-u)*l,u=s;for(const d of e)if(d<u&&++o>gn&&He("overflow"),d===u){let f=o;for(let g=Fe;;g+=Fe){const m=g<=r?nu:g>=r+Mn?Mn:g-r;if(f<m)break;const h=f-m,y=Fe-m;n.push(qt(co(m+h%y,0))),f=Se(h/y)}n.push(qt(co(f,0))),r=Po(o,l,a===i),o=0,++a}++o,++u}return n.join("")},o0=function(e){return Oo(e,function(n){return Kc.test(n)?Bo(n.slice(4).toLowerCase()):n})},r0=function(e){return Oo(e,function(n){return Jc.test(n)?"xn--"+qo(n):n})},jo={version:"2.3.1",ucs2:{decode:No,encode:t0},decode:Bo,encode:qo,toASCII:r0,toUnicode:o0},a0={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}},i0={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","fragments_join"]}}},c0={options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline","text_join"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","fragments_join"]}}},s0={default:a0,zero:i0,commonmark:c0},l0=/^(vbscript|javascript|file|data):/,d0=/^data:image\/(gif|png|jpeg|webp);/;function p0(e){const n=e.trim().toLowerCase();return l0.test(n)?d0.test(n):!0}const Ho=["http:","https:","mailto:"];function f0(e){const n=Xt(e,!0);if(n.hostname&&(!n.protocol||Ho.indexOf(n.protocol)>=0))try{n.hostname=jo.toASCII(n.hostname)}catch{}return Rn(Zt(n))}function h0(e){const n=Xt(e,!0);if(n.hostname&&(!n.protocol||Ho.indexOf(n.protocol)>=0))try{n.hostname=jo.toUnicode(n.hostname)}catch{}return _n(Zt(n),_n.defaultChars+"%")}function xe(e,n){if(!(this instanceof xe))return new xe(e,n);n||Kt(e)||(n=e||{},e="default"),this.inline=new In,this.block=new it,this.core=new Qt,this.renderer=new xn,this.linkify=new me,this.validateLink=p0,this.normalizeLink=f0,this.normalizeLinkText=h0,this.utils=mi,this.helpers=rt({},xi),this.options={},this.configure(e),n&&this.set(n)}xe.prototype.set=function(e){return rt(this.options,e),this};xe.prototype.configure=function(e){const n=this;if(Kt(e)){const t=e;if(e=s0[t],!e)throw new Error('Wrong `markdown-it` preset "'+t+'", check name')}if(!e)throw new Error("Wrong `markdown-it` preset, can't be empty");return e.options&&n.set(e.options),e.components&&Object.keys(e.components).forEach(function(t){e.components[t].rules&&n[t].ruler.enableOnly(e.components[t].rules),e.components[t].rules2&&n[t].ruler2.enableOnly(e.components[t].rules2)}),this};xe.prototype.enable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(o){t=t.concat(this[o].ruler.enable(e,!0))},this),t=t.concat(this.inline.ruler2.enable(e,!0));const u=e.filter(function(o){return t.indexOf(o)<0});if(u.length&&!n)throw new Error("MarkdownIt. Failed to enable unknown rule(s): "+u);return this};xe.prototype.disable=function(e,n){let t=[];Array.isArray(e)||(e=[e]),["core","block","inline"].forEach(function(o){t=t.concat(this[o].ruler.disable(e,!0))},this),t=t.concat(this.inline.ruler2.disable(e,!0));const u=e.filter(function(o){return t.indexOf(o)<0});if(u.length&&!n)throw new Error("MarkdownIt. Failed to disable unknown rule(s): "+u);return this};xe.prototype.use=function(e){const n=[this].concat(Array.prototype.slice.call(arguments,1));return e.apply(e,n),this};xe.prototype.parse=function(e,n){if(typeof e!="string")throw new Error("Input data should be a String");const t=new this.core.State(e,this,n);return this.core.process(t),t.tokens};xe.prototype.render=function(e,n){return n=n||{},this.renderer.render(this.parse(e,n),this.options,n)};xe.prototype.parseInline=function(e,n){const t=new this.core.State(e,this,n);return t.inlineMode=!0,this.core.process(t),t.tokens};xe.prototype.renderInline=function(e,n){return n=n||{},this.renderer.render(this.parseInline(e,n),this.options,n)};function b0(e,n){return e[n].content}function m0(e,n,t,u,o){const r=e.utils.arrayReplaceAt,i=e.utils.lib.ucmicro,a=e.utils.has,s=new RegExp([i.Z.source,i.P.source,i.Cc.source].join("|"));function l(d,f,g){let m=0;const h=[];if(d.replace(o,function(y,k,w){let E;if(a(t,y)){if(E=t[y],k>0&&!s.test(w[k-1])||k+y.length<w.length&&!s.test(w[k+y.length]))return}else E=y.slice(1,-1);if(k>m){const C=new g("text","",0);C.content=d.slice(m,k),h.push(C)}const A=new g("emoji","",0);A.markup=E,A.content=n[E],h.push(A),m=k+y.length}),m<d.length){const y=new g("text","",0);y.content=d.slice(m),h.push(y)}return h}return function(f){let g;const m=f.tokens;let h=0;for(let y=0,k=m.length;y<k;y++){if(m[y].type!=="inline")continue;let w=m[y].children;for(let E=w.length-1;E>=0;E--)g=w[E],(g.type==="link_open"||g.type==="link_close")&&g.info==="auto"&&(h-=g.nesting),g.type==="text"&&h===0&&u.test(g.content)&&(m[y].children=w=r(w,E,l(g.content,g.level,f.Token)))}}}function g0(e){return e.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}function _0(e){let n=e.defs;e.enabled.length&&(n=Object.keys(n).reduce((a,s)=>(e.enabled.indexOf(s)>=0&&(a[s]=n[s]),a),{}));const t=Object.keys(e.shortcuts).reduce((a,s)=>n[s]?Array.isArray(e.shortcuts[s])?(e.shortcuts[s].forEach(l=>{a[l]=s}),a):(a[e.shortcuts[s]]=s,a):a,{}),u=Object.keys(n);let o;u.length===0?o="^$":o=u.map(a=>`:${a}:`).concat(Object.keys(t)).sort().reverse().map(a=>g0(a)).join("|");const r=RegExp(o),i=RegExp(o,"g");return{defs:n,shortcuts:t,scanRE:r,replaceRE:i}}function v0(e,n){const t={defs:{},shortcuts:{},enabled:[]},u=_0(e.utils.assign({},t,n||{}));e.renderer.rules.emoji=b0,e.core.ruler.after("linkify","emoji",m0(e,u.defs,u.shortcuts,u.scanRE,u.replaceRE))}const x0={angry:[">:(",">:-("],blush:[':")',':-")'],broken_heart:["</3","<\\3"],confused:[":/",":-/"],cry:[":'(",":'-(",":,(",":,-("],frowning:[":(",":-("],heart:["<3"],imp:["]:(","]:-("],innocent:["o:)","O:)","o:-)","O:-)","0:)","0:-)"],joy:[":')",":'-)",":,)",":,-)",":'D",":'-D",":,D",":,-D"],kissing:[":*",":-*"],laughing:["x-)","X-)"],neutral_face:[":|",":-|"],open_mouth:[":o",":-o",":O",":-O"],rage:[":@",":-@"],smile:[":D",":-D"],smiley:[":)",":-)"],smiling_imp:["]:)","]:-)"],sob:[":,'(",":,'-(",";(",";-("],stuck_out_tongue:[":P",":-P"],sunglasses:["8-)","B-)"],sweat:[",:(",",:-("],sweat_smile:[",:)",",:-)"],unamused:[":s",":-S",":z",":-Z",":$",":-$"],wink:[";)",";-)"]},k0={100:"💯",1234:"🔢",grinning:"😀",smiley:"😃",smile:"😄",grin:"😁",laughing:"😆",satisfied:"😆",sweat_smile:"😅",rofl:"🤣",joy:"😂",slightly_smiling_face:"🙂",upside_down_face:"🙃",melting_face:"🫠",wink:"😉",blush:"😊",innocent:"😇",smiling_face_with_three_hearts:"🥰",heart_eyes:"😍",star_struck:"🤩",kissing_heart:"😘",kissing:"😗",relaxed:"☺️",kissing_closed_eyes:"😚",kissing_smiling_eyes:"😙",smiling_face_with_tear:"🥲",yum:"😋",stuck_out_tongue:"😛",stuck_out_tongue_winking_eye:"😜",zany_face:"🤪",stuck_out_tongue_closed_eyes:"😝",money_mouth_face:"🤑",hugs:"🤗",hand_over_mouth:"🤭",face_with_open_eyes_and_hand_over_mouth:"🫢",face_with_peeking_eye:"🫣",shushing_face:"🤫",thinking:"🤔",saluting_face:"🫡",zipper_mouth_face:"🤐",raised_eyebrow:"🤨",neutral_face:"😐",expressionless:"😑",no_mouth:"😶",dotted_line_face:"🫥",face_in_clouds:"😶‍🌫️",smirk:"😏",unamused:"😒",roll_eyes:"🙄",grimacing:"😬",face_exhaling:"😮‍💨",lying_face:"🤥",shaking_face:"🫨",relieved:"😌",pensive:"😔",sleepy:"😪",drooling_face:"🤤",sleeping:"😴",mask:"😷",face_with_thermometer:"🤒",face_with_head_bandage:"🤕",nauseated_face:"🤢",vomiting_face:"🤮",sneezing_face:"🤧",hot_face:"🥵",cold_face:"🥶",woozy_face:"🥴",dizzy_face:"😵",face_with_spiral_eyes:"😵‍💫",exploding_head:"🤯",cowboy_hat_face:"🤠",partying_face:"🥳",disguised_face:"🥸",sunglasses:"😎",nerd_face:"🤓",monocle_face:"🧐",confused:"😕",face_with_diagonal_mouth:"🫤",worried:"😟",slightly_frowning_face:"🙁",frowning_face:"☹️",open_mouth:"😮",hushed:"😯",astonished:"😲",flushed:"😳",pleading_face:"🥺",face_holding_back_tears:"🥹",frowning:"😦",anguished:"😧",fearful:"😨",cold_sweat:"😰",disappointed_relieved:"😥",cry:"😢",sob:"😭",scream:"😱",confounded:"😖",persevere:"😣",disappointed:"😞",sweat:"😓",weary:"😩",tired_face:"😫",yawning_face:"🥱",triumph:"😤",rage:"😡",pout:"😡",angry:"😠",cursing_face:"🤬",smiling_imp:"😈",imp:"👿",skull:"💀",skull_and_crossbones:"☠️",hankey:"💩",poop:"💩",shit:"💩",clown_face:"🤡",japanese_ogre:"👹",japanese_goblin:"👺",ghost:"👻",alien:"👽",space_invader:"👾",robot:"🤖",smiley_cat:"😺",smile_cat:"😸",joy_cat:"😹",heart_eyes_cat:"😻",smirk_cat:"😼",kissing_cat:"😽",scream_cat:"🙀",crying_cat_face:"😿",pouting_cat:"😾",see_no_evil:"🙈",hear_no_evil:"🙉",speak_no_evil:"🙊",love_letter:"💌",cupid:"💘",gift_heart:"💝",sparkling_heart:"💖",heartpulse:"💗",heartbeat:"💓",revolving_hearts:"💞",two_hearts:"💕",heart_decoration:"💟",heavy_heart_exclamation:"❣️",broken_heart:"💔",heart_on_fire:"❤️‍🔥",mending_heart:"❤️‍🩹",heart:"❤️",pink_heart:"🩷",orange_heart:"🧡",yellow_heart:"💛",green_heart:"💚",blue_heart:"💙",light_blue_heart:"🩵",purple_heart:"💜",brown_heart:"🤎",black_heart:"🖤",grey_heart:"🩶",white_heart:"🤍",kiss:"💋",anger:"💢",boom:"💥",collision:"💥",dizzy:"💫",sweat_drops:"💦",dash:"💨",hole:"🕳️",speech_balloon:"💬",eye_speech_bubble:"👁️‍🗨️",left_speech_bubble:"🗨️",right_anger_bubble:"🗯️",thought_balloon:"💭",zzz:"💤",wave:"👋",raised_back_of_hand:"🤚",raised_hand_with_fingers_splayed:"🖐️",hand:"✋",raised_hand:"✋",vulcan_salute:"🖖",rightwards_hand:"🫱",leftwards_hand:"🫲",palm_down_hand:"🫳",palm_up_hand:"🫴",leftwards_pushing_hand:"🫷",rightwards_pushing_hand:"🫸",ok_hand:"👌",pinched_fingers:"🤌",pinching_hand:"🤏",v:"✌️",crossed_fingers:"🤞",hand_with_index_finger_and_thumb_crossed:"🫰",love_you_gesture:"🤟",metal:"🤘",call_me_hand:"🤙",point_left:"👈",point_right:"👉",point_up_2:"👆",middle_finger:"🖕",fu:"🖕",point_down:"👇",point_up:"☝️",index_pointing_at_the_viewer:"🫵","+1":"👍",thumbsup:"👍","-1":"👎",thumbsdown:"👎",fist_raised:"✊",fist:"✊",fist_oncoming:"👊",facepunch:"👊",punch:"👊",fist_left:"🤛",fist_right:"🤜",clap:"👏",raised_hands:"🙌",heart_hands:"🫶",open_hands:"👐",palms_up_together:"🤲",handshake:"🤝",pray:"🙏",writing_hand:"✍️",nail_care:"💅",selfie:"🤳",muscle:"💪",mechanical_arm:"🦾",mechanical_leg:"🦿",leg:"🦵",foot:"🦶",ear:"👂",ear_with_hearing_aid:"🦻",nose:"👃",brain:"🧠",anatomical_heart:"🫀",lungs:"🫁",tooth:"🦷",bone:"🦴",eyes:"👀",eye:"👁️",tongue:"👅",lips:"👄",biting_lip:"🫦",baby:"👶",child:"🧒",boy:"👦",girl:"👧",adult:"🧑",blond_haired_person:"👱",man:"👨",bearded_person:"🧔",man_beard:"🧔‍♂️",woman_beard:"🧔‍♀️",red_haired_man:"👨‍🦰",curly_haired_man:"👨‍🦱",white_haired_man:"👨‍🦳",bald_man:"👨‍🦲",woman:"👩",red_haired_woman:"👩‍🦰",person_red_hair:"🧑‍🦰",curly_haired_woman:"👩‍🦱",person_curly_hair:"🧑‍🦱",white_haired_woman:"👩‍🦳",person_white_hair:"🧑‍🦳",bald_woman:"👩‍🦲",person_bald:"🧑‍🦲",blond_haired_woman:"👱‍♀️",blonde_woman:"👱‍♀️",blond_haired_man:"👱‍♂️",older_adult:"🧓",older_man:"👴",older_woman:"👵",frowning_person:"🙍",frowning_man:"🙍‍♂️",frowning_woman:"🙍‍♀️",pouting_face:"🙎",pouting_man:"🙎‍♂️",pouting_woman:"🙎‍♀️",no_good:"🙅",no_good_man:"🙅‍♂️",ng_man:"🙅‍♂️",no_good_woman:"🙅‍♀️",ng_woman:"🙅‍♀️",ok_person:"🙆",ok_man:"🙆‍♂️",ok_woman:"🙆‍♀️",tipping_hand_person:"💁",information_desk_person:"💁",tipping_hand_man:"💁‍♂️",sassy_man:"💁‍♂️",tipping_hand_woman:"💁‍♀️",sassy_woman:"💁‍♀️",raising_hand:"🙋",raising_hand_man:"🙋‍♂️",raising_hand_woman:"🙋‍♀️",deaf_person:"🧏",deaf_man:"🧏‍♂️",deaf_woman:"🧏‍♀️",bow:"🙇",bowing_man:"🙇‍♂️",bowing_woman:"🙇‍♀️",facepalm:"🤦",man_facepalming:"🤦‍♂️",woman_facepalming:"🤦‍♀️",shrug:"🤷",man_shrugging:"🤷‍♂️",woman_shrugging:"🤷‍♀️",health_worker:"🧑‍⚕️",man_health_worker:"👨‍⚕️",woman_health_worker:"👩‍⚕️",student:"🧑‍🎓",man_student:"👨‍🎓",woman_student:"👩‍🎓",teacher:"🧑‍🏫",man_teacher:"👨‍🏫",woman_teacher:"👩‍🏫",judge:"🧑‍⚖️",man_judge:"👨‍⚖️",woman_judge:"👩‍⚖️",farmer:"🧑‍🌾",man_farmer:"👨‍🌾",woman_farmer:"👩‍🌾",cook:"🧑‍🍳",man_cook:"👨‍🍳",woman_cook:"👩‍🍳",mechanic:"🧑‍🔧",man_mechanic:"👨‍🔧",woman_mechanic:"👩‍🔧",factory_worker:"🧑‍🏭",man_factory_worker:"👨‍🏭",woman_factory_worker:"👩‍🏭",office_worker:"🧑‍💼",man_office_worker:"👨‍💼",woman_office_worker:"👩‍💼",scientist:"🧑‍🔬",man_scientist:"👨‍🔬",woman_scientist:"👩‍🔬",technologist:"🧑‍💻",man_technologist:"👨‍💻",woman_technologist:"👩‍💻",singer:"🧑‍🎤",man_singer:"👨‍🎤",woman_singer:"👩‍🎤",artist:"🧑‍🎨",man_artist:"👨‍🎨",woman_artist:"👩‍🎨",pilot:"🧑‍✈️",man_pilot:"👨‍✈️",woman_pilot:"👩‍✈️",astronaut:"🧑‍🚀",man_astronaut:"👨‍🚀",woman_astronaut:"👩‍🚀",firefighter:"🧑‍🚒",man_firefighter:"👨‍🚒",woman_firefighter:"👩‍🚒",police_officer:"👮",cop:"👮",policeman:"👮‍♂️",policewoman:"👮‍♀️",detective:"🕵️",male_detective:"🕵️‍♂️",female_detective:"🕵️‍♀️",guard:"💂",guardsman:"💂‍♂️",guardswoman:"💂‍♀️",ninja:"🥷",construction_worker:"👷",construction_worker_man:"👷‍♂️",construction_worker_woman:"👷‍♀️",person_with_crown:"🫅",prince:"🤴",princess:"👸",person_with_turban:"👳",man_with_turban:"👳‍♂️",woman_with_turban:"👳‍♀️",man_with_gua_pi_mao:"👲",woman_with_headscarf:"🧕",person_in_tuxedo:"🤵",man_in_tuxedo:"🤵‍♂️",woman_in_tuxedo:"🤵‍♀️",person_with_veil:"👰",man_with_veil:"👰‍♂️",woman_with_veil:"👰‍♀️",bride_with_veil:"👰‍♀️",pregnant_woman:"🤰",pregnant_man:"🫃",pregnant_person:"🫄",breast_feeding:"🤱",woman_feeding_baby:"👩‍🍼",man_feeding_baby:"👨‍🍼",person_feeding_baby:"🧑‍🍼",angel:"👼",santa:"🎅",mrs_claus:"🤶",mx_claus:"🧑‍🎄",superhero:"🦸",superhero_man:"🦸‍♂️",superhero_woman:"🦸‍♀️",supervillain:"🦹",supervillain_man:"🦹‍♂️",supervillain_woman:"🦹‍♀️",mage:"🧙",mage_man:"🧙‍♂️",mage_woman:"🧙‍♀️",fairy:"🧚",fairy_man:"🧚‍♂️",fairy_woman:"🧚‍♀️",vampire:"🧛",vampire_man:"🧛‍♂️",vampire_woman:"🧛‍♀️",merperson:"🧜",merman:"🧜‍♂️",mermaid:"🧜‍♀️",elf:"🧝",elf_man:"🧝‍♂️",elf_woman:"🧝‍♀️",genie:"🧞",genie_man:"🧞‍♂️",genie_woman:"🧞‍♀️",zombie:"🧟",zombie_man:"🧟‍♂️",zombie_woman:"🧟‍♀️",troll:"🧌",massage:"💆",massage_man:"💆‍♂️",massage_woman:"💆‍♀️",haircut:"💇",haircut_man:"💇‍♂️",haircut_woman:"💇‍♀️",walking:"🚶",walking_man:"🚶‍♂️",walking_woman:"🚶‍♀️",standing_person:"🧍",standing_man:"🧍‍♂️",standing_woman:"🧍‍♀️",kneeling_person:"🧎",kneeling_man:"🧎‍♂️",kneeling_woman:"🧎‍♀️",person_with_probing_cane:"🧑‍🦯",man_with_probing_cane:"👨‍🦯",woman_with_probing_cane:"👩‍🦯",person_in_motorized_wheelchair:"🧑‍🦼",man_in_motorized_wheelchair:"👨‍🦼",woman_in_motorized_wheelchair:"👩‍🦼",person_in_manual_wheelchair:"🧑‍🦽",man_in_manual_wheelchair:"👨‍🦽",woman_in_manual_wheelchair:"👩‍🦽",runner:"🏃",running:"🏃",running_man:"🏃‍♂️",running_woman:"🏃‍♀️",woman_dancing:"💃",dancer:"💃",man_dancing:"🕺",business_suit_levitating:"🕴️",dancers:"👯",dancing_men:"👯‍♂️",dancing_women:"👯‍♀️",sauna_person:"🧖",sauna_man:"🧖‍♂️",sauna_woman:"🧖‍♀️",climbing:"🧗",climbing_man:"🧗‍♂️",climbing_woman:"🧗‍♀️",person_fencing:"🤺",horse_racing:"🏇",skier:"⛷️",snowboarder:"🏂",golfing:"🏌️",golfing_man:"🏌️‍♂️",golfing_woman:"🏌️‍♀️",surfer:"🏄",surfing_man:"🏄‍♂️",surfing_woman:"🏄‍♀️",rowboat:"🚣",rowing_man:"🚣‍♂️",rowing_woman:"🚣‍♀️",swimmer:"🏊",swimming_man:"🏊‍♂️",swimming_woman:"🏊‍♀️",bouncing_ball_person:"⛹️",bouncing_ball_man:"⛹️‍♂️",basketball_man:"⛹️‍♂️",bouncing_ball_woman:"⛹️‍♀️",basketball_woman:"⛹️‍♀️",weight_lifting:"🏋️",weight_lifting_man:"🏋️‍♂️",weight_lifting_woman:"🏋️‍♀️",bicyclist:"🚴",biking_man:"🚴‍♂️",biking_woman:"🚴‍♀️",mountain_bicyclist:"🚵",mountain_biking_man:"🚵‍♂️",mountain_biking_woman:"🚵‍♀️",cartwheeling:"🤸",man_cartwheeling:"🤸‍♂️",woman_cartwheeling:"🤸‍♀️",wrestling:"🤼",men_wrestling:"🤼‍♂️",women_wrestling:"🤼‍♀️",water_polo:"🤽",man_playing_water_polo:"🤽‍♂️",woman_playing_water_polo:"🤽‍♀️",handball_person:"🤾",man_playing_handball:"🤾‍♂️",woman_playing_handball:"🤾‍♀️",juggling_person:"🤹",man_juggling:"🤹‍♂️",woman_juggling:"🤹‍♀️",lotus_position:"🧘",lotus_position_man:"🧘‍♂️",lotus_position_woman:"🧘‍♀️",bath:"🛀",sleeping_bed:"🛌",people_holding_hands:"🧑‍🤝‍🧑",two_women_holding_hands:"👭",couple:"👫",two_men_holding_hands:"👬",couplekiss:"💏",couplekiss_man_woman:"👩‍❤️‍💋‍👨",couplekiss_man_man:"👨‍❤️‍💋‍👨",couplekiss_woman_woman:"👩‍❤️‍💋‍👩",couple_with_heart:"💑",couple_with_heart_woman_man:"👩‍❤️‍👨",couple_with_heart_man_man:"👨‍❤️‍👨",couple_with_heart_woman_woman:"👩‍❤️‍👩",family:"👪",family_man_woman_boy:"👨‍👩‍👦",family_man_woman_girl:"👨‍👩‍👧",family_man_woman_girl_boy:"👨‍👩‍👧‍👦",family_man_woman_boy_boy:"👨‍👩‍👦‍👦",family_man_woman_girl_girl:"👨‍👩‍👧‍👧",family_man_man_boy:"👨‍👨‍👦",family_man_man_girl:"👨‍👨‍👧",family_man_man_girl_boy:"👨‍👨‍👧‍👦",family_man_man_boy_boy:"👨‍👨‍👦‍👦",family_man_man_girl_girl:"👨‍👨‍👧‍👧",family_woman_woman_boy:"👩‍👩‍👦",family_woman_woman_girl:"👩‍👩‍👧",family_woman_woman_girl_boy:"👩‍👩‍👧‍👦",family_woman_woman_boy_boy:"👩‍👩‍👦‍👦",family_woman_woman_girl_girl:"👩‍👩‍👧‍👧",family_man_boy:"👨‍👦",family_man_boy_boy:"👨‍👦‍👦",family_man_girl:"👨‍👧",family_man_girl_boy:"👨‍👧‍👦",family_man_girl_girl:"👨‍👧‍👧",family_woman_boy:"👩‍👦",family_woman_boy_boy:"👩‍👦‍👦",family_woman_girl:"👩‍👧",family_woman_girl_boy:"👩‍👧‍👦",family_woman_girl_girl:"👩‍👧‍👧",speaking_head:"🗣️",bust_in_silhouette:"👤",busts_in_silhouette:"👥",people_hugging:"🫂",footprints:"👣",monkey_face:"🐵",monkey:"🐒",gorilla:"🦍",orangutan:"🦧",dog:"🐶",dog2:"🐕",guide_dog:"🦮",service_dog:"🐕‍🦺",poodle:"🐩",wolf:"🐺",fox_face:"🦊",raccoon:"🦝",cat:"🐱",cat2:"🐈",black_cat:"🐈‍⬛",lion:"🦁",tiger:"🐯",tiger2:"🐅",leopard:"🐆",horse:"🐴",moose:"🫎",donkey:"🫏",racehorse:"🐎",unicorn:"🦄",zebra:"🦓",deer:"🦌",bison:"🦬",cow:"🐮",ox:"🐂",water_buffalo:"🐃",cow2:"🐄",pig:"🐷",pig2:"🐖",boar:"🐗",pig_nose:"🐽",ram:"🐏",sheep:"🐑",goat:"🐐",dromedary_camel:"🐪",camel:"🐫",llama:"🦙",giraffe:"🦒",elephant:"🐘",mammoth:"🦣",rhinoceros:"🦏",hippopotamus:"🦛",mouse:"🐭",mouse2:"🐁",rat:"🐀",hamster:"🐹",rabbit:"🐰",rabbit2:"🐇",chipmunk:"🐿️",beaver:"🦫",hedgehog:"🦔",bat:"🦇",bear:"🐻",polar_bear:"🐻‍❄️",koala:"🐨",panda_face:"🐼",sloth:"🦥",otter:"🦦",skunk:"🦨",kangaroo:"🦘",badger:"🦡",feet:"🐾",paw_prints:"🐾",turkey:"🦃",chicken:"🐔",rooster:"🐓",hatching_chick:"🐣",baby_chick:"🐤",hatched_chick:"🐥",bird:"🐦",penguin:"🐧",dove:"🕊️",eagle:"🦅",duck:"🦆",swan:"🦢",owl:"🦉",dodo:"🦤",feather:"🪶",flamingo:"🦩",peacock:"🦚",parrot:"🦜",wing:"🪽",black_bird:"🐦‍⬛",goose:"🪿",frog:"🐸",crocodile:"🐊",turtle:"🐢",lizard:"🦎",snake:"🐍",dragon_face:"🐲",dragon:"🐉",sauropod:"🦕","t-rex":"🦖",whale:"🐳",whale2:"🐋",dolphin:"🐬",flipper:"🐬",seal:"🦭",fish:"🐟",tropical_fish:"🐠",blowfish:"🐡",shark:"🦈",octopus:"🐙",shell:"🐚",coral:"🪸",jellyfish:"🪼",snail:"🐌",butterfly:"🦋",bug:"🐛",ant:"🐜",bee:"🐝",honeybee:"🐝",beetle:"🪲",lady_beetle:"🐞",cricket:"🦗",cockroach:"🪳",spider:"🕷️",spider_web:"🕸️",scorpion:"🦂",mosquito:"🦟",fly:"🪰",worm:"🪱",microbe:"🦠",bouquet:"💐",cherry_blossom:"🌸",white_flower:"💮",lotus:"🪷",rosette:"🏵️",rose:"🌹",wilted_flower:"🥀",hibiscus:"🌺",sunflower:"🌻",blossom:"🌼",tulip:"🌷",hyacinth:"🪻",seedling:"🌱",potted_plant:"🪴",evergreen_tree:"🌲",deciduous_tree:"🌳",palm_tree:"🌴",cactus:"🌵",ear_of_rice:"🌾",herb:"🌿",shamrock:"☘️",four_leaf_clover:"🍀",maple_leaf:"🍁",fallen_leaf:"🍂",leaves:"🍃",empty_nest:"🪹",nest_with_eggs:"🪺",mushroom:"🍄",grapes:"🍇",melon:"🍈",watermelon:"🍉",tangerine:"🍊",orange:"🍊",mandarin:"🍊",lemon:"🍋",banana:"🍌",pineapple:"🍍",mango:"🥭",apple:"🍎",green_apple:"🍏",pear:"🍐",peach:"🍑",cherries:"🍒",strawberry:"🍓",blueberries:"🫐",kiwi_fruit:"🥝",tomato:"🍅",olive:"🫒",coconut:"🥥",avocado:"🥑",eggplant:"🍆",potato:"🥔",carrot:"🥕",corn:"🌽",hot_pepper:"🌶️",bell_pepper:"🫑",cucumber:"🥒",leafy_green:"🥬",broccoli:"🥦",garlic:"🧄",onion:"🧅",peanuts:"🥜",beans:"🫘",chestnut:"🌰",ginger_root:"🫚",pea_pod:"🫛",bread:"🍞",croissant:"🥐",baguette_bread:"🥖",flatbread:"🫓",pretzel:"🥨",bagel:"🥯",pancakes:"🥞",waffle:"🧇",cheese:"🧀",meat_on_bone:"🍖",poultry_leg:"🍗",cut_of_meat:"🥩",bacon:"🥓",hamburger:"🍔",fries:"🍟",pizza:"🍕",hotdog:"🌭",sandwich:"🥪",taco:"🌮",burrito:"🌯",tamale:"🫔",stuffed_flatbread:"🥙",falafel:"🧆",egg:"🥚",fried_egg:"🍳",shallow_pan_of_food:"🥘",stew:"🍲",fondue:"🫕",bowl_with_spoon:"🥣",green_salad:"🥗",popcorn:"🍿",butter:"🧈",salt:"🧂",canned_food:"🥫",bento:"🍱",rice_cracker:"🍘",rice_ball:"🍙",rice:"🍚",curry:"🍛",ramen:"🍜",spaghetti:"🍝",sweet_potato:"🍠",oden:"🍢",sushi:"🍣",fried_shrimp:"🍤",fish_cake:"🍥",moon_cake:"🥮",dango:"🍡",dumpling:"🥟",fortune_cookie:"🥠",takeout_box:"🥡",crab:"🦀",lobster:"🦞",shrimp:"🦐",squid:"🦑",oyster:"🦪",icecream:"🍦",shaved_ice:"🍧",ice_cream:"🍨",doughnut:"🍩",cookie:"🍪",birthday:"🎂",cake:"🍰",cupcake:"🧁",pie:"🥧",chocolate_bar:"🍫",candy:"🍬",lollipop:"🍭",custard:"🍮",honey_pot:"🍯",baby_bottle:"🍼",milk_glass:"🥛",coffee:"☕",teapot:"🫖",tea:"🍵",sake:"🍶",champagne:"🍾",wine_glass:"🍷",cocktail:"🍸",tropical_drink:"🍹",beer:"🍺",beers:"🍻",clinking_glasses:"🥂",tumbler_glass:"🥃",pouring_liquid:"🫗",cup_with_straw:"🥤",bubble_tea:"🧋",beverage_box:"🧃",mate:"🧉",ice_cube:"🧊",chopsticks:"🥢",plate_with_cutlery:"🍽️",fork_and_knife:"🍴",spoon:"🥄",hocho:"🔪",knife:"🔪",jar:"🫙",amphora:"🏺",earth_africa:"🌍",earth_americas:"🌎",earth_asia:"🌏",globe_with_meridians:"🌐",world_map:"🗺️",japan:"🗾",compass:"🧭",mountain_snow:"🏔️",mountain:"⛰️",volcano:"🌋",mount_fuji:"🗻",camping:"🏕️",beach_umbrella:"🏖️",desert:"🏜️",desert_island:"🏝️",national_park:"🏞️",stadium:"🏟️",classical_building:"🏛️",building_construction:"🏗️",bricks:"🧱",rock:"🪨",wood:"🪵",hut:"🛖",houses:"🏘️",derelict_house:"🏚️",house:"🏠",house_with_garden:"🏡",office:"🏢",post_office:"🏣",european_post_office:"🏤",hospital:"🏥",bank:"🏦",hotel:"🏨",love_hotel:"🏩",convenience_store:"🏪",school:"🏫",department_store:"🏬",factory:"🏭",japanese_castle:"🏯",european_castle:"🏰",wedding:"💒",tokyo_tower:"🗼",statue_of_liberty:"🗽",church:"⛪",mosque:"🕌",hindu_temple:"🛕",synagogue:"🕍",shinto_shrine:"⛩️",kaaba:"🕋",fountain:"⛲",tent:"⛺",foggy:"🌁",night_with_stars:"🌃",cityscape:"🏙️",sunrise_over_mountains:"🌄",sunrise:"🌅",city_sunset:"🌆",city_sunrise:"🌇",bridge_at_night:"🌉",hotsprings:"♨️",carousel_horse:"🎠",playground_slide:"🛝",ferris_wheel:"🎡",roller_coaster:"🎢",barber:"💈",circus_tent:"🎪",steam_locomotive:"🚂",railway_car:"🚃",bullettrain_side:"🚄",bullettrain_front:"🚅",train2:"🚆",metro:"🚇",light_rail:"🚈",station:"🚉",tram:"🚊",monorail:"🚝",mountain_railway:"🚞",train:"🚋",bus:"🚌",oncoming_bus:"🚍",trolleybus:"🚎",minibus:"🚐",ambulance:"🚑",fire_engine:"🚒",police_car:"🚓",oncoming_police_car:"🚔",taxi:"🚕",oncoming_taxi:"🚖",car:"🚗",red_car:"🚗",oncoming_automobile:"🚘",blue_car:"🚙",pickup_truck:"🛻",truck:"🚚",articulated_lorry:"🚛",tractor:"🚜",racing_car:"🏎️",motorcycle:"🏍️",motor_scooter:"🛵",manual_wheelchair:"🦽",motorized_wheelchair:"🦼",auto_rickshaw:"🛺",bike:"🚲",kick_scooter:"🛴",skateboard:"🛹",roller_skate:"🛼",busstop:"🚏",motorway:"🛣️",railway_track:"🛤️",oil_drum:"🛢️",fuelpump:"⛽",wheel:"🛞",rotating_light:"🚨",traffic_light:"🚥",vertical_traffic_light:"🚦",stop_sign:"🛑",construction:"🚧",anchor:"⚓",ring_buoy:"🛟",boat:"⛵",sailboat:"⛵",canoe:"🛶",speedboat:"🚤",passenger_ship:"🛳️",ferry:"⛴️",motor_boat:"🛥️",ship:"🚢",airplane:"✈️",small_airplane:"🛩️",flight_departure:"🛫",flight_arrival:"🛬",parachute:"🪂",seat:"💺",helicopter:"🚁",suspension_railway:"🚟",mountain_cableway:"🚠",aerial_tramway:"🚡",artificial_satellite:"🛰️",rocket:"🚀",flying_saucer:"🛸",bellhop_bell:"🛎️",luggage:"🧳",hourglass:"⌛",hourglass_flowing_sand:"⏳",watch:"⌚",alarm_clock:"⏰",stopwatch:"⏱️",timer_clock:"⏲️",mantelpiece_clock:"🕰️",clock12:"🕛",clock1230:"🕧",clock1:"🕐",clock130:"🕜",clock2:"🕑",clock230:"🕝",clock3:"🕒",clock330:"🕞",clock4:"🕓",clock430:"🕟",clock5:"🕔",clock530:"🕠",clock6:"🕕",clock630:"🕡",clock7:"🕖",clock730:"🕢",clock8:"🕗",clock830:"🕣",clock9:"🕘",clock930:"🕤",clock10:"🕙",clock1030:"🕥",clock11:"🕚",clock1130:"🕦",new_moon:"🌑",waxing_crescent_moon:"🌒",first_quarter_moon:"🌓",moon:"🌔",waxing_gibbous_moon:"🌔",full_moon:"🌕",waning_gibbous_moon:"🌖",last_quarter_moon:"🌗",waning_crescent_moon:"🌘",crescent_moon:"🌙",new_moon_with_face:"🌚",first_quarter_moon_with_face:"🌛",last_quarter_moon_with_face:"🌜",thermometer:"🌡️",sunny:"☀️",full_moon_with_face:"🌝",sun_with_face:"🌞",ringed_planet:"🪐",star:"⭐",star2:"🌟",stars:"🌠",milky_way:"🌌",cloud:"☁️",partly_sunny:"⛅",cloud_with_lightning_and_rain:"⛈️",sun_behind_small_cloud:"🌤️",sun_behind_large_cloud:"🌥️",sun_behind_rain_cloud:"🌦️",cloud_with_rain:"🌧️",cloud_with_snow:"🌨️",cloud_with_lightning:"🌩️",tornado:"🌪️",fog:"🌫️",wind_face:"🌬️",cyclone:"🌀",rainbow:"🌈",closed_umbrella:"🌂",open_umbrella:"☂️",umbrella:"☔",parasol_on_ground:"⛱️",zap:"⚡",snowflake:"❄️",snowman_with_snow:"☃️",snowman:"⛄",comet:"☄️",fire:"🔥",droplet:"💧",ocean:"🌊",jack_o_lantern:"🎃",christmas_tree:"🎄",fireworks:"🎆",sparkler:"🎇",firecracker:"🧨",sparkles:"✨",balloon:"🎈",tada:"🎉",confetti_ball:"🎊",tanabata_tree:"🎋",bamboo:"🎍",dolls:"🎎",flags:"🎏",wind_chime:"🎐",rice_scene:"🎑",red_envelope:"🧧",ribbon:"🎀",gift:"🎁",reminder_ribbon:"🎗️",tickets:"🎟️",ticket:"🎫",medal_military:"🎖️",trophy:"🏆",medal_sports:"🏅","1st_place_medal":"🥇","2nd_place_medal":"🥈","3rd_place_medal":"🥉",soccer:"⚽",baseball:"⚾",softball:"🥎",basketball:"🏀",volleyball:"🏐",football:"🏈",rugby_football:"🏉",tennis:"🎾",flying_disc:"🥏",bowling:"🎳",cricket_game:"🏏",field_hockey:"🏑",ice_hockey:"🏒",lacrosse:"🥍",ping_pong:"🏓",badminton:"🏸",boxing_glove:"🥊",martial_arts_uniform:"🥋",goal_net:"🥅",golf:"⛳",ice_skate:"⛸️",fishing_pole_and_fish:"🎣",diving_mask:"🤿",running_shirt_with_sash:"🎽",ski:"🎿",sled:"🛷",curling_stone:"🥌",dart:"🎯",yo_yo:"🪀",kite:"🪁",gun:"🔫","8ball":"🎱",crystal_ball:"🔮",magic_wand:"🪄",video_game:"🎮",joystick:"🕹️",slot_machine:"🎰",game_die:"🎲",jigsaw:"🧩",teddy_bear:"🧸",pinata:"🪅",mirror_ball:"🪩",nesting_dolls:"🪆",spades:"♠️",hearts:"♥️",diamonds:"♦️",clubs:"♣️",chess_pawn:"♟️",black_joker:"🃏",mahjong:"🀄",flower_playing_cards:"🎴",performing_arts:"🎭",framed_picture:"🖼️",art:"🎨",thread:"🧵",sewing_needle:"🪡",yarn:"🧶",knot:"🪢",eyeglasses:"👓",dark_sunglasses:"🕶️",goggles:"🥽",lab_coat:"🥼",safety_vest:"🦺",necktie:"👔",shirt:"👕",tshirt:"👕",jeans:"👖",scarf:"🧣",gloves:"🧤",coat:"🧥",socks:"🧦",dress:"👗",kimono:"👘",sari:"🥻",one_piece_swimsuit:"🩱",swim_brief:"🩲",shorts:"🩳",bikini:"👙",womans_clothes:"👚",folding_hand_fan:"🪭",purse:"👛",handbag:"👜",pouch:"👝",shopping:"🛍️",school_satchel:"🎒",thong_sandal:"🩴",mans_shoe:"👞",shoe:"👞",athletic_shoe:"👟",hiking_boot:"🥾",flat_shoe:"🥿",high_heel:"👠",sandal:"👡",ballet_shoes:"🩰",boot:"👢",hair_pick:"🪮",crown:"👑",womans_hat:"👒",tophat:"🎩",mortar_board:"🎓",billed_cap:"🧢",military_helmet:"🪖",rescue_worker_helmet:"⛑️",prayer_beads:"📿",lipstick:"💄",ring:"💍",gem:"💎",mute:"🔇",speaker:"🔈",sound:"🔉",loud_sound:"🔊",loudspeaker:"📢",mega:"📣",postal_horn:"📯",bell:"🔔",no_bell:"🔕",musical_score:"🎼",musical_note:"🎵",notes:"🎶",studio_microphone:"🎙️",level_slider:"🎚️",control_knobs:"🎛️",microphone:"🎤",headphones:"🎧",radio:"📻",saxophone:"🎷",accordion:"🪗",guitar:"🎸",musical_keyboard:"🎹",trumpet:"🎺",violin:"🎻",banjo:"🪕",drum:"🥁",long_drum:"🪘",maracas:"🪇",flute:"🪈",iphone:"📱",calling:"📲",phone:"☎️",telephone:"☎️",telephone_receiver:"📞",pager:"📟",fax:"📠",battery:"🔋",low_battery:"🪫",electric_plug:"🔌",computer:"💻",desktop_computer:"🖥️",printer:"🖨️",keyboard:"⌨️",computer_mouse:"🖱️",trackball:"🖲️",minidisc:"💽",floppy_disk:"💾",cd:"💿",dvd:"📀",abacus:"🧮",movie_camera:"🎥",film_strip:"🎞️",film_projector:"📽️",clapper:"🎬",tv:"📺",camera:"📷",camera_flash:"📸",video_camera:"📹",vhs:"📼",mag:"🔍",mag_right:"🔎",candle:"🕯️",bulb:"💡",flashlight:"🔦",izakaya_lantern:"🏮",lantern:"🏮",diya_lamp:"🪔",notebook_with_decorative_cover:"📔",closed_book:"📕",book:"📖",open_book:"📖",green_book:"📗",blue_book:"📘",orange_book:"📙",books:"📚",notebook:"📓",ledger:"📒",page_with_curl:"📃",scroll:"📜",page_facing_up:"📄",newspaper:"📰",newspaper_roll:"🗞️",bookmark_tabs:"📑",bookmark:"🔖",label:"🏷️",moneybag:"💰",coin:"🪙",yen:"💴",dollar:"💵",euro:"💶",pound:"💷",money_with_wings:"💸",credit_card:"💳",receipt:"🧾",chart:"💹",envelope:"✉️",email:"📧","e-mail":"📧",incoming_envelope:"📨",envelope_with_arrow:"📩",outbox_tray:"📤",inbox_tray:"📥",package:"📦",mailbox:"📫",mailbox_closed:"📪",mailbox_with_mail:"📬",mailbox_with_no_mail:"📭",postbox:"📮",ballot_box:"🗳️",pencil2:"✏️",black_nib:"✒️",fountain_pen:"🖋️",pen:"🖊️",paintbrush:"🖌️",crayon:"🖍️",memo:"📝",pencil:"📝",briefcase:"💼",file_folder:"📁",open_file_folder:"📂",card_index_dividers:"🗂️",date:"📅",calendar:"📆",spiral_notepad:"🗒️",spiral_calendar:"🗓️",card_index:"📇",chart_with_upwards_trend:"📈",chart_with_downwards_trend:"📉",bar_chart:"📊",clipboard:"📋",pushpin:"📌",round_pushpin:"📍",paperclip:"📎",paperclips:"🖇️",straight_ruler:"📏",triangular_ruler:"📐",scissors:"✂️",card_file_box:"🗃️",file_cabinet:"🗄️",wastebasket:"🗑️",lock:"🔒",unlock:"🔓",lock_with_ink_pen:"🔏",closed_lock_with_key:"🔐",key:"🔑",old_key:"🗝️",hammer:"🔨",axe:"🪓",pick:"⛏️",hammer_and_pick:"⚒️",hammer_and_wrench:"🛠️",dagger:"🗡️",crossed_swords:"⚔️",bomb:"💣",boomerang:"🪃",bow_and_arrow:"🏹",shield:"🛡️",carpentry_saw:"🪚",wrench:"🔧",screwdriver:"🪛",nut_and_bolt:"🔩",gear:"⚙️",clamp:"🗜️",balance_scale:"⚖️",probing_cane:"🦯",link:"🔗",chains:"⛓️",hook:"🪝",toolbox:"🧰",magnet:"🧲",ladder:"🪜",alembic:"⚗️",test_tube:"🧪",petri_dish:"🧫",dna:"🧬",microscope:"🔬",telescope:"🔭",satellite:"📡",syringe:"💉",drop_of_blood:"🩸",pill:"💊",adhesive_bandage:"🩹",crutch:"🩼",stethoscope:"🩺",x_ray:"🩻",door:"🚪",elevator:"🛗",mirror:"🪞",window:"🪟",bed:"🛏️",couch_and_lamp:"🛋️",chair:"🪑",toilet:"🚽",plunger:"🪠",shower:"🚿",bathtub:"🛁",mouse_trap:"🪤",razor:"🪒",lotion_bottle:"🧴",safety_pin:"🧷",broom:"🧹",basket:"🧺",roll_of_paper:"🧻",bucket:"🪣",soap:"🧼",bubbles:"🫧",toothbrush:"🪥",sponge:"🧽",fire_extinguisher:"🧯",shopping_cart:"🛒",smoking:"🚬",coffin:"⚰️",headstone:"🪦",funeral_urn:"⚱️",nazar_amulet:"🧿",hamsa:"🪬",moyai:"🗿",placard:"🪧",identification_card:"🪪",atm:"🏧",put_litter_in_its_place:"🚮",potable_water:"🚰",wheelchair:"♿",mens:"🚹",womens:"🚺",restroom:"🚻",baby_symbol:"🚼",wc:"🚾",passport_control:"🛂",customs:"🛃",baggage_claim:"🛄",left_luggage:"🛅",warning:"⚠️",children_crossing:"🚸",no_entry:"⛔",no_entry_sign:"🚫",no_bicycles:"🚳",no_smoking:"🚭",do_not_litter:"🚯","non-potable_water":"🚱",no_pedestrians:"🚷",no_mobile_phones:"📵",underage:"🔞",radioactive:"☢️",biohazard:"☣️",arrow_up:"⬆️",arrow_upper_right:"↗️",arrow_right:"➡️",arrow_lower_right:"↘️",arrow_down:"⬇️",arrow_lower_left:"↙️",arrow_left:"⬅️",arrow_upper_left:"↖️",arrow_up_down:"↕️",left_right_arrow:"↔️",leftwards_arrow_with_hook:"↩️",arrow_right_hook:"↪️",arrow_heading_up:"⤴️",arrow_heading_down:"⤵️",arrows_clockwise:"🔃",arrows_counterclockwise:"🔄",back:"🔙",end:"🔚",on:"🔛",soon:"🔜",top:"🔝",place_of_worship:"🛐",atom_symbol:"⚛️",om:"🕉️",star_of_david:"✡️",wheel_of_dharma:"☸️",yin_yang:"☯️",latin_cross:"✝️",orthodox_cross:"☦️",star_and_crescent:"☪️",peace_symbol:"☮️",menorah:"🕎",six_pointed_star:"🔯",khanda:"🪯",aries:"♈",taurus:"♉",gemini:"♊",cancer:"♋",leo:"♌",virgo:"♍",libra:"♎",scorpius:"♏",sagittarius:"♐",capricorn:"♑",aquarius:"♒",pisces:"♓",ophiuchus:"⛎",twisted_rightwards_arrows:"🔀",repeat:"🔁",repeat_one:"🔂",arrow_forward:"▶️",fast_forward:"⏩",next_track_button:"⏭️",play_or_pause_button:"⏯️",arrow_backward:"◀️",rewind:"⏪",previous_track_button:"⏮️",arrow_up_small:"🔼",arrow_double_up:"⏫",arrow_down_small:"🔽",arrow_double_down:"⏬",pause_button:"⏸️",stop_button:"⏹️",record_button:"⏺️",eject_button:"⏏️",cinema:"🎦",low_brightness:"🔅",high_brightness:"🔆",signal_strength:"📶",wireless:"🛜",vibration_mode:"📳",mobile_phone_off:"📴",female_sign:"♀️",male_sign:"♂️",transgender_symbol:"⚧️",heavy_multiplication_x:"✖️",heavy_plus_sign:"➕",heavy_minus_sign:"➖",heavy_division_sign:"➗",heavy_equals_sign:"🟰",infinity:"♾️",bangbang:"‼️",interrobang:"⁉️",question:"❓",grey_question:"❔",grey_exclamation:"❕",exclamation:"❗",heavy_exclamation_mark:"❗",wavy_dash:"〰️",currency_exchange:"💱",heavy_dollar_sign:"💲",medical_symbol:"⚕️",recycle:"♻️",fleur_de_lis:"⚜️",trident:"🔱",name_badge:"📛",beginner:"🔰",o:"⭕",white_check_mark:"✅",ballot_box_with_check:"☑️",heavy_check_mark:"✔️",x:"❌",negative_squared_cross_mark:"❎",curly_loop:"➰",loop:"➿",part_alternation_mark:"〽️",eight_spoked_asterisk:"✳️",eight_pointed_black_star:"✴️",sparkle:"❇️",copyright:"©️",registered:"®️",tm:"™️",hash:"#️⃣",asterisk:"*️⃣",zero:"0️⃣",one:"1️⃣",two:"2️⃣",three:"3️⃣",four:"4️⃣",five:"5️⃣",six:"6️⃣",seven:"7️⃣",eight:"8️⃣",nine:"9️⃣",keycap_ten:"🔟",capital_abcd:"🔠",abcd:"🔡",symbols:"🔣",abc:"🔤",a:"🅰️",ab:"🆎",b:"🅱️",cl:"🆑",cool:"🆒",free:"🆓",information_source:"ℹ️",id:"🆔",m:"Ⓜ️",new:"🆕",ng:"🆖",o2:"🅾️",ok:"🆗",parking:"🅿️",sos:"🆘",up:"🆙",vs:"🆚",koko:"🈁",sa:"🈂️",ideograph_advantage:"🉐",accept:"🉑",congratulations:"㊗️",secret:"㊙️",u6e80:"🈵",red_circle:"🔴",orange_circle:"🟠",yellow_circle:"🟡",green_circle:"🟢",large_blue_circle:"🔵",purple_circle:"🟣",brown_circle:"🟤",black_circle:"⚫",white_circle:"⚪",red_square:"🟥",orange_square:"🟧",yellow_square:"🟨",green_square:"🟩",blue_square:"🟦",purple_square:"🟪",brown_square:"🟫",black_large_square:"⬛",white_large_square:"⬜",black_medium_square:"◼️",white_medium_square:"◻️",black_medium_small_square:"◾",white_medium_small_square:"◽",black_small_square:"▪️",white_small_square:"▫️",large_orange_diamond:"🔶",large_blue_diamond:"🔷",small_orange_diamond:"🔸",small_blue_diamond:"🔹",small_red_triangle:"🔺",small_red_triangle_down:"🔻",diamond_shape_with_a_dot_inside:"💠",radio_button:"🔘",white_square_button:"🔳",black_square_button:"🔲",checkered_flag:"🏁",triangular_flag_on_post:"🚩",crossed_flags:"🎌",black_flag:"🏴",white_flag:"🏳️",rainbow_flag:"🏳️‍🌈",transgender_flag:"🏳️‍⚧️",pirate_flag:"🏴‍☠️",ascension_island:"🇦🇨",andorra:"🇦🇩",united_arab_emirates:"🇦🇪",afghanistan:"🇦🇫",antigua_barbuda:"🇦🇬",anguilla:"🇦🇮",albania:"🇦🇱",armenia:"🇦🇲",angola:"🇦🇴",antarctica:"🇦🇶",argentina:"🇦🇷",american_samoa:"🇦🇸",austria:"🇦🇹",australia:"🇦🇺",aruba:"🇦🇼",aland_islands:"🇦🇽",azerbaijan:"🇦🇿",bosnia_herzegovina:"🇧🇦",barbados:"🇧🇧",bangladesh:"🇧🇩",belgium:"🇧🇪",burkina_faso:"🇧🇫",bulgaria:"🇧🇬",bahrain:"🇧🇭",burundi:"🇧🇮",benin:"🇧🇯",st_barthelemy:"🇧🇱",bermuda:"🇧🇲",brunei:"🇧🇳",bolivia:"🇧🇴",caribbean_netherlands:"🇧🇶",brazil:"🇧🇷",bahamas:"🇧🇸",bhutan:"🇧🇹",bouvet_island:"🇧🇻",botswana:"🇧🇼",belarus:"🇧🇾",belize:"🇧🇿",canada:"🇨🇦",cocos_islands:"🇨🇨",congo_kinshasa:"🇨🇩",central_african_republic:"🇨🇫",congo_brazzaville:"🇨🇬",switzerland:"🇨🇭",cote_divoire:"🇨🇮",cook_islands:"🇨🇰",chile:"🇨🇱",cameroon:"🇨🇲",cn:"🇨🇳",colombia:"🇨🇴",clipperton_island:"🇨🇵",costa_rica:"🇨🇷",cuba:"🇨🇺",cape_verde:"🇨🇻",curacao:"🇨🇼",christmas_island:"🇨🇽",cyprus:"🇨🇾",czech_republic:"🇨🇿",de:"🇩🇪",diego_garcia:"🇩🇬",djibouti:"🇩🇯",denmark:"🇩🇰",dominica:"🇩🇲",dominican_republic:"🇩🇴",algeria:"🇩🇿",ceuta_melilla:"🇪🇦",ecuador:"🇪🇨",estonia:"🇪🇪",egypt:"🇪🇬",western_sahara:"🇪🇭",eritrea:"🇪🇷",es:"🇪🇸",ethiopia:"🇪🇹",eu:"🇪🇺",european_union:"🇪🇺",finland:"🇫🇮",fiji:"🇫🇯",falkland_islands:"🇫🇰",micronesia:"🇫🇲",faroe_islands:"🇫🇴",fr:"🇫🇷",gabon:"🇬🇦",gb:"🇬🇧",uk:"🇬🇧",grenada:"🇬🇩",georgia:"🇬🇪",french_guiana:"🇬🇫",guernsey:"🇬🇬",ghana:"🇬🇭",gibraltar:"🇬🇮",greenland:"🇬🇱",gambia:"🇬🇲",guinea:"🇬🇳",guadeloupe:"🇬🇵",equatorial_guinea:"🇬🇶",greece:"🇬🇷",south_georgia_south_sandwich_islands:"🇬🇸",guatemala:"🇬🇹",guam:"🇬🇺",guinea_bissau:"🇬🇼",guyana:"🇬🇾",hong_kong:"🇭🇰",heard_mcdonald_islands:"🇭🇲",honduras:"🇭🇳",croatia:"🇭🇷",haiti:"🇭🇹",hungary:"🇭🇺",canary_islands:"🇮🇨",indonesia:"🇮🇩",ireland:"🇮🇪",israel:"🇮🇱",isle_of_man:"🇮🇲",india:"🇮🇳",british_indian_ocean_territory:"🇮🇴",iraq:"🇮🇶",iran:"🇮🇷",iceland:"🇮🇸",it:"🇮🇹",jersey:"🇯🇪",jamaica:"🇯🇲",jordan:"🇯🇴",jp:"🇯🇵",kenya:"🇰🇪",kyrgyzstan:"🇰🇬",cambodia:"🇰🇭",kiribati:"🇰🇮",comoros:"🇰🇲",st_kitts_nevis:"🇰🇳",north_korea:"🇰🇵",kr:"🇰🇷",kuwait:"🇰🇼",cayman_islands:"🇰🇾",kazakhstan:"🇰🇿",laos:"🇱🇦",lebanon:"🇱🇧",st_lucia:"🇱🇨",liechtenstein:"🇱🇮",sri_lanka:"🇱🇰",liberia:"🇱🇷",lesotho:"🇱🇸",lithuania:"🇱🇹",luxembourg:"🇱🇺",latvia:"🇱🇻",libya:"🇱🇾",morocco:"🇲🇦",monaco:"🇲🇨",moldova:"🇲🇩",montenegro:"🇲🇪",st_martin:"🇲🇫",madagascar:"🇲🇬",marshall_islands:"🇲🇭",macedonia:"🇲🇰",mali:"🇲🇱",myanmar:"🇲🇲",mongolia:"🇲🇳",macau:"🇲🇴",northern_mariana_islands:"🇲🇵",martinique:"🇲🇶",mauritania:"🇲🇷",montserrat:"🇲🇸",malta:"🇲🇹",mauritius:"🇲🇺",maldives:"🇲🇻",malawi:"🇲🇼",mexico:"🇲🇽",malaysia:"🇲🇾",mozambique:"🇲🇿",namibia:"🇳🇦",new_caledonia:"🇳🇨",niger:"🇳🇪",norfolk_island:"🇳🇫",nigeria:"🇳🇬",nicaragua:"🇳🇮",netherlands:"🇳🇱",norway:"🇳🇴",nepal:"🇳🇵",nauru:"🇳🇷",niue:"🇳🇺",new_zealand:"🇳🇿",oman:"🇴🇲",panama:"🇵🇦",peru:"🇵🇪",french_polynesia:"🇵🇫",papua_new_guinea:"🇵🇬",philippines:"🇵🇭",pakistan:"🇵🇰",poland:"🇵🇱",st_pierre_miquelon:"🇵🇲",pitcairn_islands:"🇵🇳",puerto_rico:"🇵🇷",palestinian_territories:"🇵🇸",portugal:"🇵🇹",palau:"🇵🇼",paraguay:"🇵🇾",qatar:"🇶🇦",reunion:"🇷🇪",romania:"🇷🇴",serbia:"🇷🇸",ru:"🇷🇺",rwanda:"🇷🇼",saudi_arabia:"🇸🇦",solomon_islands:"🇸🇧",seychelles:"🇸🇨",sudan:"🇸🇩",sweden:"🇸🇪",singapore:"🇸🇬",st_helena:"🇸🇭",slovenia:"🇸🇮",svalbard_jan_mayen:"🇸🇯",slovakia:"🇸🇰",sierra_leone:"🇸🇱",san_marino:"🇸🇲",senegal:"🇸🇳",somalia:"🇸🇴",suriname:"🇸🇷",south_sudan:"🇸🇸",sao_tome_principe:"🇸🇹",el_salvador:"🇸🇻",sint_maarten:"🇸🇽",syria:"🇸🇾",swaziland:"🇸🇿",tristan_da_cunha:"🇹🇦",turks_caicos_islands:"🇹🇨",chad:"🇹🇩",french_southern_territories:"🇹🇫",togo:"🇹🇬",thailand:"🇹🇭",tajikistan:"🇹🇯",tokelau:"🇹🇰",timor_leste:"🇹🇱",turkmenistan:"🇹🇲",tunisia:"🇹🇳",tonga:"🇹🇴",tr:"🇹🇷",trinidad_tobago:"🇹🇹",tuvalu:"🇹🇻",taiwan:"🇹🇼",tanzania:"🇹🇿",ukraine:"🇺🇦",uganda:"🇺🇬",us_outlying_islands:"🇺🇲",united_nations:"🇺🇳",us:"🇺🇸",uruguay:"🇺🇾",uzbekistan:"🇺🇿",vatican_city:"🇻🇦",st_vincent_grenadines:"🇻🇨",venezuela:"🇻🇪",british_virgin_islands:"🇻🇬",us_virgin_islands:"🇻🇮",vietnam:"🇻🇳",vanuatu:"🇻🇺",wallis_futuna:"🇼🇫",samoa:"🇼🇸",kosovo:"🇽🇰",yemen:"🇾🇪",mayotte:"🇾🇹",south_africa:"🇿🇦",zambia:"🇿🇲",zimbabwe:"🇿🇼",england:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",scotland:"🏴󠁧󠁢󠁳󠁣󠁴󠁿",wales:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"};function w0(e,n){const t={defs:k0,shortcuts:x0,enabled:[]},u=e.utils.assign({},t,n||{});v0(e,u)}const y0=(e,n)=>(t,u,o,r)=>{if(t.sCount[u]-t.blkIndent>=4||t.level!==0&&!n)return!1;const i=t.bMarks[u]+t.tShift[u],a=t.eMarks[u];if(t.src.charCodeAt(i)!==62)return!1;let s=i+1,l=t.sCount[u]+1,d=!1;t.src.charCodeAt(s)===32?(s++,l++):t.src.charCodeAt(s)===9&&((t.bsCount[u]+l)%4===3?(s++,l++):d=!0);let f=l;for(;s<a;){const q=t.src.charCodeAt(s);if(q===9)f+=4-(f+t.bsCount[u]+(d?1:0))%4;else if(q===32)f++;else break;s++}if(f-l>=4||a-s<4||t.src.charCodeAt(s)!==91||t.src.charCodeAt(s+1)!==33)return!1;s+=2;let g="";for(;s<a;){const q=t.src.charAt(s);if(q==="]")break;g+=q,s++}if(s===a)return!1;const m=g.toLowerCase();if(!e.has(m)||(s=t.skipSpaces(s+1),s<a))return!1;const h=[],y=[],k=[],w=[],E=t.lineMax,A=t.parentType,C=[t.md.block.ruler.getRules("blockquote"),t.md.block.ruler.getRules("alert")].flat();t.parentType="alert";let _=u;for(;_<o;_++){const q=t.sCount[_]<t.blkIndent;let B=t.bMarks[_]+t.tShift[_];const te=t.eMarks[_];if(B>=te)break;let ke=!1;if(t.src.charCodeAt(B++)===62&&!q){let pe=t.sCount[_]+1,Ie=!1,We=!1;t.src.charCodeAt(B)===32?(B++,pe++,Ie=!0):t.src.charCodeAt(B)===9&&(Ie=!0,(t.bsCount[_]+pe)%4===3?(B++,pe++):We=!0);let ge=pe;for(r||(h.push(t.bMarks[_]),t.bMarks[_]=B);B<te;){const on=t.src.charCodeAt(B);if(on===9)ge+=4-(ge+t.bsCount[_]+(We?1:0))%4;else if(on===32)ge++;else break;B++}ke=B>=te,r||(y.push(t.bsCount[_]),t.bsCount[_]=t.sCount[_]+1+(Ie?1:0),k.push(t.sCount[_]),t.sCount[_]=ge-pe,w.push(t.tShift[_]),t.tShift[_]=B-t.bMarks[_]);continue}if(ke)break;let Ge=!1;for(const pe of C)if(pe(t,_,o,!0)){Ge=!0;break}if(Ge){t.lineMax=_,t.blkIndent!==0&&!r&&(h.push(t.bMarks[_]),y.push(t.bsCount[_]),k.push(t.sCount[_]),w.push(t.tShift[_]),t.sCount[_]-=t.blkIndent);break}r||(h.push(t.bMarks[_]),y.push(t.bsCount[_]),k.push(t.sCount[_]),w.push(t.tShift[_]),t.sCount[_]=-1)}const T=()=>{t.lineMax=E,t.parentType=A;for(let q=0;q<w.length;q++)t.bMarks[q+u]=h[q],t.tShift[q+u]=w[q],t.sCount[q+u]=k[q],t.bsCount[q+u]=y[q]};if(u+1>=_)return r||T(),!1;if(r)return!0;const I=t.blkIndent;t.blkIndent=0;const P=[u,u+1],Y=[u+1,0],Z=t.push("alert_open","div",1);Z.markup=m,Z.attrJoin("class",`markdown-alert markdown-alert-${m}`),Z.map=Y;const ce=t.push("alert_title","",0);ce.attrJoin("class","markdown-alert-title"),ce.markup=m,ce.content=g,ce.map=P,t.md.block.tokenize(t,u+1,_);const ne=t.push("alert_close","div",-1);return ne.markup=m,Y[1]=t.line,t.blkIndent=I,T(),!0},E0=(e,{alertNames:n=["tip","warning","caution","important","note"],deep:t=!1,openRender:u,closeRender:o,titleRender:r}={})=>{e.block.ruler.before("blockquote","alert",y0(new Set(n.map(i=>i.toLowerCase())),t),{alt:["paragraph","reference","blockquote","list"]}),u&&(e.renderer.rules.alert_open=u),o&&(e.renderer.rules.alert_close=o),e.renderer.rules.alert_title=r??((i,a)=>{const s=i[a];return`<p class="markdown-alert-title">${s.content[0].toUpperCase()+s.content.slice(1).toLowerCase()}</p>
`})},C0=(e,n)=>{if(typeof n!="object"||!n.name)throw new Error("[@mdit/plugin-container]: 'name' option is required.");const{name:t,marker:u=":",validate:o=d=>d.trim().split(" ",2)[0]===t,openRender:r=(d,f,g,m,h)=>(d[f].attrJoin("class",t),h.renderToken(d,f,g)),closeRender:i=(d,f,g,m,h)=>h.renderToken(d,f,g)}=n,a=u[0],s=u.length,l=(d,f,g,m)=>{const h=d.bMarks[f]+d.tShift[f],y=d.eMarks[f],k=d.sCount[f];if(a!==d.src[h])return!1;let w=h+1;for(;w<=y&&u[(w-h)%s]===d.src[w];)w++;const E=Math.floor((w-h)/s);if(E<3)return!1;w-=(w-h)%s;const A=u.repeat(E),C=d.src.slice(w,y);if(!o(C,A))return!1;if(m)return!0;let _=f+1,T=!1;for(;_<g;_++){const ne=d.bMarks[_]+d.tShift[_],q=d.eMarks[_];if(ne<q&&d.sCount[_]<k)break;if(d.sCount[_]===k&&a===d.src[ne]){for(w=ne+1;w<=q&&u[(w-ne)%s]===d.src[w];w++);if(Math.floor((w-ne)/s)>=E&&(w-=(w-ne)%s,w=d.skipSpaces(w),w>=q)){T=!0;break}}}const I=d.parentType,P=d.lineMax,Y=d.blkIndent;d.parentType="container",d.lineMax=_,d.blkIndent=k;const Z=d.push(`container_${t}_open`,"div",1);Z.markup=A,Z.block=!0,Z.info=C,Z.map=[f,_],d.md.block.tokenize(d,f+1,_);const ce=d.push(`container_${t}_close`,"div",-1);return ce.markup=A,ce.block=!0,d.parentType=I,d.lineMax=P,d.blkIndent=Y,d.line=_+(T?1:0),!0};e.block.ruler.before("fence",`container_${t}`,l,{alt:["paragraph","reference","blockquote","list"]}),e.renderer.rules[`container_${t}_open`]=r,e.renderer.rules[`container_${t}_close`]=i},st=(e,n)=>e[n].meta.subId>0?`:${e[n].meta.subId}`:"",A0=(e,n,t,u)=>`${typeof u.docId=="string"?`-${u.docId}-`:""}${(e[n].meta.id+1).toString()}`,D0=(e,n)=>`[${(e[n].meta.id+1).toString()}${st(e,n)}]`,T0=(e,n,t,u,o)=>{const r=o.rules.footnote_anchorName(e,n,t,u,o),i=o.rules.footnote_caption(e,n,t,u,o);return`<sup class="footnote-ref"><a href="#footnote${r}">${i}</a><a class="footnote-anchor" id="footnote-ref${r}${st(e,n)}"></a></sup>`},F0=(e,n,t)=>`<hr class="footnotes-sep"${t.xhtmlOut?" /":""}>
<section class="footnotes">
<ol class="footnotes-list">
`,S0=()=>`</ol>
</section>
`,z0=(e,n,t,u,o)=>`<li id="footnote${o.rules.footnote_anchorName(e,n,t,u,o)}${st(e,n)}" class="footnote-item">`,M0=()=>`</li>
`,R0=(e,n,t,u,o)=>` <a href="#footnote-ref${o.rules.footnote_anchorName(e,n,t,u,o)}${st(e,n)}" class="footnote-backref">↩︎</a>`,L0=(e,n,t,u)=>{const o=e.bMarks[n]+e.tShift[n],r=e.eMarks[n];let i;if(o+4>r||e.src.charCodeAt(o)!==91||e.src.charCodeAt(o+1)!==94)return!1;let a=o+2;for(;a<r;){if(i=e.src.charCodeAt(a),i===32)return!1;if(i===93)break;a++}if(a===o+2||a+1>=r||e.src.charCodeAt(++a)!==58)return!1;if(u)return!0;a++,(e.env.footnotes??={}).refs??={};const s=e.src.slice(o+2,a-2);e.env.footnotes.refs[`:${s}`]=-1;const l=e.push("footnote_reference_open","",1);l.meta={label:s},l.level=e.level++;const d=e.bMarks[n],f=e.tShift[n],g=e.sCount[n],m=e.parentType,h=a,y=e.sCount[n]+a-(e.bMarks[n]+e.tShift[n]);let k=y;for(;a<r;){const E=e.src.charCodeAt(a);if(E===9)k+=4-k%4;else if(E===32)k++;else break;a++}e.tShift[n]=a-h,e.sCount[n]=k-y,e.bMarks[n]=h,e.blkIndent+=4,e.parentType="footnote",e.sCount[n]<e.blkIndent&&(e.sCount[n]+=e.blkIndent),e.md.block.tokenize(e,n,t),e.parentType=m,e.blkIndent-=4,e.tShift[n]=f,e.sCount[n]=g,e.bMarks[n]=d;const w=e.push("footnote_reference_close","",-1);return w.level=--e.level,!0},I0=(e,n)=>{const t=e.posMax,u=e.pos;if(u+2>=t||e.src.charCodeAt(u)!==94||e.src.charCodeAt(u+1)!==91)return!1;const o=e.md.helpers.parseLinkLabel(e,u+1);if(o<0)return!1;const r=u+2;if(!n){const i=((e.env.footnotes??={}).list??=[]).length,a=[];e.md.inline.parse(e.src.slice(r,o),e.md,e.env,a);const s=e.push("footnote_ref","",0);s.meta={id:i},e.env.footnotes.list[i]={content:e.src.slice(r,o),tokens:a}}return e.pos=o+1,e.posMax=t,!0},O0=(e,n)=>{const t=e.pos,u=e.posMax;let o;if(t+3>u||!e.env.footnotes?.refs||e.src.charCodeAt(t)!==91||e.src.charCodeAt(t+1)!==94)return!1;let r=t+2;for(;r<u;){if(o=e.src.charCodeAt(r),o===32||o===10)return!1;if(o===93)break;r++}if(r===t+2||r>=u)return!1;r++;const i=e.src.slice(t+2,r-1);if(typeof e.env.footnotes.refs[`:${i}`]>"u")return!1;if(!n){const a=e.env.footnotes.list??=[],{refs:s}=e.env.footnotes;let l;s[`:${i}`]<0?(l=a.length,a[l]={label:i,count:0},s[`:${i}`]=l):l=s[`:${i}`];const d=a[l].count;a[l].count=a[l].count+1;const f=e.push("footnote_ref","",0);f.meta={id:l,subId:d,label:i}}return e.pos=r,e.posMax=u,!0},N0=e=>{const n={};let t,u,o=!1;if(!e.env.footnotes?.list)return e.tokens=e.tokens.filter(a=>a.type==="footnote_reference_open"?(o=!0,!1):a.type==="footnote_reference_close"?(o=!1,!1):!o),!1;const{list:r}=e.env.footnotes;e.tokens=e.tokens.filter(a=>a.type==="footnote_reference_open"?(o=!0,t=[],u=a.meta.label,!1):a.type==="footnote_reference_close"?(o=!1,n[`:${u}`]=t,!1):(o&&t.push(a),!o));const i=new e.Token("footnote_block_open","",1);e.tokens.push(i);for(let a=0,{length:s}=r;a<s;a++){const l=new e.Token("footnote_open","",1);l.meta={id:a,label:r[a].label},e.tokens.push(l);let d;if(r[a].tokens){const f=new e.Token("paragraph_open","p",1);f.block=!0;const g=new e.Token("inline","",0);g.children=r[a].tokens,g.content=r[a].content;const m=new e.Token("paragraph_close","p",-1);m.block=!0,e.tokens.push(f,g,m)}else if(r[a].label){const f=n[`:${r[a].label}`];f&&e.tokens.push(...f)}e.tokens[e.tokens.length-1].type==="paragraph_close"?d=e.tokens.pop()??null:d=null;for(let f=0;f<(Number(r[a].count)>0?r[a].count:1);f++){const g=new e.Token("footnote_anchor","",0);g.meta={id:a,subId:f,label:r[a].label},e.tokens.push(g)}d&&e.tokens.push(d),e.tokens.push(new e.Token("footnote_close","",-1))}return e.tokens.push(new e.Token("footnote_block_close","",-1)),!0},P0=e=>{e.renderer.rules.footnote_ref=T0,e.renderer.rules.footnote_block_open=F0,e.renderer.rules.footnote_block_close=S0,e.renderer.rules.footnote_open=z0,e.renderer.rules.footnote_close=M0,e.renderer.rules.footnote_anchor=R0,e.renderer.rules.footnote_caption=D0,e.renderer.rules.footnote_anchorName=A0,e.block.ruler.before("reference","footnoteDef",L0,{alt:["paragraph","reference"]}),e.inline.ruler.after("image","footnoteInline",I0),e.inline.ruler.after("footnoteInline","footnote_ref",O0),e.core.ruler.after("inline","footnoteTail",N0)},B0=(e,n)=>{const t=e.pos,u=e.src.charCodeAt(t);if(n||u!==61)return!1;const o=e.scanDelims(e.pos,!0);let{length:r}=o;if(r<2)return!1;const i=String.fromCharCode(u);if(r%2){const a=e.push("text","",0);a.content=i,r--}for(let a=0;a<r;a+=2){const s=e.push("text","",0);s.content=i+i,(o.can_open||o.can_close)&&e.delimiters.push({marker:61,length:0,token:e.tokens.length-1,end:-1,open:o.can_open,close:o.can_close})}return e.pos+=o.length,!0},so=(e,n)=>{let t;const u=[],o=n.length;for(let r=0;r<o;r++){const i=n[r];if(i.marker===61&&i.end!==-1){const a=n[i.end];t=e.tokens[i.token],t.type="mark_open",t.tag="mark",t.nesting=1,t.markup="==",t.content="",t=e.tokens[a.token],t.type="mark_close",t.tag="mark",t.nesting=-1,t.markup="==",t.content="",e.tokens[a.token-1].type==="text"&&e.tokens[a.token-1].content==="="&&u.push(a.token-1)}}for(;u.length;){const r=u.pop();let i=r+1;for(;i<e.tokens.length&&e.tokens[i].type==="mark_close";)i++;i--,r!==i&&(t=e.tokens[i],e.tokens[i]=e.tokens[r],e.tokens[r]=t)}},q0=e=>{e.inline.ruler.before("emphasis","mark",B0),e.inline.ruler2.before("emphasis","mark",n=>{so(n,n.delimiters);for(const t of n.tokens_meta)t?.delimiters&&so(n,t.delimiters);return!0})},fs=e=>e.replace(/&/gu,"&amp;").replace(/</gu,"&lt;").replace(/>/gu,"&gt;").replace(/"/gu,"&quot;").replace(/'/gu,"&#39;"),Uo=/\\([ \\!"#$%&'()*+,./:;<=>?@[\]^_`{|}~-])/gu,j0=(e,n)=>{const t=e.posMax,u=e.pos;if(e.src.charCodeAt(u)!==126||n||u+2>=t)return!1;e.pos=u+1;let o=!1;for(;e.pos<t;){if(e.src.charCodeAt(e.pos)===126){o=!0;break}e.md.inline.skipToken(e)}if(!o||u+1===e.pos)return e.pos=u,!1;const r=e.src.slice(u+1,e.pos);if(/(^|[^\\])(\\\\)*\s/u.exec(r))return e.pos=u,!1;e.posMax=e.pos,e.pos=u+1;const i=e.push("sub_open","sub",1);i.markup="~";const a=e.push("text","",0);a.content=r.replace(Uo,"$1");const s=e.push("sub_close","sub",-1);return s.markup="~",e.pos=e.posMax+1,e.posMax=t,!0},H0=e=>{e.inline.ruler.after("emphasis","sub",j0)},U0=(e,n)=>{const t=e.posMax,u=e.pos;if(e.src.charCodeAt(u)!==94||n||u+2>=t)return!1;e.pos=u+1;let o=!1;for(;e.pos<t;){if(e.src.charCodeAt(e.pos)===94){o=!0;break}e.md.inline.skipToken(e)}if(!o||u+1===e.pos)return e.pos=u,!1;const r=e.src.slice(u+1,e.pos);if(/(^|[^\\])(\\\\)*\s/u.exec(r))return e.pos=u,!1;e.posMax=e.pos,e.pos=u+1;const i=e.push("sup_open","sup",1);i.markup="^";const a=e.push("text","",0);a.content=r.replace(Uo,"$1");const s=e.push("sup_close","sup",-1);return s.markup="^",e.pos=e.posMax+1,e.posMax=t,!0},$0=e=>{e.inline.ruler.after("emphasis","sup",U0)},lo=(e,n,t)=>{const u=e.attrIndex(n),o=[n,t];u<0?e.attrPush(o):e.attrs[u]=o},V0=(e,n)=>{const t=e[n].level-1;for(let u=n-1;u>=0;u--)if(e[u].level===t)return u;/* istanbul ignore next -- @preserve */return-1},G0=e=>e?.type==="inline",W0=e=>e?.type==="paragraph_open",Z0=e=>e?.type==="list_item_open",X0=e=>/^\[[xX \u00A0]\][ \u00A0]/.test(e.content),Y0=(e,n)=>G0(e[n])&&W0(e[n-1])&&Z0(e[n-2])&&X0(e[n]),K0=(e,{disabled:n=!0,label:t=!0,containerClass:u="task-list-container",itemClass:o="task-list-item",checkboxClass:r="task-list-item-checkbox",labelClass:i="task-list-item-label"}={})=>{const a=s=>{const l=s.tokens;s.env.tasklistId||=0;for(let d=2;d<l.length;d++)if(Y0(l,d)){const f=l[d];f.children??=[],f.children[0].content=f.children[0].content.slice(3);const g=`task-item-${s.env.tasklistId++}`;if(t){const h=new s.Token("label_open","label",1);h.attrs=[["class",i],["for",g]],f.children.unshift(h),f.children.push(new s.Token("label_close","label",-1))}const m=new s.Token("checkbox_input","input",0);m.attrs=[["type","checkbox"],["class",r],["id",g]],/^\[[xX]\][ \u00A0]/.test(f.content)&&m.attrs.push(["checked","checked"]),n&&m.attrs.push(["disabled","disabled"]),f.children.unshift(m),lo(l[d-2],"class",o),lo(l[V0(l,d-2)],"class",u)}return!0};e.core.ruler.after("inline","task_list",a)},ye=new xe({html:!0}).use(w0).use(P0).use(K0).use(q0).use(H0).use($0),un=ye.utils.escapeHtml,ot={info:"相关信息",note:"注",tip:"提示",important:"重要",warning:"注意",caution:"警告"};ye.use(E0,{alertNames:Object.keys(ot),openRender:(e,n)=>`<div class="hint-container ${e[n].markup}">`,titleRender:(e,n)=>`<p class="hint-container-title">${ot[e[n].markup]}</p>`,closeRender:()=>"</div>",deep:!0});for(const e of[...Object.keys(ot),"danger","details","left","center","right"]){const n=e==="danger"?"caution":e;ye.use(C0,{name:e,openRender(t,u,o,r){if(["left","center","right"].includes(n))return`<div style="text-align:${n}">`;const i=t[u].info.trim().slice(e.length).trim(),a=i?ye.renderInline(i,{imageUrl:r.imageUrl,posts:r.posts}):ot[n]||"详情";return n==="details"?`<details class="hint-container details"><summary>${a}</summary>`:`<div class="hint-container ${n}"><p class="hint-container-title">${a}</p>`},closeRender:()=>n==="details"?"</details>":"</div>"})}function po(e,n){return`<div class="vp-link-card"><span class="body"><a class="vp-link link no-icon" href="${ye.validateLink(n)?un(n):""}"><span class="text">${un(e)}</span></a>`}const jt='</span><span class="vpi-arrow-right"></span></div>';function J0(e,n,t,{posts:u=[]}){const o=e[n].content.trim();if(o.startsWith("<!--"))return"";if(/^<RecentPosts\s*\/>$/.test(o))return'<div class="recent-posts">'+(u.filter(i=>!i.tags.includes("Pinned")).slice(0,2).map(i=>po(i.title,i.permalink)+"发布于 "+un(i.createTime.slice(0,10))+jt).join("")||"<p>新故事还在路上，过会儿再来坐坐。</p>")+"</div>";if(/^<LinkCard\b[^>]*>$/.test(o)){const r=Object.fromEntries([...o.matchAll(/\s(title|href|description)=(["'])(.*?)\2/g)].map(i=>[i[1],i[3]]));return po(r.title||"",r.href||"")+(r.description?"<p>"+un(r.description)+"</p>":"")+(o.endsWith("/>")?jt:"")}return o==="</LinkCard>"?jt:/^<\/?(?:br|kbd|sub|sup|mark|strong|em|del|u|b|i|s|details|summary)\s*\/?>$/i.test(o)?o:un(o)}ye.renderer.rules.html_block=ye.renderer.rules.html_inline=J0;ye.renderer.rules.image=(e,n,t,u,o)=>{const r=e[n],i=r.attrGet("src");return/^\/(?![\/\\])|^https:\/\//i.test(i)?(r.attrSet("src",u.imageUrl?.(i)||i),r.attrSet("alt",r.content),o.renderToken(e,n,t)):un("[图片 · "+r.content+"]")};ye.renderer.rules.fence=(e,n,t,{highlighter:u})=>{const o=e[n],r=o.info.trim().match(/^[\w+-]+/)?.[0].toLowerCase()||"text",i=o.content.replace(/\n$/,"");let a='<pre class="vp-code"><code>'+un(i)+"</code></pre>";u?.getLoadedLanguages().includes(r)&&(a=u.codeToHtml(i,{lang:r,themes:{light:"vitesse-light",dark:"vitesse-dark"},defaultColor:!1}).replace('<pre class="','<pre class="vp-code '));const s='<div class="line-number"></div>'.repeat(i.split(`
`).length);return`<div class="language-${r} line-numbers-mode" data-highlighter="shiki" data-ext="${r}">${a}<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0">${s}</div></div>`};function Q0(e,n={}){return ye.render(e,n)}let fo;function es(){return fo??=Ht(async()=>{const{katex:e}=await import("./index-n1B9Lte6.js");return{katex:e}},__vite__mapDeps([0,1,2])).then(({katex:e})=>{ye.use(e,{trust:!1,throwOnError:!1})}),fo}const ns={class:"vp-doc-title"},ts={class:"page-title"},us={class:"vp-doc-meta"},os={class:"reading-time"},rs={key:0},as={class:"create-time"},is={key:0,role:"alert"},cs={class:"vp-doc plume-content","vp-content":""},ss=["innerHTML"],ls={key:1},ds={__name:"ArticlePreview",props:{doc:Object,posts:Array,dark:Boolean,split:Boolean,imageUrl:Function},emits:["ready"],setup(e,{expose:n,emit:t}){const u=e,o=t,r=Cr(),i=Tu(""),a=Tu(""),s=Ct(()=>Ar(u.doc.tags).slice(0,4)),l=Ct(()=>Dr(u.doc)),d=Ct(()=>(l.value+u.doc.body).match(/[\w\u00C0-\u024F\u0400-\u04FF.@/]+|[\u4E00-\u9FD5]/gu)?.length||0);function f(y){y.target.closest("a")&&y.preventDefault()}function g(y){const k=y.target.contentDocument,w=k.createElement("style");w.textContent=Fa+`
    body { min-width:0; overflow-wrap:anywhere }
    #app { max-width: 784px; margin:auto; padding:26px 24px 48px }
    .vp-doc-meta .tag { --vp-tag-color:var(--vp-c-brand-1); --vp-tag-bg:var(--vp-c-brand-soft) }
    @media (max-width:540px) { #app { padding-top:16px } }
    @media (max-height:320px) {
      #app.split { padding: 10px 16px 24px }
      .split .page-title { font-size:20px; margin-bottom:0 }
      .split .vp-doc-meta { gap:6px; font-size:12px; padding: 6px 0; margin-bottom:12px }
      .split .reading-time span:last-child { display:none }
    }
  `,k.head.append(w),r.value=k.body}Tr(()=>{r.value&&(r.value.ownerDocument.documentElement.dataset.theme=u.dark?"dark":"light")});function m(y){const k=r.value?.ownerDocument.scrollingElement;k&&(k.scrollTop=y*(k.scrollHeight-k.clientHeight))}n({scrollToRatio:m});let h;return Fr([r,()=>u.doc.body,()=>u.doc.images.map(y=>y.url),()=>u.posts],(y,k,w)=>{let E=!1;const A=setTimeout(async()=>{const C=u.doc.body;let _;i.value="";try{if(C.includes("$")&&!h){const[T]=await Promise.all([Ht(()=>import("./katex.min-BXGvhysH.js"),[]),es()]);if(E)return;h=r.value.ownerDocument.createElement("style"),h.textContent=T.default,r.value.ownerDocument.head.append(h)}/^\s*(?:```|~~~)/m.test(C)&&(_=await(await Ht(async()=>{const{default:T}=await import("./highlight-enCa5hPd.js");return{default:T}},__vite__mapDeps([3,1,2]))).default)}catch{if(E)return;i.value="部分排版资源加载失败，刷新后重试。"}if(!E){try{const T=Q0(C,{posts:u.posts,imageUrl:u.imageUrl,highlighter:_});a.value=Ta.sanitize(T,{USE_PROFILES:{html:!0,mathMl:!0,svg:!0},ALLOWED_URI_REGEXP:/^(?:https?:|mailto:|blob:|#|\/|\.)/i})}catch{a.value="",i.value="暂时无法预览，请检查正文格式。"}Sr(()=>o("ready"))}},k[0]?90:0);w(()=>{E=!0,clearTimeout(A)})}),(y,k)=>(qe(),en(Fu,null,[fe("iframe",{class:"preview-frame",title:"文章排版预览",sandbox:"allow-same-origin",srcdoc:"<!doctype html><html lang='zh-CN'><head><meta name='referrer' content='no-referrer'></head><body></body></html>",onLoad:g},null,32),r.value?(qe(),zr(Or,{key:0,to:r.value},[fe("div",{id:"app",class:Ir({split:e.split}),onClick:f,onAuxclick:f,onLoadCapture:k[0]||(k[0]=w=>o("ready"))},[fe("div",ns,[fe("h1",ts,pn(Mr(Rr)(e.doc)),1)]),fe("div",us,[fe("p",os,[k[1]||(k[1]=fe("span",{class:"vpi-books icon"},null,-1)),fe("span",null,"约 "+pn(d.value)+" 字",1),fe("span",null,pn(d.value<300?"小于 1 分钟":"大约 "+Math.round(d.value/300)+" 分钟"),1)]),s.value.length?(qe(),en("p",rs,[k[2]||(k[2]=fe("span",{class:"vpi-tag icon"},null,-1)),(qe(!0),en(Fu,null,Lr(s.value,w=>(qe(),en("span",{class:"tag",key:w},pn(w),1))),128))])):At("",!0),fe("p",as,[k[3]||(k[3]=fe("span",{class:"vpi-clock icon"},null,-1)),fe("span",null,pn(e.doc.createTime.slice(0,10)),1)])]),i.value?(qe(),en("p",is,pn(i.value),1)):At("",!0),fe("div",cs,[e.doc.body?(qe(),en("div",{key:0,innerHTML:a.value},null,8,ss)):(qe(),en("p",ls,"输入正文后，这里会实时显示排版。"))])],34)],8,["to"])):At("",!0)],64))}},hs=Object.freeze(Object.defineProperty({__proto__:null,default:ds},Symbol.toStringTag,{value:"Module"}));export{hs as A,fs as a,U as i};
