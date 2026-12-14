const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),o=new WeakMap;let s=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=o.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o.set(i,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,i,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new s(o,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,m=g?g.emptyScript:"",f=u.reactiveElementPolyfillSupport,b=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!r(t,e),_={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,e);void 0!==o&&l(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){const{get:o,set:s}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:o,set(e){const n=o?.call(this);s?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,o)=>{if(e)i.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),s=t.litNonce;void 0!==s&&o.setAttribute("nonce",s),o.textContent=e.cssText,i.appendChild(o)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(void 0!==o&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(o):this.setAttribute(o,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,o=i._$Eh.get(t);if(void 0!==o&&this._$Em!==o){const t=i.getPropertyOptions(o),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=o;const n=s.fromAttribute(e,t.type);this[o]=n??this._$Ej?.get(o)??n,this._$Em=null}}requestUpdate(t,e,i,o=!1,s){if(void 0!==t){const n=this.constructor;if(!1===o&&(s=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??y)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:o,wrapped:s},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==s||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===o&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,o=this[e];!0!==t||this._$AL.has(e)||void 0===o||this.C(e,void 0,i,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,f?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,$=t=>t,k=w.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+C,L=`<${E}>`,A=document,T=()=>A.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,P="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,j=/>/g,B=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,D=/"/g,I=/^(?:script|style|textarea|title)$/i,q=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),W=q(1),H=q(2),U=Symbol.for("lit-noChange"),J=Symbol.for("lit-nothing"),V=new WeakMap,Y=A.createTreeWalker(A,129);function G(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,o=[];let s,n=2===e?"<svg>":3===e?"<math>":"",a=O;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===O?"!--"===l[1]?a=R:void 0!==l[1]?a=j:void 0!==l[2]?(I.test(l[2])&&(s=RegExp("</"+l[2],"g")),a=B):void 0!==l[3]&&(a=B):a===B?">"===l[0]?(a=s??O,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?B:'"'===l[3]?D:F):a===D||a===F?a=B:a===R||a===j?a=O:(a=B,s=void 0);const h=a===B&&t[e+1].startsWith("/>")?" ":"";n+=a===O?i+L:c>=0?(o.push(r),i.slice(0,c)+M+i.slice(c)+C+h):i+C+(-2===c?e:h)}return[G(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),o]};class K{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let s=0,n=0;const a=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=K.createElement(l,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=Y.nextNode())&&r.length<a;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(M)){const e=c[n++],i=o.getAttribute(t).split(C),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:s,name:a[2],strings:i,ctor:"."===a[1]?it:"?"===a[1]?ot:"@"===a[1]?st:et}),o.removeAttribute(t)}else t.startsWith(C)&&(r.push({type:6,index:s}),o.removeAttribute(t));if(I.test(o.tagName)){const t=o.textContent.split(C),e=t.length-1;if(e>0){o.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)o.append(t[i],T()),Y.nextNode(),r.push({type:2,index:++s});o.append(t[e],T())}}}else if(8===o.nodeType)if(o.data===E)r.push({type:2,index:s});else{let t=-1;for(;-1!==(t=o.data.indexOf(C,t+1));)r.push({type:7,index:s}),t+=C.length-1}s++}}static createElement(t,e){const i=A.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,o){if(e===U)return e;let s=void 0!==o?i._$Co?.[o]:i._$Cl;const n=z(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),void 0===n?s=void 0:(s=new n(t),s._$AT(t,i,o)),void 0!==o?(i._$Co??=[])[o]=s:i._$Cl=s),void 0!==s&&(e=Z(t,s._$AS(t,e.values),s,o)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,o=(t?.creationScope??A).importNode(e,!0);Y.currentNode=o;let s=Y.nextNode(),n=0,a=0,r=i[0];for(;void 0!==r;){if(n===r.index){let e;2===r.type?e=new tt(s,s.nextSibling,this,t):1===r.type?e=new r.ctor(s,r.name,r.strings,this,t):6===r.type&&(e=new nt(s,this,t)),this._$AV.push(e),r=i[++a]}n!==r?.index&&(s=Y.nextNode(),n++)}return Y.currentNode=A,o}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,o){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),z(t)?t===J||null==t||""===t?(this._$AH!==J&&this._$AR(),this._$AH=J):t!==this._$AH&&t!==U&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==J&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,o="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(e);else{const t=new Q(o,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new K(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const s of t)o===e.length?e.push(i=new tt(this.O(T()),this.O(T()),this,this.options)):i=e[o],i._$AI(s),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=$(t).nextSibling;$(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,o,s){this.type=1,this._$AH=J,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=J}_$AI(t,e=this,i,o){const s=this.strings;let n=!1;if(void 0===s)t=Z(this,t,e,0),n=!z(t)||t!==this._$AH&&t!==U,n&&(this._$AH=t);else{const o=t;let a,r;for(t=s[0],a=0;a<s.length-1;a++)r=Z(this,o[i+a],e,a),r===U&&(r=this._$AH[a]),n||=!z(r)||r!==this._$AH[a],r===J?t=J:t!==J&&(t+=(r??"")+s[a+1]),this._$AH[a]=r}n&&!o&&this.j(t)}j(t){t===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===J?void 0:t}}class ot extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==J)}}class st extends et{constructor(t,e,i,o,s){super(t,e,i,o,s),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??J)===U)return;const i=this._$AH,o=t===J&&i!==J||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==J&&(i===J||o);o&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const at=w.litHtmlPolyfillSupport;at?.(K,tt),(w.litHtmlVersions??=[]).push("3.3.3");const rt=(t,e,i)=>{const o=i?.renderBefore??e;let s=o._$litPart$;if(void 0===s){const t=i?.renderBefore??null;o._$litPart$=s=new tt(e.insertBefore(T(),t),t,void 0,i??{})}return s._$AI(t),s},lt=globalThis;let ct=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=rt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;let ht;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const pt=new Map;function ut(t){if(!t)return null;const e=t.trim().toLowerCase();if(pt.has(e))return pt.get(e);let i=null;const o=/^#([0-9a-f]{3,8})$/.exec(e);if(o){let t=o[1];t.length<=4&&(t=[...t].map(t=>t+t).join(""));const e=e=>parseInt(t.slice(e,e+2),16);i=[e(0),e(2),e(4),t.length>=8?e(6)/255:1]}else if(!e.includes("var(")){const t=/^rgba?\(([^)]+)\)$/.exec(e);if(t){const e=t[1].split(/[\s,/]+/).filter(Boolean).map(t=>t.endsWith("%")?parseFloat(t)/100*255:parseFloat(t)),o=t[1].split(/[\s,/]+/).filter(Boolean)[3];i=[e[0],e[1],e[2],void 0===o?1:o.endsWith("%")?parseFloat(o)/100:parseFloat(o)]}else if("undefined"!=typeof document&&(void 0===ht&&(ht=document.createElement("canvas").getContext("2d")),ht)){ht.fillStyle="#010203",ht.fillStyle=e;const t=String(ht.fillStyle);"#010203"===t&&"#010203"!==e||(i=t.startsWith("#")?ut(t):ut(t.replace(/\s+/g,"")))}}return pt.set(e,i),i}function gt(t){const e=t=>{const e=t/255;return e<=.03928?e/12.92:((e+.055)/1.055)**2.4};return.2126*e(t[0])+.7152*e(t[1])+.0722*e(t[2])}const mt=new Map,ft=new Map;const bt=new Map,vt=new Map;function yt(t,e){const i=bt.get(t);if("loading"===i)return void vt.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;bt.set(t,"loading"),vt.set(t,new Set([e]));const o=e=>{bt.set(t,e);const i=vt.get(t);vt.delete(t),i?.forEach(t=>t())},s=new Image;s.crossOrigin="anonymous",s.onload=()=>{try{const t=48,e=document.createElement("canvas");e.width=t,e.height=t;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(s,0,0,t,t),o(function(t){const e=new Map;for(let i=0;i<t.length;i+=4){if(t[i+3]<128)continue;const o=t[i],s=t[i+1],n=t[i+2],a=Math.max(o,s,n),r=Math.min(o,s,n),l=(a+r)/510,c=(.15+(a===r?0:(a-r)/(255-Math.abs(a+r-255))))*(l<.08||l>.94?.2:1),d=o>>5<<6|s>>5<<3|n>>5,h=e.get(d)??{n:0,r:0,g:0,b:0,w:0};h.n++,h.r+=o,h.g+=s,h.b+=n,h.w+=c,e.set(d,h)}let i;for(const t of e.values())(!i||t.w>i.w)&&(i=t);if(!i)return null;const o=t=>Math.round(t/i.n).toString(16).padStart(2,"0");return`#${o(i.r)}${o(i.g)}${o(i.b)}`}(i.getImageData(0,0,t,t).data))}catch{o(null)}},s.onerror=()=>o(null),s.src=t}const _t={angle:120,altitude:30},xt={linear:["Linear",[0,1]],cone:["Cone",[0,1,0]],cone_inverted:["Cone, inverted",[1,0,1]],gaussian:["Gaussian",[0,.02,.1,.3,.6,.85,.97,1]],half_round:["Half round",[0,.44,.6,.71,.8,.87,.92,.96,.99,1]],ring:["Ring",[0,1,0,1]],ring_double:["Ring, double",[0,1,0,1,0,1]],rolling_slope:["Rolling slope",[0,.35,.25,.6,1]],sawtooth:["Sawtooth",[0,1,0,1,0,1,0,1]],cove_deep:["Cove, deep",[0,.05,.15,.35,1]],cove_shallow:["Cove, shallow",[0,.3,.55,.8,1]]},wt=(t,e,i)=>({key:t,label:e,kind:"color",default:i}),$t=(t,e,i,o,s)=>({key:t,label:e,kind:"px",default:i,min:o,max:s,step:1}),kt=(t=1)=>({key:"opacity",label:"Opacity",kind:"opacity",default:t,min:0,max:1,step:.01}),St=(t,e,i,o=200)=>({key:t,label:e,kind:"percent",default:i,min:0,max:o,step:1}),Mt=(t,e="Angle")=>({key:"angle",label:e,kind:"angle",default:t,min:0,max:360,step:1,light:!0}),Ct=(t="contour",e="Contour")=>({key:t,label:e,kind:"contour",default:"linear"}),Et={key:"noise",label:"Noise",kind:"percent",default:0,min:0,max:100,step:1},Lt=(t,e,i,o,s)=>({key:t,label:e,kind:"select",default:i,options:o,show:s}),At=t=>void 0===t.x&&void 0===t.y&&void 0===t.blur&&void 0===t.css,Tt=t=>!!t.style,zt=(t="color")=>Lt("fill","Fill with",t,[["color","Colour"],["gradient","Gradient"]]),Nt=t=>e=>(e.fill??"color")===t,Pt=[["softer","Softer"],["precise","Precise"]],Ot={drop_shadow:{label:"Drop shadow",params:[wt("color","Colour","#000000"),kt(.5),Mt(90),$t("distance","Distance",5,0,100),St("spread","Spread",0,100),$t("size","Size",7,0,100),Ct(),Et]},inner_shadow:{label:"Inner shadow",params:[wt("color","Colour","#000000"),kt(.6),Mt(90),$t("distance","Distance",3,0,60),St("choke","Choke",0,100),$t("size","Size",5,0,60),Ct(),Et]},outer_glow:{label:"Outer glow",params:[zt(),{...wt("color","Colour","#fffbbe"),show:Nt("color")},{key:"gradient",label:"Gradient",kind:"gradient",default:"",show:Nt("gradient")},kt(.75),Lt("technique","Technique","softer",Pt),St("spread","Spread",0,100),$t("size","Size",10,0,100),Ct(),St("range","Range",50,100),Et]},inner_glow:{label:"Inner glow",params:[zt(),{...wt("color","Colour","#fffbbe"),show:Nt("color")},{key:"gradient",label:"Gradient",kind:"gradient",default:"",show:Nt("gradient")},kt(.75),Lt("technique","Technique","softer",Pt),Lt("source","Source","edge",[["edge","Edge"],["center","Centre"]]),St("choke","Choke",0,100),$t("size","Size",6,0,60),Ct(),St("range","Range",50,100),Et]},stroke:{label:"Stroke",params:[$t("size","Size",2,1,40),Lt("position","Position","outside",[["outside","Outside"],["inside","Inside"],["center","Centre"]]),zt(),{...wt("color","Colour","#ffffff"),show:Nt("color")},{key:"gradient",label:"Gradient",kind:"gradient",default:"",show:Nt("gradient")},kt(1)]},color_overlay:{label:"Colour overlay",params:[wt("color","Colour","#ffd600"),kt(1)]},dominant_color:{label:"Dominant colour fill",params:[wt("fallback","Colour until it's known","#444444"),kt(1)]},gradient_overlay:{label:"Gradient overlay",params:[kt(1),Lt("shape","Style","",[["","As the gradient (linear, radial, angle)"],["reflected","Reflected"],["diamond","Diamond"]]),{key:"reverse",label:"Reverse",kind:"bool",default:!1},St("scale","Scale",100,150)]},pattern_overlay:{label:"Pattern overlay",params:[{key:"url",label:"Pattern picture",kind:"url",default:""},$t("tile","Pattern size",64,4,512),kt(1)]},satin:{label:"Satin",params:[wt("color","Colour","#000000"),kt(.5),Mt(19,"Angle"),$t("distance","Distance",11,0,100),$t("size","Size",14,0,100),{...Ct(),default:"gaussian"},{key:"invert",label:"Invert",kind:"bool",default:!0}]},bevel_emboss:{label:"Bevel and emboss",params:[Lt("style","Style","inner",[["inner","Inner bevel"],["outer","Outer bevel"],["emboss","Emboss"],["pillow","Pillow emboss"],["stroke","Stroke emboss"]]),{...Lt("technique","Technique","smooth",[["smooth","Smooth"],["chisel_hard","Chisel hard"],["chisel_soft","Chisel soft"]]),show:Tt},{key:"depth",label:"Depth",kind:"percent",default:100,min:1,max:1e3,step:1,show:Tt},{...Lt("direction","Direction","up",[["up","Up"],["down","Down"]]),show:Tt},{...$t("size","Size",5,0,60)},{...$t("soften","Soften",0,0,16),show:Tt},{...Mt(120),show:Tt},{key:"altitude",label:"Altitude",kind:"angle",default:30,min:0,max:90,step:1,light:!0},{...Ct("gloss","Gloss contour"),show:Tt},{...Ct("contour","Contour"),show:Tt},{...St("range","Contour range",50,100),show:t=>Tt(t)&&"linear"!==(t.contour??"linear")},{key:"highlight_mode",label:"Highlight mode",kind:"blend",default:"screen",show:Tt},wt("highlight","Highlight","#ffffff"),{key:"highlight_opacity",label:"Highlight opacity",kind:"opacity",default:.5,min:0,max:1,step:.01,show:Tt},{key:"shadow_mode",label:"Shadow mode",kind:"blend",default:"multiply",show:Tt},{...wt("shadow","Shadow","#000000"),show:Tt},{key:"shadow_opacity",label:"Shadow opacity",kind:"opacity",default:.5,min:0,max:1,step:.01,show:Tt},{key:"texture",label:"Texture picture (optional)",kind:"url",default:"",show:Tt},{...St("texture_scale","Texture scale",100,400),show:t=>Tt(t)&&!!t.texture},{...St("texture_depth","Texture depth",100,1e3),show:t=>Tt(t)&&!!t.texture},{...kt(.8),show:t=>!Tt(t)}]},blur:{label:"Blur",params:[$t("amount","Amount",3,0,40)]},backdrop_blur:{label:"Backdrop blur",params:[$t("amount","Amount",8,0,40)]},brightness:{label:"Brightness",params:[St("amount","Amount",120,300)]},contrast:{label:"Contrast",params:[St("amount","Amount",130,300)]},saturation:{label:"Saturation",params:[St("amount","Amount",150,300)]},hue_rotate:{label:"Hue rotate",params:[{key:"amount",label:"Degrees",kind:"angle",default:90,min:0,max:360,step:1}]},grayscale:{label:"Greyscale",params:[St("amount","Amount",100,100)]},invert:{label:"Invert",params:[St("amount","Amount",100,100)]},sepia:{label:"Sepia",params:[St("amount","Amount",100,100)]}},Rt=new Set(["drop_shadow","inner_shadow","satin","bevel_emboss"]);function jt(t){if(("drop_shadow"===t.type||"inner_shadow"===t.type)&&!At(t)&&void 0===t.css){const e=Yt(t.x??0),i=Yt(t.y??("drop_shadow"===t.type?4:2)),o={...t,opacity:t.opacity??1,color:t.color??("drop_shadow"===t.type?"rgba(0,0,0,0.5)":"rgba(0,0,0,0.6)"),angle:Math.round((180*Math.atan2(i,-e)/Math.PI+360)%360),distance:Math.round(10*Math.hypot(e,i))/10,size:Yt(t.blur??("drop_shadow"===t.type?10:4))};return delete o.x,delete o.y,delete o.blur,o}return t}function Bt(t){const e={type:t};for(const i of Ot[t].params)"gradient"!==i.kind&&"url"!==i.kind&&""!==i.default&&(e[i.key]=i.default);return"gradient_overlay"===t&&(e.gradient={type:"linear",angle:90,colors:["#ff6a00","#ee0979"]}),"outer_glow"!==t&&"inner_glow"!==t&&"stroke"!==t||(e.gradient={type:"linear",angle:90,colors:["#fffbbe","#ffb000"]}),Rt.has(t)&&(e.global_light=!0),"bevel_emboss"===t&&delete e.opacity,e}function Ft(t){const e=t.gradient;return e&&Array.isArray(e.colors)?e:{type:"linear",angle:Number(t.angle??90),colors:[String(t.from??"#ff6a00"),String(t.to??"#ee0979")]}}function Dt(t,e){if(!("drop_shadow"!==t.type&&"inner_shadow"!==t.type||At(t)||void 0!==t[e]&&null!==t[e])){if("opacity"===e)return 1;if("color"===e)return"drop_shadow"===t.type?"rgba(0,0,0,0.5)":"rgba(0,0,0,0.6)"}const i=Ot[t.type]?.params.find(t=>t.key===e),o=t[e],s=null==o||""===o?i?.default??0:o;return"boolean"==typeof s?s?"true":"":s}const It=(t,e)=>{const i=t[e]??Ot[t.type]?.params.find(t=>t.key===e)?.default;return!0===i||"true"===i},qt=new Set(["inner_shadow","inner_glow","color_overlay","dominant_color","gradient_overlay","pattern_overlay","satin","bevel_emboss"]),Wt=new Set(["drop_shadow","outer_glow","stroke"]);function Ht(t,e){return e&&!1!==t.enabled&&Wt.has(t.type)&&!!t.blend&&"normal"!==t.blend}function Ut(t,e){return e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}const Jt=["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"];function Vt(t,e){return e&&"normal"!==e?H`<feBlend in=${t} in2="SourceGraphic" mode=${String(e)} result="bl" /><feComposite in="bl" in2="SourceAlpha" operator="in" />`:H`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in=${t} /></feMerge>`}const Yt=t=>"number"==typeof t?t:parseFloat(String(t))||0,Gt=new Set(["inner_shadow","inner_glow","stroke","color_overlay","dominant_color","gradient_overlay","pattern_overlay","satin","bevel_emboss"]);function Xt(t){if(void 0!==t.css)return!0;const e=e=>Yt(Dt(t,e));return!(e("noise")>0||e("spread")>0||"linear"!==String(Dt(t,"contour")))&&("outer_glow"!==t.type||"color"===(t.fill??"color")&&"softer"===String(Dt(t,"technique")))}const Kt=t=>Gt.has(t.type)||("drop_shadow"===t.type||"outer_glow"===t.type)&&!Xt(t);function Zt(t){if(void 0===t.distance&&(void 0!==t.x||void 0!==t.y))return[Yt(t.x??0),Yt(t.y??("drop_shadow"===t.type?4:2))];const e=Yt(Dt(t,"distance")),i=Yt(Dt(t,"angle"))*Math.PI/180;return[Math.round(-Math.cos(i)*e*100)/100,Math.round(Math.sin(i)*e*100)/100]}const Qt=t=>void 0===t.size&&void 0!==t.blur?Yt(t.blur):Yt(Dt(t,"size"));const te=t=>t.replace(/'/g,"").replace(/[<>&]/g,"");function ee(t,e,i){let o=0;for(;o<e.length-1&&e[o+1]<i;)o++;if(i<=e[0])return t[0];if(i>=e[e.length-1])return t[t.length-1];const s=ut(t[o]),n=ut(t[o+1]);if(!s||!n)return t[o];const a=(i-e[o])/(e[o+1]-e[o]||1),r=s.map((t,e)=>t+(n[e]-t)*a);return`rgba(${Math.round(r[0])},${Math.round(r[1])},${Math.round(r[2])},${r[3].toFixed(3)})`}function ie(t,e,i,o={}){e=Math.max(1,e),i=Math.max(1,i);let s=t.colors.length?t.colors:["#000","#fff"];const n=s.length;let a=s.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:n>1?i/(n-1)*100:0);o.reverse&&(s=[...s].reverse(),a=a.map(t=>100-t).reverse());const r=Math.max(.05,(o.scale??100)/100);1!==r&&(a=a.map(e=>"diamond"===o.shape||"radial"===t.type?e*r:50+(e-50)*r));const l=s.map((t,e)=>`<stop offset='${a[e]/100}' stop-color='${te(t)}'/>`).join("");let c;if("reflected"===o.shape){const o=Number(t.angle??180)*Math.PI/180,n=Math.abs(e*Math.sin(o))+Math.abs(i*Math.cos(o)),r=Math.sin(o)*n/2,l=-Math.cos(o)*n/2,d=s.map((t,e)=>`<stop offset='${(50+a[e]/2)/100}' stop-color='${te(t)}'/>`),h=s.map((t,e)=>`<stop offset='${(50-a[e]/2)/100}' stop-color='${te(t)}'/>`).reverse();c=`<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${e/2-r}' y1='${i/2-l}' x2='${e/2+r}' y2='${i/2+l}'>${h.join("")}${d.join("")}</linearGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`}else if("diamond"===o.shape){const t=[],o=(e+i)/2;for(let n=64;n>=0;n--){const r=n/64,l=r*o;t.push(`<path d='M${e/2},${i/2-l}L${e/2+l},${i/2}L${e/2},${i/2+l}L${e/2-l},${i/2}Z' fill='${te(ee(s,a,100*r))}'/>`)}c=t.join("")}else if("radial"===t.type)c=`<defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='${e/2}' cy='${i/2}' r='${Math.hypot(e,i)/2}'>${l}</radialGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`;else if("conic"===t.type){const o=Math.hypot(e,i),n=e/2,r=i/2,l=Number(t.angle??0),d=[];for(let t=0;t<360;t++){const e=t=>{const e=(l+t-90)*Math.PI/180;return`${(n+o*Math.cos(e)).toFixed(2)},${(r+o*Math.sin(e)).toFixed(2)}`};d.push(`<path d='M${n},${r}L${e(t)}L${e(t+1.5)}Z' fill='${te(ee(s,a,t/360*100+100/720))}'/>`)}c=d.join("")}else{const o=Number(t.angle??180)*Math.PI/180,s=Math.abs(e*Math.sin(o))+Math.abs(i*Math.cos(o)),n=Math.sin(o)*s/2,a=-Math.cos(o)*s/2;c=`<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${e/2-n}' y1='${i/2-a}' x2='${e/2+n}' y2='${i/2+a}'>${l}</linearGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`}return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}' preserveAspectRatio='none'>${c}</svg>`)}`}function oe(t,e,i,o="contour",s=!1){return((t,e="contour")=>"linear"===String(Dt(t,e))&&50===Yt(Dt(t,"range")||50))(e,o)&&!s?H`<feComponentTransfer in=${t} result=${i}><feFuncA type="identity" /></feComponentTransfer>`:H`<feComponentTransfer in=${t} result=${i}><feFuncA type="table" tableValues=${function(t,e=50,i=!1){const o=(xt[String(t)]??xt.linear)[1],s=t=>{const e=Math.max(0,Math.min(1,t))*(o.length-1),i=Math.min(o.length-2,Math.floor(e));return o[i]+(o[i+1]-o[i])*(e-i)},n=Math.max(1,e)/50,a=[];for(let t=0;t<=32;t++){const e=s(t/32/n);a.push((i?1-e:e).toFixed(3))}return a.join(" ")}(Dt(e,o),Yt(Dt(e,"range")||50),s)} /></feComponentTransfer>`}function se(t,e,i){if(e<=0)return H`<feComponentTransfer in=${t} result=${i}><feFuncA type="identity" /></feComponentTransfer>`;const o=Math.min(1,e/100);return H`<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result=${i+"t"} />
    <feColorMatrix in=${i+"t"} type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -0.3" result=${i+"n"} />
    <feComposite in=${t} in2=${i+"n"} operator="arithmetic" k1=${o} k2=${1-o} k3="0" k4="0" result=${i} />`}function ne(t,e,i,o="color"){const s=Yt(Dt(e,"opacity"));if("gradient"===(e.fill??"color")&&e.gradient){const o=e.gradient,n=o.colors.length?o.colors:["#fff","#000"],a=n.map((t,e)=>"number"==typeof o.stops?.[e]?o.stops[e]:n.length>1?e/(n.length-1)*100:0),r=Array.from({length:17},(t,e)=>ut(ee(n,a,100-e/16*100))??[0,0,0,1]),l=t=>r.map(e=>(e[t]/255).toFixed(3)).join(" ");return H`<feColorMatrix in=${t} type="matrix" values="0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 0" result=${i+"i"} />
      <feComponentTransfer in=${i+"i"} result=${i}>
        <feFuncR type="table" tableValues=${l(0)} /><feFuncG type="table" tableValues=${l(1)} /><feFuncB type="table" tableValues=${l(2)} />
        <feFuncA type="linear" slope=${s} />
      </feComponentTransfer>`}return H`<feFlood flood-color=${String(Dt(e,o))} flood-opacity=${s} result=${i+"c"} />
    <feComposite in=${i+"c"} in2=${t} operator="in" result=${i} />`}const ae=(t,e,i=50)=>H`<filter id=${t} x=${`-${i}%`} y=${`-${i}%`} width=${100+2*i+"%"} height=${100+2*i+"%"} color-interpolation-filters="sRGB">${e}</filter>`;function re(t){const[e,i]=Zt(t),o=Qt(t),s=Math.min(100,Yt(Dt(t,"spread")))/100;return H`${s>0?H`<feMorphology in="SourceAlpha" operator="dilate" radius=${o*s/2} result="sp" />`:H`<feComponentTransfer in="SourceAlpha" result="sp"><feFuncA type="identity" /></feComponentTransfer>`}
    <feGaussianBlur in="sp" stdDeviation=${o*(1-s)/2} result="b" />
    <feOffset in="b" dx=${e} dy=${i} result="o" />
    ${oe("o",t,"oc")}
    ${se("oc",Yt(Dt(t,"noise")),"on")}
    ${ne("on",t,"sh")}`}function le(t){const e=Yt(Dt(t,"size")),i=Math.min(100,Yt(Dt(t,"spread")))/100,o="precise"===Dt(t,"technique");return H`${o||i>0?H`<feMorphology in="SourceAlpha" operator="dilate" radius=${o?e*Math.max(i,.5):e*i/2} result="sp" />`:H`<feComponentTransfer in="SourceAlpha" result="sp"><feFuncA type="identity" /></feComponentTransfer>`}
    <feGaussianBlur in="sp" stdDeviation=${o?Math.max(.5,e*(1-Math.max(i,.5))/2):e*(1-i)/2} result="b" />
    ${oe("b",t,"bc")}
    ${se("bc",Yt(Dt(t,"noise")),"bn")}
    ${ne("bn",t,"sh")}`}function ce(t,e){const i=Yt(Dt(t,"size")),o=String(Dt(t,"position")),s="inside"===o?H`<feMorphology in="SourceAlpha" operator="erode" radius=${i} result="er" /><feComposite in="SourceAlpha" in2="er" operator="out" result="ring" />`:"center"===o?H`<feMorphology in="SourceAlpha" operator="dilate" radius=${i/2} result="di" /><feMorphology in="SourceAlpha" operator="erode" radius=${i/2} result="er" />
            <feComposite in="di" in2="er" operator="out" result="ring" />`:H`<feMorphology in="SourceAlpha" operator="dilate" radius=${i} result="di" /><feComposite in="di" in2="SourceAlpha" operator="out" result="ring" />`,n="gradient"===(t.fill??"color")&&t.gradient;return H`${s}
    ${n?H`<feImage href=${ie(t.gradient,e?.width||100,e?.height||100)} x="0" y="0" width=${e?.width||100} height=${e?.height||100} preserveAspectRatio="none" result="gi" />
          <feComponentTransfer in="gi" result="gio"><feFuncA type="linear" slope=${Yt(Dt(t,"opacity"))} /></feComponentTransfer>
          <feComposite in="gio" in2="ring" operator="in" result="sh" />`:ne("ring",t,"sh")}`}function de(t,e,i){switch(t.type){case"drop_shadow":return ae(e,re(t));case"outer_glow":return ae(e,le(t));case"stroke":return ae(e,H`${ce({...t,position:"inside"===Dt(t,"position")?"outside":Dt(t,"position")},i)}<feComposite in="sh" in2="SourceAlpha" operator="out" />`);default:return}}function he(t,e,i){const o=e=>Yt(Dt(t,e)),s=e=>String(Dt(t,e));switch(t.type){case"drop_shadow":if(Xt(t))return;return ae(e,H`${re(t)}<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`);case"outer_glow":if(Xt(t))return;return ae(e,H`${le(t)}<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`);case"inner_shadow":{const[i,s]=Zt(t),n=Qt(t),a=Math.min(100,o("choke"))/100;return ae(e,H`
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        ${a>0?H`<feMorphology in="inv" operator="dilate" radius=${n*a/2} result="ch" />`:H`<feComponentTransfer in="inv" result="ch"><feFuncA type="identity" /></feComponentTransfer>`}
        <feOffset in="ch" dx=${i} dy=${s} result="off" />
        <feGaussianBlur in="off" stdDeviation=${n*(1-a)/2} result="b" />
        ${oe("b",t,"bc")}
        ${se("bc",o("noise"),"bn")}
        ${ne("bn",t,"sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Vt("inner",t.blend)}`,20)}case"inner_glow":{const i=o("size"),s=Math.min(100,o("choke"))/100,n="precise"===Dt(t,"technique"),a="center"===Dt(t,"source");return ae(e,H`
        ${a?H`<feMorphology in="SourceAlpha" operator="erode" radius=${i/2} result="ch" />`:H`<feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
              ${s>0||n?H`<feMorphology in="inv" operator="dilate" radius=${n?i*Math.max(s,.5):i*s/2} result="ch" />`:H`<feComponentTransfer in="inv" result="ch"><feFuncA type="identity" /></feComponentTransfer>`}`}
        <feGaussianBlur in="ch" stdDeviation=${n?Math.max(.5,i*(1-Math.max(s,.5))/2):i*(1-s)/2} result="b" />
        ${oe("b",t,"bc")}
        ${se("bc",o("noise"),"bn")}
        ${ne("bn",t,"sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Vt("inner",t.blend)}`,20)}case"stroke":{const o=String(Dt(t,"position"));return ae(e,H`${ce(t,i)}
        ${"outside"===o?H`<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`:t.blend&&"normal"!==t.blend?H`<feBlend in="sh" in2="SourceGraphic" mode=${String(t.blend)} result="bl" /><feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="bl" /></feMerge>`:H`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sh" /></feMerge>`}`,20)}case"dominant_color":case"color_overlay":return H`<filter id=${e} color-interpolation-filters="sRGB">
        <feFlood flood-color=${s("dominant_color"===t.type?"fallback":"color")} flood-opacity=${o("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        ${Vt("o",t.blend)}
      </filter>`;case"gradient_overlay":return H`<filter id=${e} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${ie(Ft(t),i?.width||100,i?.height||100,{shape:String(t.shape??""),reverse:!!t.reverse,scale:void 0===t.scale?100:o("scale")})} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${o("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        ${Vt("o",t.blend)}
      </filter>`;case"pattern_overlay":{const i=String(t.url??"");if(!i)return H`<filter id=${e}><feMerge><feMergeNode in="SourceGraphic" /></feMerge></filter>`;const s=Math.max(4,o("tile"));return H`<filter id=${e} x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href=${i} x="0" y="0" width=${s} height=${s} preserveAspectRatio="xMidYMid slice" result="p0" />
        <feTile in="p0" result="p1" />
        <feComponentTransfer in="p1" result="p2"><feFuncA type="linear" slope=${o("opacity")} /></feComponentTransfer>
        <feComposite in="p2" in2="SourceAlpha" operator="in" result="o" />
        ${Vt("o",t.blend)}
      </filter>`}case"satin":{const i=o("angle")*Math.PI/180,s=o("distance")/2,n=Math.cos(i)*s,a=-Math.sin(i)*s;return ae(e,H`
        <feOffset in="SourceAlpha" dx=${n} dy=${a} result="a1" />
        <feOffset in="SourceAlpha" dx=${-n} dy=${-a} result="a2" />
        <feComposite in="a1" in2="a2" operator="arithmetic" k2="1" k3="-1" result="d1" />
        <feComposite in="a2" in2="a1" operator="arithmetic" k2="1" k3="-1" result="d2" />
        <feComposite in="d1" in2="d2" operator="arithmetic" k2="1" k3="1" result="dd" />
        <feGaussianBlur in="dd" stdDeviation=${o("size")/2} result="b" />
        ${oe("b",t,"bc","contour",It(t,"invert"))}
        ${ne("bc",t,"sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Vt("inner",t.blend??"multiply")}`,10)}case"bevel_emboss":return t.style?ae(e,function(t){const e=e=>Yt(Dt(t,e)),i=String(Dt(t,"style")),o=String(Dt(t,"technique")),s=Math.max(.5,e("size")),n=Math.max(1,Math.min(89,e("altitude"))),a=Math.sin(n*Math.PI/180),r="inner"===i,l="outer"===i,c=r||l?s:s/2;let d;if("smooth"===o)d=H`<feGaussianBlur in="SourceAlpha" stdDeviation=${c/2} result="h0" />`;else{const t=8,e=[];for(let i=0;i<t;i++){const o=c*(i+.5)/t;e.push(H`<feMorphology in="SourceAlpha" operator=${l?"dilate":r?"erode":i%2?"dilate":"erode"} radius=${o} result=${`m${i}`} />`)}d=H`${e}
      <feComposite in="m0" in2="m1" operator="arithmetic" k2="0.5" k3="0.5" result="a0" />
      <feComposite in="m2" in2="m3" operator="arithmetic" k2="0.5" k3="0.5" result="a1" />
      <feComposite in="m4" in2="m5" operator="arithmetic" k2="0.5" k3="0.5" result="a2" />
      <feComposite in="m6" in2="m7" operator="arithmetic" k2="0.5" k3="0.5" result="a3" />
      <feComposite in="a0" in2="a1" operator="arithmetic" k2="0.5" k3="0.5" result="b0" />
      <feComposite in="a2" in2="a3" operator="arithmetic" k2="0.5" k3="0.5" result="b1" />
      <feComposite in="b0" in2="b1" operator="arithmetic" k2="0.5" k3="0.5" result="b2" />
      <feComposite in="b2" in2="SourceAlpha" operator="arithmetic" k2="0.9" k3="0.1" result="hc" />
      <feGaussianBlur in="hc" stdDeviation=${"chisel_hard"===o?Math.max(.6,c/16):Math.max(1.2,c/6)} result="h0" />`}const h="pillow"===i,p="down"===Dt(t,"direction"),u=String(t.texture??""),g=Math.max(4,64*(e("texture_scale")||100)/100),m=r?H`<feComponentTransfer in="SourceAlpha" result="rg"><feFuncA type="identity" /></feComponentTransfer>`:H`<feMorphology in="SourceAlpha" operator="dilate" radius=${s} result="rg" />`;return H`${d}
    ${oe("h0",t,"h1")}
    ${h?H`<feComponentTransfer in="h1" result="h2"><feFuncA type="table" tableValues="1 0 1" /></feComponentTransfer>`:H`<feComponentTransfer in="h1" result="h2"><feFuncA type="identity" /></feComponentTransfer>`}
    ${u?H`<feImage href=${u} x="0" y="0" width=${g} height=${g} preserveAspectRatio="none" result="tx0" /><feTile in="tx0" result="tx1" />
          <feColorMatrix in="tx1" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.3 0.59 0.11 0 0" result="tx2" />
          <feComposite in="h2" in2="tx2" operator="arithmetic" k2="1" k3=${(e("texture_depth")||100)/1e3} k4=${-(e("texture_depth")||100)/2e3} result="h3" />`:H`<feComponentTransfer in="h2" result="h3"><feFuncA type="identity" /></feComponentTransfer>`}
    ${p?H`<feComponentTransfer in="h3" result="hh"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>`:H`<feComponentTransfer in="h3" result="hh"><feFuncA type="identity" /></feComponentTransfer>`}
    <feDiffuseLighting in="hh" surfaceScale=${s*(e("depth")||100)/100} diffuseConstant="1" lighting-color="#ffffff" result="lit">
      <feDistantLight azimuth=${-e("angle")} elevation=${n} />
    </feDiffuseLighting>
    <feColorMatrix in="lit" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="la" />
    <feComponentTransfer in="la" result="hm0"><feFuncA type="linear" slope=${2.2/(1-a+.001)} intercept=${-2.2*a/(1-a+.001)} /></feComponentTransfer>
    <feComponentTransfer in="la" result="sm0"><feFuncA type="linear" slope=${-1/a} intercept="1" /></feComponentTransfer>
    ${oe("hm0",t,"hm1","gloss")}
    ${oe("sm0",t,"sm1","gloss")}
    <feGaussianBlur in="hm1" stdDeviation=${e("soften")/2} result="hm2" />
    <feGaussianBlur in="sm1" stdDeviation=${e("soften")/2} result="sm2" />
    ${m}
    ${"stroke"===i?H`<feComposite in="rg" in2="SourceAlpha" operator="out" result="rg2" />`:H`<feComponentTransfer in="rg" result="rg2"><feFuncA type="identity" /></feComponentTransfer>`}
    <feComposite in="hm2" in2="rg2" operator="in" result="hm" />
    <feComposite in="sm2" in2="rg2" operator="in" result="sm" />
    <feFlood flood-color=${String(Dt(t,"highlight"))} flood-opacity=${e("highlight_opacity")} result="hc0" />
    <feComposite in="hc0" in2="hm" operator="in" result="hi" />
    <feFlood flood-color=${String(Dt(t,"shadow"))} flood-opacity=${e("shadow_opacity")} result="sc0" />
    <feComposite in="sc0" in2="sm" operator="in" result="lo" />
    <feBlend in="lo" in2="SourceGraphic" mode=${String(Dt(t,"shadow_mode"))} result="b1" />
    <feBlend in="hi" in2="b1" mode=${String(Dt(t,"highlight_mode"))} result="b2" />
    ${r?H`<feComposite in="b2" in2="SourceAlpha" operator="in" />`:H`<feMerge result="all"><feMergeNode in="SourceGraphic" /><feMergeNode in="rg2" /></feMerge>
          <feComposite in="b2" in2="all" operator="in" />`}
    ${J}`}(t),20):H`<filter id=${e} color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation=${o("size")} result="b" />
          <feSpecularLighting in="b" surfaceScale=${Yt(t.depth??3)} specularConstant="1" specularExponent="18" lighting-color=${s("highlight")} result="spec">
            <feDistantLight azimuth=${o("angle")} elevation=${o("altitude")} />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
          <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${Yt(t.opacity??.8)} /></feComponentTransfer>
          ${t.blend&&"normal"!==t.blend?Vt("sio",t.blend):H`<feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />`}
        </filter>`;default:return}}function pe(t){if(Array.isArray(t.effects))return t.effects;const e=[];t.tint&&e.push({type:"color_overlay",color:t.tint,opacity:1}),void 0!==t.blur&&0!==Yt(t.blur)&&e.push({type:"blur",amount:Yt(t.blur)});const i=t.shadow;return i&&"none"!==i&&("string"==typeof i?e.push({type:"drop_shadow",css:i}):e.push({type:"drop_shadow",x:Yt(i.x??0),y:Yt(i.y??4),blur:Yt(i.blur??8),color:i.color??"rgba(0,0,0,0.4)"})),void 0!==t.backdrop_blur&&0!==Yt(t.backdrop_blur)&&e.push({type:"backdrop_blur",amount:Yt(t.backdrop_blur)}),e}const ue=["sun","mon","tue","wed","thu","fri","sat"];function ge(t){const e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());if(e)return 60*Number(e[1])+Number(e[2])+(e[3]?Number(e[3])/60:0)}const me=t=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(t).matches;function fe(t){return null==t?[]:(Array.isArray(t)?t:[t]).map(t=>String(t))}function be(t,e){if(null==e||""===e)return;if("number"==typeof e)return e;const i=Number(e);if(!Number.isNaN(i))return i;const o=t.states[e]?.state,s=Number(o);return void 0===o||Number.isNaN(s)?void 0:s}function ve(t){return fe(t).flatMap(t=>t.split(",")).map(t=>t.trim()).filter(Boolean)}function ye(t,e,i){const o=t.states[e],s=t.states[i];if(!o)return!1;if("zone.home"===i&&"home"===o.state)return!0;if(s&&o.state===s.attributes?.friendly_name)return!0;if(o.state===i.replace(/^zone\./,""))return!0;const n=Number(o.attributes?.latitude),a=Number(o.attributes?.longitude),r=Number(s?.attributes?.latitude),l=Number(s?.attributes?.longitude),c=Number(s?.attributes?.radius??100);if(![n,a,r,l].every(Number.isFinite))return!1;const d=Math.PI/180,h=Math.sin((r-n)*d/2)**2+Math.cos(n*d)*Math.cos(r*d)*Math.sin((l-a)*d/2)**2;return 12742e3*Math.asin(Math.sqrt(h))<=c+Number(o.attributes?.gps_accuracy??0)}function _e(t){if(null==t||""===t)return 0;if("number"==typeof t)return 1e3*t;if("object"==typeof t){const e=t;return 1e3*(60*(60*(e.hours??0)+(e.minutes??0))+(e.seconds??0))}const e=/^(-)?(\d+):(\d{2})(?::(\d{2}))?$/.exec(String(t).trim());return e?(e[1]?-1:1)*(60*(60*Number(e[2])+Number(e[3]))+Number(e[4]??0))*1e3:1e3*Number(t)||0}function xe(t,e,i){const o=t.states["sun.sun"],s=Date.parse(String(o?.attributes?.["sunrise"===e?"next_rising":"next_setting"]??""));if(Number.isNaN(s))return;return new Date(s).toDateString()===i.toDateString()?s:s-864e5}const we=new Map,$e="layer-card-template";function ke(t,e){const i=String(t.value_template??"");if(!i)return!1;if(!we.has(i)){we.set(i,void 0);const t=e.connection;t?.subscribeMessage?.(t=>{if(!t||!("result"in t))return;const e=function(t){if("boolean"==typeof t)return t;if("number"==typeof t)return 0!==t;const e=String(t??"").trim().toLowerCase();if(["true","yes","on","enable"].includes(e))return!0;const i=Number(e);return""!==e&&!Number.isNaN(i)&&0!==i}(t.result);we.get(i)!==e&&(we.set(i,e),"undefined"!=typeof window&&window.dispatchEvent(new Event($e)))},{type:"render_template",template:i})?.catch(()=>{})}return!0===we.get(i)}function Se(t,e){const i=function(t,e){const i="string"==typeof t.entity_id?t.entity_id:void 0;if(i&&e.states[i])return i;const o=e.entities??{},s=Object.values(o),n=i?s.find(t=>t.id===i):void 0;if(n)return n.entity_id;const a=t.domain?`${t.domain}.`:"",r=s.filter(e=>e.device_id&&e.device_id===t.device_id&&e.entity_id.startsWith(a));return r.find(t=>e.states[t.entity_id])?.entity_id??r[0]?.entity_id}(t,e),o=i?e.states[i]:void 0;if(!o)return!1;const s=String(t.type??""),n=i=>{const o=Number(i);return null!=i&&""!==i&&!Number.isNaN(o)&&((void 0===t.above||o>Number(be(e,t.above)))&&(void 0===t.below||o<Number(be(e,t.below))))},a=i.split(".")[0];if("is_position"===s)return n(o.attributes?.current_position);if("is_tilt_position"===s)return n(o.attributes?.current_tilt_position);if("is_hvac_mode"===s)return o.state===t.hvac_mode;if("is_preset_mode"===s)return o.attributes?.preset_mode===t.preset_mode;if("is_mode"===s)return o.attributes?.mode===t.mode;if("selected_option"===s)return o.state===t.option;if("is_value"===s||"sensor"===a||"number"===a||"input_number"===a)return n(o.state);if("binary_sensor"===a)return/^is_(no|not)_|^is_off$/.test(s)?"off"===o.state:"on"===o.state;if("is_not_home"===s)return"not_home"===o.state;const r=/^is_(not_)?(.+)$/.exec(s);if(!r)return!1;const l=r[2];return r[1]?o.state!==l:o.state===l}function Me(t,e,i=me,o=()=>new Date){const s=t.entity_id||t.entity;switch(t.condition){case"numeric_state":{const i=function(t,e,i){if(!e)return;const o=t.states[e];if(o){if(i){const t=o.attributes?.[i];return null==t?void 0:String(t)}return o.state}}(e,s,t.attribute),o=Number(i);if(void 0===i||""===i||Number.isNaN(o))return!1;const n=be(e,t.above),a=be(e,t.below);return(void 0===t.above||void 0!==n&&o>n)&&(void 0===t.below||void 0!==a&&o<a)}case"screen":return!!t.media_query&&i(t.media_query);case"user":return!!e.user&&fe(t.users).includes(e.user.id);case"time":return function(t,e){if(t.weekdays?.length&&!t.weekdays.includes(ue[e.getDay()]))return!1;const i=60*e.getHours()+e.getMinutes()+e.getSeconds()/60,o=t.after?ge(t.after):void 0,s=t.before?ge(t.before):void 0;return void 0!==o&&void 0!==s&&o>s?i>=o||i<s:!(void 0!==o&&i<o||void 0!==s&&i>=s)}(t,o());case"location":{const i=e.user?.id,o=i?Object.values(e.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes?.user_id===i):void 0;if(!o)return!1;if(t.target&&"object"==typeof t.target){const i=function(t,e){const i=new Set(ve(e.entity_id).filter(t=>t.startsWith("zone."))),o=Object.values(t.entities??{}).filter(t=>t.entity_id.startsWith("zone.")),s=t.areas??{},n=new Set(ve(e.area_id));for(const t of ve(e.floor_id))for(const[e,i]of Object.entries(s))i.floor_id===t&&n.add(e);const a=new Set(ve(e.label_id));for(const t of o)(t.area_id&&n.has(t.area_id)||t.labels?.some(t=>a.has(t)))&&i.add(t.entity_id);return[...i]}(e,t.target),s="active_zone"===t.match_mode?i.some(t=>o.state===e.states[t]?.attributes?.friendly_name||"zone.home"===t&&"home"===o.state):i.some(t=>ye(e,o.entity_id,t));return!!s||!0===t.away&&"not_home"===o.state}return!!fe(t.locations).includes(o.state)||!0===t.away&&"not_home"===o.state}case"device":return Se(t,e);case"sun":return function(t,e,i){const o=i.getTime();if(t.after){const s=xe(e,String(t.after),i);if(void 0===s||o<s+_e(t.after_offset))return!1}if(t.before){const s=xe(e,String(t.before),i);if(void 0===s||o>=s+_e(t.before_offset))return!1}return!0}(t,e,o());case"zone":{const i=ve(t.entity_id??t.entity),o=ve(t.zone);return i.length>0&&o.length>0&&i.every(t=>o.some(i=>ye(e,t,i)))}case"template":return ke(t,e);case"and":return!t.conditions||Ce(t.conditions,e,i,o);case"or":return!t.conditions||t.conditions.some(t=>Me(t,e,i,o));case"not":return!t.conditions||!Ce(t.conditions,e,i,o);default:{const i=s?e.states[s]:void 0;let o="unknown";if(i)if(t.attribute){const e=i.attributes?.[t.attribute];o=null==e?"unknown":String(e)}else o=i.state;const n=t.state??t.state_not;if(void 0===n)return!1;const a=fe(n);for(const t of[...a])e.states[t]&&a.push(e.states[t].state);return void 0!==t.state&&null!==t.state?a.includes(o):!a.includes(o)}}}function Ce(t,e,i=me,o=()=>new Date){return(t??[]).every(t=>Me(t,e,i,o))}function Ee(t,e=new Set){for(const i of t??[])"screen"===i.condition&&i.media_query&&e.add(i.media_query),i.conditions&&Ee(i.conditions,e);return e}function Le(t){return(t??[]).some(t=>"time"===t.condition||"sun"===t.condition||Le(t.conditions))}function Ae(t,e){for(const i of t??[])if(i){if("location"===i.condition)return!1;if("device"===i.condition||"template"===i.condition)return!1;if("sun"===i.condition&&e.add("sun.sun"),"zone"===i.condition)for(const t of[...ve(i.zone),...ve(i.entity_id)])e.add(t);for(const t of[i.entity,i.entity_id])"string"==typeof t&&t&&e.add(t);for(const t of[...fe(i.state),...fe(i.state_not),i.above,i.below])"string"==typeof t&&t.includes(".")&&e.add(t);if(i.conditions&&!Ae(i.conditions,e))return!1}return!0}function Te(){const t=window;if(!t.__layerCardBus){const e=new EventTarget;e.active=0,e.selected=-1,e.multi=[],e.cards=new Set;let i={};try{i=JSON.parse(localStorage.getItem("layer-card-view")??"{}")}catch{}e.grid=Number(i.grid)||0,e.rulers=!!i.rulers,e.dashWidth=0,e.widthMode="auto",e.customWidth=1200,e.rects=[],e.canvas={width:0,height:0},e.mode="move",e.showAll=!!i.showAll,e.layout="",e.scene="",t.__layerCardBus=e}return t.__layerCardBus}function ze(t,e){Te().dispatchEvent(new CustomEvent(t,{detail:e}))}function Ne(t,e="%"){if(null==t||""===t)return e;if("number"==typeof t)return"%";const i=t.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const Pe=(t,e)=>Math.round(t/e)*e;function Oe(t,e,i,o){if("px"===(o??Ne(i))||e<=0)return`${Math.round(t)}px`;const s=Number(Pe(t/e*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${s}%`:s}function Re(t,e,i,o){if("auto"===e)return"auto";const s="auto"===Ne(t)||void 0===t?o:function(t,e,i=0){if(null==t||""===t)return i;if("number"==typeof t)return t/100*e;const o=t.trim();return"auto"===o?i:o.endsWith("px")?parseFloat(o):parseFloat(o)/100*e}(t,i,o);return"px"===e?`${Math.round(s)}px`:Number(Pe(s/i*100,.1).toFixed(1))}function je(t,e,i,o,s){let n=180*Math.atan2(o-e,i-t)/Math.PI+90;return n>180&&(n-=360),Math.round(n)}function Be(t,e,i){const o=[...t],[s]=o.splice(e,1);return o.splice(Math.max(0,Math.min(o.length,i)),0,s),o}function Fe(t,e){if(t.length<3)return t;const i="x"===e?"left":"top",o="x"===e?"width":"height",s=t.map((t,e)=>({r:t,i:e})).sort((t,e)=>t.r[i]-e.r[i]),n=s[0].r,a=s[s.length-1].r,r=s.reduce((t,e)=>t+e.r[o],0),l=(a[i]+a[o]-n[i]-r)/(s.length-1),c=[...t];let d=n[i];for(const t of s)c[t.i]={...t.r,[i]:d},d+=t.r[o]+l;return c}function De(t,e,i,o){const s=(Number(e)||0)*Math.PI/180;if(!s)return{dx:0,dy:0};const n=(i.x-o.x)/100*t.width,a=(i.y-o.y)/100*t.height,r=Math.cos(s),l=Math.sin(s);return{dx:n-(n*r-a*l),dy:a-(n*l+a*r)}}const Ie=[{id:"iphone",label:"iPhone",width:393,height:852,orientation:"portrait"},{id:"iphone_max",label:"iPhone Pro Max / Plus",width:430,height:932,orientation:"portrait"},{id:"ipad_97",label:'iPad, older 9.7"',width:768,height:1024,orientation:"landscape"},{id:"ipad_102",label:'iPad, 10.2"',width:810,height:1080,orientation:"landscape"},{id:"ipad_11",label:'iPad, newer 11" / Air',width:820,height:1180,orientation:"landscape"},{id:"ipad_pro_13",label:'iPad Pro 12.9" / 13"',width:1024,height:1366,orientation:"landscape"},{id:"hd_16_9",label:"16:9 (1920 × 1080)",width:1080,height:1920,orientation:"landscape"},{id:"4_3",label:"4:3 (1024 × 768)",width:768,height:1024,orientation:"landscape"}];function qe(t,e){const i=Math.min(t.width,t.height),o=Math.max(t.width,t.height);return"portrait"===e?{width:i,height:o}:{width:o,height:i}}function We(t,e,i,o="width"){if(t.width<=0||t.height<=0||e<=0)return 1;const s=e/t.width;return"screen"===o&&i>0?Math.min(s,i/t.height):s}const He=/^-?\d+(\.\d+)?(px|%)$/;function Ue(t,e){if(null==t||""===t)return e;if("number"==typeof t)return`${t}%`;const i=t.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(He.test(i))return i;throw new Error(`Invalid length "${t}". Use a number, "NNpx", "NN%" or "auto".`)}function Je(t){if(null==t||""===t)return;if("number"==typeof t){if(t<=0)throw new Error("aspect_ratio must be positive");return String(t)}const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(e)return`${e[1]} / ${e[2]}`;if(/^\d+(\.\d+)?$/.test(t.trim()))return t.trim();throw new Error(`Invalid aspect_ratio "${t}". Use e.g. "16:9".`)}const Ve=["x","y","width","height","rotation","opacity","background","color"],Ye=new Set(["x","y","width","height"]);function Ge(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&"string"==typeof t.entity}function Xe(t,e,i){const o=i.states?.[t.entity],s=o?t.attribute?o.attributes?.[t.attribute]:o.state:void 0;if(null==s)return t.default;if(t.map){const e=t.map[String(s)];return void 0!==e?e:t.map.default??t.default}const n="number"==typeof s?s:parseFloat(String(s));if(void 0!==t.min&&void 0!==t.max){if(!isFinite(n))return t.default;const i=t.max===t.min?0:Math.min(1,Math.max(0,(n-t.min)/(t.max-t.min))),o=t.from??t.min,s=t.to??t.max,a=Number((o+i*(s-o)).toFixed(3));return Ye.has(e)&&"px"===t.unit?`${a}px`:a}return Ye.has(e)||"rotation"===e||"opacity"===e?isFinite(n)?Ye.has(e)&&"px"===t.unit?`${n}px`:n:t.default:String(s)}const Ke={rectangle:"Rectangle",ellipse:"Ellipse",line:"Line",triangle:"Triangle",polygon:"Polygon",star:"Star"};function Ze(t,e){return void 0===e||e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}function Qe(t,e){const i=(t?.colors??[]).filter(Boolean).map(t=>Ze(t,e));if(!t||0===i.length)return;if(1===i.length)return i[0];const o=t.stops,s=i.map((t,e)=>o&&"number"==typeof o[e]?`${t} ${o[e]}%`:t).join(", ");return"radial"===t.type?`radial-gradient(circle, ${s})`:"conic"===t.type?`conic-gradient(from ${Number(t.angle??0)}deg, ${s})`:`linear-gradient(${Number(t.angle??180)}deg, ${s})`}function ti(t){if("triangle"===t.type)return"50,0 100,100 0,100";const e=Math.max(3,Math.min(24,Math.round(Number(t.sides??("star"===t.type?5:6))))),i=[],o="star"===t.type?2*e:e;for(let e=0;e<o;e++){const s="star"===t.type&&e%2?20:50,n=2*Math.PI*e/o-Math.PI/2;i.push(`${(50+s*Math.cos(n)).toFixed(2)},${(50+s*Math.sin(n)).toFixed(2)}`)}return i.join(" ")}let ei=0;const ii=/\{\{\s*(.+?)\s*\}\}/g;const oi=/^(?:states\(\s*['"]([a-z_]+\.[\w]+)['"]\s*\)|([a-z_]+\.[\w]+)(?:\.([\w]+))?)$/,si=/^(\w+)(?:\((.*)\))?$/,ni=new Set(["round","unit","upper","lower","title","default","ago","time","date","datetime","number","multiply","divide","add","subtract","abs","map","replace","digit"]);function ai(t){const e=[];let i="",o="",s=0;for(const n of t){if(o)n===o&&(o="");else if("'"===n||'"'===n)o=n;else if("("===n)s++;else if(")"===n)s--;else if("|"===n&&0===s){e.push(i.trim()),i="";continue}i+=n}return e.push(i.trim()),e}function ri(t,e){if(t)for(const i of t.matchAll(ii)){const[t]=ai(i[1]),o=oi.exec(t.trim());o&&e.add(o[1]??o[2])}}const li=new Map;function ci(t,e){if(!li.has(t)){li.set(t,void 0);const i=e?.connection,o=i?.subscribeMessage?.(e=>{if(!e||!("result"in e))return;const i=null===e.result||void 0===e.result?"":String(e.result);li.get(t)!==i&&(li.set(t,i),"undefined"!=typeof window&&window.dispatchEvent(new Event("layer-card-template")))},{type:"render_template",template:t});o?o.catch(()=>li.delete(t)):li.delete(t)}return li.get(t)??""}function di(t){if(t instanceof Date)return t;if("number"==typeof t)return new Date(t>1e12?t:1e3*t);const e=String(t??"").trim();if(!e)return;if(/^\d+(\.\d+)?$/.test(e))return di(Number(e));const i=new Date(e);return isNaN(i.getTime())?void 0:i}function hi(t,e){const i=(t.getTime()-Date.now())/1e3,o=Math.abs(i),s=[["second",1],["minute",60],["hour",3600],["day",86400],["week",604800],["month",2629800],["year",31557600]];let n=s[0];for(const t of s)o>=t[1]&&(n=t);return o<45?new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(0,"second"):new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(Math.round(i/n[1]),n[0])}function pi(t){return t?function(t){const e=[];let i="",o="";for(const s of t){if(o)s===o&&(o="");else if("'"===s||'"'===s)o=s;else if(","===s){e.push(i),i="";continue}i+=s}return e.push(i),e}(t).map(t=>t.trim().replace(/^['"]|['"]$/g,"")):[]}function ui(t,e,i=!1){const o=t=>{const e=null==t?"":String(t);return i?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):e};if(t.includes("{%")||t.includes("{#"))return ci(t,e);const s=function(t){return(t?.locale?.language??t?.language)||void 0}(e);return t.replace(ii,(t,i)=>{if(!function(t){const[e,...i]=ai(t);return!("now"!==e&&!oi.test(e))&&i.every(t=>{const e=si.exec(t);return!!e&&ni.has(e[1])})}(i))return o(ci(`{{ ${i} }}`,e));const[n,...a]=ai(i);let r,l;if("now"===n)l=new Date;else{const t=oi.exec(n),i=t[1]??t[2];r=e?.states?.[i];const o=t[3];l=r?o&&"state"!==o?"last_changed"===o||"last_updated"===o?r[o]:r.attributes?.[o]:r.state:void 0}for(const t of a){const e=si.exec(t);if(!e)continue;const i=(e[2]??"").trim(),[o,n]=pi(i),a=parseFloat(String(l));switch(e[1]){case"round":isFinite(a)&&(l=a.toFixed(Math.max(0,Number(o)||0)));break;case"number":if(isFinite(a)){const t=void 0===o||""===o?void 0:Math.max(0,Number(o)||0);l=new Intl.NumberFormat(s,void 0===t?{}:{minimumFractionDigits:t,maximumFractionDigits:t}).format(a)}break;case"unit":{const t=r?.attributes?.unit_of_measurement;void 0!==l&&t&&(l=`${l}${"%"===t||String(t).startsWith("°")?"":" "}${t}`);break}case"upper":l=String(l??"").toUpperCase();break;case"lower":l=String(l??"").toLowerCase();break;case"title":l=String(l??"").replace(/\b\w/g,t=>t.toUpperCase());break;case"default":null!=l&&""!==l&&"unavailable"!==l&&"unknown"!==l||(l=o??"");break;case"ago":{const t=di(l);t&&(l=hi(t,s));break}case"time":case"date":case"datetime":{const t=di(l);if(!t)break;const i=["short","medium","long","full"].includes(o??"")?o:"time"===e[1]?"short":"medium";l=new Intl.DateTimeFormat(s,"time"===e[1]?{timeStyle:i}:"date"===e[1]?{dateStyle:i}:{dateStyle:i,timeStyle:"short"}).format(t);break}case"multiply":isFinite(a)&&(l=a*Number(o));break;case"divide":isFinite(a)&&Number(o)&&(l=a/Number(o));break;case"add":isFinite(a)&&(l=a+Number(o));break;case"subtract":isFinite(a)&&(l=a-Number(o));break;case"abs":isFinite(a)&&(l=Math.abs(a));break;case"map":{const t=pi(i),e=String(l??"");let o;for(let i=0;i+1<t.length;i+=2)t[i]===e&&(o=t[i+1]);void 0===o&&t.length%2==1&&(o=t[t.length-1]),void 0!==o&&(l=o);break}case"digit":{if(!isFinite(a))break;const t=String(Math.round(Math.abs(a))),e=Math.max(0,Math.floor(Number(o)||0));l=e<t.length?t[t.length-1-e]:"";break}case"replace":void 0!==o&&(l=String(l??"").split(o).join(n??""))}}return o(l)})}const gi=new Set(["B","STRONG","I","EM","U","S","STRIKE","BR","DIV","P","SPAN","FONT"]),mi=new Set(["font-family","font-size","color","font-weight","font-style","text-decoration","text-decoration-line","text-align","background-color","letter-spacing"]);function fi(t){return!!t&&/<\/?(b|strong|i|em|u|s|strike|br|div|p|span|font)\b/i.test(t)}function bi(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function vi(t){const e=[];for(const i of t.split(";")){const t=i.indexOf(":");if(t<0)continue;const o=i.slice(0,t).trim().toLowerCase(),s=i.slice(t+1).trim();mi.has(o)&&s&&!/url\(|expression|javascript:|[<>]/i.test(s)&&e.push(`${o}: ${s}`)}return e.join("; ")}const yi={1:"10px",2:"13px",3:"16px",4:"18px",5:"24px",6:"32px",7:"48px"};function _i(t,e){if(3===t.nodeType)return[e.createTextNode(t.textContent??"")];if(1!==t.nodeType)return[];const i=t,o=[...i.childNodes].flatMap(t=>_i(t,e));if(i.dataset?.expr)return[e.createTextNode(`{{ ${i.dataset.expr} }}`)];if(!gi.has(i.tagName))return o;let s=i.tagName.toLowerCase(),n=vi(i.getAttribute("style")??"");if("font"===s){const t=[],e=i.getAttribute("face"),o=i.getAttribute("color"),a=i.getAttribute("size");e&&t.push(`font-family: ${e}`),o&&t.push(`color: ${o}`),a&&yi[a]&&t.push(`font-size: ${yi[a]}`),n=vi([n,...t].filter(Boolean).join("; ")),s="span"}"p"===s&&(s="div");const a=e.createElement(s);n&&a.setAttribute("style",n);for(const t of o)a.appendChild(t);return"span"!==s||n?[a]:o}const xi=new Map;function wi(t){const e=xi.get(t);if(void 0!==e)return e;let i;if("undefined"==typeof DOMParser)i=t.replace(/<[^>]*>/g,"");else{const e=(new DOMParser).parseFromString(`<body>${t}</body>`,"text/html"),o=e.createElement("div");for(const t of[...e.body.childNodes].flatMap(t=>_i(t,e)))o.appendChild(t);i=o.innerHTML}return xi.size>200&&xi.clear(),xi.set(t,i),i}const $i=["Roboto","Open Sans","Lato","Montserrat","Poppins","Inter","Raleway","Nunito","Oswald","Playfair Display","Merriweather","Source Sans 3","Ubuntu","Rubik","Work Sans","Quicksand","Mulish","Barlow","Bebas Neue","Anton","Archivo","Josefin Sans","Kanit","Fira Sans","PT Serif","Lora","Libre Baskerville","DM Sans","DM Serif Display","Manrope","Space Grotesk","Outfit","Lexend","Comfortaa","Pacifico","Lobster","Dancing Script","Caveat","Shadows Into Light","Permanent Marker","Satisfy","Great Vibes","Righteous","Orbitron","Audiowide","Press Start 2P","VT323","Share Tech Mono","Roboto Mono","JetBrains Mono","Abril Fatface","Alfa Slab One","Teko","Exo 2","Cinzel"],ki=new Set(["system-ui","sans-serif","serif","monospace","cursive","fantasy","arial","helvetica","georgia","times new roman","courier new","verdana","tahoma","trebuchet ms","impact","inherit","initial"]),Si=new Set;function Mi(t){const e=t.trim().replace(/^['"]|['"]$/g,"");return!!e&&!e.startsWith("var(")&&!ki.has(e.toLowerCase())}function Ci(t){if("undefined"==typeof document)return;const e=[];for(const i of t){const t=i.trim().replace(/^['"]|['"]$/g,"");!t||t.startsWith("var(")||ki.has(t.toLowerCase())||Si.has(t)||(Si.add(t),e.push(t))}if(!e.length)return;const i=["wght@100;200;300;400;500;600;700;800;900",""],o=(t,e)=>{const s=document.createElement("link");s.rel="stylesheet",s.href=`https://fonts.googleapis.com/css2?family=${t}${i[e]?":"+i[e]:""}&display=swap`,e<i.length-1&&(s.onerror=()=>{s.remove(),o(t,e+1)}),document.head.appendChild(s)};for(const t of e)o(encodeURIComponent(t).replace(/%20/g,"+"),0)}function Ei(t,e){const i=[];e&&i.push(e.split(",")[0]);for(const e of(t??"").matchAll(/font-family:\s*([^;"]+|"[^"]+")/gi))i.push(e[1].split(",")[0].replace(/&quot;/g,""));for(const e of(t??"").matchAll(/face="([^"]+)"/gi))i.push(e[1].split(",")[0]);return i}const Li=["x","y","width","height","rotation","opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","background_gradient","background_image","background_opacity","background_video","auto_color","text_shadow","skew_x","skew_y","warp","crop","transition","animation","interactive","overflow","hidden","css","origin","font","font_scale","bleed"];function Ai(t,e,i,o,s=!1,n=!1){const a=[],r=(t,e)=>{void 0!==e&&a.push(`${t}: ${e}`)};r("left",Ue(t.x,"0%")),r("top",Ue(t.y,"0%")),r("width",Ue(t.width,"100%"));r("height",Ue(t.height,"auto")),r("z-index",String(i)),r("--lc-i",String(i-1));const l=ji(t);l&&r("transform",l);const c=Oi(t.origin);50===c.x&&50===c.y||r("transform-origin",`${c.x}% ${c.y}%`),void 0!==t.opacity&&null!==t.opacity&&r("opacity",String(Math.min(1,Math.max(0,Number(t.opacity)))));const d=[],h=[];if(pe(t).forEach((t,e)=>{if(!1===t.enabled||Ht(t,n))return;if("backdrop_blur"===t.type)return void h.push(`blur(${Number(Dt(t,"amount"))||0}px)`);const i=function(t,e){const i=e=>Yt(Dt(t,e));switch(t.type){case"drop_shadow":{if("string"==typeof t.css)return`drop-shadow(${t.css})`;if(!Xt(t))return`url(#${e})`;const[o,s]=Zt(t);return`drop-shadow(${o}px ${s}px ${Qt(t)}px ${Ut(String(Dt(t,"color")),i("opacity"))})`}case"outer_glow":return Xt(t)?`drop-shadow(0 0 ${i("size")}px ${Ut(String(Dt(t,"color")),i("opacity"))})`:`url(#${e})`;case"blur":return`blur(${i("amount")}px)`;case"brightness":return`brightness(${i("amount")}%)`;case"contrast":return`contrast(${i("amount")}%)`;case"saturation":return`saturate(${i("amount")}%)`;case"hue_rotate":return`hue-rotate(${i("amount")}deg)`;case"grayscale":return`grayscale(${i("amount")}%)`;case"invert":return`invert(${i("amount")}%)`;case"sepia":return`sepia(${i("amount")}%)`;case"backdrop_blur":return;default:return Gt.has(t.type)?`url(#${e})`:void 0}}(t,`${o??"lc"}-${e}`);i&&d.push(i)}),d.length&&r("filter",d.join(" ")),h.length&&(r("backdrop-filter",h.join(" ")),r("-webkit-backdrop-filter",h.join(" "))),t.font){const e=/[,'"]|^var\(/.test(t.font)?t.font:`'${t.font}', var(--ha-font-family-body, Roboto, sans-serif)`;r("font-family",e);for(const t of["--ha-font-family-body","--ha-font-family-heading","--paper-font-common-base_-_font-family","--mdc-typography-font-family","--primary-font-family"])r(t,e)}if("number"==typeof t.font_scale&&t.font_scale>0&&1!==t.font_scale){const e=t.font_scale,i=[["xs",10],["s",12],["m",14],["l",16],["xl",20],["2xl",24],["3xl",28],["4xl",32],["5xl",40]];for(const[t,o]of i)r(`--ha-font-size-${t}`,Math.round(o*e*10)/10+"px");r("--lc-font-scale",String(e))}if(t.color){r("color",t.color);for(const e of["--primary-text-color","--secondary-text-color","--state-icon-color","--paper-item-icon-color","--ha-card-header-color","--mdc-theme-text-primary-on-background"])r(e,t.color)}let p=t.background;const u=t.background_image,g="number"==typeof t.background_opacity&&t.background_opacity<1?Math.max(0,t.background_opacity):void 0,m=Qe(t.background_gradient,u?.url?void 0:g);if(u?.url||t.background_video?.url||t.background_video?.entity?p="transparent-fill":m&&(p=m),"transparent"===p||"none"===p)r("--ha-card-background","transparent"),r("--card-background-color","transparent"),r("--ha-card-box-shadow","none"),r("--ha-card-border-width","0"),r("--ha-card-backdrop-filter","none");else if("transparent-fill"===p)r("--ha-card-background","transparent"),r("--ha-card-backdrop-filter","none");else if(p&&"default"!==p){const t=m?p:Ze(p,g);r("--ha-card-background",t),m||r("--card-background-color",t)}else void 0!==g&&r("--ha-card-background",Ze("var(--card-background-color, #fff)",g));if(t.blend_mode&&"normal"!==t.blend_mode&&r("mix-blend-mode",t.blend_mode),void 0!==t.radius&&""!==t.radius&&0!==t.radius){const e="number"==typeof t.radius?`${t.radius}px`:String(t.radius);r("border-radius",e),r("overflow","hidden"),r("--ha-card-border-radius",e)}const f=function(t){if(null==t)return;const e="object"==typeof t?t:{duration:Number(t)},i=Math.max(0,Number(e.duration)||0);return i?{ms:i,ease:Ni(e.easing),delay:Math.max(0,Number(e.delay)||0)}:void 0}(t.transition);if(f){const t=`${f.ms}ms ${f.ease}${f.delay?` ${f.delay}ms`:""}`;r("transition",Ti.map(e=>`${e} ${t}`).join(", ")),r("--lc-td",`${f.ms}ms`),r("--lc-te",f.ease),r("--lc-tl",`${f.delay}ms`)}const b=Vi(t.animation);if(b&&r("animation",b),b)for(const[e,i]of function(t){if(!t?.type||!Ui[t.type])return[];const e=[],i=e=>void 0!==t[e]&&""!==t[e]&&Number.isFinite(Number(t[e]))?Number(t[e]):void 0,o=i("x"),s=i("y"),n=i("scale"),a=i("angle"),r=i("fade"),l=i("brightness"),c=i("glow_size");void 0!==o&&e.push(["--lc-ax",`${o}%`]);void 0!==s&&e.push(["--lc-ay",`${s}%`]);void 0!==n&&e.push(["--lc-as",String(n)]);void 0!==a&&e.push(["--lc-ar",`${a}deg`]);void 0!==r&&e.push(["--lc-ao",String(Math.max(0,Math.min(1,r)))]);void 0!==l&&e.push(["--lc-ab",String(l)]);void 0!==c&&e.push(["--lc-gs",`${c}px`]);"string"==typeof t.glow_color&&t.glow_color&&e.push(["--lc-gc",t.glow_color]);return e}(t.animation))r(e,i);if(b&&r("will-change","rotate, scale, translate, opacity"),!s){const e=Bi(t);e&&a.push(e)}if("difference"===t.auto_color){r("color","#fff");for(const t of["--primary-text-color","--secondary-text-color","--state-icon-color"])r(t,"#fff");t.blend_mode&&"normal"!==t.blend_mode||r("mix-blend-mode","difference")}if(t.text_shadow){r("text-shadow",gt(ut(t.color)??[255,255,255,1])>.5?"0 1px 3px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.4)":"0 1px 3px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.45)")}!1===t.interactive&&r("pointer-events","none"),"scroll"===t.overflow?(r("overflow","auto"),r("overscroll-behavior","contain")):"clip"===t.overflow&&r("overflow","hidden"),e&&!t.hidden||r("display","none");let v=a.join("; ");return t.css&&(v+=`; ${t.css}`),v}const Ti=["left","top","width","height","transform","transform-origin","opacity","filter","backdrop-filter","color","background","border-radius","box-shadow"],zi={ease:"Ease","ease-in-out":"Smooth","ease-out":"Slow down","ease-in":"Speed up",linear:"Steady",spring:"Springy (overshoots)",snappy:"Snappy",bounce:"Bouncy"};function Ni(t){return t?"spring"===t?"cubic-bezier(0.34, 1.56, 0.64, 1)":"snappy"===t?"cubic-bezier(0.7, 0, 0.3, 1)":"bounce"===t?"linear(0, 0.063, 0.25, 0.563, 1 36.4%, 0.813, 0.75, 0.813, 1 72.7%, 0.953, 0.938, 0.953, 1 90.9%, 0.984, 1)":t:"ease"}const Pi={left:[0,void 0],right:[100,void 0],top:[void 0,0],bottom:[void 0,100],center:[void 0,void 0],centre:[void 0,void 0],middle:[void 0,void 0]};function Oi(t){const e={x:50,y:50};if(!t||"string"!=typeof t)return e;const i=t.trim().toLowerCase().split(/[\s,]+/).filter(Boolean),o=[];for(const t of i){const i=Pi[t];i?(void 0!==i[0]&&(e.x=i[0]),void 0!==i[1]&&(e.y=i[1])):/^-?\d+(\.\d+)?%?$/.test(t)&&o.push(parseFloat(t))}o.length&&(e.x=o[0],e.y=o.length>1?o[1]:e.y);const s=t=>Math.round(10*Math.max(-100,Math.min(200,t)))/10;return{x:s(e.x),y:s(e.y)}}function Ri(t,e){const i=Math.round(10*t)/10,o=Math.round(10*e)/10;if(50===i&&50===o)return;const s={0:"left",50:"center",100:"right"},n={0:"top",50:"center",100:"bottom"};return s[i]&&n[o]?50===i?n[o]:50===o?s[i]:`${n[o]} ${s[i]}`:`${i}% ${o}%`}function ji(t){const e=[];return t.rotation&&e.push(`rotate(${Number(t.rotation)}deg)`),(t.skew_x||t.skew_y)&&e.push(`skew(${Number(t.skew_x??0)}deg, ${Number(t.skew_y??0)}deg)`),e.join(" ")}function Bi(t){const e=[],i=t.bleed,o=[i?.top,i?.right,i?.bottom,i?.left].map(t=>Math.max(0,Number(t)||0)/100);if(o.some(Boolean)){const[i,s,n,a]=o;e.push(`inset: ${100*-i}% ${100*-s}% ${100*-n}% ${100*-a}%; width: auto; height: auto`);const r=t.crop??{},l=[r.top,r.right,r.bottom,r.left].map(t=>Math.max(0,Math.min(100,Number(t)||0))/100),c=1+a+s,d=1+i+n,h=t=>Math.round(1e5*t)/1e3+"%",p=void 0!==t.radius&&""!==t.radius&&0!==t.radius?` round ${"number"==typeof t.radius?`${t.radius}px`:t.radius}`:"";e.push(`clip-path: inset(${h((i+l[0])/d)} ${h((s+l[1])/c)} ${h((n+l[2])/d)} ${h((a+l[3])/c)}${p})`);for(const[i,o]of Hi(t.mask))"clip-path"!==i&&e.push(`${i}: ${o}`);return e.join("; ")}const s=function(t){const e=t.crop;if(!e)return;const i=[e.top,e.right,e.bottom,e.left].map(t=>Math.max(0,Math.min(100,Number(t)||0)));if(!i.some(Boolean))return;const o=void 0!==t.radius&&""!==t.radius&&0!==t.radius?` round ${"number"==typeof t.radius?`${t.radius}px`:t.radius}`:"";return`inset(${i.map(t=>`${t}%`).join(" ")}${o})`}(t);s&&e.push(`clip-path: ${s}`);for(const[i,o]of Hi(t.mask))s&&"clip-path"===i||e.push(`${i}: ${o}`);return e.join("; ")}function Fi(t,e=Date.now(),i){const o=t.background_image;if(!o?.url)return;let s=o.url.includes("{{")?ui(o.url,i):o.url;if(!s)return;const n=Number(o.refresh);n>0&&(s+=`${s.includes("?")?"&":"?"}_lc=${Math.floor(e/(6e4*n))}`);const a="contain"===o.fit?"contain":"stretch"===o.fit?"100% 100%":"tile"===o.fit?"auto":"cover",r="string"==typeof t.background?t.background:void 0,l=Qe(t.background_gradient)??(r&&"default"!==r&&"transparent"!==r&&"none"!==r?r:"transparent"),c="number"==typeof t.background_opacity?Math.max(0,Math.min(1,t.background_opacity)):1;return{url:s,fit:`${a} ${"tile"===o.fit?"repeat":"no-repeat"}`,position:o.position||"center",under:l,opacity:c}}const Di={hue:t=>`hue-rotate(${t}deg)`,saturation:t=>`saturate(${t}%)`,grayscale:t=>`grayscale(${t}%)`,invert:t=>`invert(${t}%)`,sepia:t=>`sepia(${t}%)`,brightness:t=>`brightness(${t}%)`,contrast:t=>`contrast(${t}%)`},Ii={hue:{label:"Hue shift",amount:90,min:-180,max:180,unit:"°"},colorize:{label:"Colorize",amount:100,min:0,max:100,unit:"%"},saturation:{label:"Saturation",amount:0,min:0,max:300,unit:"%"},grayscale:{label:"Black and white",amount:100,min:0,max:100,unit:"%"},invert:{label:"Invert",amount:100,min:0,max:100,unit:"%"},sepia:{label:"Sepia",amount:100,min:0,max:100,unit:"%"},brightness:{label:"Brightness",amount:80,min:0,max:300,unit:"%"},contrast:{label:"Contrast",amount:130,min:0,max:300,unit:"%"}};function qi(t){return t.id||t.name||void 0}function Wi(t,e,i,o,s="lc-fx",n={}){const a=n.showAll||Ce(t.visibility,i,o),r=function(t,e){let i;for(const o of Ve){const s=t[o];if(!Ge(s))continue;i??={...t};const n=Xe(s,o,e);void 0===n?delete i[o]:i[o]=n}return i??t}(function(t,e,i,o,s,n){const a={};for(const e of Li)void 0!==t[e]&&(a[e]=t[e]);const r=o?t.layouts?.[o]:void 0;if(r)for(const[t,e]of Object.entries(r))void 0!==e&&(a[t]=e);const l=s?t.scenes?.[s]:void 0;if(l)for(const[t,e]of Object.entries(l))void 0!==e&&(a[t]=e);const c=new Set,d=void 0!==n&&n>=0?t.overrides?.[n]:void 0;for(const o of d?[d]:t.overrides??[])if(d||Ce(o.conditions,e,i))for(const[t,e]of Object.entries(o.set??{}))c.has(t)||(c.add(t),a[t]=e);if(void 0===a.transition){const e=(t.overrides??[]).find(t=>void 0!==t.set?.transition)?.set.transition;void 0!==e&&(a.transition=e)}return a}(t,i,o,n.layout,n.scene,n.rule),i),l=qi(t);!n.showAll&&l&&n.local?.has(l)&&(r.hidden=!n.local.get(l)),n.fadeHidden&&r.hidden&&(r.hidden=void 0,r.opacity=0);const c=pe(r);c.some(t=>"dominant_color"===t.type)&&(r.effects=c.map(e=>{if("dominant_color"!==e.type)return e;const o=function(t,e){if(!t)return;let i=t;try{const e=new URL(t,"undefined"!=typeof location?location.href:"http://localhost/");if("undefined"==typeof location||e.origin===location.origin||"data:"===e.protocol||"blob:"===e.protocol)return t;i=e.href}catch{return t}for(const o of Object.values(e?.states??{})){const e=o.attributes;if(e?.entity_picture_local&&e.entity_picture&&(e.entity_picture===t||e.entity_picture===i))return e.entity_picture_local}return t}(n.shownPicture||function(t,e,i,o){const s=t=>i?.states?.[t]?.attributes?.entity_picture;if(t.picture?.url)return ui(t.picture.url,i)||void 0;const n=Fi(e,o,i);if(n?.url)return n.url;const a=t.card;for(const e of[t.entity,a?.entity,t.control?.entity])if(e&&s(e))return s(e);return a?.image&&ui(a.image,i)||void 0}(t,r,i,n.now),i),s=o?yt(o,n.onPicture??(()=>{})):null;return{...e,type:"color_overlay",color:s||String(Dt(e,"fallback")),opacity:Dt(e,"opacity")}}));const d=pe(r);d.some(t=>t.global_light)&&(r.effects=d.map(t=>function(t,e){return e&&t.global_light&&Rt.has(t.type)?{...t,angle:e.angle,..."bevel_emboss"===t.type?{altitude:e.altitude}:{}}:t}(t,{..._t,...n.light??{}}))),n.color&&(r.color=n.color);const h=r.animation;if(h?.when?.length&&!Ce(h.when,i,o)&&(r.animation=void 0),t.picture?.fade_with){const e=function(t,e){if(!t)return 1;const i=e?.states?.[t];if(!i)return 0;if(!["on","open","opening","playing","home","heat","cool","heat_cool","auto","unlocked"].includes(String(i.state)))return 0;const o=Number(i.attributes?.brightness);return Number.isFinite(o)&&o>0?Math.min(1,o/255):1}(t.picture.fade_with,i);r.opacity=(void 0===r.opacity?1:Number(r.opacity))*e,r.transition||(r.transition=600)}const p=!t.folder&&!t.share,u=!!(t.shape||t.text||t.picture||t.control);let g=Ai(r,a,e+1,`${s}-${e}`,p,u);t.folder&&(g+="; left: 0; top: 0; width: 100%; height: 100%; isolation: isolate; pointer-events: none",/(^|; )filter:/.test(g)||(g+="; filter: opacity(1)"));const m=t.adjust;if(m){const t=Ii[m.type],e=Number(m.amount??t?.amount??100);"colorize"===m.type?g+=`; background: ${Ze(m.color||"#ff9800",e/100)}; mix-blend-mode: color`:Di[m.type]&&(g+=`; backdrop-filter: ${Di[m.type](e)}; -webkit-backdrop-filter: ${Di[m.type](e)}`),g+="; pointer-events: none"}return{visible:a,settings:r,effects:pe(r),video:t.video?ui(String(t.video.url??""),i):void 0,videoPlaying:!t.video||Ce(t.video.play_when,i,o),bgVideo:r.background_video?.url||r.background_video?.entity?{config:r.background_video,url:ui(String(r.background_video.url??""),i),playing:Ce(r.background_video.play_when,i,o)}:void 0,ghosts:pe(r).map((t,e)=>({e:t,j:e})).filter(({e:t})=>Ht(t,u)),style:g,clip:p?Bi(r):"",transform:ji(r),bg:Fi(r,n.now,i),text:t.text?fi(t.text.content)?wi(ui(wi(String(t.text.content)),i,!0)):ui(String(t.text.content??""),i):void 0,rich:!!t.text&&fi(t.text.content),picture:t.picture?.url?ui(t.picture.url,i):void 0,autoHeight:!t.folder&&"auto"===Ue(r.height,"auto")}}function Hi(t){if(!t||!t.type)return[];const e=(t,e)=>null!=t&&""!==t&&Number.isFinite(Number(t))?Number(t):e,i=Math.max(0,Math.min(100,e(t.density,100)))/100,o=i>=1?"transparent":`rgba(0, 0, 0, ${Math.round(1e3*(1-i))/1e3})`,s=t.invert?o:"#000",n=t.invert?"#000":o,a=e(t.start,50),r=e(t.end,100),l=e(t.x,50),c=e(t.y,50),d=Math.max(0,e(t.width,100)),h=Math.max(0,e(t.height,d)),p=Math.max(0,e(t.feather,0)),u=t=>p?`${s} calc(${t} - ${p}px), ${n} ${t}`:`${s} ${t}, ${n} ${t}`,g=[t.x,t.y,t.width,t.height,t.feather,t.density].every(t=>void 0===t),m=t=>[["-webkit-mask-image",t],["mask-image",t]],f=t=>Math.round(1e3*t)/1e3;switch(t.type){case"linear":return m(`linear-gradient(${e(t.angle,180)}deg, ${s} ${a}%, ${n} ${r}%)`);case"radial":return m(g?`radial-gradient(closest-side, ${s} ${a}%, ${n} ${r}%)`:`radial-gradient(ellipse ${f(d/2)}% ${f(h/2)}% at ${l}% ${c}%, ${s} ${a}%, ${n} ${r}%)`);case"circle":{if(g)return[["clip-path","circle(50% at 50% 50%)"]];const t=t=>`${f((150-t)/2)}%`;return[...m(`radial-gradient(circle closest-side, ${u(`${f(d/3)}%`)})`),["-webkit-mask-size","300% 300%"],["mask-size","300% 300%"],["-webkit-mask-position",`${t(l)} ${t(c)}`],["mask-position",`${t(l)} ${t(c)}`],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]}case"ellipse":return g?[["clip-path","ellipse(50% 50% at 50% 50%)"]]:m(`radial-gradient(ellipse ${f(d/2)}% ${f(h/2)}% at ${l}% ${c}%, ${u("100%")})`);case"image":{if(!t.url)return[];const e="contain"===t.fit||"cover"===t.fit?void 0!==t.width?`${d}% auto`:t.fit:`${d}% ${h}%`,o=i<1?`, linear-gradient(rgba(0, 0, 0, ${f(1-i)}), rgba(0, 0, 0, ${f(1-i)}))`:"",s=(t,e)=>o?`${t}, ${e}`:t;return[...m(`url("${t.url.replace(/"/g,"%22")}")${o}`),["-webkit-mask-size",s(e,"100% 100%")],["mask-size",s(e,"100% 100%")],["-webkit-mask-position",s(`${l}% ${c}%`,"0 0")],["mask-position",s(`${l}% ${c}%`,"0 0")],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]}}return[]}const Ui={spin:{label:"Spin",duration:2},spin_reverse:{label:"Spin backwards",duration:2},pulse:{label:"Pulse",duration:1.2,params:{scale:1.08}},breathe:{label:"Breathe (fade in and out)",duration:3,params:{fade:.35}},float:{label:"Float up and down",duration:3,params:{x:0,y:-6}},bounce:{label:"Bounce",duration:1,params:{x:0,y:-15}},shake:{label:"Shake",duration:.5,params:{x:2,y:0}},wobble:{label:"Wobble",duration:1.5,params:{angle:6}},blink:{label:"Blink",duration:1,params:{fade:0}},glow:{label:"Glow pulse",duration:1.5,params:{brightness:1.5,glow_size:12,glow_color:"rgba(255, 255, 255, 0.9)"}},ring:{label:"Ring (like a bell)",duration:1.6,params:{angle:12}},move:{label:"Custom move (you set it)",duration:2,params:{x:0,y:-10,scale:1,angle:0,fade:1}}},Ji={auto:"Automatic",linear:"Steady",ease:"Ease","ease-in":"Speed up","ease-out":"Slow down","ease-in-out":"Smooth",spring:"Springy",steps:"Ticking (steps)"};function Vi(t){if(!t?.type||"none"===t.type||!Ui[t.type])return;const e=Number(t.duration)>0?Number(t.duration):Ui[t.type].duration,i=t.easing&&"auto"!==t.easing?t.easing:t.type.startsWith("spin")?"linear":"ease-in-out",o="spring"===i?"cubic-bezier(0.34, 1.56, 0.64, 1)":"steps"===i?"steps(8, end)":i,s=Number(t.delay)>0?` ${Number(t.delay)}s`:"",n=Number(t.repeat)>0?String(Math.round(Number(t.repeat))):"infinite",a="reverse"===t.direction||"alternate"===t.direction?` ${t.direction}`:"";return`lc-${t.type} ${e}s ${o}${s} ${n}${a}${Number(t.repeat)>0?" both":""}`}function Yi(t,e,i,o=8){let s=e,n=i,a=-1,r=-1;for(let l=0;l<i;l++){const i=l*e*4;for(let c=0;c<e;c++)t[i+4*c+3]>o&&(c<s&&(s=c),c>a&&(a=c),l<n&&(n=l),r=l)}return a<0?null:{x0:s,y0:n,x1:a+1,y1:r+1}}const Gi=/\.(png|jpe?g|gif|webp|avif|bmp|svg|ico|heic|heif|tiff?)$/i,Xi=/\.psd$/i;function Ki(t){return t.type.startsWith("image/")||Gi.test(t.name)||Xi.test(t.name)||/\.json$/i.test(t.name)||"application/json"===t.type}function Zi(t){if(!t)return!1;const e=Array.from(t.types??[]);return e.includes("Files")||e.includes("text/uri-list")||e.includes("text/html")||e.includes("DownloadURL")}function Qi(t){return/^(https?:|data:image\/|blob:)/i.test(t)||t.startsWith("/")}function to(t){if(t.startsWith("data:"))return"Picture";try{const e=decodeURIComponent(new URL(t,"http://x/").pathname.split("/").filter(Boolean).pop()??"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").trim();return e&&e.length<=40&&!/^[\da-f]{16,}$/i.test(e.replace(/\s/g,""))?e:"Picture"}catch{return"Picture"}}function eo(t){if(!t)return[];const e=[];if(t.files?.length)e.push(...Array.from(t.files));else for(const i of Array.from(t.items??[]))if("file"===i.kind){const t=i.getAsFile();t&&e.push(t)}const i=e.filter(Ki);if(i.length)return i.map(t=>({kind:"file",file:t}));const o=e=>{try{return t.getData(e)??""}catch{return""}},s=/^[\w.+-]+\/[\w.+-]+:([^:]*):(.+)$/.exec(o("DownloadURL")),n=function(t,e){try{const i=(new DOMParser).parseFromString(t,"text/html"),o=[];if(i.querySelectorAll("img").forEach(t=>{const i=(t.getAttribute("srcset")??"").split(",").map(t=>t.trim().split(/\s+/)).filter(t=>t[0]).map(t=>({u:t[0],w:parseFloat(t[1]??"")||0})).sort((t,e)=>e.w-t.w)[0]?.u,s=t.getAttribute("src")||i,n=i&&/\dw$/.test(t.getAttribute("srcset")??"")?i:s;if(n)try{o.push(e?new URL(n,e).href:n)}catch{o.push(n)}}),!o.length){const t=i.querySelector("svg");t&&(t.getAttribute("xmlns")||t.setAttribute("xmlns","http://www.w3.org/2000/svg"),o.push(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t.outerHTML)}`))}return o}catch{return[]}}(o("text/html"),location.href).filter(Qi),a=o("text/uri-list").split(/\r?\n/).map(t=>t.trim()).filter(t=>t&&!t.startsWith("#")&&Qi(t)),r=o("text/plain").trim(),l=/^\S+$/.test(r)&&Qi(r)?[r]:[],c=n.length?n:s?[s[2]]:a.length?a:l,d=new Set;return c.filter(t=>!d.has(t)&&!!d.add(t)).slice(0,20).map(t=>({kind:"url",url:t,name:s&&t===s[2]&&s[1]?to(s[1]):to(t)}))}const io=new Set(["image/png","image/jpeg","image/gif"]),oo=10485760,so=4096;const no=(t,e,i)=>new Promise((o,s)=>t.toBlob(t=>t?o(t):s(new Error("Couldn't convert the picture")),e,i));async function ao(t,e={}){let i=t.type||(/\.svg$/i.test(t.name)?"image/svg+xml":""),o=t;"image/svg+xml"!==i||t.type||(o=new Blob([await t.text()],{type:i}));const s=await function(t){const e=URL.createObjectURL(t);return new Promise((t,i)=>{const o=new Image;o.onload=()=>t(o),o.onerror=()=>i(new Error("This browser can't open that picture")),o.src=e}).finally(()=>setTimeout(()=>URL.revokeObjectURL(e),0))}(o);let n=s.naturalWidth||512,a=s.naturalHeight||512;const r="image/svg+xml"===i;if(e.trim&&"image/gif"!==i&&"image/jpeg"!==i){const e=function(t,e,i,o){const s=Math.min(o?2:1,so/Math.max(e,i)),n=document.createElement("canvas");n.width=Math.max(1,Math.round(e*s)),n.height=Math.max(1,Math.round(i*s));const a=n.getContext("2d",{willReadFrequently:!0});let r;a.drawImage(t,0,0,n.width,n.height);try{r=Yi(a.getImageData(0,0,n.width,n.height).data,n.width,n.height)}catch{return}if(!r)return;const l=r.x1-r.x0,c=r.y1-r.y0;if(l>=n.width-2&&c>=n.height-2)return;const d=document.createElement("canvas");return d.width=l,d.height=c,d.getContext("2d").drawImage(n,r.x0,r.y0,l,c,0,0,l,c),{canvas:d,width:l/(o?2:1),height:c/(o?2:1)}}(s,n,a,r);if(e){let i=await no(e.canvas,"image/png");if(i.size>oo){const t=.9*Math.sqrt(oo/i.size),o=document.createElement("canvas");o.width=Math.max(1,Math.round(e.canvas.width*t)),o.height=Math.max(1,Math.round(e.canvas.height*t)),o.getContext("2d").drawImage(e.canvas,0,0,o.width,o.height),i=await no(o,"image/png")}if(i.size<=oo){const o=t.name.replace(/\.[^.]+$/,"")||"picture";return{file:new File([i],`${o}.png`,{type:"image/png"}),width:e.width,height:e.height,trimmed:!0}}}}if(io.has(i)&&t.size<=oo&&Math.max(n,a)<=so)return{file:t,width:n,height:a};if("image/gif"===i&&t.size<=oo)return{file:t,width:n,height:a};const l=Math.min(r?2:1,so/Math.max(n,a)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(n*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(s,0,0,c.width,c.height);let d=await no(c,"image/png");if(i="image/png",d.size>oo&&(d=await no(c,"image/jpeg",.9),i="image/jpeg"),d.size>oo)throw new Error("That picture is too big, even made smaller");const h=t.name.replace(/\.[^.]+$/,"")||"picture";return n=c.width/(r?2:1),a=c.height/(r?2:1),{file:new File([d],`${h}.${"image/png"===i?"png":"jpg"}`,{type:i}),width:n,height:a}}function ro(t){return new Promise(e=>{const i=new Image,o=setTimeout(()=>e(void 0),8e3);i.onload=()=>{clearTimeout(o),e(i.naturalWidth?{width:i.naturalWidth,height:i.naturalHeight}:void 0)},i.onerror=()=>{clearTimeout(o),e(void 0)},i.src=t})}function lo(t){if(t.startsWith("/"))return t;try{const e=new URL(t);return e.pathname+e.search}catch{return t}}function co(t,e,i){const o=e.width,s=e.height,n=t?.width||.4*o,a=t?.height||.5*s,r=Math.min(.6*o/n,.6*s/a,1),l=n*r*100/o,c=a*r*100/s,d=i?i.x:50,h=i?i.y:50,p=t=>Math.round(100*t)/100;return{x:p(Math.max(0,Math.min(100-l,d-l/2))),y:p(Math.max(0,Math.min(100-c,h-c/2))),width:p(l),height:p(c)}}const ho=["x","y","width","height","rotation","hidden"];function po(t,e,i){if(!i||!t)return e;const o={},s={};for(const[t,i]of Object.entries(e))(ho.includes(t)?o:s)[t]=i;if(!Object.keys(o).length)return e;const n={...t.layouts?.[i]??{},...o};for(const t of Object.keys(n))void 0===n[t]&&delete n[t];return{...s,layouts:{...t.layouts??{},[i]:n}}}function uo(t,e){const i=e?t.layouts?.[e]:void 0;return i?{...t,...i}:t}const go=["x","y","width","height","rotation","opacity","hidden","background","color","radius","blur"];function mo(t,e,i){if(!i||!t)return e;const o={},s={};for(const[t,i]of Object.entries(e))(go.includes(t)?o:s)[t]=i;if(!Object.keys(o).length)return e;const n={...t.scenes?.[i]??{},...o};for(const t of Object.keys(n))void 0===n[t]&&delete n[t];const a={...t.scenes??{},[i]:n};return Object.keys(n).length||delete a[i],{...s,scenes:Object.keys(a).length?a:void 0}}function fo(t,e){const i=e?t.scenes?.[e]:void 0;return i?{...t,...i}:t}const bo=["x","y","width","height","rotation","opacity","hidden","background","background_gradient","background_image","background_opacity","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","skew_x","skew_y","warp","crop","transition","animation","origin","font","font_scale","bleed","auto_color","text_shadow","interactive","overflow","css"];function vo(t,e,i){if(void 0===i||i<0||!t?.overrides?.[i])return e;const o={},s={};for(const[t,i]of Object.entries(e))(bo.includes(t)?o:s)[t]=i;if(!Object.keys(o).length)return e;const n={...t.overrides[i].set??{},...o};for(const t of Object.keys(n))void 0===n[t]&&delete n[t];const a=t.overrides.map((t,e)=>e===i?{...t,set:n}:t);return{...s,overrides:a}}function yo(t,e){const i=void 0!==e&&e>=0?t.overrides?.[e]:void 0;return i?.set?{...t,...i.set}:t}function _o(t,e){const i=e?t.layouts?.find(t=>t.id===e)?.design:void 0,o=i&&i.width>0&&i.height>0?i:t.design,s=Math.max(1,Math.round(Number(o?.pages)||1)),n=Math.max(1,Math.round(Number(o?.pages_across)||1));return o&&(s>1||n>1)?{...o,height:o.height*s,width:o.width*n,pages:s,pages_across:n}:o}function xo(t){return t?t.width/Math.max(1,Math.round(Number(t.pages_across)||1)):0}function wo(t){if(!t)return 0;const e=Math.max(1,Math.round(Number(t.pages)||1));return t.height/e}function $o(t,e,i){return"number"==typeof t?Math.round(t*e/i*100)/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(parseFloat(t)*e/i*100)/100+"%":t}function ko(t){const e=new Map;return t.forEach((t,i)=>{t.id&&(t.folder||t.share)&&e.set(t.id,i)}),e}function So(t){const e=ko(t),i=[],o=new Map;t.forEach((s,n)=>{const a=void 0!==s.parent?e.get(s.parent):void 0;if(void 0===a||a===n||s.share&&t[a].share)i.push(n);else{const t=o.get(a)??[];t.push(n),o.set(a,t)}});const s=new Set,n=t=>{if(!s.has(t)){s.add(t);for(const e of o.get(t)??[])n(e)}};return i.forEach(n),t.forEach((t,e)=>{if(!s.has(e)){for(const[t,i]of o)i.includes(e)&&o.set(t,i.filter(t=>t!==e));i.push(e),n(e)}}),i.sort((t,e)=>t-e),{top:i,kids:o}}function Mo(t,e){const{kids:i}=So(t),o=[],s=t=>{for(const n of i.get(t)??[])o.includes(n)||n===e||(o.push(n),s(n))};return s(e),o}let Co=0;function Eo(t){return`${t}_${Date.now().toString(36)}${(++Co).toString(36)}`}function Lo(t,e,i){if(!t||!e||!i||i.length<8||!i.some(t=>Number(t)))return;const o=i.map(t=>Number(t)||0),s=o[0]/100*t,n=o[1]/100*e,a=t+o[2]/100*t,r=o[3]/100*e,l=t+o[4]/100*t,c=e+o[5]/100*e,d=o[6]/100*t,h=e+o[7]/100*e,p=s-a+l-d,u=n-r+c-h,g=a-l,m=d-l,f=r-c,b=h-c,v=g*b-m*f;if(!v)return;const y=(p*b-m*u)/v,_=(g*u-p*f)/v,x=d-s+_*d,w=r-n+y*r,$=h-n+_*h,k=t=>Number(t.toFixed(8));return`matrix3d(${k((a-s+y*a)/t)}, ${k(w/t)}, 0, ${k(y/t)}, ${k(x/e)}, ${k($/e)}, 0, ${k(_/e)}, 0, 0, 1, 0, ${k(s)}, ${k(n)}, 0, 1)`}function Ao(t){if(!t||"undefined"==typeof performance||!performance.getEntriesByName)return 0;try{const e=new URL(t,location.href).href,i=performance.getEntriesByName(e)[0];return i&&(i.decodedBodySize||i.encodedBodySize||i.transferSize)||0}catch{return 0}}const To=t=>`${(t/1048576).toFixed(1)} MB`;function zo(t){const e=(t.layers??[]).map((t,e)=>{const i=function(t){let e=1;const i=[];let o;const s=Array.isArray(t.effects)?t.effects:[],n=s.filter(t=>t&&"backdrop_blur"===t.type).length+(/backdrop-filter/.test(String(t.css??""))?1:0);n&&(e+=6*n,i.push(n>1?`${n} background blurs`:"background blur"),o="Background blur redraws whatever is behind on every change. A see-through colour looks close and costs little.");const a=s.filter(t=>t&&/blur|shadow|glow|stroke/.test(String(t.type))&&"backdrop_blur"!==t.type).length;if(a&&(e+=1.5*a,i.push(`${a} effect${a>1?"s":""}`)),t.video){const s=/camera|webrtc|go2rtc|youtube/.test(String(t.video.source??""));e+=s?10:8,i.push(s?"live stream":"video"),o??="Videos and streams keep the tablet busy all the time. Hide them with a condition when nobody's looking."}t.background_video&&(e+=8,i.push("video background"));const r=t.picture?.url??t.background_image?.url;if(r){const t=Ao(r);e+=1+Math.min(10,t/524288),t>1572864?(i.push(`picture ${To(t)}`),o??=`This picture is ${To(t)}. Saving it at the screen's size (about 1.5 MB or less) loads faster and uses less memory.`):i.push("picture")}if(t.animation&&t.animation.type&&"none"!==t.animation.type){const o="infinite"===t.animation.repeat||/pulse|spin|float|glow|breathe|shimmer/.test(String(t.animation.type));e+=o?3:1,i.push(o?"looping animation":"animation")}return t.blend_mode&&"normal"!==t.blend_mode&&(e+=1,i.push(`${t.blend_mode} blend`)),t.card&&(e+=1.5),{cost:e,why:i,tip:o}}(t);return{index:e,name:t.name??`Layer ${e+1}`,...i}});let i=e.reduce((t,e)=>t+e.cost,0);t.background_video&&(i+=8);const o=Ao(t.background_image?.url);i+=t.background_image?1+Math.min(10,o/524288):0;return{score:i,level:i<45?"light":i<90?"medium":"heavy",items:e.filter(t=>t.why.length).sort((t,e)=>e.cost-t.cost)}}const No=["#ffffff","#000000","#03a9f4","#ff9800","#4caf50","#f44336","#9c27b0","#ffeb3b","transparent"];function Po(t){const{dialog:e,view:i}=t,o=Te(),s=window.matchMedia("(max-width: 700px)"),n=window.matchMedia("(pointer: coarse)"),a=e.querySelector(".pmenu"),r=e.querySelector(".pm-back"),l=e.querySelector(".p-strip"),c=e.querySelector(".p-title"),d=e.querySelector(".p-hint"),h=e.querySelector(".p-ht");let p="",u="move",g=!1;const m=()=>e.classList.contains("phone"),f=()=>{const t=(()=>{try{return JSON.parse(o.configJson??"null")??void 0}catch{return}})()?.layers?.[o.selected];return t?fo(uo(t,o.layout||void 0),o.scene||void 0):void 0},b=(t,e=!0)=>o.dispatchEvent(new CustomEvent("set-layer",{detail:{patch:t,commit:e}})),v=t=>o.dispatchEvent(new CustomEvent("menu",{detail:t}));let y=0;const _=(t,e)=>{if(e)try{if(localStorage.getItem(`layer-card-hint-${e}`))return;localStorage.setItem(`layer-card-hint-${e}`,"1")}catch{}d.textContent=t,d.classList.add("on"),clearTimeout(y),y=window.setTimeout(()=>d.classList.remove("on"),3200)},x=i=>{p=i,e.classList.toggle("page-open",!!i&&m());const o=t.editor();o&&(m()?o.setAttribute("sheet",i||"layers"):o.removeAttribute("sheet")),h.textContent="layers"===i?"Layers":"add"===i?"Add":"settings"===i?f()?.name??"Settings":"","add"!==i&&v("close-popups")},w=t=>null==t||""===t?"–":"number"==typeof t?Math.round(10*t)/10+"%":String(t),$=(t,e)=>{if("string"==typeof t&&/px$/.test(t))return`${Math.max(1,Math.round(parseFloat(t)+4*e))}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,o=Math.max(.5,Math.round(10*(i+e))/10);return"string"==typeof t?`${o}%`:o},k=t=>t.text?"text":t.shape?"shape":t.control?"control":t.picture?"picture":t.card?"card":"other",S=(t,e)=>{const i=document.createElement("div");i.className="sw";for(const o of No){const s=document.createElement("button");s.style.background="transparent"===o?"repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px":o,s.title=o,(t??"").toLowerCase()===o&&s.classList.add("on"),s.addEventListener("click",()=>e(o)),i.appendChild(s)}const o=document.createElement("label");o.title="Any colour";const s=document.createElement("input");return s.type="color",s.value=/^#[0-9a-f]{6}$/i.test(t??"")?t:"#03a9f4",s.addEventListener("input",()=>e(s.value)),o.appendChild(s),i.appendChild(o),i},M=(t,e,i,o,s)=>{const n=document.createElement("input");return n.type="range",n.min=String(t),n.max=String(e),n.step=String(i),n.value=String(o),n.addEventListener("input",()=>s(Number(n.value),!1)),n.addEventListener("change",()=>s(Number(n.value),!0)),n},C=t=>{const e=document.createElement("div");return e.innerHTML=t,e.firstElementChild},E=t=>C(`<div class="lbl">${t}</div>`),L=(t,e,i="pb")=>{const o=document.createElement("button");return o.className=i,o.textContent=t,o.addEventListener("click",e),o},A=()=>{const i=f();if(l.textContent="",e.querySelectorAll(".p-chips [data-chip]").forEach(t=>t.classList.toggle("on",t.dataset.chip===u)),i)if("move"===u){const e=C(`<div class="row"><div class="num"><small>X</small><b class="vx">${w(i.x)}</b></div><div class="num"><small>Y</small><b class="vy">${w(i.y)}</b></div></div>`);l.appendChild(e);const o=C('<div class="row"></div>');for(const[e,i]of[["ArrowLeft","◀"],["ArrowUp","▲"],["ArrowDown","▼"],["ArrowRight","▶"]])o.appendChild(L(i,()=>t.card()?.nudge(e,g)));const s=L(g?"10 px":"1 px",()=>{g=!g,s.textContent=g?"10 px":"1 px"});s.classList.add("wide"),o.appendChild(s),l.appendChild(o),l.appendChild(C('<div class="muted">Drag anywhere on the canvas to move it, finer than your finger.</div>'))}else if("size"===u){for(const t of["width","height"]){const e=C('<div class="row"></div>'),o=C(`<div class="num"><small>${"width"===t?"Width":"Height"}</small><b class="v${t[0]}">${w(i[t])}</b></div>`);e.appendChild(L("−",()=>b({[t]:$(f()?.[t],-1)}))),e.appendChild(o),e.appendChild(L("+",()=>b({[t]:$(f()?.[t],1)}))),l.appendChild(e)}l.appendChild(E(`Rotation <span class="vr">${Math.round(Number(i.rotation??0))}°</span>`)),l.appendChild(M(-180,180,1,Number(i.rotation??0),(t,e)=>b({rotation:t||void 0},e)))}else if("style"===u){const t=k(i);if("text"===t){l.appendChild(E("Text colour")),l.appendChild(S(i.text?.color,t=>b({text:{...f().text,color:t}}))),l.appendChild(E("Size")),l.appendChild(M(8,160,1,Number(i.text?.size??24),(t,e)=>b({text:{...f().text,size:t}},e)));const t=C('<div class="row"></div>'),e=Number(i.text?.weight??400)>=600||"bold"===i.text?.weight,o=L("B  Bold",()=>b({text:{...f().text,weight:e?400:700}}));o.classList.add("wide"),e&&o.classList.add("on"),t.appendChild(o);for(const[e,o]of[["left","⟸"],["center","≡"],["right","⟹"]]){const s=L(o,()=>b({text:{...f().text,align:e}}));(i.text?.align??"left")===e&&s.classList.add("on"),t.appendChild(s)}l.appendChild(t)}else"shape"===t?(l.appendChild(E("Fill")),l.appendChild(S(i.shape?.fill,t=>b({shape:{...f().shape,fill:t,gradient:void 0}})))):"control"===t?(l.appendChild(E("Colour")),l.appendChild(S(i.control?.color,t=>b({control:{...f().control,color:t}})))):(l.appendChild(E("Background")),l.appendChild(S("string"==typeof i.background?i.background:void 0,t=>b({background:"transparent"===t?void 0:t}))));if("text"!==t){const e="shape"===t&&"rectangle"===(i.shape?.type??"rectangle"),o=e?Number(i.shape?.radius??0):parseFloat(String(i.radius??0))||0;l.appendChild(E("Corners")),l.appendChild(M(0,80,1,o,(t,i)=>b(e?{shape:{...f().shape,radius:t||void 0}}:{radius:t||void 0},i)))}l.appendChild(E("Opacity")),l.appendChild(M(0,1,.01,Number(i.opacity??1),(t,e)=>b({opacity:t>=1?void 0:t},e)))}else if("entity"===u){const e=k(i),s="control"===e?i.control?.entity:"card"===e?i.card?.entity:i.entity;if("text"===e)l.appendChild(C('<div class="muted">Text shows live values: double-tap the text, then ＋ Value.</div>')),l.appendChild(L("✎ Edit the text",()=>o.dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:o.selected,selectAll:!1}})),"pb wide"));else if("control"===e||"card"===e||i.entity){const i=t=>{const i=f();b("control"===e?{control:{...i.control,entity:t}}:"card"===e?{card:{...i.card,entity:t}}:{entity:t||void 0})},o=t.hass();if(o&&customElements.get("ha-selector")){const t=document.createElement("ha-selector");t.className="ent",t.hass=o,t.selector={entity:{}},t.value=s,t.label="Entity",t.addEventListener("value-changed",t=>{t.stopPropagation(),i(String(t.detail?.value??""))}),l.appendChild(t)}else{const t=document.createElement("select"),e=s?.split(".")[0],n=Object.keys(o?.states??{}).filter(t=>!e||t.startsWith(`${e}.`)).sort();t.innerHTML=n.map(t=>`<option value="${t}" ${t===s?"selected":""}>${String(o?.states[t]?.attributes?.friendly_name??t).replace(/</g,"&lt;")}</option>`).join(""),t.addEventListener("change",()=>i(t.value)),l.appendChild(t)}}else l.appendChild(C('<div class="muted">This layer doesn\'t follow an entity. You can show it only when an entity is on, in All settings › When.</div>')),l.appendChild(L("⋯ All settings",()=>x("settings"),"pb wide"))}else if("tap"===u){const t=i.tap_action?.action??"none",e=i.control?.entity??i.card?.entity??i.entity;l.appendChild(E("When tapped"));const o=C('<div class="row"></div>'),s=[["none","Nothing"],["toggle","Toggle"],["more-info","More info"]];for(const[i,n]of s){const s=L(n,()=>b({tap_action:"none"===i?void 0:{action:i,...e?{entity:e}:{}}}),"pb wide");t===i&&s.classList.add("on"),o.appendChild(s)}l.appendChild(o);const n=!["none","toggle","more-info"].includes(t);l.appendChild(L(n?`${t}… (change in All settings)`:"Other: open a page, a popup, a scene…",()=>x("settings"),"pb wide"))}},T=()=>{const t=o.selected>=0;e.classList.toggle("has-sel",t&&m());const i=f();c.textContent=t?i?.name??"Layer":"Layer Card";const s=e.querySelector('.p-acts [data-p="lock"]');s?.classList.toggle("on",!!i?.locked),s&&(s.lastChild.textContent=i?.locked?"Locked":"Lock")};let z=0;let N=-1;const P=()=>{if(T(),m()){if(o.selected>=0&&o.selected!==N){u="move",A(),"layers"!==p&&"add"!==p||x("");const e=o.selected;window.setTimeout(()=>{0===z&&o.selected===e&&(e=>{const i=t.card(),s=o.rects[e];if(!i||!s?.width||!s.height)return;let n=i.viewInfo;const a=s.width*n.scale,r=s.height*n.scale;if(a<120||r<40){const t=Math.min(4,Math.max(n.scale,Math.min(.55*n.viewW/s.width,.4*n.viewH/s.height)));i.zoomTo(t),n=i.viewInfo}const l=n.offsetX+(s.left+s.width/2)*n.scale,c=n.offsetY+(s.top+s.height/2)*n.scale;(!(l>40&&l<n.viewW-40&&c>40&&c<n.viewH-40)||a<120||r<40)&&i.panBy(n.viewW/2-l,.45*n.viewH-c)})(e)},260),_("Tip: drag anywhere on the canvas to move it","remote-drag")}else o.selected>=0&&A();o.selected<0&&"settings"===p&&x(""),N=o.selected}},O=()=>{T(),m()&&o.selected>=0&&(()=>{const t=f();if(!t)return;const e=(t,e)=>{const i=l.querySelector(t);i&&(i.textContent=e)};e(".vx",w(t.x)),e(".vy",w(t.y)),e(".vw",w(t.width)),e(".vh",w(t.height)),e(".vr",`${Math.round(Number(t.rotation??0))}°`)})()},R=()=>{a.classList.remove("on"),r.classList.remove("on")};a.innerHTML=[...e.querySelectorAll(".menubar > .m")].map(t=>`<h4>${t.querySelector(":scope > button").textContent??""}</h4>${[...t.querySelectorAll(".menu button")].map(t=>t.outerHTML).join("")}`).join(""),r.addEventListener("pointerdown",R),a.querySelectorAll("button[data-a]").forEach(e=>e.addEventListener("click",()=>{R(),t.act(e.dataset.a)}));e.querySelectorAll("[data-p]").forEach(e=>e.addEventListener("click",i=>{i.stopPropagation(),(e=>{if("menu"===e){const e=t.flags();a.querySelectorAll("button.tg").forEach(t=>t.classList.toggle("on",!!e[t.dataset.a])),a.classList.add("on"),r.classList.add("on")}else"back"===e?x(""):"layers"===e?x("layers"):"settings"===e?x("settings"):"add"===e?(x("add"),v("add")):"card"===e?t.act("view-page"):"scenes"===e?t.act("scenes"):"lock"===e?b({locked:!f()?.locked||void 0}):v(e)})(e.dataset.p)})),e.querySelectorAll(".p-chips [data-chip]").forEach(t=>t.addEventListener("click",()=>{u=t.dataset.chip,A()}));const j=new Map;let B,F;const D=()=>{const[t,e]=[...j.values()];return{d:Math.hypot(t.x-e.x,t.y-e.y),x:(t.x+e.x)/2,y:(t.y+e.y)/2}},I=(t,e)=>t.composedPath().some(t=>e.some(e=>t?.classList?.contains?.(e))),q=t=>{const e=t.composedPath().find(t=>t?.classList?.contains?.("box"));return void 0!==e?.dataset?.i?Number(e.dataset.i):-1},W=e=>{if("touch"===e.pointerType&&(z=Math.max(0,z-1)),j.has(e.pointerId))if(j.delete(e.pointerId),B)e.stopPropagation(),j.size<2&&(B=void 0);else if(F&&e.pointerId===F.id){const i=!F.moved&&"pointerup"===e.type,{remote:s,box:n}=F;F=void 0,s||e.stopPropagation(),i&&(s&&t.card()?.cancelDrag(),n>=0?(o.selected=n,o.dispatchEvent(new CustomEvent("select",{detail:n}))):v("deselect"))}},H=t=>t.preventDefault(),U=t=>{t.touches.length>1&&t.preventDefault()};let J,V;e.addEventListener("gesturestart",H),e.addEventListener("gesturechange",H),e.addEventListener("touchmove",U,{passive:!1});let Y=0;i.addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(J=0===j.size?{id:t.pointerId,x:t.clientX,y:t.clientY,t:t.timeStamp}:void 0)},!0),i.addEventListener("pointerup",t=>{const e=J;if(!e||t.pointerId!==e.id||"pointerup"!==t.type)return;if(J=void 0,Math.hypot(t.clientX-e.x,t.clientY-e.y)>12||t.timeStamp-e.t>400)return V=void 0;const o=V;if(V={x:t.clientX,y:t.clientY,t:t.timeStamp},!o||t.timeStamp-o.t>420||Math.hypot(t.clientX-o.x,t.clientY-o.y)>30)return;V=void 0,Y=performance.now();const s=t.composedPath()[0]??i,n=t.clientX,a=t.clientY;setTimeout(()=>s.dispatchEvent(new MouseEvent("dblclick",{bubbles:!0,composed:!0,clientX:n,clientY:a,detail:2})))},!0),i.addEventListener("dblclick",t=>{t.isTrusted&&performance.now()-Y<600&&t.stopPropagation()},!0),i.addEventListener("pointerdown",i=>{if("touch"===i.pointerType)if(z++,j.set(i.pointerId,{x:i.clientX,y:i.clientY}),2===j.size)i.stopPropagation(),i.preventDefault(),t.card()?.cancelDrag(),F=void 0,B=D();else if(1===j.size&&(m()||e.classList.contains("tablet")&&"move"===(t.tool?.()??"move")&&!(t=>I(t,["handle","rotate","mode-bar","pv","gear","lc-text-edit","box","anchor"]))(i))&&!(t=>I(t,["handle","rotate","mode-bar","pv","gear","lc-text-edit"])||(o.selected>=0?I(t,["selected"]):I(t,["box"])))(i)){i.stopPropagation(),i.preventDefault();const e=m()&&o.selected>=0&&!!t.card()?.remoteDrag(i,.5);F={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1,remote:e,box:q(i)}}},!0),i.addEventListener("pointermove",e=>{if(j.has(e.pointerId))if(j.set(e.pointerId,{x:e.clientX,y:e.clientY}),B&&j.size>=2){e.stopPropagation();const o=D(),s=i.getBoundingClientRect();B.d>0&&o.d>0&&t.card()?.zoomTo(t.card().viewInfo.scale*o.d/B.d,o.x-s.left,o.y-s.top),t.card()?.panBy(o.x-B.x,o.y-B.y),B=o}else if(F&&e.pointerId===F.id){const i=e.clientX-F.x,o=e.clientY-F.y;if(!F.moved&&Math.hypot(i,o)<8)return void(F.remote||e.stopPropagation());if(F.moved=!0,F.remote)return;e.stopPropagation(),t.card()?.panBy(i,o),F.x=e.clientX,F.y=e.clientY}},!0),i.addEventListener("pointerup",W,!0),i.addEventListener("pointercancel",W,!0);const G=e.querySelector(".st-hint"),X=()=>{const i=n.matches||s.matches;e.classList.toggle("touch",i),e.classList.toggle("tablet",n.matches&&!s.matches),t.editor()?.toggleAttribute("touch",i),G&&(G.textContent=i?"Pinch to zoom · drag the empty canvas to pan · hold a layer for its menu · double-tap text to type":"Space+drag pans · Ctrl+wheel zooms · wheel scrolls");const o=m();e.classList.toggle("phone",s.matches),o!==s.matches&&(x(""),requestAnimationFrame(()=>{const e=t.card();e?.zoomTo(0);const i=e?.viewInfo;if(e&&i&&s.matches&&i.canvasW){const t=Math.min((i.viewW-16)/i.canvasW,(i.viewH-24)/i.canvasH);t>i.scale&&e.zoomTo(t)}})),T(),m()&&(A(),_("Tap a layer · pinch to zoom · two fingers to pan","phone-intro"))},K=window.visualViewport;let Z=0;const Q=()=>{if(!K)return;const t=window.innerHeight-K.height,i=e.classList.contains("touch")&&t>120;e.classList.toggle("kb",i),i?(e.style.setProperty("--lc-vvh",`${Math.round(K.height)}px`),e.style.setProperty("--lc-vvtop",`${Math.round(K.offsetTop)}px`),clearTimeout(Z),Z=window.setTimeout(()=>{const t=(()=>{let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0})();t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)&&t.scrollIntoView({block:"center"})},60)):(e.style.removeProperty("--lc-vvh"),e.style.removeProperty("--lc-vvtop"))};return K?.addEventListener("resize",Q),K?.addEventListener("scroll",Q),o.addEventListener("select",P),o.addEventListener("config-json",O),o.addEventListener("state",O),s.addEventListener("change",X),n.addEventListener("change",X),X(),()=>{s.removeEventListener("change",X),n.removeEventListener("change",X),o.removeEventListener("select",P),o.removeEventListener("config-json",O),o.removeEventListener("state",O),clearTimeout(y),clearTimeout(Z),K?.removeEventListener("resize",Q),K?.removeEventListener("scroll",Q),e.removeEventListener("gesturestart",H),e.removeEventListener("gesturechange",H),e.removeEventListener("touchmove",U)}}let Oo,Ro,jo,Bo;let Fo;function Do(){return!!customElements.get("ha-selector")}function Io(t,e,i,o,s){return t&&Do()?W`<ha-selector
    class="ha-sel"
    .hass=${t}
    .selector=${e}
    .value=${i}
    .label=${s.label}
    .helper=${s.helper}
    .placeholder=${s.placeholder}
    .required=${!!s.required}
    @value-changed=${t=>{t.stopPropagation(),o(t.detail?.value)}}
    @config-changed=${t=>t.stopPropagation()}
  ></ha-selector>`:s.fallback()}function qo(t,e=!1,i){return{entity:{...t?.length?{filter:[{domain:t}]}:{},...e?{multiple:!0}:{},...i?{include_entities:i}:{}}}}function Wo(t,e){const i=t?.states?.[e];if(!i)return[["","State"]];const o=t=>{const e="object"==typeof t?JSON.stringify(t):String(t);return e.length>40?`${e.slice(0,40)}…`:e};return[["",`State — ${o(i.state)}`],...Object.entries(i.attributes??{}).map(([t,e])=>[t,`${t} — ${o(e)}`]),...["last_changed","last_updated"].filter(t=>i[t]).map(t=>[t,`${"last_changed"===t?"Last changed":"Last updated"} — ${o(i[t])}`])]}function Ho(t){const e=[];return"number"===t.show?e.push(""!==t.round?`number(${t.round})`:"number"):""!==t.round&&e.push(`round(${t.round})`),t.show&&"number"!==t.show&&e.push(t.show),e.push(...t.extra),t.unit&&e.push("unit"),t.textCase&&e.push(t.textCase),t.fallback&&e.push(`default('${t.fallback.replace(/'/g,"’")}')`),[`${t.entity}${t.attribute?`.${t.attribute}`:""}`,...e].join(" | ")}function Uo(t){const e=function(t){const[e,...i]=ai(t),o=oi.exec(e);if(o)return{entity:o[1]??o[2],attribute:o[3],filters:i}}(t),i={entity:e?.entity??"",attribute:e?.attribute??"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]};for(const t of e?.filters??[]){const e=/^(\w+)(?:\((.*)\))?$/.exec(t);if(!e)continue;const o=(e[2]??"").trim().replace(/^['"]|['"]$/g,"");"round"===e[1]?i.round=o||"0":"unit"===e[1]?i.unit=!0:"upper"===e[1]||"lower"===e[1]||"title"===e[1]?i.textCase=e[1]:"default"===e[1]?i.fallback=o:"number"===e[1]?(i.show="number",o&&(i.round=o)):["ago","time","date","datetime"].includes(e[1])&&!o?i.show=e[1]:i.extra.push(t)}return i}const Jo=[10,12,14,16,18,20,24,28,32,40,48,64,80,96,128,160,200];class Vo extends ct{constructor(){super(...arguments),this.content="",this.entityIds=[],this.inline=!1,this.boxStyle="",this.textCss="",this.selectAll=!1,this._source=!1,this._focused=!1,this._fonts=!1,this._fontQuery="",this._saveRange=()=>{const t=this._selection(),e=this._root;if(!t||!t.rangeCount||!e)return;const i=t.getRangeAt(0);e.contains(i.commonAncestorContainer)&&(this._range=i.cloneRange())},this._changed=()=>{clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._emit(),250)}}get _root(){return this.renderRoot?.querySelector(".rt")??null}_selection(){const t=this.shadowRoot;return t?.getSelection?.()??document.getSelection()}_restoreRange(){const t=this._root;if(!t)return;t.focus();const e=this._selection();e&&this._range&&(e.removeAllRanges(),e.addRange(this._range))}updated(t){const e=this._root;var i;if(e&&!this._source&&this.content!==this._last&&(this._last=this.content,e.innerHTML=(fi(i=this.content??"")?wi(i):i.split("\n").map(t=>`<div>${bi(t)||"<br>"}</div>`).join("")).replace(/\{\{\s*(.+?)\s*\}\}/g,(t,e)=>`<span class="chip" contenteditable="false" data-expr="${bi(e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">"))}"></span>`)),e&&(t.has("hass")||t.has("content"))&&this._labelBlocks(),e&&this.inline&&!this._focused){this._focused=!0,e.focus();const t=this._selection(),i=document.createRange();i.selectNodeContents(e),this.selectAll||i.collapse(!1),t?.removeAllRanges(),t?.addRange(i)}}get popupOpen(){return!!this._block||this._fonts}closePopup(){this._block=void 0,this._fonts=!1}flush(){clearTimeout(this._timer),this._source||this._emit()}connectedCallback(){super.connectedCallback(),document.addEventListener("selectionchange",this._saveRange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("selectionchange",this._saveRange)}_labelBlocks(){for(const t of this._root?.querySelectorAll(".chip")??[]){const e=t.dataset.expr??"",i=Uo(e),o=this.hass?.states?.[i.entity]?.attributes?.friendly_name??i.entity,s=ui(`{{ ${e} }}`,this.hass)||"—";t.textContent!==s&&(t.textContent=s),t.title=`${o} · ${i.attribute||"state"}\n{{ ${e} }}\nClick to change`}}_emit(){const t=this._root;if(!t)return;const e=function(t){const e=wi(t.innerHTML);if(/<(b|strong|i|em|u|s|strike|span)\b|style=/i.test(e))return e;const i=document.createElement("div");i.innerHTML=e;const o=[];let s="";for(const t of[...i.childNodes])"DIV"===t.nodeName?(s&&o.push(s),s="",o.push(t.innerHTML.replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&nbsp;/g," "))):"BR"===t.nodeName?(o.push(s),s=""):s+=t.textContent??"";s&&o.push(s);const n=o.join("\n").replace(/\u00a0/g," ");return fi(n)?e:n}(t);this._last=e,this.dispatchEvent(new CustomEvent("content-changed",{detail:e}))}_chipsInRange(){const t=this._range,e=this._root;return t&&e?[...e.querySelectorAll(".chip")].filter(e=>t.intersectsNode(e)):[]}_chipWrap(t){const e=t.parentElement;if(e&&"SPAN"===e.tagName&&e!==this._root&&1===e.childNodes.length)return e;const i=document.createElement("span");return t.replaceWith(i),i.appendChild(t),i}_chipsOn(t,e){if(!t.length)return!1;const i={bold:t=>Number(t.fontWeight)>=600,italic:t=>"italic"===t.fontStyle};if("underline"===e||"strikeThrough"===e){const i="underline"===e?"underline":"line-through";return t.every(t=>this._decoOf(t).has(i))}const o=i[e];return!!o&&t.every(t=>o(getComputedStyle(t)))}_decoOf(t){const e=new Set;for(let i=t;i&&i!==this._root;i=i.parentElement)for(const t of(getComputedStyle(i).textDecorationLine||"").split(" "))t&&"none"!==t&&e.add(t);return e}_formatChips(t,e,i,o=!1){if(!t.length)return;const s=e=>{for(const i of t){const t=this._chipWrap(i),s=new Set((t.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t));if(o){s.delete(e);for(let i=t.parentElement;i&&i!==this._root&&"SPAN"===i.tagName&&(getComputedStyle(i).textDecorationLine||"").includes(e);i=t.parentElement){const o=i.cloneNode(!1);for(;t.nextSibling;)o.appendChild(t.nextSibling);i.after(t),o.childNodes.length&&t.after(o),i.childNodes.length||i.remove();for(const e of["fontWeight","fontStyle","fontFamily","fontSize","color"])i.style[e]&&!t.style[e]&&(t.style[e]=i.style[e]);const n=(i.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t&&t!==e);n.forEach(t=>s.add(t))}}else s.add(e);t.style.textDecorationLine=s.size?[...s].join(" "):""}};switch(e){case"bold":for(const e of t)this._chipWrap(e).style.fontWeight=o?"normal":"bold";break;case"italic":for(const e of t)this._chipWrap(e).style.fontStyle=o?"normal":"italic";break;case"underline":s("underline");break;case"strikeThrough":s("line-through");break;case"foreColor":for(const e of t)this._chipWrap(e).style.color=i??"";break;case"fontName":for(const e of t)this._chipWrap(e).style.fontFamily="inherit"===i?"":i??"";break;case"fontSize":for(const e of t)this._chipWrap(e).style.fontSize=i??"";break;case"removeFormat":for(const e of t){const t=e.parentElement;t&&"SPAN"===t.tagName&&t!==this._root&&1===t.childNodes.length&&t.replaceWith(e)}}}_targetAll(){const t=this._root;if(!t)return;const e=this._range;if(e&&!e.collapsed&&t.contains(e.commonAncestorContainer))return;const i=document.createRange();i.selectNodeContents(t),this._range=i}_cmd(t,e){this._targetAll(),this._restoreRange();const i=this._chipsInRange(),o=this._chipsOn(i,t);document.execCommand("styleWithCSS",!1,"true"),document.execCommand(t,!1,e),this._formatChips(i,t,e,o),this._saveRange(),this._emit()}_fontSize(t){this._targetAll(),this._restoreRange();const e=this._chipsInRange();document.execCommand("styleWithCSS",!1,"true"),document.execCommand("fontSize",!1,"7");const i=this._root;i?.querySelectorAll('[style*="xxx-large"]').forEach(e=>e.style.fontSize=`${t}px`),i?.querySelectorAll('font[size="7"]').forEach(e=>{const i=document.createElement("span");for(i.style.fontSize=`${t}px`;e.firstChild;)i.appendChild(e.firstChild);e.replaceWith(i)}),this._formatChips(e,"fontSize",`${t}px`),this._emit()}_align(t){const e=this._root;if(!e)return;this._restoreRange();const i=this._range,o=[...e.childNodes].filter(t=>!!i&&i.intersectsNode(t));let s;for(const t of[...e.childNodes])"DIV"!==t.nodeName?"BR"!==t.nodeName?(s||(s=document.createElement("div"),t.before(s)),s.appendChild(t)):(s||(s=document.createElement("div"),t.before(s)),t.remove(),s=void 0):s=void 0;let n=[...new Set(o.map(t=>t.parentNode===e?t:t.parentNode).filter(t=>!!t&&"DIV"===t.nodeName))];!n.length&&e.lastElementChild&&(n=[e.lastElementChild]);for(const e of n)e.style.textAlign=t,e.querySelectorAll("[style]").forEach(t=>t.style.removeProperty("text-align"));this._emit()}_font(t){this._fonts=!1,t&&Ci([t]),t?this._cmd("fontName",/\s/.test(t)?`'${t}'`:t):this._cmd("fontName","inherit")}_openBlock(t){const e=t?t.offsetTop+t.offsetHeight+46:46;this._block={el:t,at:this._range?.cloneRange(),b:t?Uo(t.dataset.expr??""):{entity:"",attribute:"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]},top:e}}_applyBlock(){const t=this._block;if(!t||!t.b.entity)return;const e=Ho(t.b);if(t.el)t.el.dataset.expr=e;else{const i=document.createElement("span");i.className="chip",i.contentEditable="false",i.dataset.expr=e;const o=this._root;o.focus();let s=t.at;s&&o.contains(s.commonAncestorContainer)||(s=document.createRange(),s.selectNodeContents(o.lastElementChild??o),s.collapse(!1)),s.deleteContents();const n=document.createTextNode(" ");s.insertNode(n),s.insertNode(i);const a=i.previousSibling;a&&(3!==a.nodeType||/\S$/.test(a.textContent??""))&&i.before(document.createTextNode(" ")),s.setStartAfter(n),s.collapse(!0);const r=this._selection();r?.removeAllRanges(),r?.addRange(s)}this._block=void 0,this._labelBlocks(),this._emit()}_removeBlock(){this._block?.el?.remove(),this._block=void 0,this._emit()}_renderBlockMenu(){const t=this._block,e=t.b,i=i=>this._block={...t,b:{...e,...i}},o=e.entity?ui(`{{ ${Ho(e)} }}`,this.hass):"";return W`<div class="pop" @mousedown=${t=>t.stopPropagation()}>
      ${this.inline?W`<div class="dlg-title">${t.el?"Change the value":"Insert a value"}</div>`:J}
      ${Io(this.hass,qo(),e.entity||void 0,t=>i({entity:"string"==typeof t?t:"",attribute:""}),{label:"Entity",fallback:()=>W`<label>Entity <input list="rte-ents" .value=${e.entity} placeholder="Search entities…"
            @change=${t=>i({entity:t.target.value.trim(),attribute:""})} /></label>
          <datalist id="rte-ents">${this.entityIds.map(t=>W`<option value=${t}>${this.hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}
      <label>Value <select @change=${t=>i({attribute:t.target.value})}>
        ${Wo(this.hass,e.entity).map(([t,i])=>W`<option value=${t} ?selected=${e.attribute===t}>${i}</option>`)}
      </select></label>
      <label>Show as <select @change=${t=>i({show:t.target.value})}>
        ${[["","As it is"],["number","Number in your language (1,234.5)"],["ago","How long ago (5 minutes ago)"],["time","Time"],["date","Date"],["datetime","Date and time"]].map(([t,i])=>W`<option value=${t} ?selected=${e.show===t}>${i}</option>`)}
      </select></label>
      <div class="grid2">
        <label>Round <select @change=${t=>i({round:t.target.value})}>
          ${[["","As is"],["0","Whole number"],["1","1 decimal"],["2","2 decimals"]].map(([t,i])=>W`<option value=${t} ?selected=${e.round===t}>${i}</option>`)}
        </select></label>
        <label>Case <select @change=${t=>i({textCase:t.target.value})}>
          ${[["","As is"],["upper","UPPER"],["lower","lower"],["title","Title Case"]].map(([t,i])=>W`<option value=${t} ?selected=${e.textCase===t}>${i}</option>`)}
        </select></label>
      </div>
      <label class="check"><input type="checkbox" .checked=${e.unit} @change=${t=>i({unit:t.target.checked})} /> Add the unit (°C, W, %…)</label>
      <label>When it has no value, show <input type="text" .value=${e.fallback} placeholder="nothing"
        @change=${t=>i({fallback:t.target.value})} /></label>
      <div class="muted">Shows: <b>${o||"—"}</b></div>
      <div class="row">
        <button class="primary" ?disabled=${!e.entity} @click=${()=>this._applyBlock()}>${t.el?"Done":"Insert"}</button>
        ${t.el?W`<button @click=${()=>this._removeBlock()}>Remove</button>`:J}
        <button @click=${()=>this._block=void 0}>Cancel</button>
      </div>
    </div>`}_renderFonts(){const t=this._fontQuery.toLowerCase(),e=$i.filter(e=>!t||e.toLowerCase().includes(t));return W`<div class="pop fonts" @mousedown=${t=>t.stopPropagation()}>
      ${this.inline?W`<div class="dlg-title">Font</div>`:J}
      <input type="text" placeholder="Search, or type any Google Font name" .value=${this._fontQuery}
        @input=${t=>this._fontQuery=t.target.value}
        @keydown=${t=>"Enter"===t.key&&this._fontQuery.trim()&&this._font(this._fontQuery.trim())} />
      <div class="font-list">
        <button class="font-item" @click=${()=>this._font("")}>Default font</button>
        ${e.map(t=>W`<button class="font-item" style="font-family:'${t}'" @click=${()=>this._font(t)}>${t}</button>`)}
        ${this._fontQuery.trim()&&!e.some(e=>e.toLowerCase()===t)?W`<button class="font-item" style="font-family:'${this._fontQuery.trim()}'" @click=${()=>this._font(this._fontQuery.trim())}>Use “${this._fontQuery.trim()}”</button>`:J}
      </div>
      <div class="muted">Google Fonts load from the internet on each device.</div>
    </div>`}render(){const t=t=>t.preventDefault(),e=(e,i,o,s="")=>W`<button class="tb ${s}" title=${i} @mousedown=${t} @click=${o}>${e}</button>`,i=!!this.baseColor&&gt(ut(this.baseColor)??[0,0,0,1])>.6;return W`
      <div class="toolbar">
        ${e("B","Bold",()=>this._cmd("bold"),"b")}
        ${e("I","Italic",()=>this._cmd("italic"),"i")}
        ${e("U","Underline",()=>this._cmd("underline"),"u")}
        ${e("S","Strikethrough",()=>this._cmd("strikeThrough"),"s")}
        <span class="sep"></span>
        <button class="tb font-btn" title="Font" @mousedown=${t} @click=${()=>{this._fonts=!this._fonts,this._fonts&&Ci($i)}}>Font ▾</button>
        <select class="tb" title="Size" @change=${t=>{const e=Number(t.target.value);t.target.value="",e&&this._fontSize(e)}}><option value="">Size</option>${Jo.map(t=>W`<option value=${t}>${t}px</option>`)}</select>
        <label class="tb colour" title="Colour" @mousedown=${()=>this._saveRange()}>A<input type="color"
          @input=${t=>this._cmd("foreColor",t.target.value)} /></label>
        <span class="sep"></span>
        ${e("⟸","Align the paragraph left",()=>this._align("left"))}
        ${e("≡","Centre the paragraph",()=>this._align("center"))}
        ${e("⟹","Align the paragraph right",()=>this._align("right"))}
        <span class="sep"></span>
        ${e("＋ Value","Insert a value from an entity",()=>this._openBlock(),"value")}
        ${e("⌫","Clear formatting",()=>this._cmd("removeFormat"))}
        <button class="tb src ${this._source?"on":""}" title="Edit the source" @click=${()=>{this._source=!this._source,this._last=void 0}}>&lt;/&gt;</button>
      </div>
      ${this._source?W`<textarea class="source" rows="5" .value=${this.content??""}
            @input=${t=>this.dispatchEvent(new CustomEvent("content-changed",{detail:t.target.value}))}></textarea>`:W`<div class="rt ${i?"dark":""}" contenteditable="true" spellcheck="false"
            style=${this.inline?`${this.textCss};${this.boxStyle}`:this.baseFont?`font-family:${this.baseFont}`:""}
            @input=${this._changed} @blur=${()=>this._emit()} @keyup=${this._saveRange} @mouseup=${this._saveRange}
            @click=${t=>{const e=t.target.closest?.(".chip");e&&this._openBlock(e)}}></div>`}
      ${this.inline&&(this._fonts||this._block)?W`<div class="dlg-back" @mousedown=${t=>{t.preventDefault(),this.closePopup()}}></div>`:J}
      ${this._fonts?this._renderFonts():J}
      ${this._block?this._renderBlockMenu():J}
    `}}function Yo(t){const e=t.card;if(!e)return;for(const t of["camera_image","camera_entity","entity"]){const i=e[t];if("string"==typeof i&&i.startsWith("camera."))return i}const i=String(e.type??"");if(/webrtc|frigate|advanced-camera|camera/i.test(i)){const t=e.cameras?.[0]?.camera_entity;if(t)return t;if("string"==typeof e.entity)return e.entity}}function Go(t){const e=t.trim();return/^[\w-]+$/.test(e)||/^rtsps?:\/\//i.test(e)}function Xo(t){const e=t.trim();if(/^[\w-]{11}$/.test(e))return e;const i=/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(e);return i?.[1]}function Ko(t){if(t.source)return t.source;const e=t.url??"";return Xo(e)&&/youtu/.test(e)?"youtube":t.entity?.startsWith("camera.")?"camera":"url"}Vo.properties={content:{attribute:!1},hass:{attribute:!1},entityIds:{attribute:!1},baseFont:{attribute:!1},baseColor:{attribute:!1},inline:{type:Boolean,reflect:!0},boxStyle:{attribute:!1},textCss:{attribute:!1},selectAll:{attribute:!1},_source:{state:!0},_block:{state:!0},_fonts:{state:!0},_fontQuery:{state:!0}},Vo.styles=n`
    :host {
      display: block;
      position: relative;
    }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
      align-items: center;
      margin-bottom: 4px;
    }
    .tb {
      min-width: 28px;
      height: 28px;
      padding: 0 6px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 5px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      box-sizing: border-box;
    }
    /* On the canvas: the box is the layer itself; the toolbar floats above it. */
    :host([inline]) .toolbar {
      position: absolute;
      bottom: 100%;
      left: 0;
      margin-bottom: 10px;
      flex-wrap: nowrap;
      padding: 4px;
      border-radius: 10px;
      background: #2b2b2b;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      white-space: nowrap;
      z-index: 2;
    }
    :host([inline]) .tb {
      background: #3a3a3a;
      border-color: #4a4a4a;
      color: #eee;
    }
    :host([inline]) .tb.value {
      background: #0d47a1;
      border-color: #1976d2;
      color: #fff;
    }
    :host([inline]) .sep {
      background: #555;
    }
    :host([inline]) .rt {
      position: absolute;
      min-height: 0;
      max-height: none;
      overflow: visible;
      border: none;
      border-radius: 0;
      padding: 0;
      background: transparent;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      outline: 1px dashed rgba(3, 169, 244, 0.9);
      outline-offset: 2px;
      caret-color: #03a9f4;
    }
    :host([inline]) .rt:focus {
      border: none;
    }
    /* On the canvas, the value and font windows are dialogs in the middle of the screen, never off it. */
    :host([inline]) .pop {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: min(420px, 92vw);
      max-height: 84vh;
      overflow: auto;
      margin: 0;
      padding: 16px;
      z-index: 11;
      box-sizing: border-box;
      background: #2b2b2b;
      color: #e0e0e0;
      border-color: #444;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    }
    :host([inline]) .pop input,
    :host([inline]) .pop select {
      background: #1f1f1f;
      color: #e0e0e0;
      border: 1px solid #444;
      border-radius: 6px;
    }
    :host([inline]) .pop option {
      background: #1f1f1f;
      color: #e0e0e0;
    }
    :host([inline]) .pop button:not(.primary):not(.font-item) {
      background: #3a3a3a;
      color: #e0e0e0;
      border: 1px solid #4a4a4a;
      border-radius: 5px;
    }
    .dlg-back {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.35);
    }
    .dlg-title {
      font-weight: 600;
      font-size: 15px;
      margin-bottom: 4px;
    }
    :host([inline]) .source {
      position: absolute;
      top: 0;
      left: 0;
      width: 320px;
    }
    .tb.b { font-weight: 700; }
    .tb.i { font-style: italic; }
    .tb.u { text-decoration: underline; }
    .tb.s { text-decoration: line-through; }
    .tb.value { background: #e3f2fd; border-color: #90caf9; color: #0d47a1; }
    .tb.on { background: #e3f2fd; color: #0d47a1; }
    select.tb option { background: var(--card-background-color, #fff); color: var(--primary-text-color, #222); }
    .colour {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      font-weight: 700;
    }
    .colour input {
      width: 18px;
      height: 18px;
      padding: 0;
      border: none;
      background: none;
    }
    .sep {
      width: 1px;
      height: 20px;
      background: var(--divider-color, #ccc);
      margin: 0 2px;
    }
    .rt {
      min-height: 80px;
      max-height: 320px;
      overflow: auto;
      padding: 8px 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: #fff;
      color: #222;
      font-size: 16px;
      line-height: 1.35;
      outline: none;
      white-space: pre-wrap;
    }
    .rt.dark {
      background: #2b2b2b;
      color: #f5f5f5;
    }
    .rt:focus {
      border-color: var(--primary-color, #03a9f4);
    }
    .chip {
      display: inline;
      padding: 0 3px;
      border-radius: 4px;
      background: rgba(30, 136, 229, 0.18);
      box-shadow: inset 0 0 0 1px rgba(30, 136, 229, 0.7);
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
    }
    .chip::before {
      content: "⚡";
      font-size: 0.7em;
      margin-right: 1px;
      opacity: 0.7;
    }
    .source {
      width: 100%;
      box-sizing: border-box;
      font-family: monospace;
      font-size: 12px;
    }
    .pop {
      margin-top: 6px;
      border: 1px solid var(--divider-color, #ccc);
      display: grid;
      gap: 6px;
      padding: 10px;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
    }
    .pop label {
      display: grid;
      gap: 2px;
      font-size: 12px;
    }
    .pop label.check {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .pop input[type="text"],
    .pop input:not([type]),
    .pop select {
      padding: 5px;
      font: inherit;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .row {
      display: flex;
      gap: 6px;
    }
    .row button {
      padding: 5px 12px;
      cursor: pointer;
    }
    .row .primary {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border: none;
      border-radius: 5px;
    }
    .muted {
      font-size: 12px;
      opacity: 0.7;
    }
    .fonts .font-list {
      max-height: 260px;
      overflow: auto;
      display: grid;
    }
    .font-item {
      text-align: left;
      padding: 6px 8px;
      font-size: 18px;
      border: none;
      background: none;
      cursor: pointer;
      color: inherit;
    }
    .font-item:hover {
      background: rgba(127, 127, 127, 0.15);
    }
  `,customElements.get("layer-card-rte")||customElements.define("layer-card-rte",Vo);let Zo=0;const Qo=new Map,ts=new Map;class es extends ct{constructor(){super(...arguments),this.config={},this.url="",this.playing=!0,this.still=!1,this._src="",this._paused=!1,this._error="",this._resolved="",this._chroma="lc-chroma-"+ ++Zo,this._visible=!0,this._box={w:0,h:0},this._live=!1,this._onTab=()=>{this._setLive(),this._sync()},this._ytReady=!1,this._ytBlocked=!1,this._ytTries=0,this._ytListen=()=>{window.clearInterval(this._ytHello),this._ytReady=!1;let t=0;const e=()=>{if(this._ytReady||++t>60)return window.clearInterval(this._ytHello);this._frame?.contentWindow?.postMessage(JSON.stringify({event:"listening",id:this._chroma}),"*")};e(),this._ytHello=window.setInterval(e,250)},this._onMessage=t=>{const e=this._frame;if(!e||!this._yt||t.source!==e.contentWindow)return;let i;try{i="string"==typeof t.data?JSON.parse(t.data):t.data}catch{return}if(!i)return;this._ytReady||(this._ytReady=!0,window.clearInterval(this._ytHello),this._ytPlaying=void 0,this._sync());const o=i.info;if("onError"===i.event)return this._ytError=Number(o),void this.requestUpdate();const s="number"==typeof o&&"onStateChange"===i.event?o:"object"==typeof o?o?.playerState:void 0;"number"==typeof s&&s!==this._ytState&&(this._ytState=s);const n="object"==typeof o?o?.currentTime:void 0;"number"==typeof n&&(this._ytBlocked&&void 0!==this._ytT&&n!==this._ytT&&1===this._ytState&&(this._ytTries=0,this._setBlocked(!1)),this._ytT=n,ts.set(this._yt.id,{t:n,at:performance.now()}))},this._time=()=>{const t=this._video;if(!t)return;this._remember();const e=Number(this.config.start)||0,i=Number(this.config.end)||0;i>e&&t.currentTime>=i&&(!1===this.config.loop?t.pause():t.currentTime=e)},this._tap=t=>{"toggle"===this.config.tap&&(t.stopPropagation(),this._paused=!this._paused)}}_setLive(){!!this.config?.keep_streaming||this._visible&&"hidden"!==document.visibilityState?(window.clearTimeout(this._liveTimer),this._liveTimer=void 0,this._live||void 0!==this._startTimer||(this._startTimer=window.setTimeout(()=>{this._startTimer=void 0,this._live=!0,this.requestUpdate()},250))):void 0!==this._startTimer?(window.clearTimeout(this._startTimer),this._startTimer=void 0):this._live&&void 0===this._liveTimer&&(this._liveTimer=window.setTimeout(()=>{this._liveTimer=void 0,this._live=!1,this.requestUpdate()},5e3))}connectedCallback(){super.connectedCallback(),this._io=new IntersectionObserver(([t])=>{this._visible=t.isIntersecting,this._setLive(),this._sync()}),document.addEventListener("visibilitychange",this._onTab),this.config?.keep_streaming&&this._setLive(),this._io.observe(this),window.addEventListener("message",this._onMessage),this._ro=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);if(e!==this._box.w||i!==this._box.h){this._box={w:e,h:i};const t=Ko(this.config);"youtube"!==t&&"webrtc"!==t||this.requestUpdate()}}),this._ro.observe(this),this._fitTimer=window.setInterval(()=>this._fitCamera(),1e3)}disconnectedCallback(){super.disconnectedCallback(),this._remember(),this._io?.disconnect(),this._ro?.disconnect(),window.removeEventListener("message",this._onMessage),window.clearInterval(this._fitTimer),window.clearInterval(this._ytHello),window.clearTimeout(this._ytWatch),this._ytBlocked&&this._setBlocked(!1),document.removeEventListener("visibilitychange",this._onTab),window.clearTimeout(this._liveTimer),window.clearTimeout(this._startTimer),this._liveTimer=this._startTimer=void 0}get _fit(){const t=this.config?.fit;return"contain"===t?"contain":"stretch"===t?"fill":"cover"}_fitCamera(){const t=Ko(this.config);if("camera"!==t&&"webrtc"!==t)return;const e=this._fit,i=this.config.position??"center",o=t=>{for(const s of Array.from(t.querySelectorAll("*"))){const t=s.tagName;if("VIDEO"===t||"IMG"===t){const o=s.style;o.objectFit===e&&o.objectPosition===i||(o.setProperty("width","100%","important"),o.setProperty("height","100%","important"),o.setProperty("max-height","none","important"),o.objectFit=e,o.objectPosition=i),"VIDEO"===t&&s.controls&&!this.config.controls&&(s.controls=!1)}else t.includes("-")&&(s.style.display="block",s.style.width="100%",s.style.height="100%");s.shadowRoot&&o(s.shadowRoot)}},s=this.renderRoot?.querySelector("ha-camera-stream, webrtc-camera");s?.shadowRoot&&o(s.shadowRoot),s&&"WEBRTC-CAMERA"===s.tagName&&o(s)}_rtcCard(t){const e=this.config,i={url:t,mode:e.mode||"webrtc,mse,hls,mjpeg",media:e.sound?"video,audio":"video",muted:!e.sound,ui:!!e.controls,background:!0,intersection:0},o=JSON.stringify(i);if(this._rtc?.key!==o){const t=document.createElement("webrtc-camera");try{t.setConfig?.(i)}catch(t){console.warn("layer-card: WebRTC Camera card refused",i,t)}t.style.cssText="display:block;width:100%;height:100%",this._rtc={key:o,el:t}}return this.hass&&this._rtc.el.hass!==this.hass&&(this._rtc.el.hass=this.hass),window.setTimeout(()=>this._fitCamera(),300),this._rtc.el}_frameStyle(){const{w:t,h:e}=this._box,i=this._fit;if(!t||!e||"contain"===i)return"";const o=16/9;if("cover"===i){const i=Math.max(t,e*o),s=Math.max(e,t/o);return`width:${i}px;height:${s}px;left:${(t-i)/2}px;top:${(e-s)/2}px;`}const s=Math.min(t,e*o),n=s/o;return`width:${s}px;height:${n}px;left:${(t-s)/2}px;top:${(e-n)/2}px;transform:scale(${t/s},${e/n});`}get _video(){return this.renderRoot?.querySelector("video")??null}willUpdate(t){if(t.has("url")||t.has("config")){const t=this.url||this.config.url||"";t.startsWith("media-source://")?t!==this._resolved&&(this._resolved=t,this._resolve(t)):this._src=t}}async _resolve(t){const e=this.hass;if(e?.callWS)try{const i=await e.callWS({type:"media_source/resolve_media",media_content_id:t,expires:86400});this._src=i.url,this._error=""}catch(e){this._error=`Can't open ${t.replace("media-source://media_source/","")}: ${e.message??e}`}else this._error="Home Assistant media needs Home Assistant"}updated(){this._setLive(),this._fitCamera();const t=this._video;if(!t)return this._sync();const e=this.config;t.playbackRate=Number(e.speed)>0?Number(e.speed):1,t.muted=!0!==e.sound,this._sync()}get _frame(){return this.renderRoot?.querySelector("iframe")??null}_ytCommand(t,e=[]){this._frame?.contentWindow?.postMessage(JSON.stringify({event:"command",func:t,args:e}),"*")}_ytCheck(){window.clearTimeout(this._ytWatch),this._yt&&this.playing&&this._visible&&!this._ytError&&(this._ytWatch=window.setTimeout(()=>{if(!this._yt||!this.playing||!this._visible||this._ytError)return;const t=1===this._ytState&&void 0!==this._ytT&&this._ytT!==this._ytLastT;this._ytLastT=this._ytT,t?(this._ytTries=0,this._setBlocked(!1)):(this._ytTries++,1===this._ytTries?(this._ytCommand("mute"),this._ytCommand("playVideo")):this._ytTries>=3&&this._setBlocked(!0)),this._ytCheck()},4e3))}_setBlocked(t){this._ytBlocked!==t&&(this._ytBlocked=t,this.requestUpdate(),this.dispatchEvent(new CustomEvent("lc-video-blocked",{detail:{blocked:t},bubbles:!0,composed:!0})))}_sync(){if(this._yt&&this._frame){const t=this.playing&&this._visible;t!==this._ytPlaying&&(this._ytPlaying=t,this._ytCommand(t?"playVideo":"pauseVideo"),this._ytTries=0,t?this._ytCheck():(window.clearTimeout(this._ytWatch),this._setBlocked(!1)))}const t=this._video;if(!t)return;const e=this.playing&&this._visible&&!this._paused;e&&t.paused?t.play().catch(()=>{}):e||t.paused||t.pause()}_remember(){const t=this._video;t&&this._src&&t.currentTime>0&&Qo.set(this._key,{t:t.currentTime,at:performance.now(),dur:t.duration||0,loop:t.loop||!1!==this.config?.loop})}get _key(){return(this._resolved||this._src).replace(/[?&]authSig=[^&]*/,"")}_resume(t){const e=Qo.get(this._key);if(!e||performance.now()-e.at>3e4)return!1;let i=e.t+(this.playing?(performance.now()-e.at)/1e3:0);const o=t.duration||e.dur;return o>0&&(i=e.loop?i%o:Math.min(i,o)),t.currentTime=i,!0}_chromaFilter(){const t=this.config.chroma;if(!t?.color||"none"===t.color)return J;const e=Math.max(1,Number(t.strength??4)),i=("blue"===t.color?`${-e/2} ${-e/2} ${e} 0`:"red"===t.color?`${e} ${-e/2} ${-e/2} 0`:`${-e/2} ${e} ${-e/2} 0`).split(" ").map(t=>String(-Number(t))).join(" ");return W`<svg class="defs" width="0" height="0" aria-hidden="true"><filter id=${this._chroma} color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  ${i} 1" />
    </filter></svg>`}render(){const t=this.config,e="contain"===t.fit?"contain":"stretch"===t.fit?"fill":"cover",i=Ko(t),o=t.chroma?.color&&"none"!==t.chroma.color?`filter:url(#${this._chroma});`:"";if(this._error)return W`<div class="msg">${this._error}</div>`;if("youtube"===i){const e=Xo(this.url||t.url||"");if(!e)return W`<div class="msg">Paste a YouTube link</div>`;const i=`${e}|${t.sound}|${t.controls}|${t.loop}|${t.start}|${t.end}`;if(this._yt?.base!==i){const o=ts.get(e),s=o&&performance.now()-o.at<3e4?Math.floor(o.t+(performance.now()-o.at)/1e3):0,n=Math.max(s,Math.floor(Number(t.start)||0)),a=new URLSearchParams({autoplay:"1",mute:t.sound?"0":"1",controls:t.controls?"1":"0",playsinline:"1",rel:"0",modestbranding:"1",enablejsapi:"1",origin:location.origin,...!1!==t.loop?{loop:"1",playlist:e}:{},...n>0?{start:String(n)}:{},...Number(t.end)>0?{end:String(Math.floor(Number(t.end)))}:{}});this._yt={base:i,id:e,src:`https://www.youtube-nocookie.com/embed/${e}?${a}`},this._ytState=void 0,this._ytT=this._ytLastT=void 0,this._ytBlocked&&queueMicrotask(()=>this._setBlocked(!1)),this._ytError=void 0,this._ytTries=0}const o=this._ytError?101===this._ytError||150===this._ytError?"The video's owner doesn't allow it to play on other sites.":153===this._ytError?"YouTube refused to play it here (error 153).":`YouTube couldn't play this video (error ${this._ytError}).`:"";return W`<iframe class="frame" src=${this._yt.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" @load=${this._ytListen}
        allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"
        style="${this._frameStyle()}pointer-events:${t.controls||this._ytBlocked?"auto":"none"}"></iframe>
        ${o?W`<div class="msg yt-note">${o}</div>`:this._ytBlocked?W`<div class="yt-tap">▶ Tap the video to start it</div>`:J}`}if("webrtc"===i){const e=this.url||t.url||"";if(!e)return W`<div class="msg">Type a go2rtc stream name (such as driveway) or paste a stream page address</div>`;if(!this._live)return W``;if(Go(e))return customElements.get("webrtc-camera")?W`${this._chromaFilter()}<div class="media rtc" style="${o}">${this._rtcCard(e.trim())}</div>`:W`<div class="msg">Stream names play through the WebRTC Camera card. Install it from HACS (AlexxIT/WebRTC), or paste a go2rtc stream page address.</div>`;const i=function(t){let e,i=t.trim();/^[a-z][a-z0-9+.-]*:\/\//i.test(i)||i.startsWith("/")||!/^[\w.-]+(:\d+)?(\/|$)/.test(i)||(i=`http://${i}`);try{e=new URL(i,"undefined"==typeof location?"http://homeassistant.local:8123/":location.href)}catch{return}if(e.origin!==("undefined"==typeof location?"http://homeassistant.local:8123":location.origin)||/^\/(local|api|hacsfiles|media)\//.test(e.pathname))return e.href}(e);return i?W`<iframe class="frame" src=${i} allow="autoplay; fullscreen" style="${this._frameStyle()}pointer-events:${t.controls?"auto":"none"}"></iframe>`:W`<div class="msg">That address opens Home Assistant itself. Use the go2rtc stream page, such as
          http://192.168.1.10:1984/stream.html?src=front&amp;mode=webrtc</div>`}if("camera"===i){const i=t.entity?this.hass?.states?.[t.entity]:void 0;if(!i)return W`<div class="msg">Pick a camera</div>`;if(!this._live)return W``;if(this.still||!this.playing||!customElements.get("ha-camera-stream")){const t=i.attributes?.entity_picture;return W`${this._chromaFilter()}<img class="media" src=${t??""} alt="" style="object-fit:${e};${o}" />`}return W`${this._chromaFilter()}<ha-camera-stream class="media cam" .hass=${this.hass} .stateObj=${i} .muted=${!t.sound} .controls=${!!t.controls}
        style="${o}" @playing=${()=>this._fitCamera()}></ha-camera-stream>`}return/^rtsps?:\/\//i.test(this._src)?W`<div class="msg">Browsers can't play rtsp:// links. Add the camera to Home Assistant (or go2rtc) and pick it as a camera.</div>`:this._src?W`${this._chromaFilter()}<video class="media" src=${this._src} poster=${t.poster??""} playsinline muted
      ?loop=${!1!==t.loop&&!(Number(t.end)>0)} ?controls=${!!t.controls} preload="auto"
      style="object-fit:${e};object-position:${t.position??"center"};${o}"
      @loadedmetadata=${e=>{const i=e.target;!this._resume(i)&&Number(t.start)>0&&(i.currentTime=Number(t.start)),this._sync()}}
      @timeupdate=${this._time} @ended=${()=>!1!==this.config.loop&&this._video&&(this._video.currentTime=Number(t.start)||0,this._sync())}
      @error=${()=>this._src.includes("authSig")&&this._resolved&&this._resolve(this._resolved)}
      @click=${this._tap}></video>`:W`<div class="msg">🎬</div>`}}es.properties={config:{attribute:!1},hass:{attribute:!1},url:{},playing:{type:Boolean},still:{type:Boolean},_src:{state:!0},_paused:{state:!0},_error:{state:!0}},es.styles=n`
    :host {
      display: block;
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    .media,
    .frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }
    .cam {
      --video-max-height: 100%;
    }
    .yt-tap {
      position: absolute;
      left: 50%;
      bottom: 12%;
      translate: -50% 0;
      padding: 6px 14px;
      border-radius: 16px;
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      font: 500 14px var(--ha-font-family-body, sans-serif);
      pointer-events: none;
      white-space: nowrap;
    }
    .msg.yt-note {
      position: absolute;
      inset: auto 0 0 0;
      pointer-events: none;
    }
    .msg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 8px;
      font-size: 13px;
      color: #fff;
      background: rgba(0, 0, 0, 0.45);
    }
    .defs {
      position: absolute;
      width: 0;
      height: 0;
    }
  `,customElements.get("layer-card-video")||customElements.define("layer-card-video",es);const is=(t,e)=>Number.isFinite(Number(t))?Number(t):e;function os(t,e,i){if(!e)return;const o=e.entity_id,s=o.split(".")[0],n=e.attributes??{},a=!["off","closed","idle","paused","standby","unavailable","unknown","locked"].includes(e.state),r=()=>"media_player"===s?i("media_player","media_play_pause",{entity_id:o}):"cover"===s?i("cover","toggle",{entity_id:o}):"lock"===s?i("lock",a?"lock":"unlock",{entity_id:o}):i("homeassistant","toggle",{entity_id:o}),l={on:a,toggle:r,setOn:t=>{const n={entity_id:o};return"media_player"===s?"off"===e.state?i("media_player",t?"turn_on":"turn_off",n):i("media_player",t?"media_play":"media_pause",n):"cover"===s?i("cover",t?"open_cover":"close_cover",n):"valve"===s?i("valve",t?"open_valve":"close_valve",n):"lock"===s?i("lock",t?"unlock":"lock",n):"vacuum"===s?i("vacuum",t?"start":"return_to_base",n):i("homeassistant",t?"turn_on":"turn_off",n)}},c=t.attribute;if("light"===s&&(!c||"brightness"===c))return{...l,value:a?Math.round(is(n.brightness,0)/255*100):0,min:0,max:100,step:t.step??1,unit:"%",set:t=>t<=0?i("light","turn_off",{entity_id:o}):i("light","turn_on",{entity_id:o,brightness_pct:Math.round(t)})};if("fan"===s&&(!c||"percentage"===c))return{...l,value:a?is(n.percentage,0):0,min:0,max:100,step:t.step??is(n.percentage_step,1),unit:"%",set:t=>i("fan","set_percentage",{entity_id:o,percentage:Math.round(t)})};if("cover"===s&&(!c||"current_position"===c||"position"===c))return{...l,value:is(n.current_position,a?100:0),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("cover","set_cover_position",{entity_id:o,position:Math.round(t)})};if("media_player"===s&&(!c||"volume_level"===c))return{...l,value:Math.round(100*is(n.volume_level,0)),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("media_player","volume_set",{entity_id:o,volume_level:Math.round(t)/100})};if(!("climate"!==s&&"water_heater"!==s||c&&"temperature"!==c)){const e=n.temperature_unit??"°";return{...l,value:is(n.temperature,is(n.min_temp,16)),min:t.min??is(n.min_temp,7),max:t.max??is(n.max_temp,35),step:t.step??is(n.target_temp_step,.5),unit:e,set:t=>i(s,"set_temperature",{entity_id:o,temperature:t})}}return"input_number"===s||"number"===s?{...l,value:is(e.state,0),min:t.min??is(n.min,0),max:t.max??is(n.max,100),step:t.step??is(n.step,1),unit:n.unit_of_measurement??"",set:t=>i(s,"set_value",{entity_id:o,value:t})}:"sensor"===s||"counter"===s||"input_text"===s&&Number.isFinite(Number(e.state))?{...l,value:is(e.state,0),min:t.min??0,max:t.max??("battery"===n.device_class||n.unit_of_measurement,100),step:t.step??1,unit:n.unit_of_measurement??"",set:()=>{}}:c&&c in n&&Number.isFinite(Number(n[c]))?{...l,value:is(n[c],0),min:t.min??0,max:t.max??100,step:t.step??1,unit:"",set:()=>{}}:{...l,value:a?1:0,min:0,max:1,step:1,unit:"",set:t=>Boolean(t)!==a?r():void 0}}const ss={slider:[["track","Track"],["fill","Filled part"],["thumb","Handle"]],knob:[["face","Face (stays still)"],["knob","Knob (turns with the value)"],["thumb","Handle"]],toggle:[["track","Background, off"],["track_on","Background, on"],["thumb","Handle, off"],["thumb_on","Handle, on"]],button:[["background","Background, off"],["background_on","Background, on"],["icon","Icon, off"],["icon_on","Icon, on"]],gauge:[["face","Face"],["needle","Needle (turns with the value)"],["fill","Filled part"]],stepper:[["background","Background"],["minus","Minus button"],["plus","Plus button"]],select:[["background","Background"],["option_on","Chosen option"]]};const ns={slider:[["classic","Classic"],["pill","Pill"],["flat","Flat"],["neon","Neon"],["line","Line"]],knob:[["arc","Arc"],["ring","Ring"],["dial","Dial"],["segments","Segments"],["neon","Neon"]],toggle:[["switch","Switch"],["ios","iOS"],["square","Square"],["label","Label"],["checkbox","Checkbox"],["neon","Neon"]],button:[["round","Round"],["pill","Pill"],["square","Square"],["glass","Glass"],["neon","Neon"],["flat","Flat"]],stepper:[["pill","Pill"],["buttons","Buttons"],["minimal","Minimal"]],select:[["pill","Pill"],["tabs","Tabs"],["chips","Chips"],["dropdown","Dropdown"]],gauge:[["bar","Bar"],["ring","Ring"],["speedometer","Speedometer"],["battery","Battery"]]};function as(t,e,i){if(!e)return;const o=e.entity_id,s=o.split(".")[0],n=e.attributes??{},a=t=>Array.isArray(t)?t.map(String):[];let r=[],l=e.state,c=()=>{};return"input_select"===s||"select"===s?(r=a(n.options),c=t=>i(s,"select_option",{entity_id:o,option:t})):"climate"===s?(r=a(n.hvac_modes),c=t=>i("climate","set_hvac_mode",{entity_id:o,hvac_mode:t})):"fan"===s?(r=a(n.preset_modes),l=String(n.preset_mode??""),c=t=>i("fan","set_preset_mode",{entity_id:o,preset_mode:t})):"media_player"===s?(r=a(n.source_list),l=String(n.source??""),c=t=>i("media_player","select_source",{entity_id:o,source:t})):"light"===s?(r=a(n.effect_list),l=String(n.effect??""),c=t=>i("light","turn_on",{entity_id:o,effect:t})):"humidifier"===s?(r=a(n.available_modes),l=String(n.mode??""),c=t=>i("humidifier","set_mode",{entity_id:o,mode:t})):"water_heater"===s&&(r=a(n.operation_list),l=String(n.operation_mode??e.state),c=t=>i("water_heater","set_operation_mode",{entity_id:o,operation_mode:t})),t.options?.length&&(r=t.options.filter(t=>r.includes(t)||!r.length)),{options:r,current:l,pick:c}}const rs=t=>t?t.charAt(0).toUpperCase()+t.slice(1).replace(/_/g," "):t;class ls extends ct{constructor(){super(...arguments),this.editing=!1,this._gates=new Map,this._lastSend=0,this._call=(t,e,i)=>{const o=this.hass;return o?.callService?.(t,e,i)},this._busy=!1,this._down=t=>{if(this.editing||0!==t.button)return;const e=this._target;e&&(t.stopPropagation(),"toggle"!==this.config.type?(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._pointer=t.pointerId,this._drag=this._valueAt(this._fraction(t),e),this._send(this._drag)):this._flip(e.on))},this._move=t=>{if(this._pointer!==t.pointerId||void 0===this._drag)return;if("mouse"===t.pointerType&&!(1&t.buttons))return this._up(t);const e=this._target;if(!e)return;const i=this._valueAt(this._fraction(t),e);i!==this._drag&&(this._drag=i,this._send(i))},this._wheel=t=>{if(this.editing||void 0!==this._pointer)return;const e=this._target;if(!e)return;const i=Math.abs(t.deltaY)>=Math.abs(t.deltaX)?-t.deltaY:t.deltaX;i&&(t.preventDefault(),t.stopPropagation(),this._nudge(Math.sign(i),"stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/50)))},this._up=t=>{void 0!==this._pointer&&this._pointer===t.pointerId&&(this._pointer=void 0,void 0!==this._drag&&(this._busy?this._pending=this._drag:this._sent!==this._drag&&this._send(this._drag),this._holdShown()))},this._key=t=>{if(this.editing)return;const e=this._target;if(!e)return;if("toggle"===this.config.type)return void(" "!==t.key&&"Enter"!==t.key||(t.preventDefault(),t.stopPropagation(),this._flip(e.on)));const i=Math.max(e.step||1,(e.max-e.min)/10),o="stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/100);let s=!0;"ArrowUp"===t.key||"ArrowRight"===t.key?this._nudge(1,o):"ArrowDown"===t.key||"ArrowLeft"===t.key?this._nudge(-1,o):"PageUp"===t.key?this._nudge(1,i):"PageDown"===t.key?this._nudge(-1,i):"Home"===t.key?this._nudge(-1,e.max-e.min):"End"===t.key?this._nudge(1,e.max-e.min):s=!1,s&&(t.preventDefault(),t.stopPropagation())},this._stop=t=>{this.editing||t.stopPropagation()},this._press=t=>{if(this.editing)return;t.stopPropagation();const e=this.config;if("layer-card"===e.action?.action)return void this.dispatchEvent(new CustomEvent("lc-local-action",{detail:e.action,bubbles:!0,composed:!0}));if(e.action)return void this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:e.entity,tap_action:e.action},action:"tap"},bubbles:!0,composed:!0}));if(!e.entity)return;const i=e.entity.split(".")[0];"scene"===i||"script"===i?this._call(i,"turn_on",{entity_id:e.entity}):"button"===i||"input_button"===i?this._call(i,"press",{entity_id:e.entity}):"automation"===i?this._call("automation","trigger",{entity_id:e.entity}):this._target&&this._flip(this._buttonOn(this.hass?.states?.[e.entity]))}}_latest(t,e){let i=this._gates.get(t);if(i||this._gates.set(t,i={busy:!1}),i.busy)return void(i.next=e);i.busy=!0;const o=performance.now();let s=!1;const n=i,a=()=>{s||(s=!0,window.setTimeout(()=>{n.busy=!1;const e=n.next;n.next=void 0,e&&this._latest(t,e)},Math.max(0,80-(performance.now()-o))))},r=e();r&&"function"==typeof r.then?(r.then(a,a),window.setTimeout(a,2e3)):a()}_expire(t,e){window.setTimeout(()=>{this[t]!==e||this._gates.get(t)?.busy||(this[t]=void 0)},6e3)}willUpdate(t){if(!t.has("hass"))return;const e=this.hass?.states?.[this.config?.entity];if(void 0!==this._want&&!this._gates.get("_want")?.busy&&!this._gates.get("_want")?.next){("button"===this.config?.type?this._buttonOn(e):this._target?.on)===this._want&&(this._want=void 0)}if(void 0!==this._choice&&!this._gates.get("_choice")?.busy){const t="select"===this.config?.type?as(this.config,e,()=>{}):void 0;t?.current===this._choice&&(this._choice=void 0)}}_flip(t){const e=!(this._want??t);this._want=e,this._latest("_want",()=>this._target?.setOn(e)),this._expire("_want",e)}_buttonOn(t){const e=this.config;return!!t&&!["off","closed","idle","paused","standby","unavailable","unknown","locked","not_home"].includes(t.state)&&!/^(scene|script|button|input_button)\./.test(e.entity)}get _target(){return os(this.config,this.hass?.states?.[this.config?.entity],this._call)}_fraction(t){const e=this.getBoundingClientRect(),i=this.config;if("knob"===i.type){const o=e.left+e.width/2,s=e.top+e.height/2,n=is(i.start_angle,225),a=is(i.sweep,270);let r=180*Math.atan2(t.clientX-o,-(t.clientY-s))/Math.PI;return r=(r-n+720)%360,r>a&&(r=r-a<(360-a)/2?a:0),r/a}return i.vertical?1-(t.clientY-e.top)/e.height:(t.clientX-e.left)/e.width}_valueAt(t,e){const i=e.min+Math.max(0,Math.min(1,t))*(e.max-e.min),o=e.step||1;return Math.round(Math.round(i/o)*o*1e3)/1e3}_send(t){const e=this._target;if(!e)return;if(this._busy)return void(this._pending=t);this._busy=!0,this._pending=void 0,this._sent=t,this._lastSend=performance.now();let i=!1;const o=()=>{if(i)return;i=!0;const t=Math.max(0,80-(performance.now()-this._lastSend));window.setTimeout(()=>{this._busy=!1;const t=this._pending;void 0!==t&&this._send(t)},t)},s=e.set(t);s&&"function"==typeof s.then?(s.then(o,o),window.setTimeout(o,2e3)):o()}_lastValue(){return this._target?.value}_holdShown(){const t=this._drag,e=performance.now(),i=()=>{if(this._drag!==t||void 0!==this._pointer)return;const o=this._lastValue(),s=this._target;!(void 0!==o&&s&&Math.abs(o-(t??0))<=Math.max(s.step||1,(s.max-s.min)/100)||performance.now()-e>6e3)||this._busy||void 0!==this._pending?window.setTimeout(i,250):this._drag=void 0};window.setTimeout(i,250)}_nudge(t,e){const i=this._target;if(!i)return;const o=e??(i.step||1),s=this._drag??i.value,n=this._valueAt((s+t*o-i.min)/(i.max-i.min||1),i);n!==s&&(this._drag=n,this._send(n),window.clearTimeout(this._wheelTimer),this._wheelTimer=window.setTimeout(()=>{this._holdShown()},300))}_name(){const t=this.config,e=this.hass?.states?.[t.entity];return t.text||String(e?.attributes?.friendly_name??t.entity??t.type)}_aria(t,e,i){return{tabindex:this.editing?"-1":"0",label:this._name(),min:String(t.min),max:String(t.max),now:String(Math.round(100*e)/100),text:i}}_pic(t,e="fill"){const i=this.config?.images?.[t];return i?function(t,e="fill"){const i=t.replace(/["\\\n]/g,t=>encodeURIComponent(t));return`url("${i}") center / ${"fill"===e?"100% 100%":"contain"} no-repeat`}(i,e):void 0}_track(t,e="track"){const i=this.config.vertical;return W`<div class="track" data-part=${e}><div class="bar" data-part="fill" style=${t?"background:transparent":""}></div>${t?W`<div class="fillimg" data-part="fill" style="background:${t};clip-path:${i?"inset(calc(100% - var(--f)) 0 0 0)":"inset(0 calc(100% - var(--f)) 0 0)"}"></div>`:J}</div>`}_svgPic(t,e,i,o,s=0){const n=this.config?.images?.[t];return n?H`<image href=${n} data-part=${t} x=${e-o/2} y=${i-o/2} width=${o} height=${o} preserveAspectRatio="xMidYMid meet" transform=${s?`rotate(${s} ${e} ${i})`:""} />`:J}_icon(t){return t?t.startsWith("mdi:")||t.includes(":")&&!/\s/.test(t)&&customElements.get("ha-icon")?W`<ha-icon class="ic" .icon=${t}></ha-icon>`:W`<span class="ic">${t}</span>`:J}render(){const t=this.config;if(!t)return J;const e=this.hass?.states?.[t.entity],i=t.color??"var(--primary-color, #03a9f4)",o=t.track??"rgba(127,127,127,0.35)",s=t.thumb??"#fff",n=t.images??{},a=(t,e="fill")=>this._pic(t,e),r=`--fill:${i};--track:${o};--thumb:${s}`,l=t.style??ns[t.type]?.[0]?.[0]??"",c=!!t.icon_only,d=this._icon(t.icon);if("button"===t.type){if(!e&&!t.action)return W`<div class="msg">Pick an entity or an action</div>`;const i=this._want??this._buttonOn(e),o=t.text??(e?String(e.attributes?.friendly_name??t.entity):""),s=a("background"),d=a("background_on")??s,h=`${r}${s?`;--track:${s}`:""}${d?`;--fill:${d}`:""}`,p=i?n.icon_on??n.icon:n.icon,u=i&&n.icon_on?"icon_on":"icon";return W`<button class="hit btn s-${l} ${i?"on":""} ${s||d?"pic":""}" style=${h} data-part=${i?"background_on":"background"}
        @pointerdown=${this._stop} @click=${this._press}
        tabindex=${this.editing?"-1":"0"} aria-label=${c||!o?this._name():J} aria-pressed=${e&&!t.action&&/^(light|switch|fan|input_boolean|siren|humidifier)\./.test(t.entity)?i?"true":"false":J}>
        <span class="btn-in ${c?"io":""}">${p?W`<img class="ic pimg" alt="" draggable="false" src=${p} data-part=${u} />`:W`<span class="icw" data-part=${u}>${this._icon(t.icon)}</span>`}${o&&!c?W`<span class="tx">${o}</span>`:J}</span>
      </button>`}if("select"===t.type){const i=as(t,e,this._call);if(!i)return W`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;if(!i.options.length)return W`<div class="msg">${t.entity} has no options to pick from</div>`;const o=t=>{this.editing||(this._choice=t,this._latest("_choice",()=>i.pick(t)),this._expire("_choice",t))};if(i.current=this._choice??i.current,"dropdown"===l)return W`<select class="hit dd" style=${r} ?disabled=${this.editing} @pointerdown=${this._stop} aria-label=${this._name()}
          @change=${t=>o(t.target.value)}>
          ${i.options.map(t=>W`<option value=${t} ?selected=${t===i.current}>${rs(t)}</option>`)}
        </select>`;const s=a("background"),n=a("option_on");return W`<div class="hit seg s-${l}" style="${r}${s?`;--track:${s}`:""}" role="radiogroup" aria-label=${this._name()} data-part="background">
        ${i.options.map(t=>W`<button class="opt ${t===i.current?"on":""}" style=${t===i.current&&n?`background:${n}`:""} data-part=${t===i.current?"option_on":"background"} role="radio" aria-checked=${t===i.current?"true":"false"} tabindex=${this.editing?"-1":"0"} @pointerdown=${this._stop} @click=${e=>{e.stopPropagation(),o(t)}}>${rs(t)}</button>`)}
      </div>`}const h=this._target;if(!h)return W`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;const p=this._drag??h.value,u=Math.max(0,Math.min(1,h.max>h.min?(p-h.min)/(h.max-h.min):0)),g=`${Math.round(10*p)/10}${h.unit}`,m={down:this._down,move:this._move,up:this._up};if("toggle"===t.type){const e=this._want??h.on,i=a("track"),o=a("track_on")??i,s=e?a("thumb_on","contain")??a("thumb","contain"):a("thumb","contain"),n=`${r}${i?`;--track:${i}`:""}${o?`;--fill:${o}`:""}`;return W`<div class="hit toggle s-${l} ${e?"on":""}" @pointerdown=${m.down} @keydown=${this._key}
          tabindex=${this.editing?"-1":"0"} aria-label=${this._name()} data-part=${e?"track_on":"track"}
          style=${n} role="switch" aria-checked=${e?"true":"false"}>
        ${"label"!==l||c?J:W`<span class="tl">${e?"ON":"OFF"}</span>`}
        ${"checkbox"===l?W`<div class="box" data-part=${e?"thumb_on":"thumb"} style=${s?`background:${s};border-color:transparent`:""}>${s?J:c&&t.icon?d:e?"✓":""}</div>`:W`<div class="knobdot ${s?"pic":""}" data-part=${e?"thumb_on":"thumb"} style=${s?`background:${s}`:""}>${c&&!s?d:J}</div>`}
      </div>`}if("stepper"===t.type){const t=t=>e=>{e.stopPropagation(),this.editing||this._nudge(t)},[e,i]="minimal"===l?["‹","›"]:["−","+"],o=this._aria(h,p,g),s=a("background"),n=(e,i,o,s)=>{const n=a(e,"contain");return W`<button class="sb ${n?"pic":""}" tabindex="-1" @click=${t(i)} aria-label=${s} data-part=${e} style=${n?`background:${n}`:""}>${n?J:o}</button>`};return W`<div class="hit stepper s-${l}" style=${s?`${r};background:${s}`:r} data-part="background" @pointerdown=${this._stop} @wheel=${this._wheel} @keydown=${this._key}
        role="spinbutton" tabindex=${o.tabindex} aria-label=${o.label} aria-valuemin=${o.min} aria-valuemax=${o.max} aria-valuenow=${o.now} aria-valuetext=${o.text}>
        ${n("minus",-1,e,"Down")}
        <span class="sv">${c?d:g}</span>
        ${n("plus",1,i,"Up")}
      </div>`}if("gauge"===t.type)return W`<div class="hit ro" role="meter" aria-label=${this._name()} aria-valuemin=${h.min} aria-valuemax=${h.max} aria-valuenow=${p} aria-valuetext=${g}>${this._gauge(l,u,g,r,i,o)}</div>`;const f=this._aria(h,p,g);if("knob"===t.type)return W`<div class="hit kb" role="slider" tabindex=${f.tabindex} aria-label=${f.label} aria-valuemin=${f.min} aria-valuemax=${f.max}
      aria-valuenow=${f.now} aria-valuetext=${f.text} @keydown=${this._key}>${this._knob(l,u,g,i,o,s,m)}</div>`;const b=c?t.icon?W`<span class="thumb-ic">${d}</span>`:J:t.label||"line"===l?W`<span class="tip">${g}</span>`:J,v=c?t.icon?W`<span class="inlabel">${d}</span>`:J:t.label?W`<span class="inlabel">${g}</span>`:J,y=Math.max(2,is(t.thickness,"pill"===l?40:"line"===l?2:8)),_=100*u+"%",x=a("track"),w=a("thumb","contain"),$=Math.max(.05,Math.min(1,is(t.image_size,0))),k=`${r};--t:${y}px;--k:${y>14?.75:"line"===l?6:2.2};--f:${_}${x?`;--track:${x}`:""}${w?`;--thumb:${w}`:""}${w&&t.image_size?`;--ts:${100*$}${t.vertical?"cqw":"cqh"}`:""}`;return W`<div class="hit slider s-${l} ${t.vertical?"v":"h"} ${w?"thumb-pic":""}" style=${k}
        @pointerdown=${m.down} @pointermove=${m.move} @pointerup=${m.up} @pointercancel=${m.up} @lostpointercapture=${m.up} @wheel=${this._wheel}
        @keydown=${this._key} role="slider" tabindex=${f.tabindex} aria-label=${f.label} aria-valuemin=${f.min} aria-valuemax=${f.max}
        aria-valuenow=${f.now} aria-valuetext=${f.text} aria-orientation=${t.vertical?"vertical":"horizontal"}>
      ${this._track(a("fill"))}
      ${"flat"===l||"pill"===l?J:W`<div class="thumb" data-part="thumb">${b}</div>`}
      ${"pill"===l||"flat"===l?v:J}
    </div>`}_valOrIcon(t,e,i,o,s){const n=this.config;return n.icon_only?n.icon?H`<foreignObject x=${e-s/2} y=${i-s/2} width=${s} height=${s}><div class="fo" style="--s:${s}">${this._icon(n.icon)}</div></foreignObject>`:J:!1!==n.label?H`<text x=${e} y=${i} text-anchor="middle" dominant-baseline="central" class="val ${o}">${t}</text>`:J}_inl(t){const e=this.config;return e.icon_only?e.icon?W`<span class="inlabel">${this._icon(e.icon)}</span>`:J:!1!==e.label?W`<span class="inlabel">${t}</span>`:J}_arc(t,e,i){const o=e=>{const i=(e-90)*Math.PI/180;return[50+t*Math.cos(i),50+t*Math.sin(i)]},[s,n]=o(e),[a,r]=o(i);return`M ${s} ${n} A ${t} ${t} 0 ${i-e>180?1:0} 1 ${a} ${r}`}_knob(t,e,i,o,s,n,a){const r=this.config,l="ring"===t,c=l?0:is(r.start_angle,225),d=l?359.9:is(r.sweep,270),h=Math.max(2,is(r.thickness,l?6:10)),p=50-h/2-("neon"===t?4:1),u=c+d*e,g=(u-90)*Math.PI/180,[m,f]=[50+p*Math.cos(g),50+p*Math.sin(g)],b="segments"===t?"3 2.2":"",v="segments"===t?"butt":"round";let y;if("dial"===t){const t=Array.from({length:11},(t,i)=>{const n=(c+d*i/10-90)*Math.PI/180;return H`<line x1=${50+44*Math.cos(n)} y1=${50+44*Math.sin(n)} x2=${50+38*Math.cos(n)} y2=${50+38*Math.sin(n)} stroke=${i/10<=e?o:s} stroke-width="2" stroke-linecap="round" />`});y=H`<circle cx="50" cy="50" r="34" fill=${n} stroke="rgba(0,0,0,0.15)" stroke-width="1" />
        ${t}
        <line x1="50" y1="50" x2=${50+26*Math.cos(g)} y2=${50+26*Math.sin(g)} stroke=${o} stroke-width="4" stroke-linecap="round" />
        <circle cx="50" cy="50" r="4" fill=${o} />
        ${this._valOrIcon(i,50,92,"small",14)}`}else y=H`<path d=${this._arc(p,c,c+d-.01)} fill="none" stroke=${s} stroke-width=${h} stroke-linecap=${v} stroke-dasharray=${b} />
        ${e>.001?H`<path class=${"neon"===t?"glow":""} d=${this._arc(p,c,u)} fill="none" stroke=${o} stroke-width=${h} stroke-linecap=${v} stroke-dasharray=${b} />`:J}
        ${l||"segments"===t?J:r.images?.thumb?this._svgPic("thumb",m,f,r.image_size?Math.max(5,Math.min(100,100*r.image_size)):2*h):H`<circle cx=${m} cy=${f} r=${.62*h} fill=${n} stroke="rgba(0,0,0,0.25)" stroke-width="0.6" data-part="thumb" />`}
        ${this._valOrIcon(i,50,50,l?"big":"",34)}`;const _=100-2*(h+3),x=H`${this._svgPic("face",50,50,100)}${this._svgPic("knob",50,50,_,u)}`;return W`<svg class="hit" viewBox="0 0 100 100" style="--fill:${o}" @pointerdown=${a.down} @pointermove=${a.move} @pointerup=${a.up} @pointercancel=${a.up} @lostpointercapture=${a.up} @wheel=${this._wheel}>${x}${y}</svg>`}_gauge(t,e,i,o,s,n){const a=this.config,r=(t,e="fill")=>this._pic(t,e);if("ring"===t||"speedometer"===t){const o="speedometer"===t,r=o?270:0,l=o?180:359.9,c=Math.max(2,is(a.thickness,o?12:8)),d=50-c/2-1,h=r+l*e,p=(h-90)*Math.PI/180,u=a.images?.face,g=a.images?.needle;return W`<svg class="hit ro" viewBox=${o?"0 0 100 66":"0 0 100 100"}>
        ${u?H`<image href=${u} data-part="face" x="0" y="0" width="100" height=${o?66:100} preserveAspectRatio="none" />`:J}
        ${H`<path d=${this._arc(d,r,r+l-.01)} fill="none" stroke=${n} stroke-width=${c} stroke-linecap=${o?"butt":"round"} />
          ${e>.001?H`<path d=${this._arc(d,r,h)} fill="none" stroke=${s} stroke-width=${c} stroke-linecap=${o?"butt":"round"} />`:J}
          ${g?this._svgPic("needle",50,50,2*d,h):J}
          ${o&&!g?H`<line x1="50" y1="50" x2=${50+(d-c)*Math.cos(p)} y2=${50+(d-c)*Math.sin(p)} stroke="currentColor" stroke-width="2.5" stroke-linecap="round" /><circle cx="50" cy="50" r="3.5" fill="currentColor" />`:J}
          ${this._valOrIcon(i,50,o?59:50,o?"small":"big",o?16:34)}`}
      </svg>`}if("battery"===t){const t=a.color?s:e<.2?"#e53935":e<.5?"#fb8c00":"#43a047";return W`<div class="hit ro battery" style=${o}>
        <div class="cell" data-part="face" style=${r("face")?`background:${r("face")}`:""}><div class="level" data-part="fill" style="width:${100*e}%;background:${t}${r("fill")?`;background:${r("fill")};background-size:${e>0?100/e:100}% 100%;background-position:left center`:""}"></div>${this._inl(i)}</div>
        <div class="nub"></div>
      </div>`}const l=r("face");return W`<div class="hit ro slider s-flat ${a.vertical?"v":"h"}" style="${o};--t:100%;--f:${100*e}%${l?`;--track:${l}`:""}">
      ${this._track(r("fill"),"face")}${this._inl(i)}
    </div>`}}ls.properties={config:{attribute:!1},hass:{attribute:!1},editing:{type:Boolean},_drag:{state:!0},_want:{state:!0},_choice:{state:!0}},ls.styles=n`
    :host {
      display: block;
      position: absolute;
      inset: 0;
      touch-action: none;
      user-select: none;
      color: inherit;
      container-type: size;
    }
    .hit:focus-visible,
    .opt:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .hit.kb {
      cursor: default;
    }
    .hit {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
      box-sizing: border-box;
    }
    .ro {
      cursor: default;
      pointer-events: none;
    }
    .msg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: 12px;
      opacity: 0.7;
    }
    .val {
      font-size: 16px;
      font-weight: 600;
      fill: currentColor;
    }
    .val.big {
      font-size: 22px;
    }
    .val.small {
      font-size: 11px;
    }
    .glow {
      filter: drop-shadow(0 0 3px var(--fill)) drop-shadow(0 0 6px var(--fill));
    }
    /* sliders */
    .slider .track {
      position: absolute;
      background: var(--track);
      border-radius: var(--t);
      overflow: hidden;
    }
    .slider .bar {
      position: absolute;
      background: var(--fill);
    }
    .slider .fillimg {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    /* A handle picture: no circle or shadow, its own size when one is set. */
    .slider.thumb-pic .thumb {
      border-radius: 0;
      box-shadow: none;
      width: var(--ts, calc(var(--t) * var(--k, 2.2)));
      height: var(--ts, calc(var(--t) * var(--k, 2.2)));
    }
    .knobdot.pic {
      border-radius: 0;
      box-shadow: none;
    }
    .btn.pic {
      box-shadow: none;
    }
    .sb.pic {
      border-radius: 0 !important;
    }
    img.pimg {
      width: 1.6em;
      height: 1.6em;
      object-fit: contain;
      pointer-events: none;
    }
    .btn-in.io img.pimg {
      width: 70cqmin;
      height: 70cqmin;
    }
    .icw {
      display: contents;
    }
    .slider.h .track {
      left: 0;
      right: 0;
      top: calc(50% - var(--t) / 2);
      height: var(--t);
    }
    .slider.h .bar {
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--f);
    }
    .slider.v .track {
      top: 0;
      bottom: 0;
      left: calc(50% - var(--t) / 2);
      width: var(--t);
    }
    .slider.v .bar {
      left: 0;
      right: 0;
      bottom: 0;
      height: var(--f);
    }
    .thumb {
      position: absolute;
      /* Thin tracks get a bigger round handle; thick ones a handle inside the track. */
      width: calc(var(--t) * var(--k, 2.2));
      height: calc(var(--t) * var(--k, 2.2));
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      translate: -50% -50%;
    }
    .slider.h .thumb {
      left: var(--f);
      top: 50%;
    }
    .slider.v .thumb {
      left: 50%;
      top: calc(100% - var(--f));
    }
    .slider.s-pill.h .track {
      top: 0;
      height: 100%;
      border-radius: min(999px, 50cqh);
    }
    .slider.s-pill.v .track {
      left: 0;
      width: 100%;
      border-radius: min(999px, 50cqw);
    }
    .slider.s-pill .bar {
      border-radius: inherit;
    }
    .slider.s-pill.h .bar {
      min-width: 100cqh;
    }
    .slider.s-pill.v .bar {
      min-height: 100cqw;
    }
    .slider.s-flat .track {
      border-radius: 0;
    }
    .slider.s-flat.h .track {
      top: 0;
      height: 100%;
    }
    .slider.s-flat.v .track {
      left: 0;
      width: 100%;
    }
    .slider.s-neon .bar {
      box-shadow: 0 0 6px var(--fill), 0 0 14px var(--fill);
    }
    .slider.s-neon .track {
      overflow: visible;
    }
    .slider.s-neon .thumb {
      box-shadow: 0 0 8px var(--fill);
    }
    .slider.s-line .thumb {
      width: 12px;
      height: 12px;
    }
    .inlabel {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: clamp(10px, 40cqh, 22px);
      pointer-events: none;
    }
    .fo {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: currentColor;
      font-size: calc(var(--s) * 0.7px);
      --mdc-icon-size: calc(var(--s) * 0.8px);
      pointer-events: none;
    }
    .knobdot,
    .box {
      display: flex;
      align-items: center;
      justify-content: center;
      container-type: size;
      overflow: hidden;
    }
    .knobdot .ic,
    .box .ic {
      color: var(--fill);
      font-size: 58cqmin;
      line-height: 1;
      --mdc-icon-size: 70cqmin;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb {
      container-type: size;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb-ic {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 80%;
      height: 80%;
      color: var(--fill);
      --mdc-icon-size: 75cqmin;
      font-size: 62cqmin;
      line-height: 1;
      pointer-events: none;
    }
    .inlabel .ic {
      --mdc-icon-size: 1.4em;
    }
    .btn-in.io .ic {
      font-size: 1.6em;
      --mdc-icon-size: 1.6em;
    }
    .tip {
      position: absolute;
      bottom: 120%;
      left: 50%;
      translate: -50% 0;
      font-size: 12px;
      white-space: nowrap;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    /* toggles */
    .toggle {
      border-radius: 999px;
      background: var(--track);
      transition: background 0.2s, box-shadow 0.2s;
    }
    .toggle.on {
      background: var(--fill);
    }
    .knobdot {
      position: absolute;
      top: 8%;
      bottom: 8%;
      aspect-ratio: 1;
      left: 4%;
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      transition: left 0.2s, translate 0.2s;
    }
    .toggle.on .knobdot {
      left: 96%;
      translate: -100% 0;
    }
    .toggle.s-ios .knobdot {
      top: 4%;
      bottom: 4%;
      left: 2%;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
    }
    .toggle.s-ios.on .knobdot {
      left: 98%;
    }
    .toggle.s-ios.on {
      background: var(--fill, #34c759);
    }
    .toggle.s-square,
    .toggle.s-square .knobdot {
      border-radius: 6px;
    }
    .toggle.s-neon.on {
      box-shadow: 0 0 8px var(--fill), 0 0 18px var(--fill);
    }
    .tl {
      position: absolute;
      top: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      font-weight: 700;
      font-size: clamp(8px, 38cqh, 18px);
      color: #fff;
      right: 12%;
    }
    .toggle.on .tl {
      right: auto;
      left: 12%;
    }
    .toggle.s-checkbox {
      background: none;
      border-radius: 0;
    }
    .box {
      position: absolute;
      height: min(100cqh, 100cqw);
      aspect-ratio: 1;
      left: 50%;
      top: 50%;
      translate: -50% -50%;
      box-sizing: border-box;
      border: 2px solid var(--track);
      border-radius: 18%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: min(70cqh, 70cqw);
      font-weight: 700;
      color: #fff;
      transition: background 0.2s;
    }
    .toggle.on .box {
      background: var(--fill);
      border-color: var(--fill);
    }
    /* buttons */
    .btn {
      font: inherit;
      color: inherit;
      border: none;
      padding: 0;
      background: var(--track);
      border-radius: 14px;
      transition: background 0.2s, box-shadow 0.2s, transform 0.1s;
    }
    .btn:active {
      transform: scale(0.95);
    }
    .btn.on {
      background: var(--fill);
    }
    .btn-in {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.4em;
      width: 100%;
      height: 100%;
      font-size: clamp(10px, 30cqh, 24px);
      font-weight: 600;
    }
    .btn .ic {
      font-size: 1.3em;
      --mdc-icon-size: 1.3em;
      line-height: 1;
    }
    .btn.s-round {
      width: min(100cqw, 100cqh);
      height: min(100cqw, 100cqh);
      left: 50%;
      top: 50%;
      translate: -50% -50%;
      border-radius: 50%;
    }
    .btn.s-pill {
      border-radius: 999px;
    }
    .btn.s-square {
      border-radius: 6px;
    }
    .btn.s-glass {
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.35);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .btn.s-glass.on {
      background: color-mix(in srgb, var(--fill) 55%, transparent);
    }
    .btn.s-neon {
      background: transparent;
      border: 2px solid var(--fill);
      color: var(--fill);
    }
    .btn.s-neon.on {
      box-shadow: 0 0 8px var(--fill), 0 0 18px var(--fill), inset 0 0 8px var(--fill);
    }
    .btn.s-flat {
      background: transparent;
    }
    .btn.s-flat.on {
      color: var(--fill);
    }
    /* steppers */
    .stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: default;
    }
    .sb {
      font: inherit;
      color: inherit;
      border: none;
      background: transparent;
      cursor: pointer;
      height: 100%;
      aspect-ratio: 1;
      font-size: clamp(12px, 50cqh, 32px);
      font-weight: 600;
      line-height: 1;
      padding: 0;
    }
    .sv {
      flex: 1;
      text-align: center;
      font-weight: 600;
      font-size: clamp(10px, 40cqh, 26px);
      white-space: nowrap;
    }
    .stepper.s-pill {
      background: var(--track);
      border-radius: 999px;
    }
    .stepper.s-pill .sb:active,
    .stepper.s-buttons .sb:active {
      background: var(--fill);
    }
    .stepper.s-pill .sb {
      border-radius: 999px;
    }
    .stepper.s-buttons .sb {
      background: var(--track);
      border-radius: 50%;
    }
    /* choices */
    .seg {
      display: flex;
      align-items: stretch;
      cursor: default;
    }
    .opt {
      flex: 1;
      font: inherit;
      color: inherit;
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: clamp(9px, 32cqh, 16px);
      font-weight: 500;
      padding: 0 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: background 0.2s, color 0.2s;
    }
    .seg.s-pill {
      background: var(--track);
      border-radius: 999px;
      padding: 3px;
    }
    .seg.s-pill .opt {
      border-radius: 999px;
    }
    .seg.s-pill .opt.on,
    .seg.s-chips .opt.on {
      background: var(--fill);
      color: #fff;
    }
    .seg.s-tabs .opt {
      border-bottom: 2px solid var(--track);
    }
    .seg.s-tabs .opt.on {
      border-bottom: 3px solid var(--fill);
      font-weight: 700;
    }
    .seg.s-chips {
      gap: 6px;
    }
    .seg.s-chips .opt {
      background: var(--track);
      border-radius: 999px;
    }
    .dd {
      font: inherit;
      color: inherit;
      background: var(--track);
      border: none;
      border-radius: 8px;
      padding: 0 8px;
      font-size: clamp(10px, 40cqh, 18px);
    }
    /* The open list uses the theme's card colours: the control's own text colour can be white on a white list. */
    .dd option {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
    }
    /* battery */
    .battery {
      display: flex;
      align-items: center;
      padding: 4%;
    }
    .cell {
      position: relative;
      flex: 1;
      height: 100%;
      border: 2px solid currentColor;
      border-radius: 6px;
      padding: 3px;
      box-sizing: border-box;
      overflow: hidden;
    }
    .level {
      height: 100%;
      border-radius: 3px;
    }
    .nub {
      width: 5%;
      height: 35%;
      background: currentColor;
      border-radius: 0 3px 3px 0;
    }
  `,customElements.get("layer-card-control")||customElements.define("layer-card-control",ls);let cs;const ds=[["💡","light bulb lamp"],["🔆","bright"],["🌙","moon night"],["☀️","sun day"],["⭐","star favourite"],["🔥","fire heat"],["❄️","snow cold cool"],["🌡️","thermometer temperature"],["💧","water drop humidity"],["🌧️","rain"],["⛅","cloud weather"],["🌬️","wind fan"],["🏠","home house"],["🛋️","sofa lounge living"],["🛏️","bed bedroom"],["🛁","bath bathroom"],["🚿","shower"],["🍳","kitchen cooking"],["🧺","laundry"],["🚪","door"],["🪟","window blind"],["🔒","lock locked"],["🔓","unlock unlocked"],["🔑","key"],["🚗","car garage"],["🚲","bike"],["🌳","garden tree"],["🌱","plant"],["🏊","pool"],["🐶","dog pet"],["🐱","cat pet"],["📺","tv television"],["🎵","music note"],["🎧","headphones"],["🔊","speaker volume loud"],["🔇","mute"],["▶️","play"],["⏸️","pause"],["⏹️","stop"],["⏭️","next"],["⏮️","previous"],["🎬","movie film"],["🎮","game"],["📷","camera"],["🔔","bell doorbell alert"],["🚨","alarm siren"],["🛡️","security shield"],["👀","motion eyes"],["🚶","walk person motion"],["⚡","power energy electricity"],["🔋","battery"],["🔌","plug socket"],["☕","coffee"],["🍽️","dinner"],["🧹","clean vacuum"],["⏰","alarm clock time"],["📅","calendar"],["✅","done check"],["❌","cross off"],["⚙️","settings"],["❤️","heart love"],["👍","thumbs up"],["😴","sleep"],["🎉","party"],["🌅","sunrise morning"],["🌇","sunset evening"],["🗑️","bin rubbish trash"],["📦","package delivery"],["✉️","mail post"],["🧊","fridge ice"],["🌀","fan spin"],["💨","air"],["🪴","pot plant"]];class hs extends ct{constructor(){super(...arguments),this.value="",this.label="Icon",this._open=!1,this._q="",this._tab="mdi"}_set(t){this.value=t,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}_toggle(){this._open=!this._open,this._open&&!this._icons&&(cs??=fetch("https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/mdi-icons.txt").then(t=>t.ok?t.text():Promise.reject(new Error(String(t.status)))).then(t=>t.split("\n").filter(Boolean).map(t=>{const[e,i=""]=t.split("|");return{name:e,words:`${e} ${i}`.toLowerCase()}})).catch(()=>fetch("https://cdn.jsdelivr.net/npm/@mdi/svg@7/meta.json").then(t=>t.json()).then(t=>t.map(t=>({name:t.name,words:[t.name,...t.aliases??[],...t.tags??[]].join(" ").toLowerCase()})))).catch(()=>(cs=void 0,[])),cs).then(t=>this._icons=t),this._open&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}_preview(t){return t?t.startsWith("mdi:")?W`<ha-icon .icon=${t}></ha-icon>`:W`<span class="emo">${t}</span>`:W`<span class="none">–</span>`}render(){const t=this._q.trim().toLowerCase();let e;if("emoji"===this._tab){const i=ds.filter(([e,i])=>!t||i.includes(t)||e===t);e=i.map(([t,e])=>W`<button class="cell ${this.value===t?"on":""}" title=${e} @click=${()=>this._set(t)}><span class="emo">${t}</span></button>`)}else if(this._icons)if(this._icons.length){const i=t.replace(/^mdi:/,"").split(/\s+/).filter(Boolean),o=this._icons.filter(t=>i.every(e=>t.words.includes(e)));i.length&&o.sort((t,e)=>Number(!t.name.startsWith(i[0]))-Number(!e.name.startsWith(i[0])));const s=o.slice(0,240);e=W`${s.map(t=>W`<button class="cell ${this.value===`mdi:${t.name}`?"on":""}" title=${t.name} @click=${()=>this._set(`mdi:${t.name}`)}><ha-icon .icon=${`mdi:${t.name}`}></ha-icon></button>`)}${o.length>s.length?W`<div class="msg">${o.length-s.length} more: type to narrow it down</div>`:J}${o.length?J:W`<div class="msg">No icons match</div>`}`}else e=W`<div class="msg">Couldn't load the icon list (offline?). Type a name like mdi:lightbulb below.</div>`;else e=W`<div class="msg">Loading icons…</div>`;return W`<div class="field">
        <span class="lbl">${this.label}</span>
        <button class="current" @click=${()=>this._toggle()}>${this._preview(this.value)}<span class="name">${this.value||"Choose an icon…"}</span><span class="caret">▾</span></button>
        ${this.value?W`<button class="clear" title="No icon" @click=${()=>this._set("")}>✕</button>`:J}
      </div>
      ${this._open?W`<div class="pop">
            <div class="top">
              <button class="tab ${"mdi"===this._tab?"on":""}" @click=${()=>this._tab="mdi"}>Icons</button>
              <button class="tab ${"emoji"===this._tab?"on":""}" @click=${()=>this._tab="emoji"}>Emoji</button>
              <input type="search" placeholder=${"mdi"===this._tab?"Search: lamp, fan, door…":"Search emoji"} .value=${this._q}
                @input=${t=>this._q=t.target.value}
                @keydown=${t=>{t.stopPropagation(),"Escape"===t.key&&(this._open=!1),"Enter"===t.key&&/^mdi:[\w-]+$/.test(this._q.trim())&&this._set(this._q.trim())}} />
            </div>
            <div class="grid">${e}</div>
          </div>`:J}`}}function ps(t){const e=(t,e,i)=>"number"==typeof t?Math.round(100*(t+e))/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(100*(parseFloat(t)+e))/100+"%":"string"==typeof t&&/^-?[\d.]+px$/.test(t.trim())?`${parseFloat(t)+i}px`:t;return t.folder||t.share||void 0===t.x&&void 0===t.y?t:{...t,x:e(t.x??0,2,16),y:e(t.y??0,2,16)}}hs.properties={value:{},label:{},_open:{state:!0},_q:{state:!0},_tab:{state:!0},_icons:{state:!0}},hs.styles=n`
    :host {
      display: block;
      position: relative;
    }
    .field {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .lbl {
      width: 100%;
      font-size: 12px;
      opacity: 0.8;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    .current {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 34px;
      padding: 2px 8px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      text-align: left;
    }
    .name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 13px;
    }
    .caret {
      opacity: 0.6;
    }
    .clear {
      border: none;
      background: none;
      opacity: 0.7;
    }
    ha-icon {
      --mdc-icon-size: 24px;
      width: 24px;
      height: 24px;
    }
    .emo {
      font-size: 20px;
      line-height: 1;
    }
    .none {
      width: 24px;
      text-align: center;
      opacity: 0.5;
    }
    .pop {
      position: absolute;
      z-index: 50;
      left: 0;
      right: 0;
      top: 100%;
      margin-top: 4px;
      min-width: 280px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 10px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
      padding: 8px;
    }
    .top {
      display: flex;
      gap: 4px;
      margin-bottom: 6px;
    }
    .tab {
      border: none;
      background: var(--secondary-background-color, #eee);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 12px;
    }
    .tab.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    input {
      flex: 1;
      min-width: 0;
      font: inherit;
      font-size: 13px;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: inherit;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
      gap: 4px;
      max-height: 260px;
      overflow: auto;
    }
    .cell {
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid transparent;
      border-radius: 6px;
      background: none;
    }
    .cell:hover {
      background: var(--secondary-background-color, #eee);
    }
    .cell.on {
      border-color: var(--primary-color, #03a9f4);
    }
    .msg {
      grid-column: 1 / -1;
      font-size: 12px;
      opacity: 0.7;
      padding: 6px;
    }
  `,customElements.get("layer-card-icon-picker")||customElements.define("layer-card-icon-picker",hs);const us=t=>Math.round(100*t)/100,gs=t=>!!t&&"object"==typeof t&&!Array.isArray(t);function ms(t,e,i=[],o=[]){if(gs(t)&&gs(e))for(const s of new Set([...Object.keys(t),...Object.keys(e)]))ms(t[s],e[s],[...i,s],o);else JSON.stringify(t)!==JSON.stringify(e)&&o.push({path:i,value:e});return o}const fs=new Set(["name","id","parent","x","y","layouts","folder","share","entity","url","content","card"]),bs=["text","control","shape","picture","video","adjust","card"];function vs(t,e,i){const o=JSON.parse(JSON.stringify(t));for(const{path:t,value:s}of ms(e,i)){if(!t.length||fs.has(t[0])||t.length>1&&fs.has(t[t.length-1]))continue;if(bs.includes(t[0])&&void 0===o[t[0]])continue;let e=o;for(const i of t.slice(0,-1))gs(e[i])||(e[i]={}),e=e[i];const i=t[t.length-1];void 0===s?delete e[i]:e[i]=JSON.parse(JSON.stringify(s))}return o}const ys={Title:{size:44,weight:600,line_height:1.1},Heading:{size:28,weight:600,line_height:1.15},Body:{size:16,weight:400,line_height:1.35},Caption:{size:12,weight:500,line_height:1.3,letter_spacing:.5}},_s="layer_card_prefs",xs="layer-card-prefs";let ws,$s=!1;const ks=new Set;function Ss(){return ws||(ws=function(){try{const t=JSON.parse(localStorage.getItem(xs)??"null");if(t)return t;const e=JSON.parse(localStorage.getItem("layer-card-styles")??"null");return e?{styles:e}:{}}catch{return{}}}()),ws}function Ms(t,e){ws={...Ss(),...e};for(const t of Object.keys(ws))void 0===ws[t]&&delete ws[t];try{localStorage.setItem(xs,JSON.stringify(ws))}catch{}ks.forEach(t=>t());const i=t?.connection;i?.sendMessagePromise?.({type:"frontend/set_user_data",key:_s,value:ws})?.catch(()=>{})}function Cs(){return{...ys,...Ss().text_styles??{}}}function Es(t,e=0){const i=" ".repeat(e),o=t=>{if(null==t)return"null";if("number"==typeof t||"boolean"==typeof t)return String(t);const e=String(t);return""===e?'""':/^[\s]|[\s]$|^[-?:,[\]{}#&*!|>'"%@`]|: |\s#|^(true|false|null|yes|no|on|off|~)$|^[-+]?[\d.]+(e[-+]?\d+)?$|\n/i.test(e)?JSON.stringify(e):e};if(Array.isArray(t))return t.length?t.map(t=>{if(t&&"object"==typeof t&&!Array.isArray(t)&&Object.keys(t).length){const o=Es(t,e+2).replace(/^\s+/,"");return`${i}- ${o}`}return Array.isArray(t)&&t.length?`${i}-\n${Es(t,e+2)}`:`${i}- ${t&&"object"==typeof t?Array.isArray(t)?"[]":"{}":o(t)}`}).join("\n"):"[]";if(t&&"object"==typeof t){const s=Object.keys(t).filter(e=>void 0!==t[e]);return s.length?s.map(s=>{const n=t[s],a=o(s);return n&&"object"==typeof n&&(Array.isArray(n)?n.length:Object.keys(n).length)?`${i}${a}:\n${Es(n,e+2)}`:"string"==typeof n&&n.includes("\n")?`${i}${a}: |-\n${n.split("\n").map(t=>`${i}  ${t}`).join("\n")}`:`${i}${a}: ${n&&"object"==typeof n?Array.isArray(n)?"[]":"{}":o(n)}`}).join("\n"):"{}"}return i+o(t)}let Ls;async function As(t,e,i,o){const s=await function(){const t=window;return Ls??=t.loadCardHelpers?t.loadCardHelpers().catch(()=>{}):Promise.resolve(void 0),Ls}();if(!s)return 120;const n=s.createCardElement(t);i&&(n.hass=i);const a=document.createElement("div");a.style.cssText=`width:${e}px;position:absolute;left:0;top:0;`,a.appendChild(n),o.appendChild(a);let r=0;for(let t=0;t<20;t++){await new Promise(t=>setTimeout(t,50));const e=a.getBoundingClientRect().height;if(e>0&&Math.abs(e-r)<1&&t>3)break;r=e}if(r<10)try{const t=await(n.getCardSize?.());t&&(r=50*t)}catch{}return a.remove(),Math.max(40,Math.round(r||120))}async function Ts(t,e,i,o,s,n,a){const r=Array.isArray(t.cards)?t.cards:[];if("vertical-stack"===t.type&&r.length){let t=i;for(const i of r)t+=await Ts(i,e,t,o,s,n,a)+8;return t-i-8}if("horizontal-stack"===t.type&&r.length){const t=(o-8*(r.length-1))/r.length;let l=0;for(let o=0;o<r.length;o++)l=Math.max(l,await Ts(r[o],e+o*(t+8),i,t,s,n,a));return l}if("grid"===t.type&&r.length){const l=Math.max(1,Math.min(r.length,Number(t.columns)||3)),c=(o-8*(l-1))/l,d=!1!==t.square;let h=i;for(let t=0;t*l<r.length;t++){let i=0;const o=a.length;for(let o=0;o<l&&t*l+o<r.length;o++){const p=d?c:await Ts(r[t*l+o],e+o*(c+8),h,c,s,n,a);d&&a.push({card:r[t*l+o],x:e+o*(c+8),y:h,w:c,h:c}),i=Math.max(i,p)}for(let t=o;t<a.length;t++)a[t].y!==h||d||(a[t].h=Math.max(a[t].h,i));h+=i+8}return h-i-8}const l=await As(t,o,s,n);return a.push({card:t,x:e,y:i,w:o,h:l}),l}async function zs(t,e,i,o,s){const n=Array.isArray(t.sections)?t.sections:void 0;if(n?.length){const a=Math.max(1,Math.min(n.length,Number(t.max_columns)||4,Math.floor(e/320)||1)),r=(e-16*(a-1))/a,l=new Array(a).fill(0);for(const t of n){const e=l.indexOf(Math.min(...l)),n=e*(r+16);let a=l[e];const c=Array.isArray(t.cards)?t.cards:[];let d=0,h=0;const p=(r-88)/12;for(const t of c){const e=t.grid_options??{},r="full"===e.columns?12:Math.max(1,Math.min(12,Number(e.columns)||("heading"===t.type?12:"tile"===t.type?6:12)));d+r>12&&(a+=h+8,d=0,h=0);const l=r*p+8*(r-1),c=Number(e.rows),u=c?56*c+8*(c-1):await Ts(t,n+d*(p+8),a,l,i,o,s);c&&s.push({card:t,x:n+d*(p+8),y:a,w:l,h:u}),h=Math.max(h,u),d+=r}l[e]=a+h+24}return Math.max(...l)}const a=Array.isArray(t.cards)?t.cards:[];if("panel"===t.type&&a[0])return Ts(a[0],0,0,e,i,o,s);const r=Math.max(1,Math.min(a.length,Math.floor(e/400)||1)),l=(e-8*(r-1))/r,c=new Array(r).fill(0);for(const t of a){const e=c.indexOf(Math.min(...c));c[e]+=await Ts(t,e*(l+8),c[e],l,i,o,s)+8}return Math.max(...c)}async function Ns(t,e,i){const o=document.createElement("div");o.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;",document.body.appendChild(o);const s=[];let n=0;try{const a=t&&"object"==typeof t&&Array.isArray(t.views)?t.views:void 0,r=a?.[0]??t;Array.isArray(r)?n=await zs({cards:r},e,i,o,s):!function(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&(Array.isArray(t.sections)||Array.isArray(t.cards)&&!t.type?.toString().includes("stack")&&"grid"!==t.type)}(r)?r&&"object"==typeof r&&(n=await Ts(r,0,0,e,i,o,s)):n=await zs(r,e,i,o,s)}finally{o.remove()}const a=s.map((t,e)=>({name:String(t.card.name??t.card.title??t.card.entity??t.card.heading??`${t.card.type??"card"} ${e+1}`).replace(/^custom:/,""),card:t.card,x:`${Math.round(t.x)}px`,y:`${Math.round(t.y)}px`,width:`${Math.round(t.w)}px`,height:`${Math.round(t.h)}px`}));return{layers:a,height:Math.round(n)}}const Ps=t=>[t?.top,t?.right,t?.bottom,t?.left].map(t=>Math.max(0,Number(t)||0)/100),Os=t=>Math.round(100*t)/100,Rs=t=>{const e={};for(const i of["top","right","bottom","left"])t[i]>.004&&(e[i]=Os(t[i]));return Object.keys(e).length?e:void 0};function js(t){return!!t&&!t.folder&&!t.share&&"auto"!==Ne(t.height,"auto")&&"object"!=typeof t.x&&"object"!=typeof t.y&&"object"!=typeof t.width}function Bs(t,e,i){const o=(Number(t.rotation)||0)*Math.PI/180;if(!o)return[0,0];const s=Oi(t.origin),n=e.left+e.width*s.x/100-(i.left+i.width*s.x/100),a=e.top+e.height*s.y/100-(i.top+i.height*s.y/100),r=Math.cos(o),l=Math.sin(o);return[n-(n*r-a*l),a-(n*l+a*r)]}function Fs(t,e,i,o){return{x:Oe(e.left,i,t.x),y:Oe(e.top,o,t.y),width:Oe(e.width,i,t.width??"100%"),height:Oe(e.height,o,t.height)}}function Ds(t,e){const[i,o,s,n]=Ps(t.bleed);return{left:e.left-n*e.width,top:e.top-i*e.height,width:e.width*(1+n+o),height:e.height*(1+i+s)}}function Is(t,e,i,o){if(!js(t)||!e.width||!e.height)return;const[s,n,a,r]=Ps(t.crop);if(!(s||n||a||r))return;const l=Ds(t,e);let c={left:e.left+r*e.width,top:e.top+s*e.height,width:e.width*(1-r-n),height:e.height*(1-s-a)};if(c.width<1||c.height<1)return;const[d,h]=Bs(t,e,c);c={...c,left:c.left+d,top:c.top+h};const p={...l,left:l.left+d,top:l.top+h},u=Rs({left:(c.left-p.left)/c.width*100,top:(c.top-p.top)/c.height*100,right:(p.left+p.width-(c.left+c.width))/c.width*100,bottom:(p.top+p.height-(c.top+c.height))/c.height*100});return{...Fs(t,c,i,o),crop:void 0,bleed:u}}function qs(t,e){const i=Ds(t,e),[o,s]=Bs(t,e,i);return{...i,left:i.left+o,top:i.top+s}}function Ws(t,e,i,o){if(!(t.bleed&&js(t)&&e.width&&e.height))return;const s=Ds(t,e),n=qs(t,e),a=n.left-s.left,r=n.top-s.top,l={...e,left:e.left+a,top:e.top+r},[c,d,h,p]=Ps(t.crop),u=Rs({top:(l.top+c*l.height-n.top)/n.height*100,left:(l.left+p*l.width-n.left)/n.width*100,bottom:(n.top+n.height-(l.top+l.height-h*l.height))/n.height*100,right:(n.left+n.width-(l.left+l.width-d*l.width))/n.width*100});return{...Fs(t,n,i,o),crop:u,bleed:void 0}}const Hs="https://cdn.jsdelivr.net/npm/ag-psd@34.2.5/+esm",Us={multiply:"multiply",screen:"screen",overlay:"overlay",darken:"darken",lighten:"lighten","color dodge":"color-dodge","color burn":"color-burn","hard light":"hard-light","soft light":"soft-light",difference:"difference",exclusion:"exclusion",hue:"hue",saturation:"saturation",color:"color",luminosity:"luminosity"},Js=t=>Math.round(Math.max(0,Math.min(255,t))).toString(16).padStart(2,"0");function Vs(t){if(t)return void 0!==t.fr?`#${Js(255*t.fr)}${Js(255*(t.fg??0))}${Js(255*(t.fb??0))}`:void 0!==t.r?`#${Js(t.r)}${Js(t.g??0)}${Js(t.b??0)}`:void 0}function Ys(t){if(!t)return{};const[e,i=""]=t.split("-"),o=i.toLowerCase(),s=/black|heavy/.test(o)?900:/extrabold|ultrabold/.test(o)?800:/semibold|demibold/.test(o)?600:/bold/.test(o)?700:/medium/.test(o)?500:/extralight|ultralight/.test(o)?200:/light/.test(o)?300:/thin/.test(o)?100:void 0;return{font:e.replace(/MT$|PS$/,"").replace(/([a-z])([A-Z])/g,"$1 $2").trim()||void 0,weight:s}}const Gs=t=>new Promise((e,i)=>t.toBlob(t=>t?e(t):i(new Error("Couldn't save a layer as a picture")),"image/png"));async function Xs(t,e,i=!0){const o=(e??await async function(){const t=window.__layerCardPsdLib??Hs;try{const e=await(import(t)),i="function"==typeof e.readPsd?e:e.default;if(!i||"function"!=typeof i.readPsd)throw new Error("bad module");return i}catch{throw new Error("Couldn't load the PSD reader (it comes from cdn.jsdelivr.net). Check the internet connection and try again.")}}()).readPsd(t,{skipThumbnail:!0,skipCompositeImageData:!0,skipLinkedFilesData:!0}),s=[];let n=0;const a=async(t,e)=>{for(const o of t){const t=o.name||"Layer",r=void 0!==o.opacity&&o.opacity<1?Math.round(100*o.opacity)/100:void 0;if(o.children){const i="psd_"+ ++n;s.push({kind:"folder",id:i,name:t,parent:e,hidden:o.hidden||void 0,opacity:r}),await a(o.children,i);continue}const l={left:o.left??0,top:o.top??0,width:(o.right??0)-(o.left??0),height:(o.bottom??0)-(o.top??0)};if(!(l.width<=0||l.height<=0)){if(i&&o.text?.text?.trim()){const i=o.text.style??{},n=Math.abs(o.text.transform?.[3]??1)||1,a=o.text.paragraphStyle?.justification;s.push({kind:"text",name:t,parent:e,rect:l,text:o.text.text.replace(/\r/g,"\n").trim(),size:i.fontSize?Math.round(i.fontSize*n):void 0,color:Vs(i.fillColor),...Ys(i.font?.name),...i.fauxBold?{weight:700}:{},align:"center"===a?"center":"right"===a?"right":void 0,hidden:o.hidden||void 0,opacity:r});continue}o.canvas&&s.push({kind:"picture",name:t,parent:e,rect:l,blob:await Gs(o.canvas),ext:"png",hidden:o.hidden||void 0,opacity:r,blend:Us[o.blendMode??""]})}}};return await a(o.children??[]),{width:o.width,height:o.height,items:s}}const Ks="http://www.w3.org/2000/svg";async function Zs(t,e,i,o=2){const s=URL.createObjectURL(new Blob([t],{type:"image/svg+xml"}));try{const t=new Image;await new Promise((e,i)=>{t.onload=()=>e(),t.onerror=()=>i(new Error("Couldn't draw part of the SVG")),t.src=s});const n=Math.min(o,4096/Math.max(e,i,1)),a=document.createElement("canvas");return a.width=Math.max(1,Math.round(e*n)),a.height=Math.max(1,Math.round(i*n)),a.getContext("2d").drawImage(t,0,0,a.width,a.height),await Gs(a)}finally{URL.revokeObjectURL(s)}}const Qs={best:{id:"onnx-community/BiRefNet_lite-ONNX",dtype:"fp16",size:"115 MB",label:"Auto: anything",note:"Best for objects, devices, furniture, logos and people. Downloads 115 MB once."},people:{id:"Xenova/modnet",dtype:"fp32",size:"26 MB",label:"Auto: people and pets",note:"Fast portrait cut-out. Downloads 26 MB once."}};function tn(t,e,i,o){const[s,n,a]=o.colour??function(t,e,i){const o=new Map,s=(i,s)=>{const n=4*(s*e+i);if(t[n+3]<128)return;const a=t[n]>>4<<8|t[n+1]>>4<<4|t[n+2]>>4,r=o.get(a)??{n:0,r:0,g:0,b:0};r.n++,r.r+=t[n],r.g+=t[n+1],r.b+=t[n+2],o.set(a,r)};for(let t=0;t<e;t++)s(t,0),s(t,i-1);for(let t=0;t<i;t++)s(0,t),s(e-1,t);let n;for(const t of o.values())(!n||t.n>n.n)&&(n=t);return n?[Math.round(n.r/n.n),Math.round(n.g/n.n),Math.round(n.b/n.n)]:[255,255,255]}(t,e,i),r=Math.max(0,Math.min(100,o.tolerance))/100*441.7,l=(o.softness??8)/100*441.7,c=e*i,d=e=>{const i=4*e,o=t[i]-s,r=t[i+1]-n,l=t[i+2]-a;return Math.sqrt(o*o+r*r+l*l)};let h=0;const p=(e,i)=>{const o=(t=>t<=r?0:l>0&&t<r+l?(t-r)/l:1)(i);if(o>=1)return;const s=4*e+3,n=Math.round(t[s]*o);n!==t[s]&&(t[s]=n,h++)};if(!o.edgesOnly){for(let t=0;t<c;t++)p(t,d(t));return h}const u=new Uint8Array(c),g=[],m=e=>{u[e]||(u[e]=1,(d(e)<r+l||0===t[4*e+3])&&g.push(e))};for(let t=0;t<e;t++)m(t),m((i-1)*e+t);for(let t=0;t<i;t++)m(t*e),m(t*e+e-1);for(;g.length;){const i=g.pop(),o=d(i);if(p(i,o),o>r&&0!==t[4*i+3])continue;const s=i%e;s>0&&m(i-1),s<e-1&&m(i+1),i>=e&&m(i-e),i<c-e&&m(i+e)}return h}async function en(t,e=4096){const i=URL.createObjectURL(t);try{const t=new Image;await new Promise((e,o)=>{t.onload=()=>e(),t.onerror=()=>o(new Error("This browser can't open that picture")),t.src=i});const o=t.naturalWidth||512,s=t.naturalHeight||512,n=Math.min(1,e/Math.max(o,s)),a=document.createElement("canvas");return a.width=Math.max(1,Math.round(o*n)),a.height=Math.max(1,Math.round(s*n)),a.getContext("2d").drawImage(t,0,0,a.width,a.height),a}finally{URL.revokeObjectURL(i)}}const on=t=>new Promise((e,i)=>t.toBlob(t=>t?e(t):i(new Error("Couldn't save the picture")),"image/png"));const sn=new Map;async function nn(t,e,i){const o=Qs[e];let s,n=sn.get(o.id);n||(n=(async()=>{i({text:"Loading the cut-out tool…"});const t=await async function(){const t=window.__layerCardBgLib??"https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";try{const e=await(import(t));return e.pipeline?e:e.default}catch{throw new Error("Couldn't load the cut-out tool from cdn.jsdelivr.net. Check the internet connection, or use Solid colour.")}}();t.env&&(t.env.allowLocalModels=!1);const e=await async function(){try{const t=navigator.gpu;return!!t&&!!await t.requestAdapter()}catch{return!1}}();return i({text:`Downloading the model (${o.size}, only the first time)…`,percent:0}),t.pipeline("background-removal",o.id,{dtype:o.dtype,device:e?"webgpu":"wasm",progress_callback:t=>{"progress_total"===t.status&&"number"==typeof t.progress&&i({text:`Downloading the model (${o.size}, only the first time)…`,percent:Math.round(t.progress)})}})})(),sn.set(o.id,n),n.catch(()=>sn.delete(o.id)));try{s=await n}catch(t){const e=t.message??"";throw new Error(/cut-out tool/.test(e)?e:`Couldn't load the model from huggingface.co (${e||"network error"}).`)}i({text:"Cutting out… (this can take a few seconds, longer on a slow device)"});const a=await en(t,2048),r=URL.createObjectURL(await on(a));try{const t=await s(r),e=Array.isArray(t)?t[0]:t;return await e.toBlob("image/png")}finally{URL.revokeObjectURL(r)}}const an=["light","switch","fan","cover","climate","media_player","lock","scene","script","sensor","binary_sensor","weather","vacuum","camera","input_boolean","input_number","number","select","input_select","person","alarm_control_panel"];const rn=new Set(["name","x","y","width","height","rotation","opacity","background","background_gradient","color","radius","shadow","backdrop_blur","blend_mode","text","shape","control","card","entity","tap_action","animation","text_shadow"]),ln=["text","shape","control","card"];const cn=(t,e,i,o)=>{const s="number"==typeof t?t:parseFloat(String(t??""));return Number.isFinite(s)?Math.round(10*Math.min(i,Math.max(e,s)))/10:o};function dn(t,e){const i=function(t){if(t&&"object"==typeof t)return t;const e=String(t??""),i=/```(?:json)?\s*([\s\S]*?)```/.exec(e),o=i?i[1]:e,s=o.indexOf("{"),n=o.lastIndexOf("}");if(s<0||n<=s)throw new Error("The AI didn't answer with a design. Try again or describe it differently.");try{return JSON.parse(o.slice(s,n+1))}catch{throw new Error("The AI's answer wasn't valid JSON. Try again.")}}(t),o=[],s=t=>!("string"!=typeof t||e&&!e.states[t]),n=[],a=Array.isArray(i.layers)?i.layers:[];for(const t of a){if(!t||"object"!=typeof t)continue;const e=t,i=ln.find(t=>e[t]&&"object"==typeof e[t]);if(!i)continue;const a={};for(const[t,i]of Object.entries(e))rn.has(t)&&(a[t]=i);for(const t of ln)t!==i&&delete a[t];const r=cn(e.x,-20,100,0),l=cn(e.y,-20,100,0);a.x=r,a.y=l,a.width=cn(e.width,.5,140,20),a.height=cn(e.height,.5,140,10),void 0!==a.opacity&&(a.opacity=cn(a.opacity,0,1,1)),void 0!==a.rotation&&(a.rotation=cn(a.rotation,-360,360,0)),"string"!=typeof a.name&&(a.name="text"===i?"Text":"shape"===i?"Panel":"control"===i?"Control":"Card");const c="control"===i?a.control.entity:"card"===i?a.card.entity:void 0;if("control"===i||"card"===i){if("card"===i&&"string"!=typeof a.card.type)continue;if("control"===i&&"string"!=typeof a.control.type)continue;if(void 0!==c&&!s(c)){o.push(`Left out "${a.name}": ${String(c)} isn't in this home.`);continue}if("control"===i&&void 0===c)continue}if("text"===i){const t=a.text;if("string"!=typeof t.content)continue;t.content=t.content.replace(/\{\{\s*([a-z_]+\.\w+)[^}]*\}\}/g,(t,e)=>s(e)||s(e.split(".").slice(0,2).join("."))?t:(o.push(`Removed a value from ${e} in "${a.name}" (not in this home).`),""))}void 0===a.entity||s(a.entity)||delete a.entity;const d=a.tap_action;d&&("object"!=typeof d||void 0!==d.entity&&!s(d.entity))&&delete a.tap_action,n.push(a)}if(!n.length)throw new Error("The AI's design had no layers Layer Card can use. Try describing it in more detail.");const r="string"==typeof i.background&&i.background.length<300?i.background:void 0;return{name:"string"==typeof i.name?i.name.slice(0,60):"AI design",config:{...r?{background:r}:{},layers:n},notes:o}}const hn=/^lc-asset:([\w-]+)$/,pn=/^(\/(api\/image\/serve|local|media\/local)\/|media-source:\/\/media_source\/)/,un=["light","switch","sensor","binary_sensor","media_player","cover","climate","camera","fan","weather","input_boolean","input_number","input_select","input_text","input_datetime","number","select","lock","person","sun","scene","script","automation","vacuum","alarm_control_panel","water_heater","button","device_tracker","zone","calendar","update","image","remote","humidifier","event","todo","valve","lawn_mower","siren","timer","counter"],gn=new RegExp(`(?<![\\w./:-])((?:${un.join("|")})\\.[a-z0-9_]+)(?![\\w(])`,"g");function mn(t,e){if("string"==typeof t)return e(t);if(Array.isArray(t))return t.map(t=>mn(t,e));if(t&&"object"==typeof t){const i={};for(const[o,s]of Object.entries(t))i[o]=mn(s,e);return i}return t}function fn(t){const e=new Set;return mn(t,t=>{for(const i of t.matchAll(gn))e.add(i[1]);return t}),[...e]}function bn(t,e){const i=Object.entries(e).filter(([t,e])=>e&&t!==e);if(!i.length)return t;const o=new RegExp(`(?<![\\w./:-])(${i.map(([t])=>t.replace(/\./g,"\\.")).join("|")})(?![\\w(])`,"g"),s=Object.fromEntries(i);return mn(t,t=>t.replace(o,t=>s[t]??t))}function vn(t,e){const i={};for(const o of t){if(!o.id||!e.has(o.id))continue;let t=2;for(;e.has(`${o.id}-${t}`);)t++;i[o.id]=`${o.id}-${t}`,e.add(i[o.id])}return t.map(t=>({...t,...t.id&&i[t.id]?{id:i[t.id]}:{},...t.parent&&i[t.parent]?{parent:i[t.parent]}:{}}))}const yn=t=>t.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>1&&!un.includes(t));function _n(t,e,i,o=!1){const s={},n=e?.states??{},a=new Set,r=new Set(i?yn(String(e?.areas?.[i]?.name??i)):[]);for(const l of t){if(n[l.id]&&!i){s[l.id]=l.id,a.add(l.id);continue}const t=new Set([...yn(l.id),...yn(l.label??"")]);let c="",d=-1/0;for(const[s,h]of Object.entries(n)){if(!s.startsWith(`${l.domain}.`))continue;const n=h.attributes?.device_class;let p=0;l.device_class&&(p+=n===l.device_class?5:-5);for(const e of[...yn(s),...yn(String(h.attributes?.friendly_name??""))])t.has(e)&&!r.has(e)&&(p+=2);if(i&&(p+=xn(s,e)===i?12:-12),o&&s===l.id&&(p-=20),a.has(s)){if(l.optional)continue;p-=4}"unavailable"===h.state&&(p-=1),p>d&&(d=p,c=s)}s[l.id]=c,c&&a.add(c)}return s}function xn(t,e){const i=e,o=i?.entities?.[t];if(o)return o.area_id??(o.device_id?i?.devices?.[o.device_id]?.area_id??void 0:void 0)??void 0}function wn(t,e,i){const o=t.slots.filter(t=>t.optional&&!e[t.id]).map(t=>t.id);o.length&&(t={...t,config:{...t.config,layers:t.config.layers.filter(t=>!fn(t).some(t=>o.includes(t)))}});const s=function(t,e){return mn(t,t=>{const i=hn.exec(t);return i?e[i[1]]??"":t})}(t.config,{...Object.fromEntries(Object.entries(t.assets??{}).map(([t,e])=>[t,e.url??e.data??""])),...i}),n=bn(s,e);return{...n,type:"custom:layer-card",layers:n.layers??[]}}function $n(t){const e=t;return!!e&&"object"==typeof e&&1===e.layer_card_design&&!!e.config&&Array.isArray(e.config.layers)}function kn(t,e){let i;try{i=JSON.parse(t)}catch{throw new Error("That file isn't a Layer Card design (not JSON)")}if($n(i))return{...i,slots:i.slots??[],assets:i.assets??{}};const o=i;if(o&&Array.isArray(o.layers))return{layer_card_design:1,name:"Imported card",config:o,slots:Sn(o,e),assets:{}};throw new Error("That file isn't a Layer Card design")}function Sn(t,e){return fn(t).map(t=>{const i=e?.states?.[t];return{id:t,domain:t.split(".")[0],...i?.attributes?.friendly_name?{label:String(i.attributes.friendly_name)}:{},...i?.attributes?.device_class?{device_class:String(i.attributes.device_class)}:{}}})}function Mn(t){return new Promise((e,i)=>{const o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>i(o.error),o.readAsDataURL(t)})}async function Cn(t,e){let i=t;if(t.startsWith("media-source://")){if(!e.callWS)throw new Error("no connection");i=(await e.callWS({type:"media_source/resolve_media",media_content_id:t})).url}const o=e.fetchWithAuth&&i.startsWith("/api/")?await e.fetchWithAuth(i):await fetch(i);if(!o.ok)throw new Error(`${o.status}`);return o.blob()}function En(t,e){const i=/^data:([^;,]*)(;base64)?,(.*)$/s.exec(t.data??"");if(!i)return;const o=i[2]?atob(i[3]):decodeURIComponent(i[3]),s=new Uint8Array(o.length);for(let t=0;t<o.length;t++)s[t]=o.charCodeAt(t);const n=i[1]||t.type||"application/octet-stream";return new File([s],t.name||`${e}.${n.split("/")[1]??"bin"}`,{type:n})}const Ln=["https://raw.githubusercontent.com/wayj84/layer-card/main/templates/","https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/index.json".replace(/index\.json$/,"")],An=(t="rgba(255,255,255,0.16)")=>({shape:{type:"rectangle",fill:t,radius:999},effects:[{type:"backdrop_blur",amount:10}]}),Tn=(t,e=14,i=500,o="center")=>({text:{content:t,size:e,weight:i,align:o,valign:"middle",color:"#ffffff",font:"Inter"},interactive:!1}),zn=[{layer_card_design:1,id:"room",name:"Room photo with status pills",description:"Your room photo, a light-on photo that fades in with the light, and tappable status pills.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:160,colors:["#3a3f4b","#16181d"]},layers:[{name:"Room photo",picture:{url:"lc-asset:room",fit:"cover"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Light on",picture:{url:"lc-asset:room_on",fit:"cover",fade_with:"light.room"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Shade",shape:{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#00000000","#000000b0"]}},x:0,y:45,width:100,height:55,interactive:!1},{name:"Room name",...Tn("Living room",26,700,"left"),x:5,y:62,width:60,height:14},{name:"Light pill",...An(),x:5,y:80,width:27,height:12,tap_action:{action:"toggle",entity:"light.room"}},{name:"Light pill on",shape:{type:"rectangle",fill:"#ffc107d9",radius:999},x:5,y:80,width:27,height:12,interactive:!1,transition:300,visibility:[{condition:"state",entity:"light.room",state:"on"}]},{name:"Light text",...Tn("💡 {{ light.room }}",14,600),x:5,y:80,width:27,height:12},{name:"Temp pill",...An(),x:35,y:80,width:27,height:12,tap_action:{action:"more-info",entity:"sensor.room_temperature"}},{name:"Temp text",...Tn("🌡 {{ sensor.room_temperature | round(1) | unit }}",14,600),x:35,y:80,width:27,height:12},{name:"Humidity pill",...An(),x:65,y:80,width:30,height:12,tap_action:{action:"more-info",entity:"sensor.room_humidity"}},{name:"Humidity text",...Tn("💧 {{ sensor.room_humidity | round(0) | unit }}",14,600),x:65,y:80,width:30,height:12}]},slots:[{id:"light.room",domain:"light",label:"Room light"},{id:"sensor.room_temperature",domain:"sensor",label:"Room temperature",device_class:"temperature"},{id:"sensor.room_humidity",domain:"sensor",label:"Room humidity",device_class:"humidity"}],assets:{room:{prompt:"Photo of the room (light off)"},room_on:{prompt:"Same photo with the light on (optional)"}}},{layer_card_design:1,id:"music",name:"Music player",description:"Blurred album art behind the cover, title, artist, controls and a volume slider.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:180,colors:["#222","#111"]},layers:[{name:"Blurred art",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:-10,y:-20,width:120,height:140,interactive:!1,effects:[{type:"blur",amount:28},{type:"brightness",amount:60}]},{name:"Cover",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:4,y:10,width:33,height:66,radius:14,effects:[{type:"drop_shadow",color:"rgba(0,0,0,0.6)",x:0,y:8,blur:24,opacity:1}],tap_action:{action:"more-info",entity:"media_player.music"}},{name:"Title",...Tn("{{ media_player.music.media_title | default('Nothing playing') }}",22,700,"left"),x:41,y:10,width:56,height:16},{name:"Artist",...Tn("{{ media_player.music.media_artist }}",15,400,"left"),x:41,y:27,width:56,height:12,opacity:.8},{name:"Previous",...Tn("⏮",26),interactive:!0,x:41,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_previous_track",target:{entity_id:"media_player.music"}}},{name:"Play / pause",...Tn("⏯",34),interactive:!0,x:56,y:42,width:16,height:24,tap_action:{action:"perform-action",perform_action:"media_player.media_play_pause",target:{entity_id:"media_player.music"}}},{name:"Next",...Tn("⏭",26),interactive:!0,x:73,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_next_track",target:{entity_id:"media_player.music"}}},{name:"Volume",control:{type:"slider",entity:"media_player.music",color:"#ffffff",track:"rgba(255,255,255,0.25)",thickness:6},x:41,y:72,width:54,height:"12%"}]},slots:[{id:"media_player.music",domain:"media_player",label:"Music player"}],assets:{}},{layer_card_design:1,id:"weather",name:"Weather",description:"Big temperature, the condition with a floating icon, humidity and wind.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:160,colors:["#4a90e2","#1c3d6e"]},layers:[{name:"Sun",...Tn("☀️",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:5},visibility:[{condition:"state",entity:"weather.home",state:["sunny","clear-night","exceptional"]}]},{name:"Cloud",...Tn("⛅",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:6},visibility:[{condition:"state",entity:"weather.home",state:["cloudy","partlycloudy","fog","windy","windy-variant"]}]},{name:"Rain",...Tn("🌧",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:4},visibility:[{condition:"state",entity:"weather.home",state:["rainy","pouring","lightning","lightning-rainy","hail","snowy","snowy-rainy"]}]},{name:"Temperature",...Tn("{{ weather.home.temperature | round(0) }}°",72,700,"left"),x:6,y:8,width:55,height:45},{name:"Condition",...Tn("{{ weather.home | title }}",20,500,"left"),x:6,y:54,width:60,height:14},{name:"Humidity",...Tn("💧 {{ weather.home.humidity }}%",15,500,"left"),x:6,y:76,width:30,height:12,opacity:.85},{name:"Wind",...Tn("💨 {{ weather.home.wind_speed | round(0) }} {{ weather.home.wind_speed_unit }}",15,500,"left"),x:38,y:76,width:40,height:12,opacity:.85},{name:"Tap area",shape:{type:"rectangle",fill:"transparent"},x:0,y:0,width:100,height:100,tap_action:{action:"more-info",entity:"weather.home"}}]},slots:[{id:"weather.home",domain:"weather",label:"Weather"}],assets:{}},{layer_card_design:1,id:"blinds",name:"Blinds panel",description:"Three blinds with vertical sliders you drag to set the position.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:180,colors:["#2b2f36","#1a1c20"]},layers:[{name:"Title",...Tn("Blinds",22,700,"left"),x:6,y:4,width:60,height:12},...[1,2,3].flatMap(t=>{const e=8+30*(t-1),i=`cover.blind_${t}`;return[{name:`Blind ${t} panel`,...An("rgba(255,255,255,0.07)"),shape:{type:"rectangle",fill:"rgba(255,255,255,0.07)",radius:18},x:e-3,y:19,width:26,height:76,tap_action:{action:"more-info",entity:i}},{name:`Blind ${t}`,control:{type:"slider",entity:i,vertical:!0,color:"#90caf9",thickness:40,label:!0},x:e+4,y:23,width:12,height:52},{name:`Blind ${t} name`,...Tn(`{{ ${i}.friendly_name }}`,12,500),x:e-3,y:78,width:26,height:8},{name:`Blind ${t} state`,...Tn(`{{ ${i}.current_position | default('–') }}%`,12,400),x:e-3,y:86,width:26,height:7,opacity:.7}]})]},slots:[1,2,3].map(t=>({id:`cover.blind_${t}`,domain:"cover",label:`Blind ${t}`,optional:t>1})),assets:{}},{layer_card_design:1,id:"security",name:"Cameras and security",description:"Two live cameras, the front door lock and the alarm, with a ring when motion is seen.",config:{design:{preset:"custom",width:480,height:320},background_gradient:{type:"linear",angle:180,colors:["#1b1e22","#0d0f11"]},layers:[{name:"Front camera",video:{source:"camera",entity:"camera.front",fit:"cover"},x:2,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.front"}},{name:"Back camera",video:{source:"camera",entity:"camera.back",fit:"cover"},x:51,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.back"}},{name:"Motion ring",shape:{type:"rectangle",fill:"transparent",stroke:"#ff5252",stroke_width:4,radius:12},x:2,y:3,width:47,height:62,interactive:!1,animation:{type:"pulse",duration:1,when:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},visibility:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},{name:"Front label",...Tn("Front",13,600,"left"),x:4,y:5,width:20,height:9},{name:"Back label",...Tn("Back",13,600,"left"),x:53,y:5,width:20,height:9},{name:"Lock pill",...An(),x:2,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"lock.front_door"},overrides:[{conditions:[{condition:"state",entity:"lock.front_door",state:"unlocked"}],set:{background:"#ff525240"}}]},{name:"Lock text",...Tn("🔒 Front door: {{ lock.front_door }}",15,600),x:2,y:71,width:47,height:24},{name:"Alarm pill",...An(),x:51,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"alarm_control_panel.home"}},{name:"Alarm text",...Tn("🛡 Alarm: {{ alarm_control_panel.home }}",15,600),x:51,y:71,width:47,height:24}]},slots:[{id:"camera.front",domain:"camera",label:"Front camera"},{id:"camera.back",domain:"camera",label:"Back camera",optional:!0},{id:"binary_sensor.front_motion",domain:"binary_sensor",label:"Front motion",device_class:"motion",optional:!0},{id:"lock.front_door",domain:"lock",label:"Front door lock",optional:!0},{id:"alarm_control_panel.home",domain:"alarm_control_panel",label:"Alarm",optional:!0}],assets:{}}];let Nn;const Pn=(t,e,i)=>t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0})),On=t=>t.stopPropagation(),Rn=[{id:"phone",label:"Phone",icon:"📱",presets:[{id:"iphone",label:"iPhone",w:393,h:852,rotate:!0},{id:"iphone_max",label:"iPhone Pro Max / Plus",w:430,h:932,rotate:!0},{id:"iphone_se",label:"iPhone SE / mini",w:375,h:667,rotate:!0},{id:"android",label:"Android phone",w:412,h:915,rotate:!0},{id:"pixel_fold",label:"Foldable, open",w:840,h:900,rotate:!0}]},{id:"tablet",label:"Tablet",icon:"📟",presets:[{id:"ipad_11",label:'iPad 11" / Air',w:1180,h:820,rotate:!0},{id:"ipad_102",label:'iPad 10.2"',w:1080,h:810,rotate:!0},{id:"ipad_97",label:'iPad 9.7" (older)',w:1024,h:768,rotate:!0},{id:"ipad_pro_13",label:'iPad Pro 13"',w:1366,h:1024,rotate:!0},{id:"ipad_mini",label:"iPad mini",w:1133,h:744,rotate:!0},{id:"android_tab",label:"Android / Fire HD 10",w:1280,h:800,rotate:!0}]},{id:"wall",label:"Wall panel & TV",icon:"🖼",presets:[{id:"panel_7",label:'7" wall panel',w:1024,h:600,rotate:!0},{id:"panel_10",label:'10" wall panel',w:1280,h:800,rotate:!0},{id:"hd_16_9",label:"TV / monitor 16:9",w:1920,h:1080},{id:"4_3",label:"4:3 screen",w:1024,h:768,rotate:!0},{id:"ultrawide",label:"Ultrawide 21:9",w:2560,h:1080}]},{id:"desktop",label:"Computer",icon:"💻",presets:[{id:"laptop",label:"Laptop",w:1440,h:900},{id:"laptop_s",label:"Small laptop",w:1280,h:800},{id:"desktop_hd",label:"Desktop 1080p",w:1920,h:1080},{id:"macbook",label:"MacBook Air",w:1470,h:956}]},{id:"card",label:"Dashboard card",icon:"▦",presets:[{id:"square",label:"Square",w:400,h:400},{id:"tile",label:"Tile",w:400,h:200},{id:"wide",label:"Wide card",w:800,h:400},{id:"banner",label:"Banner",w:1200,h:300},{id:"tall",label:"Tall card",w:400,h:800},{id:"column",label:"Sidebar column",w:360,h:1200}]}],jn=[["","Theme","var(--card-background-color, #fff)"],["transparent","Transparent","repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px"],["#111111","Dark","#111"],["#ffffff","White","#fff"]],Bn=[["g:night","Night",["#0f2027","#203a43","#2c5364"]],["g:dusk","Dusk",["#41295a","#2f0743"]],["g:ocean","Ocean",["#1e3c72","#2a5298"]],["g:warm","Warm",["#3a1c1c","#8e3e1e"]],["g:mint","Mint",["#d4fc79","#96e6a1"]]],Fn=t=>{const e={...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];return e};class Dn extends ct{constructor(){super(...arguments),this.workspace=!1,this._selected=-1,this._multi=[],this._note="",this._addMenu=!1,this._panel="settings",this._sub="layer",this._yamlText="",this._yamlBusy="",this._swapEnts={map:{},area:""},this._myDesigns=[],this._renaming=-1,this._viewSec="size",this._popTop="",this._pops=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-pops")??"{}")}catch{return{}}})(),this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._measured=0,this._fxMenu=!1,this._registered=!1,this._ai={text:"",area:"",entity:"",mode:"replace"},this._new={cat:"tablet",preset:"ipad_11",orientation:"landscape",width:1180,height:820,fit:"width",movement:"static",pages:2,across:2,snap:!0,dots:!0,background:"",color:"#1e2a38",grid:0,start:"blank"},this._templates=zn,this._thumbs=new Map,this._picUrls=new Map,this._galleryOffered=!1,this._addTab="card",this._areaQuery="",this._picked=[],this._open=new Set,this._previews=new Map,this._idCache={n:-1,ids:[]},this._live=!1,this._lastRender=0,this._undo=[],this._redo=[],this._onBusConfig=t=>{const e=t.detail;this._config=e,this._savedJson=JSON.stringify(e),this._publish(),Pn(this,"config-changed",{config:e})},this._onBusState=()=>{const t=Te().configJson;if(t&&t!==JSON.stringify(this._config))try{this.setConfig(JSON.parse(t))}catch{}this._watchCrop()},this._lastMode="move",this._cropAt=-1,this._onBusUndo=()=>this.undo(),this._onBusPages=t=>{if(!this.workspace)return;const e=this._config;if(!e?.design)return;const i=Te().layout||void 0,o=_o(e,i)?.pages??1,s=Math.max(1,o+Number(t.detail||0));if(s===o)return;const n=t=>{const{pages:e,...i}=t;return s>1?{...i,pages:s}:i},a=(e.layouts??[]).filter(t=>t.id!==i).map(t=>t.id),r=this._layers.map(t=>{if(t.folder||t.share)return t;if(i){const e=uo(t,i);return{...t,...po(t,{y:$o(e.y,o,s),height:$o(e.height,o,s)},i)}}const e={...t.layouts??{}};for(const i of a){const o={...e[i]??{}};void 0===o.y&&void 0!==t.y&&(o.y=t.y),void 0===o.height&&void 0!==t.height&&(o.height=t.height),Object.keys(o).length&&(e[i]=o)}return Fn({...t,y:$o(t.y,o,s),height:$o(t.height,o,s),layouts:Object.keys(e).length?e:void 0})});if(i){const t=(e.layouts??[]).map(t=>t.id===i?{...t,design:n(t.design&&t.design.width>0?t.design:e.design)}:t);this._patchCard({layouts:t})}else this._patchCard({design:n(e.design)});this._setLayers(r)},this._onBusRedo=()=>this.redo(),this._onKey=t=>{if("Escape"===t.key&&(this._modal||this._menu))return t.preventDefault(),t.stopPropagation(),this._menu=void 0,void this._openModal(void 0);if(this._modal)return;if(!("Delete"!==t.key&&"Backspace"!==t.key||t.ctrlKey||t.metaKey||t.altKey)){const e=t.composedPath()[0];if(e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.closest?.(".cm-editor")))return;if(this._selected<0&&!this._multi.length)return;return t.preventDefault(),t.stopPropagation(),void this._delete(this._selected)}if(!t.ctrlKey&&!t.metaKey||t.altKey)return;const e=t.key.toLowerCase();if(!["z","y","c","v","d","a"].includes(e))return;const i=t.composedPath()[0];if(!(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor"))||("c"===e||"v"===e)&&""!==(window.getSelection()?.toString()??""))){if(t.stopPropagation(),"v"===e)return window.clearTimeout(this._pasteTimer),void(this._pasteTimer=window.setTimeout(()=>{this._pasteTimer=void 0,this._pasteLayers()},120));t.preventDefault(),"c"===e?this._copyLayers():"d"===e?this._duplicateSelection():"a"===e?this._selectAll():"y"===e||t.shiftKey?this.redo():this.undo()}},this._onBusContext=t=>{const e=t.detail;e.index>=0&&e.index!==this._selected&&!this._multi.includes(e.index)&&(this._selected=e.index),this._menu=e},this._onBusShare=t=>{const e=t.detail;this._select(e),this._openModal({kind:"share",index:e})},this._onModeReset=t=>{const e=t.detail,i=this._selected;if(!(i<0))if("transform"===e)this._patchLayer(i,{skew_x:void 0,skew_y:void 0,warp:void 0});else if("crop"===e)this._patchLayer(i,{crop:void 0});else if("anchor"===e){const t=this._layers[i];t&&this._setOrigin(i,this._view(t,i),50,50)}},this._onModeCancel=t=>{if(!this.workspace||"anchor"!==t.detail)return;const e=this._anchorStart;this._anchorStart=void 0,e&&this._layers[e.i]&&this._patchLayer(e.i,{origin:e.origin,x:e.x,y:e.y})},this._onSetLayer=t=>{if(!this.workspace||this._selected<0)return;const e=t.detail;this._patchLayer(this._selected,e.patch,!1!==e.commit)},this._onBusPatch=t=>{const e=t.detail;if(this._config&&-1===e.index)return this._live=!e.commit,void this._commit(Fn({...this._config,...e.patch}),e.commit);if(!this._config||!this._layers[e.index])return;this._live=!e.commit;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._layers[t.index]);if(i.length){const t=[...this._layers];for(const e of i)t[e.index]=Fn({...t[e.index],...e.patch});this._setLayers(t,e.commit)}else e.commit&&this._fireChanged(this._config)},this._onBusSelect=t=>{const e=t.detail;e!==this._selected&&(this._selected=e,"picker"===this._panel&&(this._panel="settings"))},this._onPaste=t=>{if(void 0===this._pasteTimer)return;window.clearTimeout(this._pasteTimer),this._pasteTimer=void 0;const e=eo(t.clipboardData);t.preventDefault(),e.length?this.importDropped(e):this._pasteLayers()},this._onBusMulti=t=>{this._multi=t.detail??[]},this._gap=16,this._onBusMeasured=()=>{this._measured++},this._devicePick=new Map,this._fanOut=!1,this._fanCap={handleEvent:()=>this._markFanOut(),capture:!0},this._markFanOut=()=>{this._fanOut=!0,window.clearTimeout(this._fanTimer),this._fanTimer=window.setTimeout(()=>this._fanOut=!1,0)},this._onMenu=t=>{const e=t.detail,i=Te();switch(e){case"crop-trim":return void this._cropToContent(this._selected);case"gallery":return this._openGallery();case"ai":return this._openModal({kind:"ai",index:-1});case"new":return this._openModal({kind:"new",index:-1});case"import-layers":return this._pickLayeredFile();case"import-design":return this._pickDesignFile();case"import-yaml":return this._yamlText="",this._openModal({kind:"yaml",index:-1});case"import-picture":return this._importPicture();case"export":return this._openModal({kind:"export",index:-1});case"save-design":return this._openModal({kind:"save-design",index:-1});case"copy-yaml":{const t=`type: custom:layer-card\n${Es(Object.fromEntries(Object.entries(this._config??{}).filter(([t])=>"type"!==t)))}\n`;return void navigator.clipboard?.writeText(t).then(()=>this._note="Card YAML copied",()=>this._note="The browser blocked the clipboard")}case"copy":return this._copyLayers();case"paste":return void this._pasteFromMenu();case"duplicate":return this._duplicateSelection();case"delete":return this._selected>=0||this._multi.length?this._delete(this._selected):void 0;case"select-all":return this._selectAll();case"repeat":return this._openRepeat();case"swap":return this._openSwap();case"deselect":return this._setMulti([]),this._select(-1);case"view-page":return this._openView("size");case"scenes":return this._openView("scenes");case"close-popups":return this._addMenu=!1,void(this._menu=void 0);case"forward":return this._selected>=0&&this._selected<this._layers.length-1?this._move(this._selected,this._selected+1):void 0;case"backward":return this._selected>0?this._move(this._selected,this._selected-1):void 0;case"add":return this._addAt={top:Math.max(60,.3*window.innerHeight),right:8},void(this._addMenu=!0);case"grid":return this._setView({grid:i.grid?0:Ss().grid||10});case"rulers":return this._setView({rulers:!i.rulers});case"config":return this._openView("editing");case"config-look":return this._openView("look");case"config-styles":return this._openView("styles");case"tips":return this._openModal({kind:"tips",index:-1});case"perf":return this._openModal({kind:"perf",index:-1})}},this._repeat={ents:[],dir:"x",gap:16,cols:3},this._addFind="",this._onEditText=t=>{this.workspace&&(this._inline=t.detail,Te().modal=!0,window.addEventListener("keydown",this._inlineKey,!0),this.updateComplete.then(()=>{const t=this.renderRoot.querySelector(".inline-text layer-card-rte");t?.shadowRoot?.querySelector("[contenteditable]")?.focus()}))},this._inlineKey=t=>{if("Escape"!==t.key)return;t.preventDefault(),t.stopPropagation();const e=this.renderRoot.querySelector(".inline-text layer-card-rte");if(e?.popupOpen)return e.closePopup?.();this._closeInline()},this._recent=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-recent")??"[]")}catch{return[]}})(),this._layersH=Number(localStorage.getItem("layer-card-layers-h"))||260,this._dragSplit=t=>{t.preventDefault();const e=t.currentTarget;e.setPointerCapture(t.pointerId);const i=t.clientY,o=this._layersH,s=t=>{this._layersH=Math.max(120,Math.min(window.innerHeight-260,o+t.clientY-i)),this.requestUpdate()},n=()=>{e.removeEventListener("pointermove",s),e.removeEventListener("pointerup",n);try{localStorage.setItem("layer-card-layers-h",String(this._layersH))}catch{}};e.addEventListener("pointermove",s),e.addEventListener("pointerup",n)},this._uploading=""}set hass(t){const e=!this._hass;this._hass=t,e&&t&&async function(t){if($s||!t)return Ss();$s=!0;const e=t.connection;try{const t=await(e?.sendMessagePromise?.({type:"frontend/get_user_data",key:_s}));if(t?.value&&"object"==typeof t.value){ws={...Ss(),...t.value};try{localStorage.setItem(xs,JSON.stringify(ws))}catch{}ks.forEach(t=>t())}}catch{}return Ss()}(t).then(()=>this.requestUpdate()),!e&&this.workspace?this._hassTimer||(this._hassTimer=window.setTimeout(()=>{this._hassTimer=void 0,this.requestUpdate("hass")},1e3)):this.requestUpdate("hass")}_entityIds(){const t=this._hass?.states??{},e=Object.keys(t).length;return e!==this._idCache.n&&(this._idCache={n:e,ids:Object.keys(t).sort()}),this._idCache.ids}_entityList(){return this._entityIds(),this._idCache.list||(this._idCache.list=W`<datalist id="lc-entities">${this._idCache.ids.map(t=>W`<option value=${t}></option>`)}</datalist>`),this._idCache.list}get hass(){return this._hass}setConfig(t){this._config={...t,layers:[...t.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(t)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1);const e=JSON.stringify(this._config);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._publish()}shouldUpdate(){const t=performance.now();return this._live&&t-this._lastRender<150?(this._trail||(this._trail=window.setTimeout(()=>{this._trail=void 0,this.requestUpdate()},160)),!1):(this._lastRender=t,!0)}_pushUndo(t){this._undo.push(t),this._undo.length>100&&this._undo.shift(),this._redo=[]}_fireChanged(t){const e=JSON.stringify(t);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._send(t),this.requestUpdate()}_send(t){this.workspace?Te().dispatchEvent(new CustomEvent("config",{detail:t})):Pn(this,"config-changed",{config:t})}_watchCrop(){if(!this.workspace||!this._config)return;const t=Te().mode,e=this._selected;if(t!==this._lastMode||"crop"===t&&e!==this._cropAt||"anchor"===t&&e!==this._anchorStart?.i){if(this._lastMode=t,this._cropAt>=0&&("crop"!==t||e!==this._cropAt)){const t=this._cropAt;this._cropAt=-1,this._cropBox(t,"finish")}if("crop"===t&&e>=0&&this._cropAt!==e&&(this._cropAt=e,this._cropBox(e,"open")),"anchor"!==t)this._anchorStart=void 0;else if(e>=0&&this._anchorStart?.i!==e&&this._layers[e]){const t=this._view(this._layers[e],e);this._anchorStart={i:e,origin:t.origin,x:t.x,y:t.y}}}}_cropBox(t,e){const i=Te();if(i.scene||i.layout)return;const o=this._layers[t],s=i.rects[t];if(!o||!s?.width)return;const n=this._view(o,t),a="open"===e?Ws(n,s,i.canvas.width,i.canvas.height):Is(n,s,i.canvas.width,i.canvas.height);a&&this._patchLayer(t,a)}_restore(t){const e=JSON.parse(t);this._config=e,this._savedJson=t,this._selected>=e.layers.length&&(this._selected=e.layers.length-1),this._publish(),this._send(e),this.requestUpdate()}undo(){const t=this._undo.pop();void 0!==t&&this._config&&(this._redo.push(JSON.stringify(this._config)),this._restore(t))}redo(){const t=this._redo.pop();void 0!==t&&this._config&&(this._undo.push(JSON.stringify(this._config)),this._restore(t))}connectedCallback(){super.connectedCallback(),this._loadHaEditors(),Do()||(Do()?Promise.resolve(!0):(Fo??=(async()=>{try{const t=window;if(t.loadCardHelpers){(await t.loadCardHelpers()).createCardElement({type:"tile",entity:"sun.sun"}),await Promise.race([customElements.whenDefined("hui-tile-card"),new Promise(t=>setTimeout(t,3e3))]);const e=customElements.get("hui-tile-card");await(e?.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-selector"),new Promise(t=>setTimeout(t,5e3))])}catch{}return Do()})(),Fo)).then(t=>t&&this.requestUpdate());const t=Te();if(!this.workspace)return this._registered||(t.active++,this._registered=!0),t.widthMode=this._widthMode,t.customWidth=this._customWidth,t.addEventListener("config",this._onBusConfig),this._detectDashWidth(),this._timer=window.setInterval(()=>this._detectDashWidth(),2e3),void this._publish();t.selected=this._selected,t.addEventListener("patch",this._onBusPatch),t.addEventListener("set-layer",this._onSetLayer),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("measured",this._onBusMeasured),t.addEventListener("state",this._onBusState),t.addEventListener("undo",this._onBusUndo),t.addEventListener("pages",this._onBusPages),t.addEventListener("redo",this._onBusRedo),t.addEventListener("context",this._onBusContext),t.addEventListener("share",this._onBusShare),t.addEventListener("edit-text",this._onEditText),t.addEventListener("mode-reset",this._onModeReset),t.addEventListener("mode-cancel",this._onModeCancel),t.addEventListener("menu",this._onMenu),window.addEventListener("keydown",this._onKey,!0),window.addEventListener("paste",this._onPaste,!0)}disconnectedCallback(){super.disconnectedCallback();const t=Te();this._registered&&(t.active=Math.max(0,t.active-1),this._registered=!1),t.removeEventListener("config",this._onBusConfig),t.removeEventListener("state",this._onBusState),t.removeEventListener("undo",this._onBusUndo),t.removeEventListener("redo",this._onBusRedo),t.removeEventListener("pages",this._onBusPages),t.removeEventListener("patch",this._onBusPatch),t.removeEventListener("set-layer",this._onSetLayer),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("measured",this._onBusMeasured),t.removeEventListener("context",this._onBusContext),t.removeEventListener("share",this._onBusShare),t.removeEventListener("mode-reset",this._onModeReset),t.removeEventListener("mode-cancel",this._onModeCancel),t.removeEventListener("menu",this._onMenu),t.removeEventListener("edit-text",this._onEditText),this.workspace&&(t.gradEdit=void 0,t.layout="",t.scene="",t.ruleEdit=void 0),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey,!0),window.removeEventListener("paste",this._onPaste,!0),ze("state")}_openModal(t){this._modal=t,this._menu=void 0,this._cp=void 0,Te().modal=!!t,!t||"add"!==t.kind&&"change"!==t.kind||(this._picked=[],this._previews.clear())}updated(){if(!this.workspace)return;this._watchCrop();const t=Te();!t.ruleEdit||t.ruleEdit.layer===this._selected&&this._layers[t.ruleEdit.layer]?.overrides?.[t.ruleEdit.rule]||(t.ruleEdit=void 0,ze("state"));const e=this._selected,i=this._layers[e];let o;const s=i&&this._fxOpen?.startsWith(`${e}:`)?Number(this._fxOpen.split(":")[1]):-1,n=s>=0?pe(i)[s]:void 0;i||!this._config?.background_gradient||this._config.background_image?.url?"gradient_overlay"===n?.type&&!1!==n.enabled?o={index:e,key:`fx:${s}`}:i&&"shape"===this._panel&&i.shape?.gradient?o={index:e,key:"shape"}:i&&"shape"!==this._panel&&"card"!==this._panel&&i.background_gradient&&!i.background_image?.url&&(o={index:e,key:"background"}):o={index:-1,key:"card"},JSON.stringify(o)!==JSON.stringify(t.gradEdit)&&(t.gradEdit=o,ze("state"))}_publish(){const t=Te();this._config&&(t.configJson=JSON.stringify(this._config)),this._origJson&&(t.origJson=this._origJson),ze("state")}_selection(){return this._multi.length?this._multi:this._selected>=0?[this._selected]:[]}_copyLayers(){const t=this._selection().map(t=>this._layers[t]).filter(Boolean);if(!t.length)return;const e=JSON.stringify({layerCard:1,layers:t});try{localStorage.setItem("layer-card-clipboard",e)}catch{}navigator.clipboard?.writeText(e).catch(()=>{}),this._note=`Copied ${t.length} layer${t.length>1?"s":""}`}async _pasteFromMenu(){try{const t=navigator.clipboard;if(t?.read){const e=[];for(const i of await t.read()){const t=i.types.find(t=>t.startsWith("image/"));t&&e.push(new File([await i.getType(t)],`Pasted picture.${t.split("/")[1].replace("svg+xml","svg")}`,{type:t}))}if(e.length)return void await this.importDropped(e.map(t=>({kind:"file",file:t})))}}catch{}this._pasteLayers()}_pasteLayers(){let t;try{t=JSON.parse(localStorage.getItem("layer-card-clipboard")??"null")}catch{t=void 0}const e=(t?.layers??[]).filter(t=>t&&(t.card&&t.card.type||t.shape||t.text||t.picture||t.video||t.control||t.adjust||t.folder||t.share));if(!e.length)return void(this._note="Nothing to paste yet: copy a layer first");const i=new Set(this._layers.map(t=>t.name)),o=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),s=new Set(e.map(t=>t.id).filter(Boolean)),n=vn(e.map(t=>JSON.parse(JSON.stringify(t))),o).map((t,o)=>{const n=e[o],a=!n.parent||!s.has(n.parent);a&&n.parent&&!this._layers.some(t=>t.id===n.parent)&&delete t.parent;const r=!!n.name&&i.has(n.name);return r&&(t.name=`${t.name} copy`),a&&r?ps(t):t}),a=[...this._layers,...n];this._setLayers(a);const r=this._layers.length-n.length;this._setMulti(n.length>1?n.map((t,e)=>r+e):[]),this._select(a.length-1),this._note=`Pasted ${n.length} layer${n.length>1?"s":""}`}_styleOf(t){const e={};for(const i of Dn.STYLE_KEYS)void 0!==t[i]&&(e[i]=JSON.parse(JSON.stringify(t[i])));return e}_applyStyle(t){const e=this._selection(),i=this._layers.map((i,o)=>{if(!e.includes(o))return i;const s={...i};for(const t of Dn.STYLE_KEYS)delete s[t];return Fn({...s,...JSON.parse(JSON.stringify(t))})});this._setLayers(i)}_savedStyles(){return Ss().styles??{}}_saveStyles(t){Ms(this._hass,{styles:t}),this.requestUpdate()}_renderStyles(t,e){const i=this._savedStyles(),o=Object.keys(i).sort();return W`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${()=>{this._styleClip=this._styleOf(e),this._note="Style copied"}}>Copy style</button>
        <button ?disabled=${!this._styleClip} title="Give the selected layers the copied look" @click=${()=>this._styleClip&&this._applyStyle(this._styleClip)}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${t=>{const o=t.target.parentElement?.querySelector(".style-name"),s=o?.value.trim();s&&(this._saveStyles({...i,[s]:this._styleOf(e)}),o&&(o.value=""),this._note=`Saved style "${s}"`)}}>Save style</button>
      </div>
      ${o.length?W`<div class="saved-styles">
            ${o.map(t=>W`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${()=>this._applyStyle(i[t])}>${t}</button>
                <button class="chip-x" title="Forget this style" @click=${()=>{const e={...i};delete e[t],this._saveStyles(e)}}>✕</button>
              </span>`)}
          </div>`:W`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`}_setView(t){const e=Te();void 0!==t.grid&&(e.grid=t.grid),void 0!==t.rulers&&(e.rulers=t.rulers);try{localStorage.setItem("layer-card-view",JSON.stringify({grid:e.grid,rulers:e.rulers,showAll:e.showAll}))}catch{}ze("state"),this.requestUpdate()}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];this._multi=e,Te().multi=e,ze("multi",e)}_arrange(t){const e=Te(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const o=i.map(t=>e.rects[t]),s="dist-x"===t?Fe(o,"x"):"dist-y"===t?Fe(o,"y"):function(t,e){if(!t.length)return t;const i=Math.min(...t.map(t=>t.left)),o=Math.max(...t.map(t=>t.left+t.width)),s=Math.min(...t.map(t=>t.top)),n=Math.max(...t.map(t=>t.top+t.height));return t.map(t=>{switch(e){case"left":return{...t,left:i};case"right":return{...t,left:o-t.width};case"hcenter":return{...t,left:(i+o)/2-t.width/2};case"top":return{...t,top:s};case"bottom":return{...t,top:n-t.height};case"vcenter":return{...t,top:(s+n)/2-t.height/2}}})}(o,t),n=[...this._layers];i.forEach((t,i)=>{const a=n[t],r={};s[i].left===o[i].left||Ge(a.x)||(r.x=Oe(s[i].left,e.canvas.width,a.x)),s[i].top===o[i].top||Ge(a.y)||(r.y=Oe(s[i].top,e.canvas.height,a.y)),n[t]={...a,...r}}),this._setLayers(n)}_lineUp(t){const e=Te(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const o="x"===t?"left":"top",s="x"===t?"width":"height";i.sort((t,i)=>e.rects[t][o]-e.rects[i][o]);const n=e.rects[i[0]];let a=n[o]+n[s]+this._gap;const r=[...this._layers];for(const o of i.slice(1)){const i=e.rects[o],l=r[o],c={};"x"===t?(Ge(l.x)||(c.x=Oe(a,e.canvas.width,l.x)),Ge(l.y)||(c.y=Oe(n.top,e.canvas.height,l.y))):(Ge(l.y)||(c.y=Oe(a,e.canvas.height,l.y)),Ge(l.x)||(c.x=Oe(n.left,e.canvas.width,l.x))),r[o]={...l,...c},a+=i[s]+this._gap}this._setLayers(r)}_wrap(t){const e=this._selection();if(!e.length)return;const i=this._layers,o=Eo("folder"===t?"folder":"space"),s=Math.max(...e),n=i[e[0]]?.parent,a=new Set(i.map(t=>t.name));let r=1;const l="folder"===t?"Folder":"Shared space";for(;a.has(`${l} ${r}`);)r++;const c="folder"===t?{name:`${l} ${r}`,id:o,folder:{}}:(()=>{const t=Te(),i=e.map(e=>t.rects[e]).filter(t=>t&&t.width),s=t.canvas.width||1,n=t.canvas.height||1,a=i.length?Math.min(...i.map(t=>t.left)):0,c=i.length?Math.min(...i.map(t=>t.top)):0,d=i.length?Math.max(...i.map(t=>t.left+t.width)):s,h=i.length?Math.max(...i.map(t=>t.top+t.height)):n,p=(t,e)=>Math.round(t/e*1e3)/10;return{name:`${l} ${r}`,id:o,share:{arrange:"row",gap:8},x:`${p(a,s)}%`,y:`${p(c,n)}%`,width:`${p(d-a,s)}%`,height:`${p(h-c,n)}%`}})();n&&"folder"===t&&(c.parent=n);const d=i.map((t,i)=>e.includes(i)?Fn({...t,parent:o,group:void 0}):t);d.splice(s+1,0,c),this._setMulti([]),this._setLayers(d),this._select(s+1),"share"===t&&this._openModal({kind:"share",index:s+1})}_unwrap(){const t=this._selection(),e=this._layers,i=t.filter(t=>e[t]?.folder||e[t]?.share),o=new Set(i.map(t=>e[t].id)),s=e.map((s,n)=>{if(!i.includes(n)){if(s.parent&&o.has(s.parent))return Fn({...s,parent:e[i.find(t=>e[t].id===s.parent)].parent});if(t.includes(n)&&s.parent){const t=ko(e).get(s.parent);return Fn({...s,parent:void 0!==t?e[t].parent:void 0})}return t.includes(n)&&s.group?Fn({...s,group:void 0}):s}}).filter(t=>!!t);this._setMulti([]),this._setLayers(s),this._select(-1)}_setParent(t,e){this._patchLayer(t,{parent:e||void 0,group:void 0})}_renderArrange(){const t=this._multi,e=(t.length?t:[this._selected]).some(t=>this._layers[t]?.group||this._layers[t]?.parent);if(t.length<2&&!e)return W``;const i=(e,i,o,s=2)=>W`<button title=${o} ?disabled=${t.length<s} @click=${()=>this._arrange(e)}>${i}</button>`;return W`<div class="arrange">
      ${t.length>=2?W`<div class="muted">${t.length} layers selected</div>`:J}
      <div class="arrange-row">
        ${i("left","⇤","Align left edges")}${i("hcenter","↔","Align centres across")}${i("right","⇥","Align right edges")}
        ${i("top","⤒","Align top edges")}${i("vcenter","↕","Align middles")}${i("bottom","⤓","Align bottom edges")}
        ${i("dist-x","⋯","Spread out evenly across",3)}${i("dist-y","⋮","Spread out evenly down",3)}
      </div>
      ${t.length>=2?W`<div class="arrange-row gap-row">
            <span class="muted">Line up with a gap of</span>
            <input type="number" min="0" max="400" .value=${String(this._gap)} @change=${t=>this._gap=Math.max(0,Number(t.target.value)||0)} /> px
            <button title="One after another across, the same gap between each" @click=${()=>this._lineUp("x")}>▤ Row</button>
            <button title="One under another, the same gap between each" @click=${()=>this._lineUp("y")}>▥ Column</button>
          </div>`:J}
      <div class="arrange-row">
        ${t.length>=2?W`<button title="Put them in a folder" @click=${()=>this._wrap("folder")}>📁 Folder</button>`:J}
        ${t.length>=2?W`<button title="Make them share one space" @click=${()=>this._wrap("share")}>▦ Share space</button>`:J}
        ${e?W`<button @click=${()=>this._unwrap()}>Take out</button>`:J}
      </div>
    </div>`}_select(t){this._selected=t,Te().selected=t,ze("select",t)}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const t=await window.loadCardHelpers();let e=t.createCardElement({type:"vertical-stack",cards:[]}).constructor;e.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),e=customElements.get("hui-vertical-stack-card")),await(e.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}_iconField(t,e){const i=()=>W`<layer-card-icon-picker .value=${t??""} @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}></layer-card-icon-picker>`;if(!this._hass||!Do())return i();const o=!!t&&!t.includes(":");return W`${Io(this._hass,{icon:{}},o?void 0:t||void 0,t=>e("string"==typeof t?t:""),{label:"Icon",fallback:i})}
      <details class="emoji-pick" ?open=${o}><summary>Emoji or icon grid${o?W` · ${t}`:J}</summary>${i()}</details>`}_actionWhere(t,e,i){const o="layer-card"===e?.action;return W`<div class="seg-row" role="radiogroup" aria-label=${`${t}: what it does`}>
      <button class=${o?"":"on"} role="radio" aria-checked=${o?"false":"true"} @click=${()=>o&&i(void 0)}>Home Assistant action</button>
      <button class=${o?"on":""} role="radio" aria-checked=${o?"true":"false"} @click=${()=>!o&&i({action:"layer-card"})}>In this card</button>
    </div>`}_localActionEditor(t,e){const i=t=>Array.isArray(t)?t.map(String):t?[String(t)]:[],o=i(t.show),s=i(t.hide),n=i(t.toggle),a=[...new Set(this._layers.map(t=>t.id||t.name).filter(t=>!!t))],r=this._config?_o(this._config,Te().layout):void 0,l=r?.pages??1,c=(i,o)=>{const s={...t,[i]:""===o?void 0:Number(o)};void 0===s[i]&&delete s[i],e(s)};return W`<div class="local-action">
      <div class="muted">Show, hide or toggle layers in this card, without a helper in Home Assistant. For a popup, put its layers in a hidden folder and show the folder from a button; a button inside it can hide it again. They reset when the page reloads.</div>
      ${a.length?W`<div class="local-list">${a.map(i=>W`<label class="inline">${i}
              <select @change=${a=>((i,a)=>{const r=(t,e)=>{const o=t.filter(t=>t!==i);return e&&o.push(i),o.length?1===o.length?o[0]:o:void 0},l={...t,show:r(o,"show"===a),hide:r(s,"hide"===a),toggle:r(n,"toggle"===a)};for(const t of Object.keys(l))void 0===l[t]&&delete l[t];e(l)})(i,a.target.value)}>
                ${[["","Leave"],["show","Show"],["hide","Hide"],["toggle","Toggle"]].map(([t,e])=>W`<option value=${t} ?selected=${(t=>o.includes(t)?"show":s.includes(t)?"hide":n.includes(t)?"toggle":"")(i)===t}>${e}</option>`)}
              </select></label>`)}</div>`:W`<div class="muted">Give layers names to show or hide them here.</div>`}
      ${l>1||void 0!==t.page?W`<label>Scroll to page <input type="number" min="1" max=${l} .value=${void 0===t.page?"":String(t.page)} placeholder="stay"
            @change=${t=>c("page",t.target.value)} /></label>`:J}
      ${this._config?.scenes?.length?W`<label>Switch scene <select @change=${i=>{const o=i.target.value,s={...t,scene:"-"===o?void 0:o};void 0===s.scene&&delete s.scene,e(s)}}>
            <option value="-" ?selected=${void 0===t.scene}>Stay</option>
            <option value="" ?selected=${""===t.scene}>Base</option>
            ${this._config.scenes.map(e=>W`<option value=${e.id} ?selected=${t.scene===e.id}>${e.name??e.id}</option>`)}
            <option value="next" ?selected=${"next"===t.scene}>Next scene (go round)</option>
          </select></label>`:J}
      <label>Put back after <input type="number" min="0" step="1" .value=${void 0===t.reset_after?"":String(t.reset_after)} placeholder="never"
        @change=${t=>c("reset_after",t.target.value)} /> seconds</label>
    </div>`}_haAction(t,e,i,o){return Io(this._hass,{ui_action:{}},e,t=>{const e=t;i(e&&"object"==typeof e&&e.action?e:void 0)},{label:t,helper:o,fallback:()=>W``})}_deviceEntities(t){const e=this._devicePick.get(t);if(!e)return;const i=this._hass?.entities??{};return Object.keys(i).filter(t=>i[t]?.device_id===e)}_deviceField(t){const e=this._hass?.devices??{};if(!Object.keys(e).length)return W``;const i=this._devicePick.get(t)??"",o=e=>{this._devicePick.set(t,"string"==typeof e?e:""),this.requestUpdate()};return Io(this._hass,{device:{}},i||void 0,o,{label:"Device (optional, narrows the list)",fallback:()=>W`<label>Device (optional, narrows the list) <select @change=${t=>o(t.target.value)}>
          <option value="">Any device</option>
          ${Object.entries(e).map(([t,e])=>[t,e.name_by_user||e.name||t]).sort((t,e)=>t[1].localeCompare(e[1])).map(([t,e])=>W`<option value=${t} ?selected=${t===i}>${e}</option>`)}</select></label>`})}_entityField(t,e,i,o,s="",n){const a=`lc-ents-${(o??["all"]).join("-")}${n?`-${n.length}`:""}`;return Io(this._hass,qo(o,!1,n),e||void 0,t=>i("string"==typeof t?t:""),{label:t,placeholder:s,fallback:()=>W`<label>${t} <input type="text" list=${a} .value=${e??""} placeholder=${s}
          @change=${t=>i(t.target.value.trim())} /></label>
        <datalist id=${a}>${this._entityIds().filter(t=>(!o?.length||o.includes(t.split(".")[0]))&&(!n||n.includes(t))).map(t=>W`<option value=${t}>${this._hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}get _layers(){return this._config?.layers??[]}_commit(t,e=!0){this._config=t,this._publish(),e&&this._fireChanged(t)}_setLayers(t,e=!0){this._config&&this._commit({...this._config,layers:t},e)}_ruleOf(t){const e=Te().ruleEdit;return e&&e.layer===t&&this._layers[t]?.overrides?.[e.rule]?e.rule:void 0}_view(t,e){return yo(fo(uo(t,Te().layout||void 0),Te().scene||void 0),this._ruleOf(e))}_setRuleEdit(t,e){Te().ruleEdit=void 0===e?void 0:{layer:t,rule:e},ze("state"),this.requestUpdate()}_patchLayer(t,e,i=!0){const o=[...this._layers],s=o[t],n=this._ruleOf(t);if(e=void 0!==n?vo(o[t],e,n):Te().scene?mo(o[t],e,Te().scene):po(o[t],e,Te().layout||void 0),o[t]=Fn({...o[t],...e}),void 0===n&&this._fanOut&&t===this._selected&&this._multi.length>1)for(const e of this._multi)e!==t&&o[e]&&!o[e].locked&&(o[e]=Fn(vs(o[e],s,o[t])));this._setLayers(o,i)}_patchCard(t){this._config&&this._commit(Fn({...this._config,...t}))}_detectDashWidth(){const t=[];for(const e of Te().cards){const i=e.isConnected?e.getBoundingClientRect().width:0;i>0&&t.push({json:e.configJson,w:i})}const e=t.find(t=>t.json===this._origJson)??(1===t.length?t[0]:void 0),i=Math.round(e?.w??0);i!==this._dashWidth&&(this._dashWidth=i,Te().dashWidth=i,ze("state"))}_addLayer(){this._multi.length&&this._setMulti([]);const t=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._setLayers(t),this._select(t.length-1),this._panel="picker"}_addShape(t,e=!1){this._multi.length&&this._setMulti([]);const i=e?{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#03a9f4","rgba(3,169,244,0)"]}}:"line"===t?{type:t,stroke:"#ffffff",stroke_width:3}:{type:t,fill:"#03a9f4"},o=e||"rectangle"===t,s=[...this._layers,{name:e?"Gradient":Ke[t],shape:i,x:o?0:35,y:o?0:30,width:o?100:30,height:"line"===t?4:o?100:40,interactive:!1}];this._setLayers(s),this._select(s.length-1),this._panel="shape"}_gradientEditor(t,e,i=!0){const o=t.colors??[];return W`${i?W`<label>Gradient type <select @change=${i=>e({...t,type:i.target.value})}>
            ${[["linear","Linear"],["radial","Radial"],["conic","Angle"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.type??"linear")===e}>${i}</option>`)}
          </select></label>`:J}
      ${"radial"!==t.type?this._range("Angle",Number(t.angle??180),0,360,1,"°",i=>e({...t,angle:i})):J}
      ${o.map((i,s)=>{const n="number"==typeof t.stops?.[s]?t.stops[s]:o.length>1?Math.round(s/(o.length-1)*100):0;return W`<div class="with-link">
          ${this._colorField(`Colour ${s+1}`,i,i=>e({...t,colors:o.map((t,e)=>e===s?i??"transparent":t)}))}
          <span class="pair stop-pos"><input type="number" class="small" min="0" max="100" .value=${String(n)} title="Where this colour sits (%)"
            @change=${i=>{const n=o.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:o.length>1?Math.round(i/(o.length-1)*100):0);n[s]=Math.max(0,Math.min(100,Number(i.target.value)||0)),e({...t,stops:n})}} /><span class="muted">%</span></span>
          ${o.length>2?W`<button class="link-btn" title="Remove this colour" @click=${()=>e({...t,colors:o.filter((t,e)=>e!==s),stops:t.stops?.filter((t,e)=>e!==s)})}>✕</button>`:J}
        </div>`})}
      <button @click=${()=>e({...t,colors:[...o,o[o.length-1]??"#ffffff"],stops:t.stops?[...t.stops,100]:void 0})}>+ Colour stop</button>
      <div class="muted">Tip: drag the gradient's ends and colours on the canvas. Click its line to add a colour.</div>`}_renderShapeEditor(t,e){const i=e.shape,o=e=>{const o={...i,...e};for(const t of Object.keys(o))void 0===o[t]&&delete o[t];this._patchLayer(t,{shape:o})},s=i.gradient,n=s?s.type??"linear":"solid",a=s?.colors??[];return W`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${t=>o({type:t.target.value})}>
            ${Object.keys(Ke).map(t=>W`<option value=${t} ?selected=${i.type===t}>${Ke[t]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${t=>{const e=t.target.value;o("solid"===e?{gradient:void 0,fill:i.fill??a[0]??"#03a9f4"}:{gradient:{type:e,angle:s?.angle??180,colors:a.length>=2?a:[i.fill??"#03a9f4","rgba(0,0,0,0)"]}})}}>
            ${[["solid","Solid colour"],["linear","Linear gradient"],["radial","Radial gradient"],["conic","Angle gradient"]].map(([t,e])=>W`<option value=${t} ?selected=${n===t}>${e}</option>`)}
          </select>
        </label>
      </div>
      ${s?this._gradientEditor(s,t=>o({gradient:t}),!1):"line"===i.type?J:this._colorField("Fill colour",i.fill,t=>o({fill:t}))}
      ${this._colorField("line"===i.type?"Line colour":"Outline colour",i.stroke,t=>o({stroke:t}))}
      ${this._range("line"===i.type?"Thickness":"Outline width",Number(i.stroke_width??("line"===i.type?2:0)),0,40,1,"px",t=>o({stroke_width:t||void 0}))}
      ${"rectangle"===i.type?this._range("Corner radius",Number(i.radius??0),0,200,1,"px",t=>o({radius:t||void 0})):J}
      ${"polygon"===i.type||"star"===i.type?this._range("star"===i.type?"Points":"Sides",Number(i.sides??("star"===i.type?5:6)),3,24,1,"",t=>o({sides:t})):J}
    </div>`}_toggleLockScale(t){const e=this._layers[t];if(!e)return;if(e.lock_scale)return void this._patchLayer(t,{lock_scale:void 0});const i=Te().rects[t];if(!i||!i.width||!i.height)return void(this._note="Show the layer first, so its size can be measured");const o={lock_scale:{width:Math.round(i.width),height:Math.round(i.height)}};void 0!==e.height&&"auto"!==e.height||(o.height=`${Math.round(i.height)}px`),this._patchLayer(t,o)}_duplicate(t){this._multi.length&&this._setMulti([]);const e=this._layers[t],i=JSON.parse(JSON.stringify(e));i.name=`${i.name??"Layer"} copy`;const o=[...this._layers],s=e.folder||e.share?Mo(this._layers,t):[],n=new Map,a=t=>{if(t.id){const e=Eo(t.folder?"folder":"space");n.set(t.id,e),t.id=e}};a(i);const r=s.map(t=>{const e=JSON.parse(JSON.stringify(this._layers[t]));return a(e),e});for(const t of r)t.parent&&n.has(t.parent)&&(t.parent=n.get(t.parent));o.splice(t+1,0,...r,i),this._setLayers(o),this._select(t+1+r.length)}_delete(t){const e=this._multi.length?[...new Set([...this._multi,t])]:[t],i=[...new Set(e.flatMap(t=>[t,...Mo(this._layers,t)]))].filter(t=>t>=0);this._multi.length&&this._setMulti([]);const o=this._layers.filter((t,e)=>!i.includes(e));this._setLayers(o),this._select(Math.min(t,o.length-1))}_move(t,e){this._multi.length&&this._setMulti([]),e<0||e>=this._layers.length||t===e||(this._setLayers(Be(this._layers,t,e)),this._select(e))}render(){if(!this._config)return J;if(!this.workspace){const t=this._config.design,e=this._config.layers.length;return W`<div class="launcher">
        <button class="edit-btn" @click=${()=>function(t,e,i){const o=Te();if(!o.configJson||Oo?.open)return;Oo=document.createElement("dialog"),Oo.className="lc-ws",Oo.innerHTML=`<style>\n.lc-ws {\n  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;\n  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;\n  font: 13px var(--ha-font-family-body, Roboto, sans-serif);\n}\n.lc-ws::backdrop { background: rgba(0,0,0,.6); }\n.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr var(--lc-side, 400px); grid-template-rows: 40px 1fr 30px; }\n.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;\n  background: #323232; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }\n.lc-ws .opts .spacer { flex: 1; }\n.lc-ws .pv { position: absolute; inset: 0; z-index: 50; background: rgba(20,20,20,.92); display: flex; flex-direction: column;\n  align-items: center; justify-content: center; gap: 14px; }\n.lc-ws .pv-bar { display: flex; align-items: center; gap: 14px; color: #ddd; }\n.lc-ws .pv-phone { position: relative; border: 10px solid #0b0b0b; border-radius: 34px; overflow: hidden; background: #000;\n  box-shadow: 0 0 0 2px #444, 0 20px 60px rgba(0,0,0,.6); box-sizing: content-box; }\n.lc-ws .pv-scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }\n.lc-ws .pv-scroll::-webkit-scrollbar { display: none; }\n.lc-ws .pv-scroll > layer-card { display: block; width: 100%; }\n.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;\n  padding: 4px 10px; cursor: pointer; }\n.lc-ws button:hover { background: #4a4a4a; }\n.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }\n.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }\n.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;\n  align-items: center; padding-top: 8px; gap: 4px; }\n.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }\n.lc-ws .tools button.on { background: #555; border-color: #666; }\n.lc-ws .view { position: relative; overflow: hidden; background: #262626; }\n.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }\n.lc-ws .drop-hint { position: absolute; inset: 8px; z-index: 50; display: none; align-items: center; justify-content: center; pointer-events: none;\n  border: 2px dashed #4aa3ff; border-radius: 10px; background: rgba(40,110,200,.18); }\n.lc-ws .drop-hint span { background: rgba(20,20,20,.85); color: #fff; padding: 10px 16px; border-radius: 8px; font-size: 15px; }\n.lc-ws .view.dropping .drop-hint { display: flex; }\n.lc-ws .drop-target { position: absolute; z-index: 51; display: none; pointer-events: none; box-sizing: border-box; border: 3px solid #2f9bff;\n  background: rgba(47,155,255,.18); border-radius: 4px; box-shadow: 0 0 0 1px rgba(0,0,0,.5); }\n.lc-ws .drop-target span { position: absolute; left: -3px; bottom: 100%; margin-bottom: 4px; white-space: nowrap; background: #2f9bff; color: #fff;\n  font-size: 12px; padding: 3px 8px; border-radius: 4px; }\n.lc-ws .view.dropping.on-layer .drop-target { display: block; }\n.lc-ws .view.dropping.on-layer .drop-hint { display: none; }\n.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }\n.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }\n.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }\n.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }\n.lc-ws .side { grid-row: 2; grid-column: 3; overflow: hidden; display: flex; flex-direction: column; min-height: 0;\n  background: #2b2b2b; color: #ddd; border-left: 1px solid #1a1a1a;\n  --card-background-color: #2b2b2b; --primary-text-color: #e0e0e0; --secondary-text-color: #9e9e9e; --divider-color: #3a3a3a;\n  --primary-background-color: #1f1f1f; --secondary-background-color: #252525; --input-fill-color: #1f1f1f;\n  --mdc-text-field-fill-color: #1f1f1f; --mdc-select-fill-color: #1f1f1f; --mdc-text-field-ink-color: #e0e0e0;\n  --mdc-text-field-label-ink-color: #9e9e9e; --mdc-select-ink-color: #e0e0e0; --mdc-select-label-ink-color: #9e9e9e;\n  --code-editor-background-color: #1f1f1f; --sidebar-background-color: #252525; --ha-card-background: #2b2b2b;\n  color-scheme: dark;\n  /* Home Assistant's own pickers and menus: dark surfaces to go with the light text, whatever the HA theme. */\n  --mdc-theme-surface: #2b2b2b; --mdc-theme-on-surface: #e0e0e0; --mdc-theme-text-primary-on-background: #e0e0e0;\n  --mdc-theme-text-secondary-on-background: #9e9e9e; --mdc-theme-text-hint-on-background: #8a8a8a; --mdc-theme-text-icon-on-background: #bdbdbd;\n  --mdc-theme-background: #1f1f1f; --mdc-ripple-color: #fff; --paper-item-icon-color: #bdbdbd; --state-icon-color: #bdbdbd;\n  --ha-color-surface-default: #2b2b2b; --ha-color-surface-low: #252525; --ha-color-surface-lower: #1f1f1f;\n  --ha-color-text-primary: #e0e0e0; --ha-color-text-secondary: #9e9e9e; --ha-color-text-disabled: #6e6e6e;\n  --ha-color-on-neutral-quiet: #e0e0e0; --ha-color-on-neutral-normal: #e0e0e0; --ha-color-on-neutral-loud: #fff;\n  --ha-color-fill-neutral-quiet-resting: #333; --ha-color-fill-neutral-quiet-hover: #3d3d3d; --ha-color-fill-neutral-quiet-active: #474747;\n  --ha-color-fill-neutral-normal-resting: #3a3a3a; --ha-color-fill-neutral-normal-hover: #444; --ha-color-fill-neutral-normal-active: #4e4e4e;\n  --ha-color-fill-neutral-loud-resting: #5a5a5a; --ha-color-fill-neutral-loud-hover: #646464; --ha-color-fill-neutral-loud-active: #6e6e6e;\n  --ha-color-border-neutral-quiet: #3a3a3a; --ha-color-border-neutral-normal: #4a4a4a; --ha-color-border-neutral-loud: #6a6a6a;\n  --wa-color-surface-default: #2b2b2b; --wa-color-surface-raised: #333; --wa-color-surface-lowered: #1f1f1f; --wa-color-surface-border: #4a4a4a;\n  --wa-color-text-normal: #e0e0e0; --wa-color-text-quiet: #9e9e9e;\n  --wa-color-neutral-fill-quiet: #333; --wa-color-neutral-fill-normal: #3a3a3a; --wa-color-neutral-on-quiet: #e0e0e0; --wa-color-neutral-on-normal: #e0e0e0;\n  --wa-color-neutral-border-quiet: #3a3a3a; --wa-color-neutral-border-normal: #4a4a4a;\n  /* Form fields: HA's picker fields (entity, icon, device…) and inputs read these for their filled background. */\n  --ha-color-form-background: #1f1f1f; --ha-color-form-background-hover: #262626; --ha-color-form-background-disabled: #2a2a2a;\n  --ha-dialog-surface-background: #2b2b2b; --input-ink-color: #e0e0e0; --input-label-ink-color: #9e9e9e;\n  --input-idle-line-color: #5a5a5a; --input-hover-line-color: #8a8a8a; --input-disabled-fill-color: #2a2a2a;\n  --wa-form-control-background-color: #1f1f1f; --wa-form-control-value-color: #e0e0e0; --wa-form-control-label-color: #9e9e9e;\n  --wa-form-control-placeholder-color: #8a8a8a; --wa-form-control-border-color: #4a4a4a; }\n.lc-ws select option, .lc-ws select optgroup { background: #2b2b2b; color: #e0e0e0; }\n.lc-ws .side-ed { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .side-ed > layer-card-editor { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .nav { border-bottom: 6px solid #1a1a1a; padding: 8px 12px 10px; flex: none; }\n.lc-ws .nav-head { display: flex; align-items: center; justify-content: space-between; font-weight: 600; color: #fff; font-size: 13px; }\n.lc-ws .nav-head button { background: transparent; border: none; padding: 2px 6px; color: #aaa; }\n.lc-ws .nav-box { position: relative; height: 120px; margin-top: 8px; background: #1f1f1f; border-radius: 6px; overflow: hidden; cursor: pointer; touch-action: none; }\n.lc-ws .nav-box canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n.lc-ws .nav-zoom { display: flex; align-items: center; gap: 8px; margin-top: 8px; color: #aaa; font-size: 12px; }\n.lc-ws .nav-zoom input { flex: 1; accent-color: #ddd; }\n.lc-ws .nav.folded .nav-box, .lc-ws .nav.folded .nav-zoom { display: none; }\n.lc-ws .menubar { display: flex; align-items: center; gap: 2px; }\n.lc-ws .menubar > .m { position: relative; }\n.lc-ws .menubar > .m > button { background: transparent; border-color: transparent; padding: 5px 10px; }\n.lc-ws .menubar > .m.open > button, .lc-ws .menubar > .m > button:hover { background: #4a4a4a; color: #fff; }\n.lc-ws .menu { position: absolute; left: 0; top: calc(100% + 4px); z-index: 60; min-width: 240px; display: none; flex-direction: column;\n  background: #383838; border: 1px solid #1a1a1a; border-radius: 6px; padding: 5px 0; box-shadow: 0 10px 30px rgba(0,0,0,.6); }\n.lc-ws .m.open .menu { display: flex; }\n.lc-ws .menu button { display: flex; justify-content: space-between; gap: 24px; background: transparent; border: none; border-radius: 0;\n  padding: 7px 16px; text-align: left; color: #ddd; }\n.lc-ws .menu button:hover { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .menu button .k { color: #999; }\n.lc-ws .menu button:hover .k { color: #fff; }\n.lc-ws .menu button.on::before { content: "✓ "; }\n.lc-ws .menu hr { border: none; border-top: 1px solid #4a4a4a; margin: 5px 0; width: 100%; }\n.lc-ws .opts .vsep { width: 1px; height: 22px; background: #555; margin: 0 6px; }\n.lc-ws .opts .ver { color: #888; margin-right: 6px; font-size: 12px; }\n.lc-ws .grip { grid-row: 2; grid-column: 3; justify-self: start; width: 8px; margin-left: -4px; z-index: 6;\n  cursor: col-resize; touch-action: none; }\n.lc-ws .grip:hover, .lc-ws .grip.on { background: var(--primary-color, #03a9f4); opacity: .6; }\n.lc-ws .tools .sep { width: 24px; border-top: 1px solid #555; margin: 4px 0; }\n.lc-ws .keys { position: absolute; inset: 0; z-index: 20; display: none; align-items: center; justify-content: center;\n  background: rgba(0,0,0,.55); }\n.lc-ws .keys.on { display: flex; }\n.lc-ws .keys .sheet { background: #2b2b2b; color: #ddd; border: 1px solid #444; border-radius: 8px; padding: 16px 20px;\n  max-width: 760px; max-height: 80vh; overflow: auto; box-shadow: 0 10px 40px rgba(0,0,0,.5); }\n.lc-ws .keys h3 { margin: 0 0 10px; color: #fff; font-weight: 500; }\n.lc-ws .keys .cols { columns: 2; column-gap: 28px; }\n.lc-ws .keys .k { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; break-inside: avoid; }\n.lc-ws .keys kbd { background: #444; border: 1px solid #555; border-bottom-width: 2px; border-radius: 4px; padding: 0 6px;\n  font: 12px ui-monospace, monospace; color: #fff; white-space: nowrap; }\n.lc-ws .mode-bar { position: absolute; left: 50%; top: 10px; translate: -50% 0; z-index: 5; display: none;\n  background: #323232; border: 1px solid #555; border-radius: 6px; padding: 4px 6px 4px 12px; gap: 8px; align-items: center; }\n.lc-ws .mode-bar.on { display: flex; }\n.lc-ws .cond-toggle { position: absolute; right: 12px; top: 10px; z-index: 5; display: flex; align-items: center; gap: 8px;\n  background: #323232; border: 1px solid #555; border-radius: 16px; padding: 4px 6px 4px 12px; cursor: pointer; user-select: none; }\n.lc-ws .cond-toggle .sw { width: 30px; height: 16px; border-radius: 8px; background: #666; position: relative; transition: background .15s; }\n.lc-ws .cond-toggle .sw::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%;\n  background: #fff; transition: left .15s; }\n.lc-ws .cond-toggle.on .sw { background: var(--primary-color, #03a9f4); }\n.lc-ws .cond-toggle.on .sw::after { left: 16px; }\n.lc-ws .status { grid-column: 1 / -1; background: #323232; border-top: 1px solid #1a1a1a; display: flex;\n  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }\n.lc-ws .status button { padding: 2px 10px; font-size: 12px; }\n.lc-ws .status .perf { border-radius: 4px; }\n.lc-ws .status .perf.light { background: #24391f; color: #9ccc65; border-color: #2f4a28; }\n.lc-ws .status .perf.medium { background: #3d3418; color: #ffca28; border-color: #5a4a1a; }\n.lc-ws .status .perf.heavy { background: #3d1f1f; color: #ef9a9a; border-color: #5a2828; }\n.lc-ws .status .st-hint { color: #888; }\n.lc-ws .status .spacer { flex: 1; }\n\n\n.lc-ws .pm-btn, .lc-ws .p-title, .lc-ws .p-prev, .lc-ws .pbar, .lc-ws .pmenu, .lc-ws .pm-back, .lc-ws .p-head, .lc-ws .p-hint { display: none; }\n.lc-ws.touch .view { touch-action: none; }\n.lc-ws.touch { --lc-touch: 1.25; --lc-touch-hit: 1; }\n/* A tablet (touch, wider than a phone): the desktop layout with finger-sized targets (v1.7). */\n.lc-ws.tablet { --lc-touch: 1.6; }\n.lc-ws.tablet .ws { grid-template-columns: 52px 1fr var(--lc-side, 400px); grid-template-rows: 48px 1fr 34px; }\n.lc-ws.tablet .opts { gap: 8px; }\n.lc-ws.tablet .opts button, .lc-ws.tablet .menubar > .m > button { min-height: 38px; min-width: 40px; padding: 4px 12px; }\n.lc-ws.tablet .opts .vsep { height: 28px; }\n.lc-ws.tablet .menu { min-width: 280px; }\n.lc-ws.tablet .menu button { padding: 11px 18px; font-size: 15px; }\n.lc-ws.tablet .menu button .k { display: none; }\n.lc-ws.tablet .tools button { width: 42px; height: 42px; font-size: 19px; }\n.lc-ws.tablet .grip { width: 22px; margin-left: -11px; background: linear-gradient(90deg, transparent 9px, #555 9px 13px, transparent 13px); }\n.lc-ws.tablet .nav-head button { min-width: 40px; min-height: 36px; font-size: 16px; }\n.lc-ws.tablet .status button { min-height: 28px; white-space: nowrap; }\n.lc-ws.tablet .status > span { white-space: nowrap; }\n.lc-ws.tablet .status .st-hint { flex: 1 1 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; }\n.lc-ws.tablet .status .spacer { flex: 0 0 8px; }\n.lc-ws.tablet .opts .title { white-space: nowrap; }\n@media (max-width: 900px) { .lc-ws.tablet .opts .ver, .lc-ws.tablet .opts .title, .lc-ws.tablet .status .st-size { display: none; } }\n.lc-ws.tablet .mode-bar button { min-height: 40px; padding: 6px 14px; font-size: 15px; }\n.lc-ws.tablet .cond-toggle { padding: 8px 14px; }\n/* The on-screen keyboard: the workspace fits the part of the screen above it (v1.7). */\n.lc-ws.touch.kb { height: var(--lc-vvh, 100dvh); translate: 0 var(--lc-vvtop, 0px); }\n/* Clear the iPhone's status bar and notch at the top, and use the height the browser really shows. */\n.lc-ws.phone { --lc-st: var(--lc-safe-top, max(60px, calc(env(safe-area-inset-top, 0px) + 12px))); height: 100vh; height: 100dvh; }\n.lc-ws.phone .ws { grid-template-columns: minmax(0, 1fr); grid-template-rows: 48px 1fr auto; position: relative;\n  box-sizing: border-box; padding-top: var(--lc-st); background: #323232; }\n.lc-ws.phone .tools, .lc-ws.phone .grip, .lc-ws.phone .status, .lc-ws.phone .menubar, .lc-ws.phone .opts .title,\n.lc-ws.phone .opts .vsep, .lc-ws.phone .opts [data-a="in"], .lc-ws.phone .opts [data-a="out"], .lc-ws.phone .opts [data-a="100"],\n.lc-ws.phone .opts [data-a="fit"], .lc-ws.phone .opts .zoom-val, .lc-ws.phone .opts .spacer,\n.lc-ws.phone .opts .ver, .lc-ws.phone .nav, .lc-ws.phone .cond-toggle { display: none !important; }\n.lc-ws.phone .opts { gap: 6px; padding: 0 8px; min-width: 0; }\n.lc-ws.phone .pbar, .lc-ws.phone .view { min-width: 0; }\n.lc-ws.phone .opts button { min-width: 38px; height: 36px; border-radius: 18px; padding: 0 10px; background: #3a3a3a; border: none; font-size: 16px; }\n.lc-ws.phone .opts button.primary { background: var(--primary-color, #03a9f4); font-weight: 600; font-size: 14px; padding: 0 14px; }\n.lc-ws.phone .pm-btn, .lc-ws.phone .p-prev { display: inline-block; }\n.lc-ws.phone .p-title { display: block; flex: 1; min-width: 0; text-align: center; font-weight: 600; font-size: 15px; color: #fff;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.lc-ws.phone .view { grid-row: 2; grid-column: 1; }\n/* Pages: the layers list, adding, every setting. They cover the canvas and the bottom bar. */\n.lc-ws.phone .side { position: absolute; left: 0; right: 0; top: 100%; bottom: auto; height: calc(100% - 48px - var(--lc-st)); z-index: 40;\n  border-left: none; transition: top .2s ease; }\n.lc-ws.phone.page-open .side { top: calc(48px + var(--lc-st)); }\n.lc-ws.phone .p-head { display: flex; align-items: center; gap: 8px; height: 48px; flex: none; padding: 0 8px; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .p-head button { height: 36px; border-radius: 18px; border: none; background: #3a3a3a; padding: 0 14px; font-size: 15px; }\n.lc-ws .p-head .p-ht { flex: 1; text-align: center; font-weight: 600; font-size: 16px; color: #fff; margin-right: 60px; }\n/* The bottom bar. */\n.lc-ws.phone .pbar { display: block; grid-row: 3; grid-column: 1; background: #1f1f1f; border-top: 1px solid #333; z-index: 31;\n  padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); }\n.lc-ws .p-tabs, .lc-ws .p-acts { display: flex; justify-content: space-around; }\n.lc-ws .p-tabs button, .lc-ws .p-acts button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: transparent;\n  border: none; border-radius: 10px; font-size: 11px; color: #aaa; padding: 6px 0; min-height: 50px; }\n.lc-ws .p-tabs .ic, .lc-ws .p-acts .ic { font-size: 21px; line-height: 22px; }\n.lc-ws .p-acts button.on { color: var(--primary-color, #03a9f4); }\n.lc-ws .p-acts button:disabled { opacity: .35; }\n.lc-ws .p-sel { display: none; }\n.lc-ws.has-sel .p-sel { display: block; }\n.lc-ws.has-sel .p-tabs { display: none; }\n.lc-ws .p-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 0 8px; }\n.lc-ws .p-chips::-webkit-scrollbar { display: none; }\n.lc-ws .p-chips button { flex: none; height: 34px; border-radius: 17px; padding: 0 14px; border: none; background: #333; font-size: 14px; color: #ddd; }\n.lc-ws .p-chips button.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip { background: #2a2a2a; border-radius: 16px; padding: 12px; margin-bottom: 6px; display: flex; flex-direction: column; gap: 10px; }\n.lc-ws .p-strip .lbl { font-size: 11px; color: #9a9a9a; text-transform: uppercase; letter-spacing: .05em; }\n.lc-ws .p-strip .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.lc-ws .p-strip .num { flex: 1; min-width: 70px; background: #383838; border-radius: 10px; height: 40px; display: flex; align-items: center;\n  justify-content: space-between; padding: 0 10px; font-variant-numeric: tabular-nums; }\n.lc-ws .p-strip .num small { color: #9a9a9a; }\n.lc-ws .p-strip .num b { font-weight: 600; color: #fff; }\n.lc-ws .p-strip .pb { min-width: 44px; height: 40px; border-radius: 10px; border: none; background: #444; font-size: 17px; padding: 0 10px; }\n.lc-ws .p-strip .pb.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip .pb.wide { flex: 1; font-size: 14px; }\n.lc-ws .p-strip input[type="range"] { width: 100%; height: 30px; accent-color: var(--primary-color, #03a9f4); }\n.lc-ws .p-strip .sw { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }\n.lc-ws .p-strip .sw button { width: 34px; height: 34px; border-radius: 17px; border: 2px solid #2a2a2a; padding: 0; box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw button.on { border-color: #fff; }\n.lc-ws .p-strip .sw label { width: 34px; height: 34px; border-radius: 17px; overflow: hidden; position: relative;\n  background: conic-gradient(red, yellow, lime, cyan, blue, magenta, red); box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw input[type="color"] { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; }\n.lc-ws .p-strip .ent { flex: 1; min-width: 0; }\n.lc-ws .p-strip select { flex: 1; height: 40px; border-radius: 10px; background: #383838; color: #eee; border: none; font-size: 15px; padding: 0 8px; }\n.lc-ws .p-strip .muted { color: #9a9a9a; font-size: 13px; }\n.lc-ws.phone .p-hint { display: block; position: absolute; left: 50%; top: calc(58px + var(--lc-st)); translate: -50% 0; z-index: 35; pointer-events: none;\n  background: rgba(0,0,0,.78); color: #fff; padding: 7px 14px; border-radius: 16px; font-size: 13px; white-space: nowrap;\n  opacity: 0; transition: opacity .3s; }\n.lc-ws.phone .p-hint.on { opacity: 1; }\n/* The ⋯ menu. */\n.lc-ws.phone .pm-back.on { display: block; position: absolute; inset: 0; z-index: 70; background: rgba(0,0,0,.5); }\n.lc-ws.phone .pmenu.on { display: flex; flex-direction: column; position: absolute; left: 0; top: 0; bottom: 0; width: min(300px, 84vw); z-index: 71; padding-top: calc(8px + var(--lc-st)) !important;\n  background: #2b2b2b; overflow-y: auto; box-shadow: 10px 0 30px rgba(0,0,0,.5); padding: 8px 0 20px; }\n.lc-ws .pmenu h4 { margin: 12px 16px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #888; font-weight: 600; }\n.lc-ws .pmenu button { background: transparent; border: none; border-radius: 0; text-align: left; padding: 12px 16px; font-size: 15px;\n  display: flex; justify-content: space-between; }\n.lc-ws .pmenu button .k { display: none; }\n.lc-ws .pmenu button.on::after { content: "✓"; color: var(--primary-color, #03a9f4); }\n.lc-ws.phone .mode-bar { top: 8px; }\n\n</style><div class="ws">\n    <div class="opts">\n      <button class="pm-btn" data-p="menu" title="Menu">⋯</button>\n      <span class="title">Layer Card</span>\n      <div class="menubar">\n        <div class="m" data-menu="file"><button>File</button><div class="menu">\n          <button data-a="new">New…</button>\n          <hr><button data-a="ai">✨ Describe it (AI builder)…</button>\n          <button data-a="gallery">Starter designs…</button>\n          <button data-a="import-design">Import design file…</button>\n          <button data-a="import-yaml">Paste YAML (card or view)…</button>\n          <button data-a="import-picture">Picture…</button>\n          <button data-a="import-layers">Photoshop or Figma (PSD, SVG)…</button>\n          <hr><button data-a="export">Export design…</button>\n          <button data-a="save-design">Save selection as my design…</button>\n          <hr><button data-a="copy-yaml">Copy card YAML</button>\n        </div></div>\n        <div class="m" data-menu="edit"><button>Edit</button><div class="menu">\n          <button data-a="undo">Undo <span class="k">Ctrl Z</span></button>\n          <button data-a="redo">Redo <span class="k">Ctrl Shift Z</span></button>\n          <hr><button data-a="copy">Copy <span class="k">Ctrl C</span></button>\n          <button data-a="paste">Paste <span class="k">Ctrl V</span></button>\n          <button data-a="duplicate">Duplicate <span class="k">Ctrl D</span></button>\n          <button data-a="delete">Delete <span class="k">Del</span></button>\n          <hr><button data-a="select-all">Select all <span class="k">Ctrl A</span></button>\n          <button data-a="deselect">Deselect <span class="k">Esc</span></button>\n          <hr><button data-a="repeat">Repeat for each entity…</button>\n          <button data-a="swap">Swap entities (another room)…</button>\n        </div></div>\n        <div class="m" data-menu="view"><button>View</button><div class="menu">\n          <button data-a="view-page">This card's view settings…</button>\n          <button data-a="scenes">Scenes (Magic Move)…</button>\n          <hr><button data-a="grid" class="tg">Grid</button>\n          <button data-a="rulers" class="tg">Rulers</button>\n          <button data-a="navigator" class="tg">Navigator</button>\n          <button data-a="conditions" class="tg">Show layers by their conditions</button>\n          <hr><button data-a="fit">Fit on screen <span class="k">Ctrl 0</span></button>\n          <button data-a="100">Actual pixels <span class="k">Ctrl 1</span></button>\n          <button data-a="preview">Preview <span class="k">P</span></button>\n        </div></div>\n        <div class="m" data-menu="config"><button>Config</button><div class="menu">\n          <button data-a="config">Preferences…</button>\n          <button data-a="config-look">Default look for new layers…</button>\n          <button data-a="config-styles">Saved styles and fonts…</button>\n        </div></div>\n        <div class="m" data-menu="help"><button>Help</button><div class="menu">\n          <button data-a="keys">Keyboard shortcuts <span class="k">?</span></button>\n          <button data-a="guide">Guide (opens GitHub)</button>\n          <button data-a="tips">Canvas tips</button>\n        </div></div>\n      </div>\n      <span class="vsep"></span>\n      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>\n      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>\n      <span style="width:8px"></span>\n      <button data-a="out" title="Zoom out (Ctrl -)">−</button>\n      <span class="zoom-val">100%</span>\n      <button data-a="in" title="Zoom in (Ctrl +)">+</button>\n      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>\n      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>\n      <span class="spacer"></span>\n      <span class="p-title">Layer Card</span><button class="p-prev" data-a="preview" title="Preview">▶</button>\n      <span class="ver"></span>\n      <button data-a="done" class="primary">Done</button>\n    </div>\n    <div class="tools">\n      <button data-t="move" class="on" title="Move (V)">✥</button>\n      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>\n      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>\n      <span class="sep"></span>\n      <button data-m="transform" title="Free Transform: slant and perspective (T or Ctrl+T)">⬚</button>\n      <button data-m="crop" title="Crop (C)">⛶</button>\n    </div>\n    <div class="view"><div class="cond-toggle" title="On: layers show or hide by their conditions, as on the dashboard. Off: every layer shows, so you can edit them all."><span class="cond-text"></span><span class="sw"></span></div><div class="mode-bar"><span class="mode-text"></span><button data-a="crop-trim" class="crop-only" title="Crop away a picture's see-through edges">✂ Crop to content</button><button data-a="mode-reset">Reset</button><button data-a="mode-cancel" class="anchor-only" title="Put the anchor back where it was (Esc)">✕ Cancel</button><button data-a="mode-done" class="primary">✓ Done (Enter)</button></div>\n      <div class="keys"><div class="sheet"><h3>Keyboard shortcuts</h3><div class="cols">${[["Move tool","V"],["Hand tool","H, or hold Space"],["Zoom tool","Z (Alt zooms out)"],["Free Transform","T or Ctrl+T"],["Crop","C"],["Finish transform or crop","Enter or Esc"],["Zoom in / out","Ctrl + / Ctrl −"],["Fit on screen","Ctrl 0"],["Actual pixels","Ctrl 1"],["Zoom at the pointer","Ctrl + wheel"],["Scroll","Wheel, Shift + wheel"],["Undo / redo","Ctrl Z / Ctrl Shift Z"],["Copy / paste layers","Ctrl C / Ctrl V"],["Duplicate layer","Ctrl D"],["Delete layer","Delete"],["Nudge 1 px (10 with Shift)","Arrow keys"],["Select several","Shift or Ctrl click"],["Pick one layer of a group","Alt click"],["Keep proportions","Shift + drag a corner"],["Resize from the centre","Alt + drag"],["Snap rotation to 15°","Shift + rotate"],["Turn snapping off","Hold Ctrl"],["Layer menu","Right-click"],["Gradient: add a colour","Click the gradient line"],["Gradient: remove a colour","Drag it off the line"],["This list","?"]].map(([t,e])=>`<div class="k"><span>${t}</span><kbd>${e}</kbd></div>`).join("")}</div></div></div>\n    </div>\n    <div class="side"><div class="p-head"><button data-p="back">‹ Canvas</button><span class="p-ht"></span></div>\n      <div class="nav"><div class="nav-head"><span>Navigator</span><button data-a="navigator" title="Fold or open the navigator">▾</button></div>\n        <div class="nav-box" title="Drag the red box to move around; click to jump there"><canvas></canvas></div>\n        <div class="nav-zoom"><span class="nav-pct">100%</span><span>▴</span><input type="range" min="-3" max="3" step="0.01" title="Zoom" /><span style="font-size:15px">▲</span></div>\n      </div>\n      <div class="side-ed"></div>\n    </div>\n    <div class="grip" title="Drag to make the side panel wider or narrower"></div>\n    \n  <div class="pbar">\n    <div class="p-tabs">\n      <button data-p="layers"><span class="ic">☰</span>Layers</button>\n      <button data-p="add"><span class="ic">＋</span>Add</button>\n      <button data-p="card"><span class="ic">⚙</span>Card</button>\n      <button data-p="scenes"><span class="ic">🎬</span>Scenes</button>\n    </div>\n    <div class="p-sel">\n      <div class="p-chips">\n        <button data-chip="move">Move</button><button data-chip="size">Size</button><button data-chip="style">Style</button>\n        <button data-chip="entity">Entity</button><button data-chip="tap">Tap</button><button data-p="settings">⋯ All settings</button>\n      </div>\n      <div class="p-strip"></div>\n      <div class="p-acts">\n        <button data-p="duplicate"><span class="ic">⧉</span>Copy</button>\n        <button data-p="forward"><span class="ic">⬆</span>Forward</button>\n        <button data-p="backward"><span class="ic">⬇</span>Back</button>\n        <button data-p="lock"><span class="ic">🔒</span>Lock</button>\n        <button data-p="delete"><span class="ic">🗑</span>Delete</button>\n        <button data-p="deselect"><span class="ic">✕</span>Done</button>\n      </div>\n    </div>\n  </div>\n  <div class="p-hint"></div>\n  <div class="pm-back"></div><div class="pmenu"></div>\n    <div class="status"><button class="perf light" data-a="perf" title="How hard a wall tablet works to show this card. Click for the heaviest layers">● Performance: Light</button>\n      <span class="st-size"></span><span class="st-layers"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span>\n      <span class="spacer"></span><span class="st-zoom"></span><button data-a="preview" title="Try it like on the device: scroll, tap, pinned layers">▶ Preview</button></div>\n  </div>`;const s=Oo.querySelector(".view"),n=Oo.querySelector(".keys"),a=Oo.querySelector(".cond-toggle"),r=()=>{a.classList.toggle("on",!o.showAll),a.querySelector(".cond-text").textContent=o.showAll?"Conditions off: showing every layer":"Conditions on"};r(),a.addEventListener("pointerdown",t=>t.stopPropagation(),!0),a.addEventListener("click",()=>{o.showAll=!o.showAll;try{const t=JSON.parse(localStorage.getItem("layer-card-view")??"{}");localStorage.setItem("layer-card-view",JSON.stringify({...t,showAll:o.showAll}))}catch{}r(),ze("state")});const l=Oo.querySelector(".mode-bar");n.addEventListener("pointerdown",t=>{t.stopPropagation(),n.classList.remove("on")},!0);const c=t=>"transform"===t?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===t?"Crop: drag the edges in; Done shrinks the layer to what shows":"anchor"===t?"Anchor point: drag the target or click in the layer; ✓ to confirm":"",d=t=>{const e=Oo?.querySelector(".mode-bar .crop-only");e&&(e.style.display="crop"===t?"":"none");const i=Oo?.querySelector(".mode-bar .anchor-only");i&&(i.style.display="anchor"===t?"":"none")},h=()=>{const t=o.mode;Oo?.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t),d(t);const e=Oo?.querySelector(".mode-text");e&&(e.textContent=c(t))};o.addEventListener("state",h);const p=t=>{"move"!==t&&Te().selected<0&&(t="move"),o.mode=t,Oo.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t),d(t),Oo.querySelector(".mode-text").textContent=c(t),ze("state")};Oo.querySelectorAll(".tools button[data-m]").forEach(t=>t.addEventListener("click",()=>p(o.mode===t.dataset.m?"move":t.dataset.m)));const u=()=>{"move"!==o.mode&&o.selected<0&&p("move")};o.addEventListener("select",u);const g=Oo.querySelector(".zoom-val"),m=Oo.querySelector(".st-zoom");Ro=document.createElement("layer-card"),Ro.expanded=!0,Ro.preview=!0,Ro.setConfig(JSON.parse(o.configJson)),t&&(Ro.hass=t),s.appendChild(Ro),Ro.addEventListener("lc-zoom",t=>{const e=`${Math.round(100*t.detail.scale)}%`;g.textContent=e,m.textContent=e}),jo=document.createElement("layer-card-editor"),jo.workspace=!0,i&&(jo.lovelace=i),t&&(jo.hass=t),jo.setConfig(JSON.parse(o.configJson)),Oo.querySelector(".side-ed").appendChild(jo);const f=Oo.querySelector(".ws"),b=Oo.querySelector(".grip"),v=t=>f.style.setProperty("--lc-side",`${Math.round(Math.min(Math.max(t,300),window.innerWidth-360))}px`),y=Number(localStorage.getItem("layer-card-side"));y?v(y):window.matchMedia("(pointer: coarse)").matches&&window.innerWidth>700&&window.innerWidth<900&&v(340),b.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),b.setPointerCapture(t.pointerId),b.classList.add("on");const e=t=>v(window.innerWidth-t.clientX),i=()=>{b.classList.remove("on"),b.removeEventListener("pointermove",e),b.removeEventListener("pointerup",i);try{localStorage.setItem("layer-card-side",String(parseFloat(f.style.getPropertyValue("--lc-side"))))}catch{}window.dispatchEvent(new Event("resize"))};b.addEventListener("pointermove",e),b.addEventListener("pointerup",i)});let _="move",x=!1,w=!1;const $=t=>{_=t,Oo.querySelectorAll(".tools button").forEach(e=>e.classList.toggle("on",e.dataset.t===t)),k()},k=()=>{const t=x?"hand":_;s.classList.toggle("hand","hand"===t),s.classList.toggle("zoom","zoom"===t),s.classList.toggle("out","zoom"===t&&w)};Oo.querySelectorAll(".tools button").forEach(t=>t.addEventListener("click",()=>$(t.dataset.t)));const S=t=>{const e=s.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]},M=document.createElement("div");M.className="drop-hint",M.innerHTML="<span>Drop to add as a picture layer</span>",s.appendChild(M);const C=document.createElement("div");C.className="drop-target",C.innerHTML="<span></span>",s.appendChild(C);let E=0;const L=t=>Zi(t.dataTransfer)&&!(t.dataTransfer?.types??[]).includes("text/x-layer-card"),A=(t,e,i)=>t.width>0&&e>=t.left&&e<=t.right&&i>=t.top&&i<=t.bottom,T=(t,e)=>{const i=jo,o=[...Ro?.shadowRoot?.querySelectorAll(".layer[data-layer]:not(.ghost)")??[]].reverse();for(const s of o){const o=s.getBoundingClientRect();if(!A(o,t,e))continue;const n=Number(s.dataset.layer);let a,r=o;const l=s.querySelector("layer-card-control");if(l?.shadowRoot){let i;for(const o of l.shadowRoot.querySelectorAll("[data-part]")){const s=o.getBoundingClientRect();A(s,t,e)&&(!i||s.width*s.height<i.r.width*i.r.height)&&(i={el:o,r:s})}i&&(a=i.el.getAttribute("data-part")??void 0,r=i.r)}const c=i?.dropInfo?.(n,a);if(c)return{i:n,part:c.part,label:c.label,box:r}}},z=t=>{if(s.classList.toggle("on-layer",!!t),!t)return;const e=s.getBoundingClientRect();Object.assign(C.style,{left:t.box.left-e.left+"px",top:t.box.top-e.top+"px",width:`${t.box.width}px`,height:`${t.box.height}px`}),C.querySelector("span").textContent=t.label},N=()=>{E=0,s.classList.remove("dropping"),z(void 0)};let P;Oo.addEventListener("dragenter",t=>{L(t)&&(E++,s.classList.add("dropping"))}),Oo.addEventListener("dragleave",()=>{--E<=0&&N()}),Oo.addEventListener("dragover",t=>{if(!L(t))return;const e=t.composedPath()[0];e&&/^(INPUT|TEXTAREA)$/.test(e.tagName)&&"file"!==e.getAttribute("type")||(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"),z(s.contains(t.composedPath()[0])||t.composedPath().includes(s)?T(t.clientX,t.clientY):void 0))}),Oo.addEventListener("drop",t=>{if(N(),t.defaultPrevented||!L(t))return;const e=t.composedPath().includes(s)?T(t.clientX,t.clientY):void 0,i=eo(t.dataTransfer);t.preventDefault();const o=jo;if(!i.length||!o?.importDropped)return;const n=Ro?.shadowRoot?.querySelector(".canvas"),a=n?.getBoundingClientRect(),r=a&&a.width&&a.height&&t.clientX>=a.left&&t.clientX<=a.right&&t.clientY>=a.top&&t.clientY<=a.bottom?{x:100*(t.clientX-a.left)/a.width,y:100*(t.clientY-a.top)/a.height}:void 0;if(e&&o.dropOnLayer)return o.dropOnLayer(i,e.i,e.part,t.clientX,t.clientY,r);o.importDropped(i,r)}),window.addEventListener("dragend",N),s.addEventListener("pointerdown",t=>{const e=x?"hand":_;if("move"!==e||1===t.button){if(t.stopPropagation(),t.preventDefault(),"zoom"===e&&0===t.button){const[e,i]=S(t);return void Ro.zoomBy(t.altKey?1/1.5:1.5,e,i)}P={x:t.clientX,y:t.clientY,id:t.pointerId},s.setPointerCapture(t.pointerId),s.classList.add("panning")}},!0),s.addEventListener("pointermove",t=>{P&&t.pointerId===P.id&&(Ro.panBy(t.clientX-P.x,t.clientY-P.y),P.x=t.clientX,P.y=t.clientY)});const O=t=>{P&&t.pointerId===P.id&&(P=void 0,s.classList.remove("panning"))};s.addEventListener("pointerup",O),s.addEventListener("pointercancel",O),s.addEventListener("wheel",t=>{if(t.preventDefault(),t.ctrlKey||t.metaKey){const[e,i]=S(t);Ro.zoomBy(Math.exp(.0025*-t.deltaY),e,i)}else t.shiftKey?Ro.panBy(-t.deltaY,0):Ro.panBy(-t.deltaX,-t.deltaY)},{passive:!1});const R=t=>{if("in"===t)Ro.zoomBy(1.25);else if("out"===t)Ro.zoomBy(.8);else if("fit"===t)Ro.zoomTo(0);else if("100"===t)Ro.zoomTo(1);else if("undo"===t)o.dispatchEvent(new CustomEvent("undo"));else if("redo"===t)o.dispatchEvent(new CustomEvent("redo"));else if("done"===t)Oo?.close();else if("keys"===t)n.classList.toggle("on");else if("preview"===t)nt();else if("mode-done"===t)p("move");else if("mode-reset"===t)o.dispatchEvent(new CustomEvent("mode-reset",{detail:o.mode}));else if("mode-cancel"===t)o.dispatchEvent(new CustomEvent("mode-cancel",{detail:o.mode})),p("move");else if("navigator"===t){U=!U,D.classList.toggle("folded",!U);try{localStorage.setItem("layer-card-nav",U?"1":"0")}catch{}F(),G()}else"conditions"===t?a.click():"guide"===t?window.open("https://github.com/wayj84/layer-card#readme","_blank","noopener"):o.dispatchEvent(new CustomEvent("menu",{detail:t}));F()};Oo.querySelectorAll(".opts button[data-a], .mode-bar button, .status button, .nav-head button").forEach(t=>t.addEventListener("click",e=>{e.stopPropagation(),B(),R(t.dataset.a)}));const j=[...Oo.querySelectorAll(".menubar > .m")],B=()=>j.forEach(t=>t.classList.remove("open")),F=()=>{const t={grid:o.grid>0,rulers:o.rulers,navigator:U,conditions:!o.showAll};Oo?.querySelectorAll(".menu button.tg").forEach(e=>e.classList.toggle("on",!!t[e.dataset.a]))};j.forEach(t=>{const e=t.querySelector(":scope > button");e.addEventListener("click",e=>{e.stopPropagation();const i=t.classList.contains("open");B(),i||(F(),t.classList.add("open"))}),e.addEventListener("pointerenter",()=>{j.some(t=>t.classList.contains("open"))&&!t.classList.contains("open")&&(B(),F(),t.classList.add("open"))})}),Oo.addEventListener("pointerdown",t=>{t.composedPath().some(t=>t?.classList?.contains?.("m"))||B()},!0),Oo.querySelector(".ver").textContent=`v${window.__layerCardVersion??""}`;const D=Oo.querySelector(".nav"),I=D.querySelector(".nav-box"),q=D.querySelector("canvas"),W=D.querySelector(".nav-zoom input"),H=D.querySelector(".nav-pct");let U="0"!==localStorage.getItem("layer-card-nav");D.classList.toggle("folded",!U);const J=new Map,V=t=>{let e=J.get(t);return e||(e=new Image,e.onload=()=>G(),e.src=t,J.set(t,e)),e.complete&&e.naturalWidth?e:void 0},Y=()=>{const t=Ro?.viewInfo,e=I.clientWidth,i=I.clientHeight;if(!(t&&t.canvasW&&t.canvasH&&e&&i))return;const o=Math.min((e-12)/t.canvasW,(i-12)/t.canvasH);return{v:t,k:o,x0:(e-t.canvasW*o)/2,y0:(i-t.canvasH*o)/2,W:e,H:i}},G=()=>{if(!U||!Oo)return;const t=Y(),e=window.devicePixelRatio||1;q.width=Math.round(I.clientWidth*e),q.height=Math.round(I.clientHeight*e);const i=q.getContext("2d");if(!i||!t)return;i.scale(e,e);const{v:s,k:n,x0:a,y0:r}=t;let l;try{l=JSON.parse(o.configJson??"null")}catch{l=void 0}const c=t=>"string"!=typeof t||/^(default|transparent|none)$/.test(t)?void 0:t;i.fillStyle=c(l?.background)??l?.background_gradient?.colors?.[0]??"#3a3a3a",i.fillRect(a,r,s.canvasW*n,s.canvasH*n);const d=l?.background_image?.url?V(l.background_image.url):void 0;d&&i.drawImage(d,a,r,s.canvasW*n,s.canvasH*n),(l?.layers??[]).forEach((t,e)=>{const s=o.rects[e];if(!s||!s.width||!s.height||t.hidden||t.folder||t.adjust)return;const l=a+s.left*n,d=r+s.top*n,h=s.width*n,p=s.height*n,u=t.picture?.url&&!/\{\{/.test(t.picture.url)?V(t.picture.url):void 0;if(u)return void i.drawImage(u,l,d,h,p);const g=c(t.shape?.fill)??t.shape?.gradient?.colors?.[0]??c(t.background);t.text?(i.fillStyle=c(t.text.color)??c(t.color)??"rgba(255,255,255,.8)",i.fillRect(l,d+.3*p,.8*h,Math.max(1.5,.4*p))):(i.fillStyle=g??"rgba(255,255,255,.16)",i.fillRect(l,d,h,p))});const h=Math.max(0,-s.offsetX/s.scale),p=Math.max(0,-s.offsetY/s.scale),u=Math.min(s.canvasW,-s.offsetX/s.scale+s.viewW/s.scale)-h,g=Math.min(s.canvasH,-s.offsetY/s.scale+s.viewH/s.scale)-p;i.strokeStyle="#e53935",i.lineWidth=2,u>0&&g>0&&i.strokeRect(a+h*n+1,r+p*n+1,Math.max(2,u*n-2),Math.max(2,g*n-2)),W.value=String(Math.log2(s.scale)),H.textContent=`${Math.round(100*s.scale)}%`},X=t=>{const e=Y();if(!e||!Ro)return;const i=I.getBoundingClientRect(),o=(t.clientX-i.left-e.x0)/e.k,s=(t.clientY-i.top-e.y0)/e.k,{v:n}=e;Ro.panBy(n.viewW/2-o*n.scale-n.offsetX,n.viewH/2-s*n.scale-n.offsetY)};I.addEventListener("pointerdown",t=>{t.preventDefault(),I.setPointerCapture(t.pointerId),X(t);const e=t=>X(t),i=()=>{I.removeEventListener("pointermove",e),I.removeEventListener("pointerup",i)};I.addEventListener("pointermove",e),I.addEventListener("pointerup",i)}),W.addEventListener("input",()=>Ro?.zoomTo(2**Number(W.value)));const K=Oo.querySelector(".st-size"),Z=Oo.querySelector(".st-layers"),Q=Oo.querySelector(".perf"),tt=()=>{if(!Oo)return;let t;try{t=JSON.parse(o.configJson??"null")}catch{t=void 0}const e=t?_o(t,o.layout||void 0):void 0,i=o.layout?(t?.layouts??[]).find(t=>t.id===o.layout)?.name??o.layout:"",s=e?(e.pages??1)*(e.pages_across??1):1,n="map"===t?.movement?"map":(e?.pages_across??1)>1?"across":"down";K.textContent=e?`${xo(e)} × ${wo(e)} px${s>1?" · "+("map"===n?`${e.pages_across??1}×${e.pages??1} screens`:`${s} pages ${n}`):""}${i?` · ${i}`:""}`:`Fluid · ${Math.round(o.canvas.width)} × ${Math.round(o.canvas.height)} px`;const a=t?.layers?.length??0,r=o.multi.length||(o.selected>=0?1:0);Z.textContent=`${a} layer${1===a?"":"s"}${r?` · ${r} selected`:""}`;const l=t?zo(t):void 0;l&&(Q.className=`perf ${l.level}`,Q.textContent="● Performance: "+("light"===l.level?"Light":"medium"===l.level?"Medium":"Heavy")),G()},et=()=>tt();["select","multi","measured","state","config-json"].forEach(t=>o.addEventListener(t,et)),Ro.addEventListener("lc-view",()=>G());const it=new ResizeObserver(()=>G());let ot;it.observe(I),requestAnimationFrame(()=>tt());const st=()=>{ot?.remove(),ot=void 0},nt=()=>{st();const t=JSON.parse(o.configJson??"{}"),e=o.layout||"",i=_o(t,e||void 0),n=i?.width||390,a=i?wo(i):700,r=s.getBoundingClientRect(),l=Math.min((r.width-80)/n,(r.height-110)/a,1.2);ot=document.createElement("div"),ot.className="pv",ot.innerHTML=`<div class="pv-bar"><span>Preview${e?`: ${(t.layouts??[]).find(t=>t.id===e)?.name??e}`:""} · scroll and tap like on the device</span><button class="primary">Done (Esc)</button></div>\n      <div class="pv-phone" style="width:${Math.round(n*l)}px;height:${Math.round(a*l)}px"><div class="pv-scroll"></div></div>`;const c=document.createElement("layer-card");c.forceLayout=e,c.setConfig({...t,fit:"width"});const d=Ro?._hass;d&&(c.hass=d),ot.querySelector(".pv-scroll").appendChild(c),ot.querySelector("button").addEventListener("click",st),ot.addEventListener("pointerdown",t=>t.stopPropagation()),ot.addEventListener("wheel",t=>t.stopPropagation()),s.appendChild(ot)},at=Po({dialog:Oo,view:s,card:()=>Ro,editor:()=>jo,hass:()=>Ro?.hass,act:t=>R(t),flags:()=>({grid:o.grid>0,rulers:o.rulers,navigator:U,conditions:!o.showAll}),tool:()=>_}),rt=t=>{if(w=t.altKey,ot)return void("Escape"===t.key&&(t.preventDefault(),t.stopPropagation(),st()));if("Escape"===t.key&&j.some(t=>t.classList.contains("open")))return t.preventDefault(),t.stopPropagation(),void B();if((t=>{const e=t.composedPath()[0];return!!e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||!!e.closest?.(".cm-editor"))})(t))return;const e=t.key.toLowerCase();if("?"===t.key)return n.classList.toggle("on"),void t.preventDefault();if(("Enter"===t.key||"Escape"===t.key)&&("move"!==o.mode||n.classList.contains("on")))return t.preventDefault(),t.stopPropagation(),n.classList.remove("on"),"Escape"===t.key&&"anchor"===o.mode&&o.dispatchEvent(new CustomEvent("mode-cancel",{detail:o.mode})),void p("move");if((t.ctrlKey||t.metaKey)&&"t"===e)return t.preventDefault(),void p("transform"===o.mode?"move":"transform");if(t.ctrlKey||t.metaKey){const i={"=":"in","+":"in","-":"out",0:"fit",1:"100"};return i[e]&&(t.preventDefault(),t.stopPropagation(),R(i[e])),void k()}if(" "===t.key)return x||(x=!0,k()),void t.preventDefault();"v"===e?$("move"):"h"===e?$("hand"):"z"===e?$("zoom"):"t"!==e||t.altKey?"c"!==e||t.altKey||p("crop"===o.mode?"move":"crop"):p("transform"===o.mode?"move":"transform"),k()},lt=t=>{w=t.altKey," "===t.key&&(x=!1),k()};window.addEventListener("keydown",rt,!0),window.addEventListener("keyup",lt,!0),Bo=()=>{window.removeEventListener("dragend",N),window.removeEventListener("keydown",rt,!0),window.removeEventListener("keyup",lt,!0),o.removeEventListener("select",u),o.removeEventListener("state",h),["select","multi","measured","state","config-json"].forEach(t=>o.removeEventListener(t,et)),it.disconnect(),at(),o.mode="move"},Oo.addEventListener("cancel",t=>{(ot||P||"move"!==o.mode||n.classList.contains("on")||o.modal||j.some(t=>t.classList.contains("open")))&&t.preventDefault()}),Oo.addEventListener("close",()=>{const t=Oo;Bo?.(),Bo=void 0,Oo=void 0,Ro=void 0,jo=void 0,t?.remove(),o.dispatchEvent(new CustomEvent("state"))}),Oo.addEventListener("config-changed",t=>t.stopPropagation()),Oo.addEventListener("keydown",t=>t.stopPropagation()),Oo.addEventListener("keyup",t=>t.stopPropagation()),(e??document.body).appendChild(Oo),Oo.showModal()}(this.hass,this.renderRoot,this.lovelace)}>Edit</button>
        <div class="muted">${e} layer${1===e?"":"s"}${t?W` · canvas ${t.width} × ${t.height} px`:" · fluid canvas"}</div>
      </div>`}return this._galleryOffered||0!==this._config.layers.length?this._galleryOffered=!0:(this._galleryOffered=!0,queueMicrotask(()=>this._openGallery())),W`
      <div class="editor">
        <div class="panels">
          ${this._popped("layers")?J:this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
        ${this._renderFloats()}
        ${this._menu?this._renderMenu():J}
        ${this._dropMenu?this._renderDropMenu():J}
        ${this._modal?this._renderModal():J}
        ${this._inline?this._renderInlineText():J}
      </div>
    `}_renderInlineText(){const t=this._inline,e=this._layers[t.index];if(!e?.text)return queueMicrotask(()=>this._closeInline()),W``;const i=e.text,o=t.scale,s=t.w*o,n=t.h*o,a=t.cx-s/2,r=t.cy-n/2,l=`left:${(s-t.w)/2}px;top:${(n-t.h)/2}px;width:${t.w}px;height:${t.h}px;transform:scale(${o}) rotate(${t.rotation}deg);transform-origin:center`;return W`<div class="inline-back" @pointerdown=${()=>this._closeInline()}></div>
      <div class="inline-text" style="left:${a}px;top:${r}px;width:${s}px;height:${n}px"
        @keydown=${t=>{"Escape"!==t.key&&t.stopPropagation()}}>
        <layer-card-rte inline .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
          .baseFont=${i.font} .baseColor=${i.color} .textCss=${t.css} .boxStyle=${l} .selectAll=${t.selectAll}
          @content-changed=${e=>{const i=this._layers[t.index]?.text;i&&i.content!==e.detail&&this._patchLayer(t.index,{text:{...i,content:e.detail}})}}></layer-card-rte>
      </div>`}_renderCanvasUnit(){return W`
        ${this._renderCardSettings()}
        ${this._renderLayouts()}
        ${this._config.design?J:this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${t=>this._setView({grid:Number(t.target.value)})}>
              ${[0,5,10,20,25,50].map(t=>W`<option value=${t} ?selected=${Te().grid===t}>${t?`${t} px`:"Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${Te().rulers}
            @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Hold Ctrl to turn snapping off.</span>
        </div>
        <div class="hint">
          Drag layers on the canvas: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the layer, arrow keys nudge.
          Right-click for more, T for Free Transform, C to crop, ? for every shortcut.
        </div>`}_renderWidthControl(){const t="auto"===this._widthMode?this._dashWidth?`Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`:"Card not found on the dashboard, so the preview's own width is used":"fit"===this._widthMode?"Laid out at the preview's own width":`Laid out at ${this._customWidth}px and scaled to fit`,e=t=>{this._widthMode=t,Te().widthMode=t,this._detectDashWidth(),ze("state")};return W`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${t=>e(t.target.value)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?W`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${t=>{this._customWidth=Number(t.target.value)||1200,Te().customWidth=this._customWidth,ze("state")}} /><span class="muted">px</span>`:J}
      <span class="muted">${t}</span>
    </div>`}_renderCanvasSettings(){const t=this._config,e=t.design,i=e?e.preset&&Ie.some(t=>t.id===e.preset)?e.preset:"custom":"fluid",o=e?.orientation??(e&&e.width>=e.height?"landscape":"portrait"),s=t=>{if("fluid"===t)return this._patchCard({design:void 0,fit:void 0});if("custom"===t)return this._patchCard({design:{preset:"custom",width:e?.width??1280,height:e?.height??800}});const i=Ie.find(e=>e.id===t);this._patchCard({design:{preset:i.id,orientation:i.orientation,...qe(i,i.orientation)},aspect_ratio:void 0,height:void 0})},n=t=>{if(!e)return;const i=Ie.find(t=>t.id===e.preset),o=i?qe(i,t):{width:"portrait"===t?Math.min(e.width,e.height):Math.max(e.width,e.height),height:"portrait"===t?Math.max(e.width,e.height):Math.min(e.width,e.height)};this._patchCard({design:{...e,orientation:t,...o}})};return W`
      <label>Canvas
        <select @change=${t=>s(t.target.value)}>
          <option value="fluid" ?selected=${"fluid"===i}>Fluid (fills the width)</option>
          ${Ie.map(t=>W`<option value=${t.id} ?selected=${i===t.id}>${t.label}</option>`)}
          <option value="custom" ?selected=${"custom"===i}>Custom size</option>
        </select>
      </label>
      ${e?W`${"custom"===i?W`<label>Width (px)
                    <input type="number" min="100" .value=${String(e.width)}
                      @change=${t=>this._patchCard({design:{...e,width:Number(t.target.value)||e.width}})} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(e.height)}
                      @change=${t=>this._patchCard({design:{...e,height:Number(t.target.value)||e.height}})} />
                  </label>`:J}
            <label>Orientation
              <select @change=${t=>n(t.target.value)}>
                <option value="landscape" ?selected=${"landscape"===o}>Landscape</option>
                <option value="portrait" ?selected=${"portrait"===o}>Portrait</option>
              </select>
            </label>
            <label>Fit
              <select @change=${t=>this._patchCard({fit:"screen"===t.target.value?"screen":void 0})}>
                <option value="width" ?selected=${"screen"!==t.fit}>Fill the card's width</option>
                <option value="screen" ?selected=${"screen"===t.fit}>Fit the screen (no scrolling)</option>
              </select>
            </label>
            <div class="muted design-size">Designed at ${e.width} × ${e.height} px, scaled as one piece.</div>`:W`<label>Shape
              <input type="text" placeholder="16:9" .value=${String(t.aspect_ratio??"")}
                @change=${t=>this._patchCard({aspect_ratio:t.target.value||void 0})} />
            </label>
            <label>Fixed height
              <input type="text" placeholder="e.g. 320px" .value=${String(t.height??"")}
                @change=${t=>this._patchCard({height:t.target.value||void 0})} />
            </label>`}
      <label class="check"><input type="checkbox" .checked=${!!t.show_outside}
        @change=${t=>this._patchCard({show_outside:t.target.checked||void 0})} />
        Show layers past the edge on the dashboard</label>
      <div class="muted">Off: anything outside the frame (a swaying folder, a glow, a layer hanging over the edge) is cut off at the edge.</div>
    `}_selectAll(){const t=this._layers.map((t,e)=>e).filter(t=>!this._layers[t].locked);t.length&&(this._setMulti(t.length>1?t:[]),this._select(t[t.length-1]))}_importPicture(){const t=document.createElement("input");t.type="file",t.accept="image/*",t.multiple=!0,t.onchange=()=>{const e=Array.from(t.files??[]);e.length&&this.importDropped(e.map(t=>({kind:"file",file:t})))},t.click()}async importDropped(t,e){if(!t.length||!this._config)return;const i=t=>"file"===t.kind?t.file:void 0,o=t.map(i).find(t=>t&&/\.psd$/i.test(t.name));if(o)return this._openLayered(o);const s=t.map(i).find(t=>t&&(/\.json$/i.test(t.name)||"application/json"===t.type));if(s){try{this._openDesign(kn(await s.text(),this._hass))}catch(t){this._note=t.message}return}const n={width:Te().canvas.width||1e3,height:Te().canvas.height||600},a=[],r=[];let l=0;for(const[i,o]of t.entries()){this._note=t.length>1?`Adding picture ${i+1} of ${t.length}…`:"Adding the picture…",this.requestUpdate();try{const{url:t,size:s,name:r,linked:c}=await this._resolvePicture(o);c&&l++;const d={x:(e?.x??50)+3*i,y:(e?.y??50)+3*i};a.push({name:r,picture:{url:t,fit:"contain"},...co(s,n,d)})}catch(t){r.push(`${"file"===o.kind?o.file.name:to(o.url)} (${t.message})`)}}a.length&&this._insertLayers(a);const c=a.length;this._note=[c?`Added ${c} picture${c>1?"s":""}`:"",l?(1===c?"it's":`${l} ${1===l?"is":"are"}`)+" linked to the web address, because that site doesn't allow copying":"",r.length?`couldn't add ${r.join(", ")}`:""].filter(Boolean).join("; "),this.requestUpdate()}async _resolvePicture(t){const e="file"===t.kind?to(t.file.name):t.name??to(t.url);let i="file"===t.kind?t.file:void 0;if("url"===t.kind){if(function(t){if(t.startsWith("/")&&!t.startsWith("//"))return!0;try{return new URL(t).origin===location.origin}catch{return!1}}(t.url))return{url:lo(t.url),size:await ro(t.url),name:e,linked:!1};try{i=await async function(t,e="picture"){const i=await fetch(t,t.startsWith("http")?{mode:"cors",credentials:"omit"}:void 0);if(!i.ok)throw new Error(`${i.status}`);const o=await i.blob(),s=o.type||(/\.svg(\?|$)/i.test(t)?"image/svg+xml":"");if(!s.startsWith("image/"))throw new Error("not a picture");const n=s.split("/")[1]?.replace("svg+xml","svg").replace("jpeg","jpg")??"png";return new File([o],`${e.replace(/[^\w -]+/g,"").trim()||"picture"}.${n}`,{type:s})}(t.url,e)}catch{const i=await ro(t.url);if(!i)throw new Error("not a picture");return{url:t.url,size:i,name:e,linked:!0}}}const o=await ao(i,{trim:!1!==Ss().trim_import});return{url:await this._keepPicture(o.file),size:{width:o.width,height:o.height},name:e,linked:!1}}async _keepPicture(t){const e=this._hass;return e?.fetchWithAuth?this._upload(t):new Promise((e,i)=>{const o=new FileReader;o.onload=()=>e(String(o.result)),o.onerror=()=>i(o.error),o.readAsDataURL(t)})}_insertLayers(t){if(1===t.length)return this._insertLayer(t[0]);this._multi.length&&this._setMulti([]);const e=this._layers,i=e[this._selected],o=i?.folder?i.id:i?.parent&&e[ko(e).get(i.parent)??-1]?.folder?i.parent:void 0,s=[...e,...t.map(t=>this._withLook(o?{...t,parent:o}:t))];this._setLayers(s),this._setMulti(t.map((t,i)=>e.length+i)),this._select(s.length-1),this._panel="shape"}_insertLayer(t,e="shape"){this._multi.length&&this._setMulti([]);const i=this._layers,o=i[this._selected],s=o?.folder?o.id:o?.parent&&i[ko(i).get(o.parent)??-1]?.folder?o.parent:void 0;s&&!t.folder&&(t.parent=s);let n=t;for(let t=0;t<12&&!n.folder&&i.some(t=>t.parent===n.parent&&!t.folder&&String(t.x)===String(n.x)&&String(t.y)===String(n.y));t++)n=ps(n);const a=[...i,this._withLook(n)];this._setLayers(a),this._select(a.length-1),this._panel=e}_withLook(t){const e=Ss().look;if(!e)return t;const i={...t};return i.text&&(i.text={...i.text},e.font&&!i.text.font&&(i.text.font=e.font),e.text_color&&!i.text.color&&(i.text.color=e.text_color)),i.control&&(e.accent&&void 0===i.control.color&&(i.control={...i.control,color:e.accent}),e.background&&void 0===i.background&&(i.background=e.background),e.text_color&&void 0===i.color&&(i.color=e.text_color),e.font&&void 0===i.font&&(i.font=e.font)),i.shape&&e.accent&&i.shape.fill&&!i.shape.gradient&&(i.shape={...i.shape,fill:e.accent}),i.card&&(e.background&&void 0===i.background&&(i.background=e.background),e.text_color&&void 0===i.color&&(i.color=e.text_color),e.font&&void 0===i.font&&(i.font=e.font)),void 0!==e.radius&&void 0===i.radius&&(i.card||i.picture||i.video)&&(i.radius=e.radius),!e.shadow||i.adjust||i.folder||i.effects&&i.effects.length||(i.effects=[{type:"drop_shadow",x:0,y:4,blur:14,color:"rgba(0,0,0,0.35)"}]),i}_fontField(t,e,i){const o=Ss().fonts??[],s="lc-font-list";return W`<label>${t} <input type="text" list=${s} placeholder="Theme font" .value=${e??""}
        style=${e?`font-family:'${e}'`:""}
        @change=${t=>{const e=t.target.value.trim();e&&Ci([e]),i(e||void 0)}} /></label>
      <datalist id=${s}>${[...o,...$i.filter(t=>!o.includes(t))].map(t=>W`<option value=${t}></option>`)}</datalist>`}_renderYamlImport(){const t=this._yamlText,e="string"==typeof t?(()=>{try{return t.trim()?JSON.parse(t):void 0}catch{return}})():t,i=!!e&&"object"==typeof e;return W`<div class="yaml-import">
      <div class="muted">Paste the YAML of a card (a grid, a stack, anything), a list of cards, or a whole view from a dashboard's raw configuration editor.</div>
      ${customElements.get("ha-yaml-editor")?W`<ha-yaml-editor .hass=${this._hass} @value-changed=${t=>{t.stopPropagation(),this._yamlText=!1===t.detail.isValid?"":t.detail.value}}></ha-yaml-editor>`:W`<textarea rows="12" placeholder='{"type": "grid", "cards": [...]}' @input=${t=>this._yamlText=t.target.value}></textarea>
            <div class="muted">Home Assistant's YAML editor isn't here, so paste JSON.</div>`}
      <div class="actions">
        <button class="primary-btn" ?disabled=${!i||!!this._yamlBusy} title="One layer for each card, laid out like on the dashboard, in a new folder"
          @click=${()=>this._runDeconstruct(e)}>${this._yamlBusy||"⧉ Deconstruct into layers"}</button>
        <button ?disabled=${!i||!!this._yamlBusy||Array.isArray(e)||!e?.type} title="Keep it as one card in one layer"
          @click=${()=>{this._insertLayer({name:String(e.type).replace(/^custom:/,""),card:e,x:5,y:5,width:90,height:"auto"},"card"),this._openModal(void 0)}}>Add as one card</button>
      </div>
    </div>`}async _runDeconstruct(t){const e=Te(),i=this._config?.design,o=i?.width||e.canvas.width||1e3,s=i?.height||e.canvas.height||600;this._yamlBusy="Measuring each card…";try{const{layers:e,height:i}=await Ns(t,o,this._hass);if(!e.length)return this._yamlBusy="",void(this._note="No cards found in that YAML");const n=Math.min(1,s/Math.max(1,i)),a=(t,e)=>us(parseFloat(t)*n*100/e),r={name:"Deconstructed",id:Eo("folder"),folder:{}},l=e.map(t=>({...t,parent:r.id,x:a(String(t.x),o),y:a(String(t.y),s),width:a(String(t.width),o),height:a(String(t.height),s)}));this._setMulti([]);const c=[...this._layers,r,...l];this._setLayers(c),this._select(this._layers.length-l.length-1),this._note=`${l.length} cards, each in its own layer${n<1?` (shrunk to ${Math.round(100*n)}% to fit)`:""}`,this._openModal(void 0)}catch(t){this._note=`Couldn't take it apart: ${t.message}`}this._yamlBusy=""}async _loadMyDesigns(){const t=this._hass?.connection;try{const e=await(t?.sendMessagePromise?.({type:"frontend/get_user_data",key:"layer_card_designs"}));Array.isArray(e?.value)&&(this._myDesigns=e.value)}catch{try{this._myDesigns=JSON.parse(localStorage.getItem("layer-card-designs")??"[]")}catch{}}}_storeMyDesigns(t){this._myDesigns=t;try{localStorage.setItem("layer-card-designs",JSON.stringify(t))}catch{}const e=this._hass?.connection;e?.sendMessagePromise?.({type:"frontend/set_user_data",key:"layer_card_designs",value:t})?.catch(()=>{})}_renderSaveDesign(){const t=this._selection(),e=!t.length,i=e?this._layers.map((t,e)=>e):[...new Set(t.flatMap(t=>[t,...Mo(this._layers,t)]))].sort((t,e)=>t-e),o=fn(i.map(t=>this._layers[t]));return W`<div class="save-design">
      <div class="muted">${e?"The whole card":`${i.length} selected layer${1===i.length?"":"s"}`} will be saved to your designs, in your Home Assistant account.
        When you use it again you pick the entities for it${o.length?W` (it uses ${o.length}: ${o.slice(0,4).join(", ")}${o.length>4?"…":""})`:""}.</div>
      <label>Name <input type="text" class="dname" placeholder="e.g. Room status pills" /></label>
      <label>Description <input type="text" class="ddesc" placeholder="optional" /></label>
      <div class="actions"><button class="primary-btn" @click=${t=>{const o=t.target.closest(".save-design"),s=o.querySelector(".dname").value.trim()||"My design",n=o.querySelector(".ddesc").value.trim(),a=JSON.parse(JSON.stringify(i.map(t=>this._layers[t]))),r=new Set(a.map(t=>t.id).filter(Boolean));for(const t of a)t.parent&&!r.has(t.parent)&&delete t.parent;const l=e?{...this._config,layers:a}:{type:"custom:layer-card",design:this._config.design,layers:a},{type:c,...d}=l,h={layer_card_design:1,id:`my-${Date.now().toString(36)}`,name:s,description:n||void 0,config:d,slots:Sn(d,this._hass),assets:{}};this._storeMyDesigns([h,...this._myDesigns.filter(t=>t.name!==s)]),this._note=`Saved “${s}” to your designs`,this._openModal(void 0)}}>Save</button></div>
    </div>`}_openRepeat(){this._selected<0?this._note="Select the layer to repeat first: a slider, button or card that uses one entity.":(this._repeat={...this._repeat,ents:[]},this._openModal({kind:"repeat",index:this._selected}))}_renderRepeat(){const t=this._modal?.index??-1,e=this._layers[t];if(!e)return W`<div class="muted">Select a layer first.</div>`;const i=fn([e,...Mo(this._layers,t).map(t=>this._layers[t])]),o=i[0];if(!o)return W`<div class="muted">This layer doesn't use an entity, so there is nothing to repeat it for.</div>`;const s=o.split(".")[0],n=this._repeat,a=t=>this._repeat={...n,...t},r=Object.values(this._hass?.areas??{}),l=this._entityIds().filter(t=>t.startsWith(`${s}.`)&&t!==o);return W`<div class="swap">
      <div class="muted">Makes a copy of “${e.name??"this layer"}” for each entity you pick, pointed at it, lined up after the original. ${i.length>1?`Only ${o} changes; its other entities stay.`:""}</div>
      ${r.length?W`<label>Every ${s.replace(/_/g," ")} in a room <select @change=${t=>{const e=t.target.value;e&&a({ents:l.filter(t=>xn(t,this._hass)===e)})}}><option value="">Pick a room…</option>${r.map(t=>W`<option value=${t.area_id}>${t.name}</option>`)}</select></label>`:J}
      ${Io(this._hass,qo([s],!0),n.ents,t=>a({ents:Array.isArray(t)?t:[]}),{label:"Entities",fallback:()=>W`<div class="rep-list">${l.map(t=>W`<label class="check"><input type="checkbox" .checked=${n.ents.includes(t)}
            @change=${e=>a({ents:e.target.checked?[...n.ents,t]:n.ents.filter(e=>e!==t)})} />
            ${this._hass?.states?.[t]?.attributes?.friendly_name??t}</label>`)}</div>`})}
      <div class="grid2">
        <label>Lay them out <select @change=${t=>a({dir:t.target.value})}>
          <option value="x" ?selected=${"x"===n.dir}>In a row</option><option value="y" ?selected=${"y"===n.dir}>In a column</option><option value="grid" ?selected=${"grid"===n.dir}>In a grid</option></select></label>
        <label>Gap (px) <input type="number" min="0" .value=${String(n.gap)} @change=${t=>a({gap:Math.max(0,Number(t.target.value)||0)})} /></label>
        ${"grid"===n.dir?W`<label>Columns <input type="number" min="1" max="12" .value=${String(n.cols)} @change=${t=>a({cols:Math.max(1,Number(t.target.value)||1)})} /></label>`:J}
      </div>
      <div class="row-btns"><button class="primary-btn" ?disabled=${!n.ents.length} @click=${()=>this._runRepeat(t,o)}>Make ${n.ents.length||""} ${1===n.ents.length?"copy":"copies"}</button></div>
    </div>`}_runRepeat(t,e){const i=this._repeat,o=Te(),s=this._layers,n=o.rects[t],a=o.canvas.width||1,r=o.canvas.height||1,l=[t,...Mo(s,t)],c=[],d=new Set(s.map(t=>t.name)),h=new Set(s.flatMap(t=>t.id?[t.id]:[]));i.ents.forEach((t,o)=>{const p=o+1,u="grid"===i.dir?p%i.cols:0,g="grid"===i.dir?Math.floor(p/i.cols):0,m=n?("x"===i.dir?p:"grid"===i.dir?u:0)*(n.width+i.gap):0,f=n?("y"===i.dir?p:"grid"===i.dir?g:0)*(n.height+i.gap):0;vn(l.map(i=>bn(JSON.parse(JSON.stringify(s[i])),{[e]:t})),h).forEach((e,i)=>{if(0===i){const i=this._hass?.states?.[t]?.attributes?.friendly_name??t;let o=i;for(let t=2;d.has(o);t++)o=`${i} ${t}`;d.add(o),e.name=o,n&&!Ge(e.x)&&(e.x=Oe(n.left+m,a,e.x)),n&&!Ge(e.y)&&(e.y=Oe(n.top+f,r,e.y))}c.push(e)})});const p=Math.max(...l)+1,u=[...s.slice(0,p),...c,...s.slice(p)];this._setLayers(u),this._openModal(void 0),this._note=`Made ${i.ents.length} ${1===i.ents.length?"copy":"copies"}. Tip: line them up again with Row or Column when they're selected.`}_openSwap(){this._swapEnts={map:{},area:""},this._openModal({kind:"swap",index:-1})}_renderSwap(){const t=this._selection(),e=t.length?[...new Set(t.flatMap(t=>[t,...Mo(this._layers,t)]))]:this._layers.map((t,e)=>e),i=fn(e.map(t=>this._layers[t])),o=Object.values(this._hass?.areas??{}),s=this._swapEnts.map,n=t=>{const o=Sn({layers:e.map(t=>this._layers[t])},this._hass),s=_n(o.map(t=>({...t,id:t.id})),this._hass,t,!0);this._swapEnts={area:t,map:Object.fromEntries(i.map(t=>[t,s[t]&&s[t]!==t?s[t]:""]))}};return W`<div class="swap">
      <div class="muted">${t.length?"The selected layers":"The whole card"} use these entities. Pick a room to match them all at once, or choose each one.</div>
      ${o.length?W`<label>Match in room <select @change=${t=>n(t.target.value)}>
            <option value="">Choose a room…</option>${o.map(t=>W`<option value=${t.area_id} ?selected=${this._swapEnts.area===t.area_id}>${t.name}</option>`)}</select></label>`:J}
      <div class="swap-list">${i.map(t=>W`<div class="swap-row"><span class="ent-id" title=${t}>${String(this._hass?.states?.[t]?.attributes?.friendly_name??t)}</span><span>→</span>
        ${this._entityField("",s[t]||void 0,e=>this._swapEnts={...this._swapEnts,map:{...s,[t]:e}},[t.split(".")[0]],t)}</div>`)}</div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!Object.values(s).some(Boolean)} @click=${()=>{const t=Object.fromEntries(Object.entries(s).filter(([,t])=>t)),i=new Set(e);this._setLayers(this._layers.map((e,o)=>i.has(o)?bn(e,t):e)),this._note=`Swapped ${Object.keys(t).length} entit${1===Object.keys(t).length?"y":"ies"}`,this._openModal(void 0)}}>Swap</button>
        <button title="Duplicate the selected layers first, then swap the copy" ?disabled=${!t.length||!Object.values(s).some(Boolean)} @click=${()=>{const t=Object.fromEntries(Object.entries(s).filter(([,t])=>t)),i=this._layers.length;this._duplicateSelection();const o=new Set(this._layers.map((t,e)=>e).filter(t=>t>=e.reduce((t,e)=>Math.max(t,e),0)+1&&t<e.reduce((t,e)=>Math.max(t,e),0)+1+(this._layers.length-i)));this._setLayers(this._layers.map((e,i)=>o.has(i)?bn(e,t):e)),this._openModal(void 0)}}>Copy for that room</button>
      </div>
    </div>`}_renderViewWindow(){const t=this._viewSec,e=(e,i)=>W`<button class="vnav ${t===e?"on":""}" @click=${()=>this._viewSec=e}>${i}</button>`;let i,o="";switch(t){case"size":o="Size and devices",i=W`<div class="vsec">${this._renderCanvasSettings()}</div>
          ${this._config.design?J:W`<div class="vsec">${this._renderWidthControl()}</div>`}
          <div class="vsec"><div class="vsub">Device layouts</div>${this._renderLayouts()}</div>`;break;case"scenes":o="Scenes: Magic Move",i=this._renderScenes();break;case"background":o="Background",i=W`<div class="vsec">${this._renderCardSettings()}</div>`;break;case"movement":o="Movement",i=this._renderMovement();break;case"weight":o="Performance",i=this._renderPerf();break;case"editing":o="Editing",i=this._renderPrefsEditing();break;case"look":o="Default look for new layers",i=this._renderPrefsLook();break;default:o="Saved styles and fonts",i=this._renderPrefsStyles()}return W`<div class="vwin">
      <div class="vside">
        <div class="vgroup">View <span class="muted">this card</span></div>
        ${e("size","Size and devices")}${e("background","Background")}${e("movement","Movement")}${e("scenes","Scenes (Magic Move)")}${e("weight","Performance")}
        <div class="vgroup">Config <span class="muted">you, every card</span></div>
        ${e("editing","Editing")}${e("look","New layer look")}${e("styles","Styles and fonts")}
      </div>
      <div class="vmain"><h3>${o}</h3>${i}</div>
    </div>`}_renderMovement(){const t=this._config,e=t.design,i=t.movement??(e?.pages&&e.pages>1?"vertical":"static"),o=(t,i)=>{if(!e)return;const o=Math.max(1,e.pages??1),s=Math.max(1,e.pages_across??1);this._rescaleLayers(s/i,o/t,{...e,pages:t>1?t:void 0,pages_across:i>1?i:void 0})},s=i=>{if(!e&&"static"!==i)return this._note="Pick a canvas size first (Size and devices): scrolling and map style need a fixed size.",void(this._viewSec="size");const s=Math.max(1,e?.pages??1),n=Math.max(1,e?.pages_across??1);"static"===i?o(1,1):"vertical"===i?o(Math.max(2,s),1):"horizontal"===i?o(1,Math.max(2,n)):"map"===i&&s*n<2&&o(2,2),this._patchCard({movement:"static"===i||"vertical"===i&&!t.movement?"static"===i?void 0:"vertical":i})},n=Math.max(1,e?.pages??1),a=Math.max(1,e?.pages_across??1),r=t.map??{},l=t=>{const e={...r,...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];this._patchCard({map:Object.keys(e).length?e:void 0})},c=(t,e,i,o,s)=>W`<label>${t} <input type="number" min=${i} max=${o} .value=${String(e)} @change=${t=>s(Math.max(i,Math.min(o,Math.round(Number(t.target.value)||i))))} /></label>`;return W`<div class="vsec"><div class="vsub">How the card moves</div>
        <div class="move-opts">${[["static","▣","Static","Fits the screen, no movement"],["vertical","⇕","Vertical scroll","Pages stack downward"],["horizontal","⇔","Horizontal scroll","Pages side by side, swipe"],["map","✥","Map style","Pinch, zoom and drag anywhere"]].map(([t,e,o,n])=>W`<button class="move-opt ${i===t?"on":""}" @click=${()=>s(t)}>
          <span class="mi">${e}</span><b>${o}</b><span class="muted">${n}</span></button>`)}</div>
        ${e?J:W`<div class="muted">Scrolling and map style need a fixed canvas size: choose one under Size and devices.</div>`}
      </div>
      ${"vertical"===i&&e?W`<div class="vsec"><div class="vsub">Vertical scroll</div><div class="grid2">
            ${c("Pages down",n,2,20,t=>o(t,1))}
            <label>Settle on whole pages <select @change=${t=>this._patchCard({pages_snap:"on"===t.target.value||void 0})}>
              <option value="off" ?selected=${!t.pages_snap}>Off: scroll freely</option><option value="on" ?selected=${!!t.pages_snap}>On, like phone home screens</option></select></label>
            ${this._dotsField(t)}</div>
            <div class="muted">Each page is one screen: ${e.width} × ${e.height} px. Pinned layers stay put while it scrolls.</div></div>`:J}
      ${"horizontal"===i&&e?W`<div class="vsec"><div class="vsub">Horizontal scroll</div><div class="grid2">
            ${c("Pages across",a,2,20,t=>o(n,t))}
            ${c("Rows of pages",n,1,10,t=>o(t,a))}
            <label>Settle on whole pages <select @change=${t=>this._patchCard({pages_snap:"off"!==t.target.value&&void 0})}>
              <option value="on" ?selected=${!1!==t.pages_snap}>On, like phone home screens</option><option value="off" ?selected=${!1===t.pages_snap}>Off: scroll freely</option></select></label>
            ${this._dotsField(t)}</div>
            ${this._pageGrid(n,a)}</div>`:J}
      ${"map"===i&&e?W`<div class="vsec"><div class="vsub">Map style</div><div class="grid2">
            ${c("Screens across",a,1,20,t=>o(n,t))}
            ${c("Screens down",n,1,20,t=>o(t,a))}
            ${c("Smallest zoom (%)",r.min_zoom??100,10,100,t=>l({min_zoom:100===t?void 0:t}))}
            ${c("Biggest zoom (%)",r.max_zoom??400,100,1e3,t=>l({max_zoom:400===t?void 0:t}))}
            <label>Start at <select @change=${t=>l({start:"center"===t.target.value?"center":void 0})}>
              <option value="fit" ?selected=${"center"!==r.start}>The whole canvas</option><option value="center" ?selected=${"center"===r.start}>The middle, one screen</option></select></label>
            <label>Double-tap <select @change=${t=>l({double_tap:t.target.value})}>
              ${[["zoom","Zoom in"],["reset","Back to the start"],["none","Nothing"]].map(([t,e])=>W`<option value=${t} ?selected=${(r.double_tap??"zoom")===t}>${e}</option>`)}</select></label>
            <label>Spring back after <select @change=${t=>l({spring_back:Number(t.target.value)||void 0})}>
              ${[0,10,30,60,300].map(t=>W`<option value=${t} ?selected=${(r.spring_back??0)===t}>${t?t<60?`${t} s`:t/60+" min":"Never"}</option>`)}</select></label>
            <label>Mini map <select @change=${t=>l({minimap:t.target.value})}>
              ${[["none","None"],["bottom-right","Bottom right"],["bottom-left","Bottom left"],["top-right","Top right"],["top-left","Top left"]].map(([t,e])=>W`<option value=${t} ?selected=${(r.minimap??"none")===t}>${e}</option>`)}</select></label>
          </div>
          <div class="muted">Taps on controls still work. Pinned layers stay where they are on screen while the rest moves.</div></div>`:J}`}_dotsField(t){return W`<label>Page dots <select @change=${t=>this._patchCard({page_dots:t.target.value||void 0})}>
      ${[["","None"],["bottom","Bottom"],["top","Top"],["right","Right side"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.page_dots??"")===e}>${i}</option>`)}</select></label>`}_pageGrid(t,e){return W`<div class="page-grid" style="grid-template-columns:repeat(${e},44px)">
      ${Array.from({length:t*e},(t,e)=>W`<span class=${0===e?"first":""}>${e+1}</span>`)}</div>`}_resizeCanvas(t,e,i){const o=this._config?.design;o&&this._rescaleLayers(o.width/t,o.height/e,{...o,...i,width:t,height:e})}_rescaleLayers(t,e,i){const o=this._config,s=(t,e)=>"number"==typeof t?Math.round(t*e*100)/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(parseFloat(t)*e*100)/100+"%":t,n=o.layers.map(i=>{if(i.parent||i.folder||i.share)return i;const o={...i};return 1!==t&&void 0!==o.x&&(o.x=s(o.x,t)),1!==t&&void 0!==o.width&&(o.width=s(o.width,t)),1!==e&&void 0!==o.y&&(o.y=s(o.y,e)),1!==e&&void 0!==o.height&&"auto"!==o.height&&(o.height=s(o.height,e)),o}),a={...i};for(const t of Object.keys(a))void 0===a[t]&&delete a[t];this._commit(Fn({...o,design:a,layers:n}))}_renderPerf(){const t=zo(this._config),e=Math.min(100,t.score/120*100),i="light"===t.level?"Light":"medium"===t.level?"Medium":"Heavy";return W`<div class="vsec">
      <div class="perf-bar"><span class=${t.level} style="width:${e}%"></span></div>
      <p><b>${i}.</b> ${"light"===t.level?"A wall tablet shows this card easily.":"medium"===t.level?"Fine on most tablets. Older ones may stutter while it changes.":"Older or cheaper tablets will struggle. Start with the layers at the top of the list."}</p>
      ${t.items.length?W`<div class="perf-list">${t.items.slice(0,8).map(t=>W`<div class="perf-item">
            <button class="link" @click=${()=>{this._setMulti([]),this._select(t.index),this._openModal(void 0)}}>${t.name}</button>
            <span class="muted">${t.why.join(" · ")}</span>
            ${t.tip?W`<div class="perf-tip">${t.tip}</div>`:J}
          </div>`)}</div>`:W`<div class="muted">Nothing heavy in this card.</div>`}
      <div class="muted">Picture sizes count once the browser has loaded them.</div>
    </div>`}_renderPrefsEditing(){const t=Ss(),e=Te();return W`<div class="vsec grid2">
        <label>Grid <select @change=${t=>{const e=Number(t.target.value);this._setView({grid:e}),e&&Ms(this._hass,{grid:e})}}>${[0,5,10,20,25,50].map(t=>W`<option value=${t} ?selected=${e.grid===t}>${t?`${t} px`:"Off"}</option>`)}</select></label>
        <label class="check"><input type="checkbox" .checked=${e.rulers} @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
        <label>New positions and sizes in <select @change=${t=>Ms(this._hass,{units:"px"===t.target.value?"px":void 0})}>
          <option value="%" ?selected=${"px"!==t.units}>% (follow the card's size)</option><option value="px" ?selected=${"px"===t.units}>px (fixed)</option></select></label>
        <label class="check" title="Pictures you add lose their empty see-through edges, so the layer hugs what shows"><input type="checkbox" .checked=${!1!==t.trim_import}
          @change=${t=>{Ms(this._hass,{trim_import:!!t.target.checked&&void 0}),this.requestUpdate()}} /> Trim see-through edges on import</label>
      </div>
      <div class="muted">Layers snap to the grid while it shows; hold Ctrl to drag without snapping. These settings are saved in your Home Assistant account, so they follow you to every device.</div>`}_renderPrefsLook(){const t=Ss().look??{},e=e=>{const i={...t,...e};for(const t of Object.keys(i))void 0!==i[t]&&""!==i[t]||delete i[t];Ms(this._hass,{look:i}),this.requestUpdate()},i=Cs(),o=(t,e)=>{Ms(this._hass,{text_styles:{...Ss().text_styles??{},[t]:{...i[t],...e}}}),this.requestUpdate()};return W`<div class="vsec">
        <div class="muted">New text, controls and shapes start with these, so you don't style each one.</div>
        <div class="grid2">
          ${this._fontField("Font",t.font,t=>e({font:t}))}
          ${this._colorField("Text colour",t.text_color,t=>e({text_color:t}))}
          ${this._colorField("Accent (controls, shapes)",t.accent,t=>e({accent:t}))}
          ${this._colorField("Background of controls and cards",t.background,t=>e({background:t}))}
          <label>Corner radius <input type="number" min="0" max="100" placeholder="theme" .value=${void 0===t.radius?"":String(t.radius)}
            @change=${t=>{const i=t.target.value;e({radius:""===i?void 0:Number(i)})}} /></label>
          <label class="check"><input type="checkbox" .checked=${!!t.shadow} @change=${t=>e({shadow:t.target.checked||void 0})} /> Soft shadow</label>
        </div>
      </div>
      <div class="vsec"><div class="vsub">Text styles <span class="muted">one click on a text layer</span></div>
        <div class="ts-table">
          <span class="muted">Style</span><span class="muted">Size</span><span class="muted">Weight</span><span class="muted">Font</span>
          ${Object.entries(i).map(([e,i])=>W`<b>${e}</b>
            <input type="number" min="6" max="400" .value=${String(i.size)} @change=${t=>o(e,{size:Number(t.target.value)||i.size})} />
            <select @change=${t=>o(e,{weight:Number(t.target.value)})}>${[300,400,500,600,700,800].map(t=>W`<option value=${t} ?selected=${i.weight===t}>${t}</option>`)}</select>
            <span class="muted">${i.font??t.font??"theme"}</span>`)}
        </div>
      </div>`}_renderPrefsStyles(){const t=this._savedStyles(),e=Ss().fonts??[];return W`<div class="vsec"><div class="vsub">Saved styles</div>
        ${Object.keys(t).length?W`<div class="saved-styles">${Object.keys(t).sort().map(e=>W`<span class="chip"><span class="chip-apply">${e}</span>
              <button class="chip-x" title="Forget this style" @click=${()=>{const i={...t};delete i[e],this._saveStyles(i),this.requestUpdate()}}>✕</button></span>`)}</div>`:W`<div class="muted">None yet. Select a layer, open its Effects tab, and use Styles › Save style.</div>`}
      </div>
      <div class="vsec"><div class="vsub">Favourite fonts <span class="muted">shown first in every font list</span></div>
        <div class="saved-styles">${e.map(t=>W`<span class="chip"><span class="chip-apply" style="font-family:${t}">${t}</span>
          <button class="chip-x" @click=${()=>Ms(this._hass,{fonts:e.filter(e=>e!==t)})}>✕</button></span>`)}</div>
        ${this._fontField("Add a font",void 0,t=>t&&!e.includes(t)&&Ms(this._hass,{fonts:[...e,t]}))}
      </div>`}_renderTips(){return W`<div class="tips">
      <p><b>Move</b>: drag a layer. <b>Resize</b>: drag a corner (Shift keeps the shape, Alt resizes from the centre). <b>Rotate</b>: the round handle (Shift snaps to 15°).</p>
      <p>Hold <b>Ctrl</b> to drag without snapping. <b>Arrow keys</b> nudge 1 px, with Shift 10 px. <b>Delete</b> removes.</p>
      <p><b>Right-click</b> a layer for its menu. <b>Alt+click</b> picks the layer underneath; locked layers let clicks through.</p>
      <p><b>T</b> Free Transform (slant and perspective), <b>C</b> crop, <b>Space</b>+drag pans, <b>Ctrl</b>+wheel zooms.</p>
      <p>In the layers list: drag ⋮⋮ to reorder or drop onto a folder, double-click a name to rename it, Shift or Ctrl click to select several.</p>
      <p>Drag pictures in from anywhere (files, another app, a web page) or paste one with Ctrl+V: each becomes a picture layer.</p>
      <p><b>Touch screens (iPad)</b>: pinch to zoom, drag the empty canvas or use two fingers to pan. Hold a layer, or its row in the
        list, for its menu (rename, order, lock, Free Transform, crop). Double-tap text to type. Edit › Paste pastes a copied picture.</p>
    </div>`}_renderCardSettings(){const t=this._config,e=t.background??"default",i=t.background_video?"video":t.background_image?"picture":t.background_gradient?"gradient":"default"===e||"transparent"===e?e:"custom",o=t.background_image;return W`
      <div class="row card-settings">
        <label>Card background
          <select @change=${t=>{const e=t.target.value,i={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===e?this._patchCard({...i,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===e?this._patchCard({...i,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===e?this._patchCard({...i,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchCard({...i,background:"custom"===e?"#00000080":"default"===e?void 0:e})}}>
            ${[["default","Default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>W`<option value=${t} ?selected=${i===t}>${e}</option>`)}
          </select>
        </label>
        ${"custom"===i?W`<label>Colour <span class="pair"><input type="color" .value=${/^#[0-9a-f]{6}$/i.test(e)?e:"#000000"}
                @input=${t=>this._patchCard({background:t.target.value})} />
              <input type="text" .value=${e} @change=${t=>this._patchCard({background:t.target.value})} /></span></label>`:J}
        ${"transparent"!==i?W`<div class="card-bg-opacity">${this._range("Background opacity",Number(t.background_opacity??1),0,1,.01,"",t=>this._patchCard({background_opacity:t>=1?void 0:t}))}</div>`:J}
      </div>
      ${"video"===i&&t.background_video?W`<div class="card-bg-extra">${this._videoFields(t.background_video,t=>this._patchCard({background_video:t}),"cardbg")}</div>`:J}
      ${"gradient"===i&&t.background_gradient?W`<div class="card-bg-extra">${this._gradientEditor(t.background_gradient,t=>this._patchCard({background_gradient:t}))}
            <div class="muted">The card's gradient handles show on the canvas while no layer is selected (click the empty area around the canvas).</div></div>`:J}
      ${"picture"===i&&o?W`<div class="card-bg-extra">
            ${this._pictureField("Picture",o.url,"/local/wallpaper.jpg or https://…",t=>this._patchCard({background_image:{...o,url:t}}))}
            <div class="grid2">
              <label>Fit <select @change=${t=>this._patchCard({background_image:{...o,fit:t.target.value}})}>
                ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,e])=>W`<option value=${t} ?selected=${(o.fit??"cover")===t}>${e}</option>`)}
              </select></label>
              <label>Position <select @change=${t=>this._patchCard({background_image:{...o,position:t.target.value}})}>
                ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>W`<option value=${t} ?selected=${(o.position??"center")===t}>${t}</option>`)}
              </select></label>
            </div>
            ${this._refreshField(o,t=>this._patchCard({background_image:t}))}
          </div>`:J}
    `}_kindIcon(t){return t.folder?"📁":t.share?"▦":t.adjust?"◐":t.text?"T":t.shape?"◆":t.picture?"🖼":t.video?"🎬":t.control?"🎚":""}_rowClick(t,e){const i=this._layers[e],o=this._selected;if(t.shiftKey||t.ctrlKey||t.metaKey){const t=this._multi.length?this._multi:o>=0?[o]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];this._setMulti(i),this._select(i.includes(e)?e:i[i.length-1]??-1)}else{const o=i.folder&&!t.altKey?Mo(this._layers,e):[];this._setMulti(o.length?[e,...o]:i.group&&!t.altKey?this._layers.flatMap((t,e)=>t.group===i.group?[e]:[]):[]),this._select(e)}"picker"===this._panel&&(this._panel="settings")}_rowPress(t,e){if("touch"!==t.pointerType||t.composedPath()[0]?.closest?.("button, input"))return;const i=t.clientX,o=t.clientY,s=t.pointerId,n=()=>{clearTimeout(r),window.removeEventListener("pointermove",a,!0),window.removeEventListener("pointerup",n,!0),window.removeEventListener("pointercancel",n,!0)},a=t=>{t.pointerId===s&&Math.hypot(t.clientX-i,t.clientY-o)>10&&n()},r=window.setTimeout(()=>{if(n(),this._renaming===e)return;const t=t=>{t.stopPropagation(),t.preventDefault()};window.addEventListener("click",t,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener("click",t,{capture:!0}),900),this._multi.includes(e)||this._rowClick(new MouseEvent("click"),e),this._menu={index:e,x:i,y:o}},550);window.addEventListener("pointermove",a,!0),window.addEventListener("pointerup",n,!0),window.addEventListener("pointercancel",n,!0)}_startRename(t){this._renaming=t,this.updateComplete.then(()=>{const t=this.renderRoot.querySelector("input.rename");t?.focus(),t?.select()})}_renderRow(t,e,i){const o=this._layers[t],s=this._selected,n=!(!o.folder&&!o.share),a=i.kids.get(t)??[],r=!!o.folder?.collapsed||!!o.share&&!!o.share.collapsed;return W`<div
        class="layer-row ${t===s?"selected":""} ${this._multi.includes(t)&&t!==s?"multi":""} ${n?"container":""}"
        style="padding-left:${4+16*e+(o.clip_to_below?18:0)}px"
        @dragover=${t=>t.preventDefault()}
        @drop=${e=>{if(void 0===this._dragRow)return;e.preventDefault();const i=this._dragRow;if(this._dragRow=void 0,void 0===i||i===t)return;const s=this._layers[i],a=!n||s.share&&o.share||Mo(this._layers,i).includes(t)?o.parent:o.id;let r=Be(this._layers,i,t);const l=r.indexOf(s);r=r.map((t,e)=>e===l?Fn({...t,parent:a,group:void 0}):t),this._setMulti([]),this._setLayers(r),this._select(l)}}
        @click=${e=>{if(e.altKey&&!n)return e.preventDefault(),void this._toggleClip(t);this._rowClick(e,t)}}
        @contextmenu=${e=>{e.preventDefault(),this._multi.includes(t)||this._rowClick(new MouseEvent("click"),t),this._menu={index:t,x:e.clientX,y:e.clientY}}}
        @pointerdown=${e=>this._rowPress(e,t)}
      >
        ${n?W`<button class="twisty" title=${r?"Open":"Close"} @click=${e=>{e.stopPropagation(),o.folder?this._patchLayer(t,{folder:{...o.folder,collapsed:!r||void 0}}):this._patchLayer(t,{share:{...o.share,collapsed:!r||void 0}})}}>${r?"▸":"▾"}</button>`:J}
        <span class="grip" title="Drag to reorder, or onto a folder" draggable="true" @dragstart=${e=>{this._dragRow=t,e.dataTransfer?.setData("text/x-layer-card","row")}}>⋮⋮</span>
        ${n||o.adjust||o.text?W`<span class="kind">${this._kindIcon(o)}</span>`:this._thumb(t,o)}
        ${o.clip_to_below?W`<span class="clip-mark" title="Clipped to the layer below. Alt+click to release">↳</span>`:J}
        ${this._renaming===t?W`<input class="rename" .value=${o.name??""} @click=${t=>t.stopPropagation()}
              @keydown=${t=>{t.stopPropagation(),"Enter"===t.key?t.target.blur():"Escape"===t.key&&(this._renaming=-1)}}
              @blur=${e=>{if(this._renaming!==t)return;const i=e.target.value.trim();this._renaming=-1,i!==(o.name??"")&&this._patchLayer(t,{name:i||void 0})}} />`:J}
        <span class="name ${o.hidden?"dim":""} ${this._renaming===t?"gone":""}" @dblclick=${e=>{e.stopPropagation(),this._startRename(t)}} ${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===o.parent?"clip-base":""}"
          title=${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===o.parent?"Clipping mask: the layers above with ↳ show only inside this one":""}>${o.name??o.card?.type??o.shape?.type??(o.picture?"Picture":o.text?o.text.content.slice(0,24):o.adjust?Ii[o.adjust.type]?.label:"Layer")}</span>
        ${o.share?W`<button class="icon" title="Shared space options" @click=${e=>{e.stopPropagation(),this._select(t),this._openModal({kind:"share",index:t})}}>⚙</button>`:J}
        ${o.group?W`<span class="group-tag" title="Group">${o.group}</span>`:J}
        ${n||o.adjust?W`<span class="icon"></span>`:W`<button class="icon clip-btn ${o.clip_to_below?"on":""}" ?disabled=${!o.clip_to_below&&this._clipBase(t)<0}
              title=${o.clip_to_below?"Release clipping mask (Alt+click the row)":this._clipBase(t)>=0?`Clip to ${this._layers[this._clipBase(t)].name??"the layer below"} (Alt+click the row)`:"Nothing below to clip to"}
              @click=${e=>{e.stopPropagation(),this._toggleClip(t)}}>⬎</button>`}
        <button class="icon ${o.hidden?"off":""}" title=${o.hidden?"Show":"Hide"}
          @click=${e=>{e.stopPropagation(),this._patchLayer(t,{hidden:!o.hidden||void 0})}}>
          ${o.hidden?"◌":"◉"}
        </button>
        <button class="icon ${o.locked?"on":""}" title=${o.locked?"Unlock":"Lock"}
          @click=${e=>{e.stopPropagation(),this._patchLayer(t,{locked:!o.locked||void 0})}}>
          ${o.locked?"🔒":"🔓"}
        </button>
        ${n||o.adjust?W`<span class="icon"></span>`:W`<button class="icon ${o.lock_scale?"on":""}" title=${o.lock_scale?"Lock scale is on: resizing zooms the card. Click to turn off":"Lock scale: resizing zooms the card like a picture"}
              @click=${e=>{e.stopPropagation(),this._toggleLockScale(t)}}>
              ${o.lock_scale?"⤡":"↔"}
            </button>`}
      </div>
      ${n&&!r?[...a].reverse().map(t=>this._renderRow(t,e+1,i)):J}`}_closeInline(){this.renderRoot.querySelector(".inline-text layer-card-rte")?.flush?.(),this._inline=void 0,ze("edit-text-end"),window.removeEventListener("keydown",this._inlineKey,!0),Te().modal=!!this._modal}_addEntries(){const t=t=>()=>this._addSpecial("control",void 0,t);return[{group:"Controls",key:"control:slider",icon:"🎚",label:"Slider",tip:"Brightness, volume, position…",run:t("slider")},{group:"Controls",key:"control:knob",icon:"◔",label:"Knob",tip:"A round arc that changes a level",run:t("knob")},{group:"Controls",key:"control:toggle",icon:"⏻",label:"Toggle",tip:"On and off",run:t("toggle")},{group:"Controls",key:"control:button",icon:"🔘",label:"Button",tip:"Toggles, runs a scene or script, any action",run:t("button")},{group:"Controls",key:"control:stepper",icon:"±",label:"Stepper",tip:"− value + for thermostats and numbers",run:t("stepper")},{group:"Controls",key:"control:select",icon:"☰",label:"Choice",tip:"Modes, presets, sources",run:t("select")},{group:"Controls",key:"control:gauge",icon:"◕",label:"Gauge",tip:"Shows a value: temperature, battery, power",run:t("gauge")},{group:"Cards",key:"card",icon:"🃏",label:"Card…",tip:"Any Home Assistant card",run:()=>this._openModal({kind:"add",index:-1})},{group:"Cards",key:"design",icon:"✨",label:"Starter design…",tip:"Ready-made designs for your own entities",run:()=>this._openGallery()},{group:"Cards",key:"yaml",icon:"⧉",label:"Paste YAML…",tip:"Add a card, or take a grid or view apart into layers",run:()=>this._openModal({kind:"yaml",index:-1})},{group:"Text and pictures",key:"text",icon:"T",label:"Text",run:()=>this._addSpecial("text")},{group:"Text and pictures",key:"picture",icon:"🖼",label:"Picture",run:()=>this._addSpecial("picture")},{group:"Text and pictures",key:"lighton",icon:"💡",label:"Light-on photo",tip:"Fades in as a light turns on",run:()=>this._addSpecial("lighton")},{group:"Text and pictures",key:"video",icon:"🎬",label:"Video",tip:"File, YouTube, camera or WebRTC",run:()=>this._addSpecial("video")},...Object.keys(Ke).map(t=>({group:"Shapes",key:`shape:${t}`,icon:"◆",label:Ke[t],run:()=>this._addShape(t)})),{group:"Shapes",key:"shape:gradient",icon:"◆",label:"Gradient",run:()=>this._addShape("rectangle",!0)},...Object.entries(Ii).map(([t,e])=>({group:"Adjustments",key:`adjust:${t}`,icon:"◐",label:e.label,run:()=>this._addSpecial("adjust",t)})),{group:"Organise",key:"folder",icon:"📁",label:"Folder",run:()=>this._addSpecial("folder")}]}_addMenuItems(){const t=()=>{this._addMenu=!1,this._addFind=""},e=this._addEntries(),i=this._addFind.trim().toLowerCase(),o=i?e.filter(t=>`${t.label} ${t.tip??""} ${t.group}`.toLowerCase().includes(i)):e,s=e=>{t(),this._remember(e.key),e.run()},n=t=>W`<button title=${t.tip??""} @click=${()=>s(t)}><span class="am-ic">${t.icon}</span>${t.label}</button>`,a=i?[]:this._recent.map(t=>e.find(e=>e.key===t)).filter(t=>!!t),r=[...new Set(o.map(t=>t.group))],l=this.workspace&&this._addAt?`top:${this._addAt.top}px;right:${this._addAt.right}px`:"";return W`${this.workspace?W`<div class="am-back" @pointerdown=${t}></div>`:J}<div class="fx-menu add-menu" style=${l}>
      <input class="am-find" type="search" placeholder="Find: slider, text, blur…" .value=${this._addFind}
        @input=${t=>this._addFind=t.target.value}
        @keydown=${e=>{e.stopPropagation(),"Enter"===e.key&&o[0]&&s(o[0]),"Escape"===e.key&&(e.preventDefault(),t())}} />
      ${a.length?W`<div class="am-group">Recent</div><div class="am-row">${a.map(n)}</div>`:J}
      ${r.map(t=>W`<div class="am-group">${t}</div><div class="am-row">${o.filter(e=>e.group===t).map(n)}</div>`)}
      ${o.length?J:W`<div class="muted" style="padding:6px">Nothing called that.</div>`}
    </div>`}_addSpecial(t,e,i){this._multi.length&&this._setMulti([]);const o=this._layers;let s;if("text"===t)s={name:"Text",text:{content:"Hello",size:32,weight:500},x:10,y:10,width:40,height:15};else if("folder"===t)s={name:`Folder ${o.filter(t=>t.folder).length+1}`,id:Eo("folder"),folder:{}};else if("picture"===t)s={name:"Picture",picture:{url:"",fit:"contain"},x:30,y:25,width:40,height:50};else if("control"===t){const t=i??"slider",e=this._rankedEntities(),o=t=>e.find(e=>t.test(e)),n="gauge"===t?o(/^sensor\./)??"":"select"===t?o(/^(input_select|select)\./)??o(/^(climate|media_player)\./)??"":"stepper"===t?o(/^(climate|input_number|number|media_player)\./)??o(/^light\./)??"":"button"===t?o(/^(scene|script|light|switch)\./)??"":o(/^light\./)??o(/^(fan|cover|media_player|input_number|switch)\./)??"",a={knob:[18,"30%"],toggle:[10,"9%"],button:[16,"14%"],stepper:[24,"10%"],select:[44,"10%"],gauge:[30,"10%"],slider:[40,"8%"]};s={name:{knob:"Knob",toggle:"Toggle",button:"Button",stepper:"Stepper",select:"Choice",gauge:"Gauge",slider:"Slider"}[t],control:{type:t,entity:n},x:30,y:40,width:a[t][0],height:a[t][1]}}else s="video"===t?{name:"Video",video:{source:"url",url:"",fit:"cover"},x:25,y:20,width:50,height:50}:"lighton"===t?{name:"Light on",picture:{url:"",fit:"cover",fade_with:this._entityIds().find(t=>t.startsWith("light."))??""},x:0,y:0,width:100,height:100,interactive:!1}:{name:Ii[e].label,adjust:{type:e,amount:Ii[e].amount,..."colorize"===e?{color:"#ff9800"}:{}},x:0,y:0,width:100,height:100};if(this._insertLayer(s,"folder"===t?"settings":"shape"),"text"===t&&this.workspace){const t=this._layers.length-1;window.setTimeout(()=>Te().dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:t,selectAll:!0}})),250)}}_cardArea(){const t=new Map;for(const e of this._layers){const i=e.entity??e.control?.entity??e.card?.entity,o=i?xn(i,this._hass):void 0;o&&t.set(o,(t.get(o)??0)+1)}let e;for(const[i,o]of t)(!e||o>(t.get(e)??0))&&(e=i);return e}_rankedEntities(){const t=this._cardArea(),e=new Set(this._layers.map(t=>t.entity??t.control?.entity).filter(Boolean)),i=i=>(t&&xn(i,this._hass)===t?0:2)+(e.has(i)?1:0);return this._entityIds().map((t,e)=>[t,i(t),e]).sort((t,e)=>t[1]-e[1]||t[2]-e[2]).map(([t])=>t)}_remember(t){if("control"!==t&&"adjust"!==t){this._recent=[t,...this._recent.filter(e=>e!==t)].slice(0,4);try{localStorage.setItem("layer-card-recent",JSON.stringify(this._recent))}catch{}}}_renderLayersPanel(){const t=this._layers.length,e=this._selected,i=So(this._layers),o=e>=0||this._multi.length>0;return W`
      <div class="panel layers" style=${this.workspace?`height:${this._layersH}px`:""}>
        <div class="panel-title">
          <span>Layers</span>
          <span class="head-actions">
            <button class="add-btn" title="Add a layer" @click=${t=>{const e=t.currentTarget.getBoundingClientRect();this._addAt={top:e.bottom+4,right:window.innerWidth-e.right},this._addMenu=!this._addMenu,this._addMenu&&this.updateComplete.then(()=>this.renderRoot.querySelector(".am-find")?.focus())}}>+ Add ▾</button>
            <button class="icon-btn" ?disabled=${!o} title="Duplicate (Ctrl+D)" @click=${()=>this._duplicateSelection()}>⧉</button>
            <button class="icon-btn" ?disabled=${!o} title="Put the selected layers in a folder" @click=${()=>this._folderSelection()}>📁</button>
            <button class="icon-btn danger" ?disabled=${!o} title="Delete (Del)" @click=${()=>this._delete(e)}>🗑</button>
            ${this._popped("layers")?J:this._popBtn("layers")}
          </span>
        </div>
        ${this._addMenu?this._addMenuItems():J}
        <div class="list">
          ${[...i.top].reverse().map(t=>this._renderRow(t,0,i))}
          ${0===t?W`<div class="muted empty">No layers yet. <button class="link" @click=${()=>this._openGallery()}>✨ Start from a design</button></div>`:J}
        </div>
        ${this._note?W`<div class="muted note">${this._note}</div>`:J}
        ${this._renderArrange()}
      </div>
      ${this.workspace&&!this._popped("layers")?W`<div class="split" title="Drag to give the layers more or less room" @pointerdown=${this._dragSplit}></div>`:J}
    `}_duplicateSelection(){const t=this._selection();if(!t.length)return;const e=[...new Set(t.flatMap(t=>[t,...Mo(this._layers,t)]))].sort((t,e)=>t-e),i=new Set(e.map(t=>this._layers[t].id).filter(Boolean)),o=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),s=vn(e.map(t=>JSON.parse(JSON.stringify(this._layers[t]))),o).map((t,o)=>{const s=this._layers[e[o]];return(!s.parent||!i.has(s.parent))&&(t.name=`${t.name??"Layer"} copy`),t}),n=e[e.length-1]+1,a=[...this._layers.slice(0,n),...s,...this._layers.slice(n)];this._setLayers(a);const r=s.map((t,e)=>n+e);this._setMulti(r.length>1?r:[]),this._select(r[r.length-1])}_folderSelection(){this._multi.length>=2?this._wrap("folder"):this._selected>=0&&(this._setMulti([this._selected]),this._wrap("folder"))}_thumb(t,e){const i=Te(),o=i.rects[t],s=i.canvas.width,n=i.canvas.height;if(!o||!s||!n)return W`<span class="thumb"></span>`;const a=Math.max(14,Math.min(30,Math.round(40*n/s))),r="string"==typeof e.background&&"default"!==e.background?"transparent"===e.background||"none"===e.background?"transparent":e.background:"var(--card-background-color, #fff)",l="number"==typeof e.rotation?e.rotation:0,c="number"==typeof e.opacity?Math.max(.25,e.opacity):1,d=`left:${o.left/s*100}%;top:${o.top/n*100}%;width:${Math.max(4,o.width/s*100)}%;height:${Math.max(6,o.height/n*100)}%;background:${r};transform:rotate(${l}deg);opacity:${c}`;return W`<span class="thumb" style="width:${40}px;height:${a}px"><span class="thumb-layer" style=${d}></span></span>`}_layerTabs(){const t=this._selected,e=this._layers[t];if(!e)return[];const i=this._view(e,t);if(i.folder)return[{key:"settings",label:"Folder",body:()=>this._renderFolderSettings(t,i)}];if(i.share)return[{key:"settings",label:"Shared space",body:()=>W`<div class="section"><button class="primary-btn" @click=${()=>this._openModal({kind:"share",index:t})}>⚙ Shared space options…</button>
          <div class="muted">${(So(this._layers).kids.get(t)??[]).length} layers share this space.</div></div>
          ${this._renderSettings(t,i)}`}];const o={key:"settings",label:"Layer",body:()=>this._renderSettings(t,i)},s=i.control?{label:"Control",body:()=>this._renderControlEditor(t,i)}:i.video?{label:"Video",body:()=>W`<div class="section">${this._videoFields(i.video,e=>this._patchLayer(t,{video:e}),`v${t}`)}</div>`}:i.picture?{label:"Picture",body:()=>this._renderPictureEditor(t,i)}:i.text?{label:"Text",body:()=>this._renderTextEditor(t,i)}:i.adjust?{label:"Adjustment",body:()=>this._renderAdjustEditor(t,i)}:i.shape?{label:"Shape",body:()=>this._renderShapeEditor(t,i)}:{label:"Card",body:()=>this._renderCardTab(t,i)},n={key:"content",...s};return i.shape||!(i.picture||i.text||i.adjust||i.video||i.control)?[o,n]:[n,o]}_renderLayerPanel(){const t=this._layerTabs();if(!t.length)return this._popped("settings")?W`${J}`:this._renderCardSummary();const e=t.filter(t=>!this._popped(t.key));if(!e.length)return W`${J}`;const i=this._selected,o=this._layers[i],s="shape"===this._panel||"card"===this._panel,n=e.find(t=>"content"===t.key),a=e.find(t=>"settings"===t.key),r=!(!o?.folder&&!o?.share),l=[],c=t=>()=>{this._panel="settings",this._sub=t},d=t=>t?W` <span class="tab-badge">${t}</span>`:J;if(n&&l.push({id:"content",label:n.label,pop:"content",on:s||!a,go:()=>this._panel=o?.card&&!o.shape?"card":"shape",body:n.body}),a)if(r)l.push({id:"layer",label:a.label,pop:"settings",on:!s||!n,go:c("layer"),body:a.body});else{const t=Array.isArray(o?.effects)?o.effects.length:0,e=(o?.visibility?.length??0)+(o?.overrides?.length??0),a=["tap_action","hold_action","double_tap_action"].filter(t=>o?.[t]).length,r=[["layer","Layer"],["effects",W`Effects${d(t)}`]];o?.adjust||r.push(["actions",W`Actions${d(a)}`]),r.push(["when",W`When${d(e)}`]);for(const[t,e]of r)l.push({id:t,label:e,pop:"settings",on:!(s&&n||this._sub!==t),go:c(t),body:()=>this._renderSettings(i,this._view(o,i),t)})}const h=l.find(t=>t.on)??l[0];return W`<div class="panel settings">
      <div class="tabs">
        ${l.map(t=>W`<button class=${t===h?"active":""} @click=${t.go}>${t.label}</button>`)}
        ${this.workspace?W`<span class="tab-gap"></span>${this._popBtn(h.pop)}`:J}
      </div>
      ${this._multi.length>1?W`<div class="multi-note">Editing ${this._multi.length} layers: changes here go to all of them (names, places and entities stay their own).</div>`:J}
      <div class="tab-body" @change=${this._fanCap} @input=${this._fanCap} @value-changed=${this._fanCap} @click=${this._fanCap}
        @pointerdown=${this._fanCap} @keydown=${this._fanCap}>${h.body()}</div>
    </div>`}_renderCardSummary(){const t=this._config,e=t.design,i=t.layers.length,o=t.movement??(e?.pages&&e.pages>1?"vertical":"static");return W`<div class="panel settings card-summary">
      <div class="sum-title">Card</div>
      <div class="sum-grid">
        <span class="muted">Canvas</span><span>${e?`${e.width} × ${e.height} px`:"Fluid (fills the width)"}</span>
        <span class="muted">Layers</span><span>${i}</span>
        <span class="muted">Movement</span><span>${{static:"Static",vertical:"Vertical scroll",horizontal:"Horizontal scroll",map:"Map style"}[o]??o}</span>
        <span class="muted">Layouts</span><span>${(t.layouts??[]).length?(t.layouts??[]).map(t=>t.name).join(", "):"One for every device"}</span>
      </div>
      <div class="actions">
        <button class="primary-btn" @click=${()=>this._openView("size")}>View settings…</button>
        <button @click=${()=>this._openView("background")}>Background…</button>
      </div>
      <div class="muted small-hint">Select a layer on the canvas or in the list to change it.</div>
    </div>`}_openView(t){this._viewSec=t,this._openModal({kind:"view",index:-1})}_secBody(t,e,i){switch(t){case"position":return W`<div class="section grid2">
          ${this._lengthField(e,i,"x","X")}
          ${this._lengthField(e,i,"y","Y")}
          ${this._lengthField(e,i,"width","Width")}
          ${this._lengthField(e,i,"height","Height")}
        </div>`;case"transform":return i.folder?this._renderTransform(e,i,!0):this._renderTransform(e,i);case"motion":return this._renderMotion(e,i);case"effects":return this._renderEffects(e,i);case"visibility":return W`<details class="section" ?open=${!!i.visibility?.length||this._popped("sec:visibility")||"when"===this._sub}>
          <summary>Visibility conditions ${i.visibility?.length?W`<span class="badge">${i.visibility.length}</span>`:J}</summary>
          <div class="muted">The layer shows only when all of these pass.</div>
          ${this._conditionsEditor(i.visibility??[],t=>this._patchLayer(e,{visibility:t.length?t:void 0}))}
        </details>`;case"overrides":return W`<details class="section" ?open=${!!i.overrides?.length||this._popped("sec:overrides")||"when"===this._sub}>
          <summary>States ${i.overrides?.length?W`<span class="badge">${i.overrides.length}</span>`:J}</summary>
          <div class="muted">A state is how the layer looks while its conditions pass: door open, light on, alarm armed. Press ✎ Edit on canvas,
            then move, resize, turn, recolour or fade the layer; when the state changes on the dashboard the layer animates between them.
            For each setting the first matching state wins.</div>
          ${(i.overrides??[]).map((t,o)=>this._renderOverride(e,this._layers[e]??i,t,o))}
          <button @click=${()=>{const t=this._layers[e]??i,o=t.entity??t.card?.entity??t.control?.entity,s=(t.overrides??[]).length,n=o?[{condition:"state",entity:o,state:(a=o,{media_player:"playing",cover:"open",lock:"unlocked",person:"home",device_tracker:"home",alarm_control_panel:"armed_away",vacuum:"cleaning",climate:"heat",water_heater:"on",sun:"above_horizon",lawn_mower:"mowing",valve:"open",timer:"active",update:"on"}[a.split(".")[0]]??"on")}]:[];var a;const r=[...this._layers];r[e]={...t,overrides:[...t.overrides??[],{name:`State ${s+1}`,conditions:n,set:{}}]},this._setLayers(r),this._setRuleEdit(e,s)}}>+ Add state</button>
        </details>`}return W``}_sec(t,e,i){const o=`sec:${t}`;return this.workspace?this._popped(o)?W`<div class="sec-out">↗ ${Dn.SECTIONS[t]} is in its own window
        <button @click=${()=>this._dock(o)}>⤡ Pop in</button></div>`:W`<div class="popable">${this._popBtn(o)}${this._secBody(t,e,i)}</div>`:this._secBody(t,e,i)}_popped(t){return this.workspace&&!!this._pops[t]}_savePops(){try{localStorage.setItem("layer-card-pops",JSON.stringify(this._pops))}catch{}}_popBtn(t){return W`<button class="pop-btn" title="Pop out into its own window" @click=${()=>{const e=Object.keys(this._pops).length;this._pops={...this._pops,[t]:{x:Math.max(60,window.innerWidth-900-30*e),y:80+30*e,w:420,h:Math.min(640,window.innerHeight-140)}},this._savePops()}}>⤢</button>`}_dock(t){const e={...this._pops};delete e[t],this._pops=e,this._savePops()}_float(t,e,i){const o=this._pops[t];return W`<div class="float" data-pop=${t} style="left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;z-index:${this._popTop===t?51:50}"
      @pointerdown=${()=>this._popTop!==t&&(this._popTop=t)}
      @pointerup=${t=>{const e=t.currentTarget;e.offsetWidth===o.w&&e.offsetHeight===o.h||(o.w=e.offsetWidth,o.h=e.offsetHeight,this._savePops())}}>
      <div class="float-bar" @pointerdown=${t=>{if(t.target.closest("button"))return;t.preventDefault();const e=t.currentTarget.parentElement,i=t.clientX-o.x,s=t.clientY-o.y,n=t=>{o.x=Math.min(window.innerWidth-80,Math.max(80-o.w,t.clientX-i)),o.y=Math.min(window.innerHeight-30,Math.max(0,t.clientY-s)),e.style.left=`${o.x}px`,e.style.top=`${o.y}px`},a=()=>{window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",a),this._savePops()};window.addEventListener("pointermove",n),window.addEventListener("pointerup",a)}}>
        <span class="float-title">${e}</span>
        <button title="Put it back in the side panel" @click=${()=>this._dock(t)}>⤡ Pop in</button>
      </div>
      <div class="float-body">${i}</div>
    </div>`}_renderFloats(){if(!this.workspace)return[];const t=[];this._pops.layers&&t.push(this._float("layers","Layers",this._renderLayersPanel()));const e=this._layers[this._selected];for(const i of Object.keys(Dn.SECTIONS)){const o=`sec:${i}`;if(!this._pops[o])continue;const s=`${Dn.SECTIONS[i]}${e?.name?`: ${e.name}`:""}`;t.push(this._float(o,s,e?this._secBody(i,this._selected,this._view(e,this._selected)):W`<div class="muted">Select a layer on the canvas or in the list.</div>`))}const i=this._layerTabs();for(const e of["content","settings"]){if(!this._pops[e])continue;const o=i.find(t=>t.key===e),s=this._layers[this._selected]?.name;t.push(this._float(e,o?`${o.label}${s?`: ${s}`:""}`:"content"===e?"Layer content":"Layer settings",o?o.body():W`<div class="muted">${i.length?"This layer has nothing here.":"Select a layer on the canvas or in the list."}</div>`))}return t}async _upload(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("file",t);const o=await e.fetchWithAuth("/api/image/upload",{method:"POST",body:i});if(!o.ok)throw new Error(413===o.status?"That picture is too big":`Upload failed (${o.status})`);const{id:s}=await o.json();return`/api/image/serve/${s}/original`}_pictureField(t,e,i,o){const s=t+i;return W`<div class="pic-field" title="Drop a picture here to use it"
      @dragover=${t=>Zi(t.dataTransfer)&&(t.preventDefault(),t.stopPropagation())} @drop=${t=>{const e=eo(t.dataTransfer);e.length&&(t.preventDefault(),t.stopPropagation(),this._uploading=s,this._uploadError=void 0,this.requestUpdate(),this._resolvePicture(e[0]).then(t=>o(t.url)).catch(t=>this._uploadError={key:s,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}}>
      <label>${t} <input type="text" .value=${e} placeholder=${i}
        @change=${t=>o(t.target.value.trim())} /></label>
      <label class="upload-btn" title="Upload a picture from this device to Home Assistant">
        ${this._uploading===s?"Uploading…":"⤒ Upload"}
        <input type="file" accept="image/*" hidden @change=${t=>{const e=t.target,i=e.files?.[0];e.value="",i&&(this._uploading=s,this._uploadError=void 0,this.requestUpdate(),this._resolvePicture({kind:"file",file:i}).then(t=>o(t.url)).catch(t=>this._uploadError={key:s,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} />
      </label>
      <button class="upload-btn" title="Use a picture from an entity, like album art" @click=${()=>{this._picEntity=this._picEntity?.key===s?void 0:{key:s,entity:/\{\{\s*([\w]+\.[\w]+)/.exec(e)?.[1]??""}}}>◉ From entity</button>
    </div>${this._uploadError?.key===s?W`<div class="upload-error">${this._uploadError.text}</div>`:J}
    ${this._picEntity?.key===s?this._picEntityPicker(e,o):J}
    ${e.includes("{{")?W`<div class="muted">Now: ${ui(e,this._hass)||"(no picture right now)"}</div>`:J}`}_picEntityPicker(t,e){const i=this._picEntity,o=/\{\{\s*[\w]+\.[\w]+\.(\w+)/.exec(t)?.[1]??"",s=Wo(this._hass,i.entity);return W`<div class="pic-entity">
      ${this._entityField("Entity",i.entity,t=>{this._picEntity={...i,entity:t};const o=this._hass?.states?.[t];o&&"entity_picture"in(o.attributes??{})?e(`{{ ${t}.entity_picture }}`):this.requestUpdate()},void 0,"media_player.living_room")}
      <label>Value <select ?disabled=${!i.entity} @change=${t=>{const o=t.target.value;e(`{{ ${i.entity}${o?`.${o}`:""} }}`)}}>
        <option value="" disabled ?selected=${!t.includes("{{")}>Pick the value that holds the picture…</option>
        ${s.map(([e,i])=>W`<option value=${e} ?selected=${t.includes("{{")&&o===e&&""!==e}>${i}</option>`)}
      </select></label>
      <div class="muted">Album art is usually <b>entity_picture</b>. The picture changes when the value does.</div>
    </div>`}_renderControlEditor(t,e){const i=e.control,o=e=>{const o={...i,...e};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];this._patchLayer(t,{control:o})},s=this._hass?.states?.[i.entity],n=os(i,s,()=>{}),a=i.type,r="toggle"===a?["light","switch","fan","input_boolean","lock","automation","siren","humidifier","media_player","cover","valve","remote","climate","water_heater","vacuum"]:"slider"===a||"knob"===a||"stepper"===a?["light","fan","cover","media_player","climate","water_heater","input_number","number","humidifier","valve"]:"button"===a?["light","switch","fan","cover","media_player","input_boolean","lock","automation","script","scene","button","input_button","siren","humidifier","climate","vacuum"]:"select"===a?["input_select","select","climate","fan","media_player","light","humidifier","water_heater"]:"gauge"===a?["sensor","counter","input_number","number","light","fan","cover","media_player","climate","water_heater"]:["light","fan","cover","media_player","climate","water_heater","input_number","number","switch","input_boolean","lock","automation","script","siren","humidifier"],l=ns[a]??[],c="slider"===a||"knob"===a||"stepper"===a||"gauge"===a,d="select"===a?as(i,s,()=>{}):void 0,h=i.action,p=t=>{if(!t)return o({action:void 0});const e={...h??{},...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];o({action:e})};return W`<div class="section">
      <div class="grid2">
        <label>Kind <select @change=${t=>o({type:t.target.value,style:void 0})}>
          ${[["slider","Slider"],["knob","Knob (arc)"],["toggle","Toggle"],["button","Button"],["stepper","Stepper (− +)"],["select","Choice"],["gauge","Gauge (shows a value)"]].map(([t,e])=>W`<option value=${t} ?selected=${a===t}>${e}</option>`)}
        </select></label>
        <label>Style <select @change=${t=>{const e=t.target.value;o({style:e===l[0]?.[0]?void 0:e})}}>
          ${l.map(([t,e])=>W`<option value=${t} ?selected=${(i.style??l[0]?.[0])===t}>${e}</option>`)}
        </select></label>
      </div>
      ${this._deviceField(t)}
      ${this._entityField("button"===a?"Entity (optional with an action)":"Entity",i.entity,t=>o({entity:t}),r,"gauge"===a?"sensor.lounge_temperature":"select"===a?"input_select.mode":"light.lounge",this._deviceEntities(t))}
      <div class="muted">${{toggle:"Shows things that switch on and off.",slider:"Shows things with a level: brightness, volume, position, temperature.",knob:"Shows things with a level: brightness, volume, position, temperature.",stepper:"Shows things with a level you step up and down.",button:"Shows things you can press, switch or run.",select:"Shows things with a list of choices.",gauge:"Shows things with a reading or level."}[a]??""}</div>
      ${n&&c?W`<div class="muted">${"gauge"===a?"Shows":"Changes"} ${{light:"brightness",fan:"speed",cover:"position",media_player:"volume",climate:"target temperature",water_heater:"temperature",input_number:"the number",number:"the number",sensor:"the reading",counter:"the count"}[i.entity.split(".")[0]]??"on and off"} · now ${Math.round(10*n.value)/10}${n.unit} (${n.min} to ${n.max})</div>`:J}
      ${"select"!==a?W`${this._iconField(i.icon,t=>o({icon:t||void 0}))}
            <label class="check"><input type="checkbox" .checked=${!!i.icon_only}
              @change=${t=>o({icon_only:t.target.checked||void 0})} />
              Icon only (no words or numbers)</label>
            ${i.icon_only&&!i.icon?W`<div class="muted">Pick an icon above to show in their place.</div>`:J}`:J}
      ${"button"===a?W`<div class="grid2">
            <label>Text <input type="text" .value=${i.text??""} placeholder=${s?String(s.attributes?.friendly_name??""):"Goodnight"}
              @change=${t=>o({text:t.target.value})} /></label>
          </div>
          ${this._actionWhere("When tapped",h,t=>o({action:t}))}
          ${"layer-card"===h?.action?this._localActionEditor(h,t=>o({action:t})):Do()&&this._hass?this._haAction("When tapped",h,t=>o({action:t}),"Leave empty for the default: toggle, run the scene or script, or press."):W`<label>When tapped <select @change=${t=>{const e=t.target.value;p("default"===e?void 0:{action:e})}}>
            ${[["default","Default: toggle, run the scene or script, or press"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]].map(([t,e])=>W`<option value=${t} ?selected=${(h?.action??"default")===t}>${e}</option>`)}
          </select></label>
          ${"navigate"===h?.action?W`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${h.navigation_path??""} @change=${t=>p({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===h?.action?W`<label>Web address <input type="text" placeholder="https://…" .value=${h.url_path??""} @change=${t=>p({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===h?.action||"call-service"===h?.action?this._actionPicker(h,p,i.entity):J}`}`:J}
      ${"select"===a&&d?W`<div class="muted">Options: ${d.options.length?d.options.join(", "):"none (this kind of entity has nothing to pick)"}</div>
            <label>Only show <input type="text" .value=${(i.options??[]).join(", ")} placeholder="all of them, or a list like heat, cool, off"
              @change=${t=>{const e=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);o({options:e.length?e:void 0})}} /></label>`:J}
      ${"slider"===a||"gauge"===a&&"bar"===(i.style??"bar")?W`<label class="check"><input type="checkbox" .checked=${!!i.vertical} @change=${t=>o({vertical:t.target.checked||void 0})} /> Up and down</label>`:J}
      ${"knob"!==a||["ring","dial"].includes(i.style??"")?J:W`${this._range("Arc starts at",Number(i.start_angle??225),0,360,1,"°",t=>o({start_angle:225===t?void 0:t}))}
            ${this._range("Arc length",Number(i.sweep??270),30,360,1,"°",t=>o({sweep:270===t?void 0:t}))}`}
      ${"slider"===a||"knob"===a||"gauge"===a&&["ring","speedometer"].includes(i.style??"")?this._range("Thickness",Number(i.thickness??("knob"===a?10:"pill"===i.style?40:8)),2,60,1,"px",t=>o({thickness:t})):J}
      ${"slider"===a||"knob"===a||"gauge"===a?W`<label class="check"><input type="checkbox" .checked=${"slider"===a?!!i.label:!1!==i.label}
            @change=${t=>o({label:"slider"===a?t.target.checked||void 0:!!t.target.checked&&void 0})} /> Show the value</label>`:J}
      ${this._colorField("toggle"===a||"button"===a?"On colour":"select"===a?"Picked colour":"Fill colour",i.color,t=>o({color:t}))}
      ${this._colorField("toggle"===a||"button"===a?"Off colour":"select"===a||"stepper"===a?"Background":"Track colour",i.track,t=>o({track:t}))}
      ${"slider"===a||"knob"===a||"toggle"===a?this._colorField("knob"===a&&"dial"===i.style?"Face colour":"Handle colour",i.thumb,t=>o({thumb:t})):J}
      ${c&&s&&("gauge"===a||/^(input_number|number|climate|water_heater)\./.test(i.entity))?W`<div class="grid2">
            <label>Lowest <input type="number" .value=${void 0===i.min?"":String(i.min)} placeholder=${String(n?.min??"")}
              @change=${t=>o({min:""===t.target.value?void 0:Number(t.target.value)})} /></label>
            <label>Highest <input type="number" .value=${void 0===i.max?"":String(i.max)} placeholder=${String(n?.max??"")}
              @change=${t=>o({max:""===t.target.value?void 0:Number(t.target.value)})} /></label>
          </div>`:J}
      ${"stepper"===a?W`<label>Step <input type="number" .value=${void 0===i.step?"":String(i.step)} placeholder=${String(n?.step??1)}
            @change=${t=>o({step:""===t.target.value?void 0:Number(t.target.value)})} /></label>`:J}
      ${this._controlPictures(i,o)}
      <div class="muted">Drawn by the card, so it matches your design: give it effects, rotate it, or clip a picture to it. It works on the dashboard; while editing, dragging moves the layer.</div>
    </div>`}static controlParts(t){const e=ss[t.type]??[],i=t.style??ns[t.type]?.[0]?.[0];return e.filter(([e])=>"gauge"===t.type?"face"===e||("needle"===e?"ring"===i||"speedometer"===i:"bar"===i||"battery"===i):("select"!==t.type||"dropdown"!==i)&&("slider"===t.type&&"thumb"===e?"flat"!==i&&"pill"!==i:"knob"!==t.type||"thumb"!==e||"ring"!==i&&"segments"!==i))}_controlPictures(t,e){const i=Dn.controlParts(t);if(!i.length)return W``;const o=t.images??{},s=i.filter(([t])=>o[t]).length,n=(t,i)=>{const s={...o,[t]:i||void 0};for(const t of Object.keys(s))s[t]||delete s[t];e({images:Object.keys(s).length?s:void 0})},a=("slider"===t.type||"knob"===t.type)&&o.thumb;return W`<details class="section" ?open=${s>0}>
      <summary>Pictures ${s?W`<span class="badge">${s}</span>`:J}</summary>
      <div class="muted">Use your own pictures for the parts of this control. Drop a picture on a field below, or drag it onto the part on the canvas.
        Pictures that turn (knob, needle) should point straight up.</div>
      ${i.map(([t,e])=>W`<div class="part-pic">
        ${this._pictureField(e,o[t]??"","No picture: drawn by the card",e=>n(t,e))}
        ${o[t]?W`<button class="upload-btn" title="Go back to the drawn ${e.toLowerCase()}" @click=${()=>n(t,"")}>✕ Remove</button>`:J}
      </div>`)}
      ${a?this._range("Handle picture size",Math.round(100*(t.image_size??0)),0,100,1,"%",t=>e({image_size:t?t/100:void 0})):J}
    </details>`}async _uploadVideo(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("media_content_id","media-source://media_source/local/."),i.append("file",t);const o=await e.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body:i});if(!o.ok)throw new Error(401===o.status||403===o.status?"Only admins can upload media":413===o.status?"That video is too big":`Upload failed (${o.status})`);const{media_content_id:s}=await o.json();return s}_videoFields(t,e,i){const o=Ko(t),s=i=>{const o={...t,...i};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];e(o)},n=this._entityIds().filter(t=>t.startsWith("camera."));return W`
      <label>Video from <select @change=${t=>s({source:t.target.value,url:void 0,entity:void 0})}>
        ${[["url","A file or link (mp4, webm)"],["youtube","YouTube"],["camera","A camera in Home Assistant (RTSP too)"],["webrtc","A WebRTC / go2rtc stream"]].map(([t,e])=>W`<option value=${t} ?selected=${o===t}>${e}</option>`)}
      </select></label>
      ${"camera"===o?W`${Io(this._hass,qo(["camera"]),t.entity||void 0,t=>s({entity:"string"==typeof t?t:void 0}),{label:"Camera",fallback:()=>W`<label>Camera <select @change=${t=>s({entity:t.target.value})}>
              <option value="" ?selected=${!t.entity}>Pick a camera…</option>
              ${n.map(e=>W`<option value=${e} ?selected=${t.entity===e}>${this._hass?.states?.[e]?.attributes?.friendly_name??e}</option>`)}
            </select></label>`})}
            <div class="muted">Uses Home Assistant's own live stream for the camera. RTSP cameras work this way: add them to Home Assistant (or go2rtc) first, since browsers can't play rtsp:// links.</div>`:W`<div class="pic-field">
            <label>${"youtube"===o?"YouTube link":"webrtc"===o?"Stream name or page address":"Video address"}
              <input type="text" .value=${t.url??""} placeholder=${"youtube"===o?"https://youtu.be/…":"webrtc"===o?"driveway, or http://go2rtc:1984/stream.html?src=front":"/local/clip.mp4, https://… or {{ sensor.x.url }}"}
                @change=${t=>s({url:t.target.value.trim()})} /></label>
            ${"url"===o?W`<label class="upload-btn" title="Upload a video into Home Assistant's media (Media → My media)">
                  ${this._uploading===i?"Uploading…":"⤒ Upload"}<input type="file" accept="video/*" hidden @change=${t=>{const e=t.target,o=e.files?.[0];e.value="",o&&(this._uploading=i,this._uploadError=void 0,this.requestUpdate(),this._uploadVideo(o).then(t=>s({source:"url",url:t})).catch(t=>this._uploadError={key:i,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} /></label>`:J}
          </div>
          ${this._uploadError?.key===i?W`<div class="upload-error">${this._uploadError.text}</div>`:J}
          ${"url"===o?W`<div class="muted">Transparent webm videos keep their see-through parts. {{ }} values work, like a picture's address.</div>`:J}
          ${"webrtc"===o?W`<div class="muted">A go2rtc stream name (like driveway) plays through the WebRTC Camera card (HACS), straight into the page: the fastest way. A page address plays in a frame.</div>
                ${Go(t.url??"")?W`<label>Connect with <select @change=${t=>s({mode:t.target.value||void 0})}>
                      ${[["","Best available (WebRTC, then MSE…)"],["webrtc","WebRTC (lowest delay)"],["mse","MSE (steady, light)"],["hls","HLS (works everywhere, slower)"],["mjpeg","MJPEG (pictures)"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.mode??"")===e}>${i}</option>`)}
                    </select></label>`:J}`:J}
          ${"youtube"===o?W`<div class="muted">Plays muted unless Sound is on (browsers only autoplay muted video). YouTube plays in a frame, so effects that need the video's own pixels (green screen) don't apply.</div>`:J}`}
      <div class="grid2">
        ${"url"===o||"youtube"===o?W`<label class="check"><input type="checkbox" .checked=${!1!==t.loop} @change=${t=>s({loop:!!t.target.checked&&void 0})} /> Loop</label>`:J}
        ${"webrtc"!==o||Go(t.url??"")?W`<label class="check"><input type="checkbox" .checked=${!!t.sound} @change=${t=>s({sound:t.target.checked||void 0})} /> Sound</label>`:J}
        <label class="check"><input type="checkbox" .checked=${!!t.controls} @change=${t=>s({controls:t.target.checked||void 0})} /> Show controls</label>
        ${"camera"===o||"webrtc"===o?W`<label class="check" title="Off: the stream stops 5 seconds after the layer hides and starts again when it shows"><input type="checkbox" .checked=${!!t.keep_streaming}
              @change=${t=>s({keep_streaming:t.target.checked||void 0})} /> Keep streaming while hidden</label>`:J}
        ${"url"===o?W`<label class="check"><input type="checkbox" .checked=${"toggle"===t.tap} @change=${t=>s({tap:t.target.checked?"toggle":void 0})} /> Tap to play or pause</label>`:J}
      </div>
      <div class="grid2">
        <label>Fit <select @change=${t=>s({fit:t.target.value})}>
          ${[["cover","Fill (crop)"],["contain","Whole video"],["stretch","Stretch"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.fit??"cover")===e}>${i}</option>`)}
        </select></label>
        ${"url"===o?W`<label>Speed <select @change=${t=>s({speed:1===Number(t.target.value)?void 0:Number(t.target.value)})}>
              ${[.25,.5,.75,1,1.25,1.5,2].map(e=>W`<option value=${e} ?selected=${(t.speed??1)===e}>${e}×</option>`)}
            </select></label>`:J}
      </div>
      ${"url"===o||"youtube"===o?W`<div class="grid2">
            <label>Start at (s) <input type="number" min="0" step="0.1" .value=${t.start?String(t.start):""} placeholder="0"
              @change=${t=>s({start:Number(t.target.value)||void 0})} /></label>
            <label>Stop at (s) <input type="number" min="0" step="0.1" .value=${t.end?String(t.end):""} placeholder="the end"
              @change=${t=>s({end:Number(t.target.value)||void 0})} /></label>
          </div>`:J}
      ${"url"===o?this._pictureField("Poster (shows before it plays)",t.poster??"","optional",t=>s({poster:t||void 0})):J}
      ${"url"===o||"camera"===o?W`<div class="grid2">
            <label>Green screen <select @change=${e=>{const i=e.target.value;s({chroma:"none"===i?void 0:{...t.chroma??{},color:i}})}}>
              ${[["none","Off"],["green","Remove green"],["blue","Remove blue"],["red","Remove red"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.chroma?.color??"none")===e}>${i}</option>`)}
            </select></label>
            ${t.chroma?.color?this._range("Strength",Number(t.chroma.strength??4),1,12,.5,"",e=>s({chroma:{...t.chroma,strength:e}})):W`<span></span>`}
          </div>`:J}
      <details class="sub" ?open=${!!t.play_when?.length}>
        <summary>Play only when ${t.play_when?.length?W`<span class="badge">${t.play_when.length}</span>`:J}</summary>
        <div class="muted">For example only while the TV is on, or when motion is seen. Otherwise it pauses. Videos also pause while off screen.</div>
        ${this._conditionsEditor(t.play_when??[],t=>s({play_when:t.length?t:void 0}))}
      </details>`}_renderPictureEditor(t,e){const i=e.picture??{url:""},o=e=>this._patchLayer(t,{picture:{...i,...e}});return W`<div class="section">
      ${this._pictureField("Picture",i.url,"/local/logo.png or https://…",t=>o({url:t}))}
      ${i.url&&!i.url.includes("{{")?W`<button class="upload-btn bg-remove-btn" title="Cut the picture out of its background" @click=${()=>this._openBgRemove(t)}>✂ Remove background</button>`:J}
      <div class="muted">Transparent PNGs, SVGs and GIFs keep their see-through parts, so shadows, glows and strokes follow the picture's outline.</div>
      ${this._entityField("Fade in with",i.fade_with,t=>o({fade_with:t||void 0}),["light","switch","fan","cover","media_player","input_boolean","binary_sensor"],"always shown (or pick a light)")}
      ${i.fade_with?W`<div class="muted">Light-on photo: take one photo of the room with this light on and one with it off (same spot, same zoom). Use the off photo as the background and this one here. It fades in with the light's brightness.</div>`:J}
      <div class="grid2">
        <label>Fit <select @change=${t=>o({fit:t.target.value})}>
          ${[["contain","Whole picture"],["cover","Fill (crop)"],["stretch","Stretch"]].map(([t,e])=>W`<option value=${t} ?selected=${(i.fit??"contain")===t}>${e}</option>`)}
        </select></label>
        <label>Position <select @change=${t=>o({position:t.target.value})}>
          ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>W`<option value=${t} ?selected=${(i.position??"center")===t}>${t}</option>`)}
        </select></label>
      </div>
    </div>`}_renderCardTab(t,e){return W`<div class="section">
        <div class="card-type"><b>${e.card?.type}</b></div>
        ${Yo(e)?W`<label class="check"><input type="checkbox" .checked=${!!e.live_in_editor}
                @change=${e=>this._patchLayer(t,{live_in_editor:e.target.checked||void 0})} />
                Keep live video while editing</label>
              <div class="muted">Camera layers show a still snapshot while you edit and pause when off screen, so editing stays smooth.</div>`:J}
        <div class="row">
          <button @click=${()=>this._openModal({kind:"change",index:t})}>⇄ Change card…</button>
          <button title="Edit beside a preview at the layer's size" @click=${()=>this._openModal({kind:"card",index:t})}>✎ Big editor with preview…</button>
        </div>
        ${this._popped("content")?J:W`<div class="muted">Short on room? ⤢ pops this out into its own window.</div>`}
      </div>
      ${this._haReady?W`<div class="section card-inline">${this._renderCardEditor(t,e)}</div>
            <details class="section"><summary>Card YAML</summary>
              ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}
            </details>`:W`<div class="section">${this._renderCardEditor(t,e)}</div>`}`}_renderFolderSettings(t,e){const i=Jt;return W`<div class="section">
        <label>Folder name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        <div class="muted">Everything in the folder gets these settings. An adjustment layer in a folder only changes the folder.</div>
      </div>
      <div class="section">
        ${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>${i.map(t=>W`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}</select>
        </label>
      </div>
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${this._sec("effects",t,e)}
      <details class="section" ?open=${!!e.visibility?.length}>
        <summary>Visibility conditions ${e.visibility?.length?W`<span class="badge">${e.visibility.length}</span>`:J}</summary>
        <div class="muted">The whole folder shows only when all of these pass.</div>
        ${this._conditionsEditor(e.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
      </details>`}_renderTextEditor(t,e){const i=e.text,o=e=>{const o={...i,...e};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];this._patchLayer(t,{text:o})},s=Cs(),n=t=>{const e=t.trim();if(this._styleName=void 0,!e)return;const o={size:Number(i.size??24),weight:Number(i.weight??400),font:i.font,line_height:i.line_height,letter_spacing:i.letter_spacing};Ms(this._hass,{text_styles:{...Ss().text_styles??{},[e]:o}}),this._note=`Saved the text style “${e}”: it's on every text layer now.`,this.requestUpdate()},a=(t,e,i)=>W`<span class="seg">${e.map(([e,o,s])=>W`<button class=${t===e?"on":""} title=${s} @click=${()=>i(e)}>${o}</button>`)}</span>`;return W`<div class="section text-tab">
      <div class="style-chips">
        ${Object.entries(s).map(([t,e])=>W`<button class="chip ${(t=>Number(i.size??24)===t.size&&Number(i.weight??400)===t.weight&&(i.font??"")===(t.font??""))(e)?"on":""}" title="${e.size}px, weight ${e.weight}${e.font?`, ${e.font}`:""}"
          @click=${()=>o({size:e.size,weight:e.weight,font:e.font,line_height:e.line_height,letter_spacing:e.letter_spacing})}>${t}</button>`)}
        ${void 0===this._styleName?W`<button class="chip add" title="Save this layer's size, weight and font as a style for every text layer" @click=${()=>this._styleName=""}>＋ Save</button>`:W`<input class="chip-name" placeholder="Style name, Enter saves" .value=${this._styleName}
              @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&n(t.target.value),"Escape"===t.key&&(t.preventDefault(),this._styleName=void 0)}} @blur=${t=>n(t.target.value)} />`}
      </div>
      <layer-card-rte .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
        .baseFont=${i.font} .baseColor=${i.color}
        @content-changed=${t=>o({content:t.detail})}></layer-card-rte>
      <div class="muted">Select words to format just those. ＋ Value inserts a live value from an entity. The settings below are for the whole layer.</div>
      <div class="typo-grid">
        ${this._fontField("Font",i.font,t=>o({font:t}))}
        <label>Weight <select @change=${t=>o({weight:Number(t.target.value)})}>
          ${[[100,"Thin"],[300,"Light"],[400,"Regular"],[500,"Medium"],[600,"Semibold"],[700,"Bold"],[900,"Black"]].map(([t,e])=>W`<option value=${t} ?selected=${Number(i.weight??400)===t}>${e}</option>`)}</select></label>
        <label>Size (px) <input type="number" min="4" max="600" .value=${String(i.size??24)} @change=${t=>o({size:Math.max(4,Number(t.target.value)||24)})} /></label>
        <label>Line height <input type="number" min="0.6" max="3" step="0.05" .value=${String(i.line_height??1.2)} @change=${t=>o({line_height:Number(t.target.value)||void 0})} /></label>
        <label>Letter spacing (px) <input type="number" min="-5" max="40" step="0.5" .value=${String(i.letter_spacing??0)} @change=${t=>o({letter_spacing:Number(t.target.value)||void 0})} /></label>
        <label>Capitals <select @change=${t=>o({transform:t.target.value||void 0})}>
          ${[["","As typed"],["uppercase","UPPER"],["lowercase","lower"],["capitalize","Each Word"]].map(([t,e])=>W`<option value=${t} ?selected=${(i.transform??"")===t}>${e}</option>`)}</select></label>
      </div>
      ${this._colorField("Colour",i.color,t=>o({color:t}))}
      <div class="align-row">
        <span class="muted">Align</span>
        ${a(i.align??"left",[["left","⯇","Left"],["center","≡","Centre"],["right","⯈","Right"]],t=>{return o({align:"left"===t?void 0:t,content:(e=i.content,e&&/text-align/i.test(e)?e.replace(/\s*text-align\s*:\s*[a-z-]+\s*;?/gi,"").replace(/\sstyle=(["'])\s*\1/gi,""):e)});var e})}
        <span class="muted">In the box</span>
        ${a(i.valign??"top",[["top","⤒","Top"],["middle","↕","Middle"],["bottom","⤓","Bottom"]],s=>{if((void 0===e.height||"auto"===e.height)&&"top"!==s){const e=Te().rects[t],o=Te().canvas,n=e&&o?.height?Math.max(1.5*e.height,e.height+40):void 0;return void this._patchLayer(t,{height:n&&o?Math.round(n/o.height*1e3)/10+"%":"20%",text:{...i,valign:s}})}o({valign:"top"===s?void 0:s})})}
      </div>
      <div class="grid2">
        <label class="check" title="The text grows or shrinks (size, line and letter spacing together) to fill the box"><input type="checkbox" .checked=${!!i.fit}
          @change=${t=>o({fit:t.target.checked?"fit":void 0})} /> Fit</label>
        <label>Padding (px) <input type="number" min="0" max="200" .value=${String(i.padding??0)} @change=${t=>o({padding:Number(t.target.value)||void 0})} /></label>
      </div>
      ${i.fit?W`<div class="grid3">
            <label class="check" title="On: lines re-flow to fill the box. Off: your lines stay as typed and only scale."><input type="checkbox" .checked=${!1!==i.fit_wrap}
              @change=${t=>o({fit_wrap:!!t.target.checked&&void 0})} /> Wrap</label>
            <label>Smallest (px) <input type="number" min="1" max="600" .value=${void 0===i.fit_min?"":String(i.fit_min)} placeholder="any"
              @change=${t=>o({fit_min:Number(t.target.value)||void 0})} /></label>
            <label>Largest (px) <input type="number" min="1" max="2000" .value=${void 0===i.fit_max&&"shrink"!==i.fit?"":String(i.fit_max??i.size??24)} placeholder="any"
              @change=${t=>o({fit:"fit",fit_max:Number(t.target.value)||void 0})} /></label>
          </div>`:J}
    </div>`}_renderAdjustEditor(t,e){const i=e.adjust,o=Ii[i.type],s=e=>this._patchLayer(t,{adjust:{...i,...e}});return W`<div class="section">
      <label>Adjustment <select @change=${t=>{const e=t.target.value;s({type:e,amount:Ii[e].amount,color:"colorize"===e?i.color??"#ff9800":void 0})}}>
        ${Object.entries(Ii).map(([t,e])=>W`<option value=${t} ?selected=${i.type===t}>${e.label}</option>`)}
      </select></label>
      ${o?this._range("colorize"===i.type?"Strength":"Amount",Number(i.amount??o.amount),o.min,o.max,1,o.unit,t=>s({amount:t})):J}
      ${"colorize"===i.type?this._colorField("Colour",i.color,t=>s({color:t??"#ff9800"})):J}
      <div class="muted">Changes everything under this layer, inside its box. Put it in a folder to change only that folder.</div>
    </div>`}_lengthField(t,e,i,o){const s=e[i];if(Ge(s))return this._bindingEditor(t,i,o,s);const n=s,a="height"===i,r=Ne(n,"height"===i?"auto":"%"),l=Te(),c="x"===i||"width"===i?l.canvas.width:l.canvas.height,d=l.rects[t],h=d?"x"===i?d.left:"y"===i?d.top:"width"===i?d.width:d.height:0,p="auto"===r?"":void 0===n?"width"===i?"100":"0":String(parseFloat(String(n)));return W`<label class="len">${o}
      <span class="pair">
        <input type="number" step="0.1" .value=${p} ?disabled=${"auto"===r}
          @change=${e=>{const o=e.target.value;if(""===o)return;const s="px"===r?`${o}px`:"string"==typeof n?`${o}%`:Number(o);this._patchLayer(t,{[i]:s})}} />
        <select .value=${r} @change=${e=>{const o=e.target.value;this._patchLayer(t,{[i]:Re(n,o,c,h)})}}>
          <option value="%" ?selected=${"%"===r}>%</option>
          <option value="px" ?selected=${"px"===r}>px</option>
          ${a?W`<option value="auto" ?selected=${"auto"===r}>auto</option>`:J}
        </select>
      </span>
      ${this._linkBtn(t,i)}
    </label>`}_renderMotion(t,e){const i=e.animation;return W`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{animation:"none"===i?void 0:{type:i}})}}>
            <option value="none" ?selected=${!i}>None</option>
            ${Object.entries(Ui).map(([t,e])=>W`<option value=${t} ?selected=${i?.type===t}>${e.label}</option>`)}
          </select>
        </label>
      </div>
      <div class="muted">Smooth changes: how the layer animates when its position, size, rotation, opacity or colour change (states, entity values)</div>
      ${this._transitionFields(e.transition,e=>this._patchLayer(t,{transition:e}))}
      ${i&&Ui[i.type]?this._renderAnimTuning(t,i):J}
      ${i&&Ui[i.type]?W`<details class="sub" ?open=${!!i.when?.length}>
            <summary>Play only when ${i.when?.length?W`<span class="badge">${i.when.length}</span>`:J}</summary>
            <div class="muted">For alerts: shake on motion, ring when the doorbell is pressed, glow while the alarm is armed. Empty means always.</div>
            ${this._conditionsEditor(i.when??[],e=>this._patchLayer(t,{animation:{...i,when:e.length?e:void 0}}))}
          </details>`:J}
    </div>`}_renderAnimTuning(t,e){const i=Ui[e.type],o=i.params??{},s=i=>this._patchLayer(t,{animation:{...e,...i}}),n=t=>Number(e[t]??o[t]),a=t=>t in o,r=["x","y","scale","angle","fade","brightness","glow_size","glow_color","delay","easing","direction","repeat"].some(t=>void 0!==e[t])||void 0!==e.duration,l=Number(e.duration??i.duration);return W`
      ${this._range("Loop length (lower is faster)",l,.1,20,.1,"s",t=>s({duration:t}))}
      ${a("x")?this._range("Sideways distance",n("x"),-100,100,1,"%",t=>s({x:t})):J}
      ${a("y")?this._range("Up/down distance (minus is up)",n("y"),-100,100,1,"%",t=>s({y:t})):J}
      ${a("scale")?this._range("Size at the peak",Math.round(100*n("scale")),10,300,1,"%",t=>s({scale:t/100})):J}
      ${a("angle")?this._range("move"===e.type?"Tilt":"Swing",n("angle"),"move"===e.type?-360:0,"move"===e.type?360:90,1,"°",t=>s({angle:t})):J}
      ${a("fade")?this._range("Faintest opacity",Math.round(100*n("fade")),0,100,1,"%",t=>s({fade:t/100})):J}
      ${a("brightness")?this._range("Brightness at the peak",Math.round(100*n("brightness")),100,400,5,"%",t=>s({brightness:t/100})):J}
      ${a("glow_size")?this._range("Glow size",n("glow_size"),0,60,1,"px",t=>s({glow_size:t})):J}
      ${a("glow_color")?W`<label>Glow colour
            <input type="text" .value=${String(e.glow_color??o.glow_color)} @change=${t=>s({glow_color:t.target.value||void 0})} />
          </label>`:J}
      <div class="grid2">
        <label>Movement feel
          <select @change=${t=>{const e=t.target.value;s({easing:"auto"===e?void 0:e})}}>
            ${Object.entries(Ji).map(([t,i])=>W`<option value=${t} ?selected=${(e.easing??"auto")===t}>${i}</option>`)}
          </select>
        </label>
        <label>Direction
          <select @change=${t=>{const e=t.target.value;s({direction:"normal"===e?void 0:e})}}>
            <option value="normal" ?selected=${!e.direction||"normal"===e.direction}>Forwards</option>
            <option value="reverse" ?selected=${"reverse"===e.direction}>Backwards</option>
            <option value="alternate" ?selected=${"alternate"===e.direction}>Back and forth</option>
          </select>
        </label>
        <label>Start delay
          <span class="pair"><input type="number" min="0" step="0.1" .value=${e.delay?String(e.delay):""} placeholder="0"
            @change=${t=>{const e=Number(t.target.value);s({delay:e>0?e:void 0})}} /><span class="muted">s</span></span>
        </label>
        <label>Repeat
          <span class="pair"><input type="number" min="0" step="1" .value=${e.repeat?String(e.repeat):""} placeholder="forever"
            @change=${t=>{const e=Math.round(Number(t.target.value));s({repeat:e>0?e:void 0})}} /><span class="muted">times</span></span>
        </label>
      </div>
      ${r?W`<button @click=${()=>this._patchLayer(t,{animation:{type:e.type,...e.when?{when:e.when}:{}}})}>↺ Reset to default</button>`:J}`}_maskFields(t,e){const i=t.type,o="radial"===i||"circle"===i||"ellipse"===i||"image"===i,s=(t,e)=>null!=t&&Number.isFinite(Number(t))?Number(t):e;return W`
      ${"linear"===i?this._range("Direction",s(t.angle,180),0,360,1,"°",t=>e({angle:t})):J}
      ${"linear"===i||"radial"===i?W`${this._range("Fade starts",s(t.start,50),0,100,1,"%",t=>e({start:t}))}
            ${this._range("Fade ends",s(t.end,100),0,100,1,"%",t=>e({end:t}))}`:J}
      ${o?W`<div class="grid2">
              ${this._range("Centre across",s(t.x,50),0,100,.5,"%",t=>e({x:t}))}
              ${this._range("Centre down",s(t.y,50),0,100,.5,"%",t=>e({y:t}))}
            </div>
            ${"circle"===i?this._range("Size",s(t.width,100),1,300,1,"%",t=>e({width:t})):W`<div class="grid2">
                  ${this._range("Width",s(t.width,100),1,300,1,"%",i=>e({width:i,height:t.height??s(t.width,100)}))}
                  ${this._range("Height",s(t.height,s(t.width,100)),1,300,1,"%",t=>e({height:t}))}
                </div>`}`:J}
      ${"circle"===i||"ellipse"===i?this._range("Soft edge",s(t.feather,0),0,200,1,"px",t=>e({feather:t||void 0})):J}
      ${this._range("Density",s(t.density,100),0,100,1,"%",t=>e({density:t>=100?void 0:t}))}
      ${"image"===i?W`${this._pictureField("Mask picture",t.url??"","/local/mask.png",t=>e({url:t||void 0}))}
            <label>Fit <select @change=${t=>{const i=t.target.value;e({fit:"stretch"===i?void 0:i})}}>
              ${[["stretch","Stretch to the layer"],["contain","Whole picture"],["cover","Fill (crop)"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.fit??"stretch")===e}>${i}</option>`)}
            </select></label>`:W`<label class="check"><input type="checkbox" .checked=${!!t.invert} @change=${t=>e({invert:t.target.checked||void 0})} /> Invert</label>`}
      <div class="row">
        <span class="muted">${o?"Drag the pink diamond on the canvas to move it, and the round handles to resize.":"linear"===i?"On the canvas, drag the squares along the line and the round knob to turn it.":""} Density below 100% lets the hidden part show through faintly.</span>
        <button @click=${()=>e({x:void 0,y:void 0,width:void 0,height:void 0,feather:void 0,density:void 0})}>↺ Reset</button>
      </div>`}_renderShape(t,e){const i=e.mask,o=e=>this._patchLayer(t,{mask:void 0===e?void 0:{...i??{type:"linear"},...e}});return W`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${void 0===e.radius?"":String(parseFloat(String(e.radius)))} placeholder="card default"
            @change=${e=>{const i=e.target.value;this._patchLayer(t,{radius:""===i?void 0:Number(i)})}} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>
            ${["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"].map(t=>W`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${e=>{const s=e.target.value;"none"===s?o(void 0):this._patchLayer(t,{mask:{...i??{},type:s}})}}>
          ${[["none","None"],["linear","Fade in a direction"],["radial","Fade from the centre"],["circle","Circle"],["ellipse","Ellipse"],["image","Picture (uses its transparency)"]].map(([t,e])=>W`<option value=${t} ?selected=${(i?.type??"none")===t}>${e}</option>`)}
        </select>
      </label>
      ${i?this._maskFields(i,o):J}
    </div>`}_linkBtn(t,e){return W`<button class="link-btn" title="Follow an entity" @click=${i=>{i.preventDefault(),this._patchLayer(t,{[e]:this._defaultBinding(e)})}}>🔗</button>`}_defaultBinding(t){const e=Object.keys(this._hass?.states??{}),i=e.find(t=>t.startsWith("sensor."))??e[0]??"";if("color"===t||"background"===t){const o=e.find(t=>t.startsWith("light.")||t.startsWith("switch."))??i;return{entity:o,map:{on:"#ffc107",off:"color"===t?"#9e9e9e":"rgba(0,0,0,0.3)"}}}return"rotation"===t?{entity:i,min:0,max:100,from:0,to:360}:"opacity"===t?{entity:i,min:0,max:100,from:.2,to:1}:{entity:i,min:0,max:100,from:0,to:100}}_bindingEditor(t,e,i,o){const s=i=>{const s={...o,...i};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];this._patchLayer(t,{[e]:s})},n=o.map?"map":void 0!==o.min&&void 0!==o.max?"range":"raw",a=t=>""===t?void 0:Number(t),r="x"===e||"y"===e||"width"===e||"height"===e,l=this._entityValue(o);return W`<div class="binding">
      <div class="binding-head">
        <b>${i}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${()=>this._patchLayer(t,{[e]:void 0})}>Unlink</button>
      </div>
      ${this._deviceField(`bind:${t}:${e}`)}
      ${this._entityField("Entity",o.entity,t=>s({entity:t}),void 0,"",this._deviceEntities(`bind:${t}:${e}`))}
      ${Io(this._hass,{attribute:{entity_id:o.entity}},o.attribute||void 0,t=>s({attribute:"string"==typeof t&&t||void 0}),{label:"Attribute (optional, empty uses the state)",fallback:()=>W`<label>Attribute (optional) <input type="text" .value=${o.attribute??""} placeholder="state"
        @change=${t=>s({attribute:t.target.value.trim()||void 0})} /></label>`})}
      ${void 0!==l?W`<div class="muted">Now: ${l}</div>`:J}
      <label>How
        <select .value=${n} @change=${t=>{const i=t.target.value,o=this._defaultBinding(e);s("range"===i?{map:void 0,min:o.min??0,max:o.max??100,from:o.from??0,to:o.to??100}:"map"===i?{min:void 0,max:void 0,from:void 0,to:void 0,map:o.map??{on:100,off:0}}:{min:void 0,max:void 0,from:void 0,to:void 0,map:void 0})}}>
          <option value="range" ?selected=${"range"===n}>Map a number range</option>
          <option value="map" ?selected=${"map"===n}>Match states</option>
          <option value="raw" ?selected=${"raw"===n}>Use the value as is</option>
        </select>
      </label>
      ${"range"===n?W`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(o.min??"")} @change=${t=>s({min:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(o.max??"")} @change=${t=>s({max:a(t.target.value)})} /></label>
            <label>${i} from <input type="number" step="any" .value=${String(o.from??"")} @change=${t=>s({from:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(o.to??"")} @change=${t=>s({to:a(t.target.value)})} /></label>
          </div>`:J}
      ${"map"===n?W`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(o.map??{}).map(([t,e])=>`${t}: ${e}`).join("\n")}
              @change=${t=>{const e={};for(const i of t.target.value.split("\n")){const t=i.indexOf(":");if(t<1)continue;const o=i.slice(0,t).trim(),s=i.slice(t+1).trim();e[o]=""!==s&&isFinite(Number(s))&&!r?Number(s):s}s({map:e})}}></textarea></label>`:J}
      ${r&&"map"!==n?W`<label>Unit <select @change=${t=>s({unit:"px"===t.target.value?"px":void 0})}>
            <option value="%" ?selected=${"px"!==o.unit}>%</option><option value="px" ?selected=${"px"===o.unit}>px</option>
          </select></label>`:J}
      <label>While unavailable <input type="text" .value=${String(o.default??"")} placeholder="leave the setting off"
        @change=${t=>{const e=t.target.value.trim();s({default:""===e?void 0:isFinite(Number(e))?Number(e):e})}} /></label>
    </div>`}_entityValue(t){const e=this._hass?.states?.[t.entity];if(!e)return;const i=t.attribute?e.attributes?.[t.attribute]:e.state;return void 0===i?void 0:String(i)}_setEffects(t,e){this._patchLayer(t,{effects:e,shadow:void 0,blur:void 0,backdrop_blur:void 0,tint:void 0})}_renderEffects(t,e){const i=pe(e),o=e=>this._setEffects(t,e),s=(t,e)=>o(i.map((i,o)=>{if(o!==t)return i;let s=jt(i);if("bevel_emboss"===s.type&&!s.style&&e.style){const t=Bt("bevel_emboss");s={...t,size:s.size??t.size,highlight:s.highlight??t.highlight,highlight_opacity:s.opacity??t.highlight_opacity,global_light:!1,angle:(360-Number(s.angle??225))%360,altitude:s.altitude??t.altitude,enabled:s.enabled}}const n={...s,...e};for(const t of Object.keys(n))void 0===n[t]&&delete n[t];return n})),n={..._t,...this._config?.light??{}},a=Object.keys(Ot);return W`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${()=>this._fxMenu=!this._fxMenu}>+ Add effect</button>
      </div>
      ${this._fxMenu?W`<div class="fx-menu">
            ${a.map(e=>W`<button @click=${()=>{this._fxMenu=!1,this._fxOpen=`${t}:${i.length}`,o([...i,{...Bt(e),...Ss().fx_defaults?.[e]??{},type:e}])}}>${Ot[e].label}</button>`)}
          </div>`:J}
      ${0===i.length?W`<div class="muted">No effects yet.</div>`:J}
      ${i.map((a,r)=>{const l=Ot[a.type],c=this._fxOpen===`${t}:${r}`;return W`<div
          class="fx ${!1===a.enabled?"off":""}"
          @dragover=${t=>t.preventDefault()}
          @drop=${t=>{t.preventDefault(),t.stopPropagation(),void 0!==this._dragFx&&this._dragFx!==r&&o(Be(i,this._dragFx,r)),this._dragFx=void 0}}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${t=>{t.stopPropagation(),this._dragFx=r,t.dataTransfer?.setData("text/x-layer-card","effect")}}>⋮⋮</span>
            <button class="icon" title=${!1===a.enabled?"Show effect":"Hide effect"}
              @click=${()=>s(r,{enabled:!1===a.enabled&&void 0})}>${!1===a.enabled?"◌":"◉"}</button>
            <span class="name fx-name" @click=${()=>this._fxOpen=c?void 0:`${t}:${r}`}>${c?"▾":"▸"} ${l?.label??a.type}</span>
            <button class="icon" title="Move up" ?disabled=${0===r} @click=${()=>o(Be(i,r,r-1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${r===i.length-1} @click=${()=>o(Be(i,r,r+1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${()=>o(i.filter((t,e)=>e!==r))}>✕</button>
          </div>
          ${c&&l?W`<div class="fx-params">${"gradient_overlay"===a.type?this._gradientEditor(Ft(a),t=>s(r,{gradient:t})):J}
                ${"dominant_color"===a.type?W`<div class="muted">Fills the layer with the strongest colour of the picture it shows (album art, a picture, a camera still), like a music player tinted by the album cover. It follows the picture as it changes.</div>`:J}
                ${(()=>{const t=jt(a),e=!!a.global_light&&Rt.has(a.type);return l.params.filter(e=>!e.show||e.show(t)).map(i=>{if(i.light&&e){const t="altitude"===i.key?n.altitude:n.angle;return this._range(`${i.label} (global)`,t,i.min??0,i.max??360,1,"°",t=>this._patchCard({light:{...n,["altitude"===i.key?"altitude":"angle"]:t}}))}return this._fxParam(t,i,t=>s(r,{[i.key]:t}))})})()}
                ${Rt.has(a.type)?W`<label class="check" title="One light for the whole card: every effect with this ticked turns together"><input type="checkbox" .checked=${!!a.global_light}
                      @change=${t=>{const e=t.target.checked;s(r,e?{global_light:!0}:{global_light:void 0,angle:n.angle,..."bevel_emboss"===a.type?{altitude:n.altitude}:{}})}} /> Use global light</label>`:J}
                ${qt.has(a.type)||Wt.has(a.type)&&(e.shape||e.text||e.picture||e.control)?W`<label>Blend mode <select @change=${t=>{const e=t.target.value;s(r,{blend:"normal"===e?void 0:e})}}>${Jt.map(t=>W`<option value=${t} ?selected=${(a.blend??("satin"===a.type?"multiply":"normal"))===t}>${t.replace("-"," ")}</option>`)}</select></label>`:J}
                <div class="fx-defaults">
                  <button title="New ${l.label.toLowerCase()} effects start like this one" @click=${()=>{const{type:t,enabled:e,...i}=jt(a);Ms(this._hass,{fx_defaults:{...Ss().fx_defaults??{},[a.type]:i}}),this._note=`New ${l.label.toLowerCase()} effects will start like this one`}}>Make default</button>
                  <button title="Back to your default (or the built-in one)" @click=${()=>o(i.map((t,e)=>e===r?{...Bt(a.type),...Ss().fx_defaults?.[a.type]??{},type:a.type,enabled:a.enabled}:t))}>Reset to default</button>
                </div></div>`:J}
        </div>`})}
    </div>`}_fxParam(t,e,i){const o=Dt(t,e.key);if("color"===e.kind)return this._colorField(e.label,String(o),t=>i(t??e.default));if("select"===e.kind||"blend"===e.kind){const t="blend"===e.kind?Jt.map(t=>[t,t.replace("-"," ")]):e.options??[];return W`<label>${e.label} <select @change=${t=>i(t.target.value)}>
        ${t.map(([t,e])=>W`<option value=${t} ?selected=${String(o)===t}>${e}</option>`)}</select></label>`}if("bool"===e.kind)return W`<label class="check"><input type="checkbox" .checked=${It(t,e.key)} @change=${t=>i(t.target.checked)} /> ${e.label}</label>`;if("contour"===e.kind){const t=String(o),s=(xt[t]??xt.linear)[1],n=s.map((t,e)=>`${e?"L":"M"}${e/(s.length-1)*28+1},${29-28*t}`).join("");return W`<label>${e.label} <span class="pair contour-pick">
        <svg viewBox="0 0 30 30" class="contour-ic"><rect x="0.5" y="0.5" width="29" height="29" fill="none" stroke="currentColor" stroke-opacity="0.3" /><path d=${n} fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
        <select @change=${t=>i(t.target.value)}>
          ${Object.entries(xt).map(([e,[i]])=>W`<option value=${e} ?selected=${t===e}>${i}</option>`)}</select></span></label>`}if("url"===e.kind)return this._pictureField(e.label,String(t[e.key]??""),"Drop or upload a picture",t=>i(t||void 0));if("gradient"===e.kind){const e=t.gradient??{type:"linear",angle:90,colors:["#fffbbe","#ffb000"]};return this._gradientEditor(e,t=>i(t),!1)}const s="px"===e.kind?"px":"percent"===e.kind?"%":"angle"===e.kind?"°":"";return this._range(e.label,Number(o),e.min??0,e.max??100,e.step??1,s,t=>i(t))}_colorField(t,e,i){const o=e&&/^#[0-9a-f]{6}$/i.test(e)?e:"#000000",s=window.EyeDropper;return W`<label>${t}
      <span class="pair">
        <input type="color" .value=${o} @input=${t=>i(t.target.value)} />
        ${s?W`<button title="Pick a colour from the screen" @click=${async t=>{t.preventDefault();try{const t=await(new s).open();i(t.sRGBHex)}catch{}}}>Dropper</button>`:J}
        <input type="text" placeholder="none" .value=${e??""}
          @change=${t=>i(t.target.value||void 0)} />
        <button ?disabled=${!e} @click=${t=>{t.preventDefault(),i(void 0)}}>Clear</button>
      </span>
    </label>`}_range(t,e,i,o,s,n,a){return W`<label class="range">${t}
      <span class="pair">
        <input type="range" min=${i} max=${o} step=${s} .value=${String(e)}
          @input=${t=>a(Number(t.target.value))} />
        <input type="number" class="small" min=${i} max=${o} step=${s} .value=${String(e)}
          @change=${t=>a(Number(t.target.value))} />
        <span class="muted">${n}</span>
      </span>
    </label>`}_renderSettings(t,e,i="all"){if("effects"===i)return W`${this._sec("effects",t,e)}${this._renderStyles(t,e)}`;if("actions"===i)return e.adjust?W``:this._renderActions(t,e,!0);if("when"===i)return W`${this._sec("visibility",t,e)}${this._sec("overrides",t,e)}`;const o="string"==typeof e.background?e.background:"default",s=e.background_video?"video":e.background_image?"picture":e.background_gradient?"gradient":"default"===o||"transparent"===o?o:"custom";return W`
      <div class="section">
        <label>Name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        ${this._parentSelect(t,e)}
        ${this._clipField(t,e)}
        ${e.group?W`<label>Group <input type="text" .value=${e.group} @change=${t=>{const i=t.target.value.trim(),o=e.group;this._setLayers(this._layers.map(t=>t.group===o?Fn({...t,group:i||void 0}):t))}} /></label>`:J}
      </div>
      ${Te().scene?W`<div class="layout-note">Editing the <b>${this._config?.scenes?.find(t=>t.id===Te().scene)?.name??Te().scene}</b> scene: position, size, rotation, opacity, colour and hiding apply to it only.
            <button class="link" @click=${()=>this._setScene("")}>Back to base</button></div>`:J}
      ${void 0!==this._ruleOf(t)?W`<div class="layout-note state-note">Editing the <b>${this._layers[t]?.overrides?.[this._ruleOf(t)]?.name||`State ${this._ruleOf(t)+1}`}</b> state:
            move, resize, turn, recolour or fade the layer and it goes into this state; the layer animates between them on the dashboard.
            <button class="link" @click=${()=>this._setRuleEdit(t,void 0)}>Done</button></div>`:J}
      ${Te().layout?W`<div class="layout-note">Editing the <b>${this._config?.layouts?.find(t=>t.id===Te().layout)?.name??Te().layout}</b> layout: position, size, rotation and hiding apply to it only.</div>`:J}
      ${this._sec("position",t,e)}
      <div class="section">
        ${Ge(e.rotation)?this._bindingEditor(t,"rotation","Rotation",e.rotation):W`<div class="with-link">${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}${this._linkBtn(t,"rotation")}</div>`}
        ${this._originField(t,e)}
        ${Ge(e.opacity)?this._bindingEditor(t,"opacity","Opacity",e.opacity):W`<div class="with-link">${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}${this._linkBtn(t,"opacity")}</div>`}
      </div>
      <div class="section">
        ${Ge(e.background)?this._bindingEditor(t,"background","Background",e.background):W`
        <div class="with-link"><div><label>Background
          <select @change=${e=>{const i=e.target.value,o={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===i?this._patchLayer(t,{...o,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===i?this._patchLayer(t,{...o,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===i?this._patchLayer(t,{...o,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchLayer(t,{...o,background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            ${[["default","Card default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>W`<option value=${t} ?selected=${s===t}>${e}</option>`)}
          </select>
        </label>
        ${"video"===s&&e.background_video?this._videoFields(e.background_video,e=>this._patchLayer(t,{background_video:e}),`bg${t}`):J}
        ${"gradient"===s&&e.background_gradient?this._gradientEditor(e.background_gradient,e=>this._patchLayer(t,{background_gradient:e})):J}
        ${"picture"===s&&e.background_image?W`${this._pictureField("Picture",e.background_image.url,"/local/photo.jpg or https://…",i=>this._patchLayer(t,{background_image:{...e.background_image,url:i}}))}
              <div class="grid2">
                <label>Fit <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,fit:i.target.value}})}>
                  ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.background_image.fit??"cover")===t}>${i}</option>`)}
                </select></label>
                <label>Position <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,position:i.target.value}})}>
                  ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>W`<option value=${t} ?selected=${(e.background_image.position??"center")===t}>${t}</option>`)}
                </select></label>
              </div>
              ${this._refreshField(e.background_image,e=>this._patchLayer(t,{background_image:e}))}`:J}
        ${"transparent"!==s?this._range("Background opacity",Number(e.background_opacity??1),0,1,.01,"",e=>this._patchLayer(t,{background_opacity:e>=1?void 0:e})):J}
        ${"custom"===s?W`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(o)?o:"#000000"}
                @input=${e=>this._patchLayer(t,{background:e.target.value})} />
              <input type="text" .value=${o} @change=${e=>this._patchLayer(t,{background:e.target.value})} />
            </span></label>`:J}</div>
        ${this._linkBtn(t,"background")}</div>`}
      </div>
      ${e.shape||e.picture||e.video||e.control||e.adjust?J:W`<div class="section">
        ${Ge(e.color)?this._bindingEditor(t,"color","Text and icon colour",e.color):W`<div class="with-link">${this._colorField("Text and icon colour",e.color,e=>this._patchLayer(t,{color:e}))}${this._linkBtn(t,"color")}</div>`}
        <div class="grid2">
          <label>Automatic text colour
            <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{auto_color:"auto"===i||("difference"===i?"difference":void 0)})}}>
              <option value="off" ?selected=${!e.auto_color}>Off</option>
              <option value="auto" ?selected=${!0===e.auto_color}>Light or dark from what's behind</option>
              <option value="difference" ?selected=${"difference"===e.auto_color}>Invert against what's behind</option>
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${!!e.text_shadow}
            @change=${e=>this._patchLayer(t,{text_shadow:e.target.checked||void 0})} /> Readability shadow</label>
        </div>
        ${!0===e.auto_color?W`<div class="muted">Uses the colours, gradients and pictures of the layers under this one (pictures only when their server allows it).</div>`:J}
        ${"difference"===e.auto_color?W`<div class="muted">Makes the whole layer invert against the layers under it. Best for text layers.</div>`:J}
      </div>`}
      ${e.card||e.control?W`<div class="section grid2">
            ${this._fontField("Font",e.font,e=>this._patchLayer(t,{font:e}))}
            ${e.card?W`<label>Text size <select @change=${e=>{const i=Number(e.target.value);this._patchLayer(t,{font_scale:1===i?void 0:i})}}>
                  ${[.75,.85,1,1.15,1.3,1.5,2].map(t=>W`<option value=${t} ?selected=${(e.font_scale??1)===t}>${Math.round(100*t)}%</option>`)}</select></label>`:J}
          </div>`:J}
      ${this._entityList()}
      ${this._renderShape(t,e)}
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${(t=>"all"===i||i===t)("effects")&&"all"===i?W`${this._sec("effects",t,e)}${this._renderStyles(t,e)}`:J}
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!1!==e.interactive}
          @change=${e=>this._patchLayer(t,{interactive:!!e.target.checked&&void 0})} />
          Taps reach this layer (untick to let taps pass through)</label>
        ${e.folder?J:W`<label class="check" title="On a scrolling page (＋ Add page under the canvas), this layer stays put on screen while the rest scrolls"><input type="checkbox" .checked=${!!e.pinned}
              @change=${e=>this._patchLayer(t,{pinned:e.target.checked||void 0})} />
              📌 Pin to screen (stays put while the page scrolls)</label>`}
        ${e.card?W`<label>When the card is bigger than the layer
              <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{overflow:"visible"===i?void 0:i})}}>
                ${[["visible","Let it spill out"],["scroll","Scroll inside the layer"],["clip","Cut it off"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.overflow??"visible")===t}>${i}</option>`)}
              </select></label>`:J}
      </div>
      ${e.adjust||"all"!==i?J:this._renderActions(t,e)}
      ${"all"===i?W`${this._sec("visibility",t,e)}${this._sec("overrides",t,e)}`:J}
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${e.css??""}
          @change=${e=>this._patchLayer(t,{css:e.target.value||void 0})} /></label>
      </details>
    `}_clipBase(t){const e=this._layers[t];if(!e||e.folder||e.share||e.adjust)return-1;for(let i=t-1;i>=0;i--){const t=this._layers[i];if(t?.parent===e.parent&&!t.clip_to_below)return t.folder||t.share||t.adjust?-1:i}return-1}_toggleClip(t){const e=this._layers[t];e&&(e.clip_to_below?this._patchLayer(t,{clip_to_below:void 0}):this._clipBase(t)>=0&&this._patchLayer(t,{clip_to_below:!0}))}_clipField(t,e){const i=this._clipBase(t),o=this._layers[i];if(!o&&!e.clip_to_below)return W``;const s=!(!o||!(o.shape||o.text||o.picture));return W`<label class="check" title="Like Photoshop's clipping mask: a picture, video or gradient only inside a shape, text or picture">
        <input type="checkbox" .checked=${!!e.clip_to_below} @change=${e=>this._patchLayer(t,{clip_to_below:e.target.checked||void 0})} />
        Clip to the layer below${o?W` (<b>${o.name??"layer"}</b>)`:J}</label>
      ${e.clip_to_below&&!s?W`<div class="muted">Clipping works when the layer below is a shape, text or picture.</div>`:J}`}_parentSelect(t,e){const i=this._layers,o=new Set(Mo(i,t)),s=i.map((t,e)=>({x:t,j:e})).filter(({x:i,j:s})=>s!==t&&i.id&&(i.folder||i.share&&!e.share)&&!o.has(s));return s.length||e.parent?W`<label>In folder or shared space
      <select @change=${e=>this._setParent(t,e.target.value)}>
        <option value="" ?selected=${!e.parent}>None (top level)</option>
        ${s.map(({x:t})=>W`<option value=${t.id} ?selected=${e.parent===t.id}>${t.folder?"📁":"▦"} ${t.name??t.id}</option>`)}
      </select>
    </label>`:W``}_refreshField(t,e){return W`<label>Load a new picture every
      <span class="pair"><input type="number" min="0" step="1" class="small" placeholder="off" .value=${t.refresh?String(t.refresh):""}
        @change=${i=>{const o=Number(i.target.value);e({...t,refresh:o>0?o:void 0})}} /><span class="muted">minutes (for changing or random pictures; fades to the new one)</span></span>
    </label>`}async _cropToContent(t){const e=this._layers[t],i=Te().rects[t],o=e?.picture?.url?ui(e.picture.url,this._hass):"";if(e&&o){if(i?.width&&i.height)try{const s=await async function(t,e=1024){const i=new Image;i.crossOrigin="anonymous",i.decoding="async",await new Promise((e,o)=>{i.onload=()=>e(),i.onerror=()=>o(new Error("The picture couldn't be loaded")),i.src=t});const o=i.naturalWidth||i.width,s=i.naturalHeight||i.height;if(!o||!s)return null;const n=Math.min(1,e/Math.max(o,s)),a=Math.max(1,Math.round(o*n)),r=Math.max(1,Math.round(s*n)),l=document.createElement("canvas");l.width=a,l.height=r;const c=l.getContext("2d",{willReadFrequently:!0});if(!c)return null;let d;c.drawImage(i,0,0,a,r);try{d=c.getImageData(0,0,a,r).data}catch{throw new Error("This picture is on another site that doesn't let pages read it; upload it to Home Assistant first")}const h=Yi(d,a,r);return h?{iw:o,ih:s,x0:h.x0/n,y0:h.y0/n,x1:Math.min(o,h.x1/n),y1:Math.min(s,h.y1/n)}:null}(o);if(!s)return void(this._note="The picture is see-through all over: nothing to crop to");const n=this._view(e,t),a=qs(n,i),r=function(t,e,i,o="contain",s){let n,a;if("stretch"===o)n=e/t.iw,a=i/t.ih;else{const s="cover"===o?Math.max(e/t.iw,i/t.ih):Math.min(e/t.iw,i/t.ih);n=s,a=s}const r=Oi(s),l=(e-t.iw*n)*(r.x/100),c=(i-t.ih*a)*(r.y/100),d=(t,e)=>Math.round(10*Math.max(0,Math.min(99,t/(e||1)*100)))/10,h={left:d(l+t.x0*n,e),top:d(c+t.y0*a,i),right:d(e-(l+t.x1*n),e),bottom:d(i-(c+t.y1*a),i)};for(const t of Object.keys(h))h[t]||delete h[t];return h}(s,a.width,a.height,e.picture.fit,e.picture.position),l=Object.keys(r).length?r:void 0,c=Te().canvas;if("crop"===Te().mode||!js(n)||Te().scene||Te().layout)this._patchLayer(t,{crop:l});else{const e=n.bleed?Ws(n,i,c.width,c.height)??{}:{},o={...n,...e,crop:l,bleed:void 0};this._patchLayer(t,Is(o,a,c.width,c.height)??{...e,crop:void 0,bleed:void 0})}this._note=Object.keys(r).length?"Cropped to the picture's visible part":"No see-through edges to crop"}catch(t){this._note=t.message}}else this._note="Crop to content works on picture layers"}_renderTransform(t,e,i=!1){const o=e.crop??{},s=!!e.warp?.some(t=>Number(t)),n=(e,i)=>{const s={...o,[e]:i||void 0};for(const t of Object.keys(s))s[t]||delete s[t];this._patchLayer(t,{crop:Object.keys(s).length?s:void 0})},a=t=>{const e=Te();e.mode=e.mode===t?"move":t,ze("state"),this.requestUpdate()};return i?W`<details class="section" ?open=${!!(e.rotation||e.skew_x||e.skew_y||s)}>
        <summary>Transform</summary>
        <div class="muted">Turns, slants and adds perspective to everything in the folder as one, around the area its layers fill.</div>
        <div class="row">
          <button class=${"transform"===Te().mode?"active-btn":""} @click=${()=>a("transform")}>⬚ Free Transform on canvas (T)</button>
        </div>
        ${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}
        ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
        ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
        <div class="row">
          <span class="muted">Perspective: ${s?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
          ${s?W`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
        </div>
      </details>`:W`<details class="section" ?open=${!!(e.skew_x||e.skew_y||s||e.crop)}>
      <summary>Transform and crop</summary>
      <div class="row">
        <button class=${"transform"===Te().mode?"active-btn":""} @click=${()=>a("transform")}>⬚ Free Transform on canvas (T)</button>
        <button class=${"crop"===Te().mode?"active-btn":""} @click=${()=>a("crop")}>⛶ Crop on canvas (C)</button>
        ${e.picture?.url?W`<button title="Crops away the see-through edges of the picture" @click=${()=>this._cropToContent(t)}>✂ Crop to content</button>`:J}
      </div>
      ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
      ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
      <div class="row">
        <span class="muted">Perspective: ${s?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
        ${s?W`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
      </div>
      <div class="muted">Crop (% hidden from each edge)</div>
      <div class="grid2 crop-grid">
        ${["top","right","bottom","left"].map(t=>W`<label>${t[0].toUpperCase()+t.slice(1)} <span class="pair"><input type="number" min="0" max="99" step="0.5" .value=${String(o[t]??0)}
            @change=${e=>n(t,Number(e.target.value))} /><span class="muted">%</span></span></label>`)}
      </div>
    </details>`}_actionOptions(){const t=this._hass?.services??{},e=[],i=this._hass?.states??{};for(const t of Object.keys(i).filter(t=>t.startsWith("script.")).sort())e.push({id:t,name:`Script: ${String(i[t].attributes?.friendly_name??t)}`});for(const[o,s]of Object.entries(t).sort(([t],[e])=>t.localeCompare(e)))for(const[t,n]of Object.entries(s).sort(([t],[e])=>t.localeCompare(e))){const s=`${o}.${t}`;"script"===o&&i[s]||e.push({id:s,name:n?.name||t.replace(/_/g," ")})}return e}_actionPicker(t,e,i){const o=String(t.perform_action??t.service??""),s=this._actionOptions(),n=this._hass?.services??{},[a,r]=o.split("."),l=Object.entries(a&&r&&n[a]?.[r]?.fields||{}).filter(([t])=>!t.startsWith("advanced")),c=t.target?.entity_id,d=Array.isArray(c)?c.join(", "):c??"",h=a&&r?n[a]?.[r]:void 0,p=!!a&&(h?"target"in h:"script"!==a&&"scene"!==a),u=i?.includes(".")?i.split(".")[0]:"",g=u?Object.entries(n[u]??{}).sort(([t],[e])=>t.localeCompare(e)):[],m=i?String(this._hass?.states?.[i]?.attributes?.friendly_name??i):"",f=d===i||!d&&o.startsWith(`${u}.`);return W`${g.length?W`<label>Actions for ${m}
            <select @change=${t=>{const o=t.target.value;o&&e({action:"perform-action",perform_action:o,service:void 0,target:o===i?void 0:{entity_id:i}})}}>
              <option value="" ?selected=${!f||!o.startsWith(`${u}.`)}>Pick one…</option>
              ${g.map(([t,e])=>W`<option value=${`${u}.${t}`} ?selected=${f&&o===`${u}.${t}`}>${e?.name||t.replace(/_/g," ")}</option>`)}
            </select>
          </label>
          <div class="muted">Or pick any action below.</div>`:J}
      <label>Action
        <select @change=${t=>{const i=t.target.value;e({action:"perform-action",perform_action:i||void 0,service:void 0,...i.startsWith("script.")||i.startsWith("scene.")?{target:void 0}:{}})}}>
          <option value="" ?selected=${!o}>Pick an action…</option>
          ${o&&!s.some(t=>t.id===o)?W`<option value=${o} selected>${o}</option>`:J}
          ${s.map(t=>W`<option value=${t.id} ?selected=${t.id===o}>${t.name} (${t.id})</option>`)}
        </select>
      </label>
      <label>Or type it <input type="text" list="lc-actions" placeholder="script.goodnight or light.turn_on" .value=${o}
        @change=${t=>e({action:"perform-action",perform_action:t.target.value.trim()||void 0,service:void 0})} /></label>
      <datalist id="lc-actions">${s.map(t=>W`<option value=${t.id}>${t.name}</option>`)}</datalist>
      ${p?W`<label>On <input type="text" list="lc-entities" placeholder=${`e.g. ${a}.kitchen (comma for several)`} .value=${d}
            @change=${t=>{const i=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);e({target:i.length?{entity_id:1===i.length?i[0]:i}:void 0})}} /></label>`:J}
      ${l.length?W`<div class="muted">It takes: ${l.map(([t,e],i)=>W`${i?", ":""}<b>${t}</b>${e?.required?" (needed)":""}`)}</div>`:J}
      <div class="muted">Data (YAML), optional</div>
      ${this._yaml(t.data??{},t=>e({data:t&&"object"==typeof t&&Object.keys(t).length?t:void 0}))}`}_renderActions(t,e,i=!1){const o=[["tap_action","Tap"],["hold_action","Hold"],["double_tap_action","Double tap"]],s=[["none","Nothing (the card's own)"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]],n=o.some(([t])=>e[t]&&"none"!==e[t].action),a=e.entity??e.card?.entity??"";return W`<details class="section" ?open=${n||i}>
      <summary>Tap actions ${n?W`<span class="badge">on</span>`:J}</summary>
      <div class="muted">Make this layer a button. When set, these take over from the card's own taps.</div>
      ${this._entityField("Entity",a,e=>this._patchLayer(t,{entity:e||void 0}),void 0,"e.g. light.kitchen")}
      ${o.map(([i,o])=>{const n=e[i],r=e=>this._patchLayer(t,{[i]:e}),l=this._actionWhere(o,n,r);if("layer-card"===n?.action)return W`<div class="action-row">${l}${this._localActionEditor(n,r)}</div>`;if(Do()&&this._hass)return W`<div class="action-row">${l}${this._haAction(o,n,r)}</div>`;const c=e=>{if(!e)return this._patchLayer(t,{[i]:void 0});const o={...n??{action:"none"},...e};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];this._patchLayer(t,{[i]:o})};return W`<div class="action-row">${l}
          <label>${o}
            <select @change=${t=>{const e=t.target.value;c("none"===e?void 0:{action:e})}}>${s.map(([t,e])=>W`<option value=${t} ?selected=${(n?.action??"none")===t}>${e}</option>`)}</select>
          </label>
          ${"navigate"===n?.action?W`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${n.navigation_path??""}
                @change=${t=>c({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===n?.action?W`<label>Web address <input type="text" placeholder="https://…" .value=${n.url_path??""}
                @change=${t=>c({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===n?.action||"call-service"===n?.action?this._actionPicker(n,c,a||void 0):J}
        </div>`})}
    </details>`}_setScene(t){Te().scene=t,ze("state"),this.requestUpdate()}_renderScenes(){const t=this._config,e=t.scenes??[],i=Te().scene,o=t.magic_move??{},s=t=>this._patchCard({scenes:t.length?t:void 0}),n=e.find(t=>t.id===i),a=t=>{let i=e.length+1,o=`scene${i}`;for(;e.some(t=>t.id===o);)o="scene"+ ++i;s([...e,{id:o,name:t}]),this._setScene(o)};return W`<div class="vsec scenes">
      <div class="muted">A scene is another arrangement of the same layers: day and night, movie mode, someone arriving. Pick a scene and move, resize,
        recolour, fade or hide layers; when the scene changes on the dashboard, every layer glides to its new place.</div>
      <div class="scene-list">
        <button class="choice ${i?"":"on"}" @click=${()=>this._setScene("")}>Base</button>
        ${e.map(t=>W`<button class="choice ${i===t.id?"on":""}" @click=${()=>this._setScene(t.id)}>${t.name??t.id}</button>`)}
        <button @click=${()=>a(e.length?`Scene ${e.length+1}`:"Night")}>＋ Add scene</button>
      </div>
      ${e.length?W`<div class="muted">Click between scenes to watch the move on the canvas.</div>`:J}
      ${n?W`<label>Name <input type="text" .value=${n.name??""} @change=${t=>s(e.map(e=>e.id===n.id?{...e,name:t.target.value||void 0}:e))} /></label>
            <div class="vsub">Shows by itself when</div>
            <div class="muted">Leave empty to show it only from a tap: give a layer the action “In this card › Switch scene”.</div>
            ${this._conditionsEditor(n.when??[],t=>s(e.map(e=>e.id===n.id?Fn({...e,when:t.length?t:void 0}):e)))}
            <div class="actions">
              <button @click=${()=>{this._setLayers(this._layers.map(t=>{if(!t.scenes?.[n.id])return t;const e={...t.scenes};return delete e[n.id],Fn({...t,scenes:Object.keys(e).length?e:void 0})}))}}>Reset to base</button>
              <button class="danger" @click=${()=>{s(e.filter(t=>t.id!==n.id)),this._setLayers(this._layers.map(t=>{if(!t.scenes?.[n.id])return t;const e={...t.scenes};return delete e[n.id],Fn({...t,scenes:Object.keys(e).length?e:void 0})})),this._setScene("")}}>Remove scene</button>
            </div>`:J}
      ${e.length?W`<div class="vsub">The move</div>
            <div class="scene-move">
              <label>Time <input type="number" min="0" max="5000" step="50" .value=${String(o.duration??700)}
                @change=${t=>this._patchCard({magic_move:Fn({...o,duration:Number(t.target.value)})})} /> ms</label>
              <label>Feel <select @change=${t=>this._patchCard({magic_move:Fn({...o,easing:t.target.value||void 0})})}>
                ${[["","Smooth (default)"],["ease-in-out","Ease in and out"],["linear","Steady"],["cubic-bezier(.34,1.56,.64,1)","Spring"],["cubic-bezier(.7,0,.3,1)","Snappy"]].map(([t,e])=>W`<option value=${t} ?selected=${(o.easing??"")===t}>${e}</option>`)}</select></label>
              <label>One after another <input type="number" min="0" max="500" step="10" .value=${String(o.stagger??0)}
                @change=${t=>this._patchCard({magic_move:Fn({...o,stagger:Number(t.target.value)||void 0})})} /> ms apart</label>
            </div>`:J}
    </div>`}_renderLayouts(){const t=this._config,e=t.layouts??[],i=Te().layout,o=t=>{Te().layout=t,ze("state"),this.requestUpdate()},s=t=>this._patchCard({layouts:t.length?t:void 0}),n=[["phone","Phone","(max-width: 600px)"],["tablet","Tablet","(min-width: 601px) and (max-width: 1100px)"],["portrait","Portrait screens","(orientation: portrait)"],["wide","Wide screens","(min-width: 1101px)"]],a=e.find(t=>t.id===i);return W`<div class="row layouts-row">
        <label class="inline">Device layout
          <select @change=${t=>{const i=t.target.value;if(i.startsWith("+")){const t=n.find(t=>t[0]===i.slice(1));let a=t[0],r=2;for(;e.some(t=>t.id===a);)a=`${t[0]}${r++}`;s([...e,{id:a,name:t[1],media:t[2]}]),o(a)}else o(i)}}>
            <option value="" ?selected=${!i}>Default</option>
            ${e.map(t=>W`<option value=${t.id} ?selected=${i===t.id}>${t.name??t.id}</option>`)}
            <optgroup label="Add a layout">
              ${n.map(([t,e])=>W`<option value=${`+${t}`}>+ ${e}</option>`)}
            </optgroup>
          </select>
        </label>
        ${a?W`<label class="inline">Used when <input type="text" .value=${a.media??""} title="A CSS media query"
                @change=${t=>s(e.map(e=>e.id===a.id?{...e,media:t.target.value.trim()||void 0}:e))} /></label>
              ${t.design?W`<label class="inline">Canvas <input type="number" class="small" min="100" .value=${String(a.design?.width??t.design.width)}
                      @change=${i=>s(e.map(e=>e.id===a.id?{...e,design:{...e.design??t.design,width:Number(i.target.value)||t.design.width}}:e))} />
                    × <input type="number" class="small" min="100" .value=${String(a.design?.height??t.design.height)}
                      @change=${i=>s(e.map(e=>e.id===a.id?{...e,design:{...e.design??t.design,height:Number(i.target.value)||t.design.height}}:e))} /> px</label>`:J}
              <button class="danger" @click=${()=>{s(e.filter(t=>t.id!==a.id)),this._setLayers(this._layers.map(t=>{if(!t.layouts?.[a.id])return t;const e={...t.layouts};return delete e[a.id],Fn({...t,layouts:Object.keys(e).length?e:void 0})})),o("")}}>Remove layout</button>`:W`<span class="muted">${e.length?"Pick a layout to move and resize layers for it.":"Add phone or tablet layouts: one card, laid out per device."}</span>`}
      </div>`}dropInfo(t,e){const i=this._layers[t];if(!i||i.locked||i.hidden||i.folder||i.share)return;const o=i.name??i.card?.type??"Layer";if(i.picture)return{label:`Replace picture: ${o}`};if(i.card&&("string"==typeof i.card.image||/^picture/.test(String(i.card.type))))return{label:`Card picture: ${o}`};if(i.control){const t=Dn.controlParts(i.control);if(!t.length)return;const s=t.find(([t])=>t===e)??t[0];return{label:`${o}: ${s[1]}`,part:s[0]}}}dropOnLayer(t,e,i,o,s,n){t.length&&(this._dropMenu={items:t,index:e,part:this.dropInfo(e,i)?.part,x:o,y:s,at:n})}async _replaceWith(t,e,i){if(this._layers[e]){this._note="Adding the picture…",this.requestUpdate();try{const{url:o,linked:s}=await this._resolvePicture(t),n=this._layers[e];n.picture?this._patchLayer(e,{picture:{...n.picture,url:o}}):n.card?this._patchLayer(e,{card:{...n.card,image:o}}):n.control&&i&&this._patchLayer(e,{control:{...n.control,images:{...n.control.images??{},[i]:o}}}),this._select(e),this._note="Picture replaced"+(s?"; it's linked to the web address, because that site doesn't allow copying":"")}catch(t){this._note=`Couldn't use that picture (${t.message})`}this.requestUpdate()}}_renderDropMenu(){const t=this._dropMenu,e=this._layers[t.index],i=()=>this._dropMenu=void 0;if(!e)return W``;const o=t=>()=>{i(),t()},s=Math.min(t.x,window.innerWidth-240),n=t.y>window.innerHeight/2?`bottom:${Math.max(4,window.innerHeight-t.y)}px`:`top:${Math.max(4,t.y)}px`,a=e.name??e.card?.type??"Layer",r=e.control?Dn.controlParts(e.control):[],l=t.items[0];return W`<div class="menu-back" @pointerdown=${i} @contextmenu=${t=>{t.preventDefault(),i()}}></div>
      <div class="ctx-menu drop-menu" style="left:${s}px;${n}" @keydown=${t=>"Escape"===t.key&&i()}>
        <div class="ctx-title">${a}</div>
        ${e.control?W`${r.map(([e,i])=>W`<button class=${e===t.part?"on":""} @click=${o(()=>this._replaceWith(l,t.index,e))}>
              ${e===t.part?"● ":""}Use for ${i.toLowerCase()}</button>`)}`:W`<button class="on" @click=${o(()=>this._replaceWith(l,t.index))}>Replace picture</button>`}
        <hr />
        <button @click=${o(()=>this.importDropped(t.items,t.at))}>Add as a new layer</button>
        <button @click=${i}>Cancel</button>
      </div>`}_renderMenu(){const t=this._menu,e=t.index,i=this._layers[e],o=this._selection(),s=()=>this._menu=void 0,n=(t,e,i=!1)=>W`<button ?disabled=${i} @click=${()=>{s(),e()}}>${t}</button>`,a=t=>{Te().mode=t,ze("state")},r=this._layers.length,l=Math.max(4,Math.min(t.x,window.innerWidth-(this.hasAttribute("touch")?270:230))),c=window.innerHeight,d=t.y>c/2,h=this.hasAttribute("sheet")?"":`;max-height:${Math.max(160,(d?t.y:c-t.y)-8)}px`,p=(d?`bottom:${Math.max(4,c-t.y)}px`:`top:${Math.max(4,t.y)}px`)+h;return W`<div class="menu-back" @pointerdown=${s} @contextmenu=${t=>{t.preventDefault(),s()}}></div>
      <div class="ctx-menu" style="left:${l}px;${p}">
        ${(t.under?.length??0)>1?W`<div class="ctx-title">Layers here</div>
              ${t.under.map(t=>W`<button class=${t===this._selected?"on":""} @click=${()=>{s(),this._setMulti([]),this._select(t)}}>
                ${t===this._selected?"● ":""}${this._layers[t]?.name??this._layers[t]?.card?.type??"Layer"}</button>`)}
              <hr />`:J}
        ${i?W`<div class="ctx-title">${i.name??i.card?.type??"Layer"}${o.length>1?" + "+(o.length-1):""}</div>
              ${i.card?n("Edit card…",()=>this._openModal({kind:"card",index:e})):J}
              ${i.card?n("Change card…",()=>this._openModal({kind:"change",index:e})):J}
              ${i.share?n("Shared space options…",()=>this._openModal({kind:"share",index:e})):J}
              ${n("Rename",()=>this._startRename(e))}
              ${n("Duplicate",()=>this._duplicate(e))}
              ${n("Delete",()=>this._delete(e))}
              ${i.clip_to_below?n("Release clipping mask",()=>this._toggleClip(e)):i.folder||i.share||i.adjust?J:n("Create clipping mask",()=>this._toggleClip(e),this._clipBase(e)<0)}
              <hr />
              ${n("Bring to front",()=>this._move(e,r-1),e>=r-1)}
              ${n("Bring forward",()=>this._move(e,e+1),e>=r-1)}
              ${n("Send backward",()=>this._move(e,e-1),e<=0)}
              ${n("Send to back",()=>this._move(e,0),e<=0)}
              <hr />
              ${o.length>1?n("Share space",()=>this._wrap("share")):J}
              ${n(o.length>1?"Put in a new folder":"Put in a folder",()=>this._wrap("folder"))}
              ${i.parent||i.folder||i.share?n(i.folder||i.share?"Remove folder, keep layers":"Take out of folder",()=>this._unwrap()):J}
              ${i.folder||i.share||i.adjust?J:n(i.lock_scale?"Turn lock scale off":"Lock scale",()=>this._toggleLockScale(e))}
              ${n(i.locked?"Unlock":"Lock",()=>this._patchLayer(e,{locked:!i.locked||void 0}))}
              ${n(i.hidden?"Show":"Hide",()=>this._patchLayer(e,{hidden:!i.hidden||void 0}))}
              ${n("Free Transform (T)",()=>a("transform"))}
              ${i.folder?J:n("Crop (C)",()=>a("crop"))}
              <hr />
              ${n("Copy layers",()=>this._copyLayers())}
              ${n("Paste layers",()=>this._pasteLayers())}
              ${n("Copy style",()=>{this._styleClip=this._styleOf(i),this._note="Style copied"})}
              ${n("Paste style",()=>this._styleClip&&this._applyStyle(this._styleClip),!this._styleClip)}`:W`${n("Paste layers",()=>this._pasteLayers())}
              ${n("Add a card…",()=>this._openModal({kind:"add",index:-1}))}
              ${n("Add text",()=>this._addSpecial("text"))}
              ${n("New folder",()=>this._addSpecial("folder"))}`}
      </div>`}_renderModal(){const t=this._modal,e=()=>this._openModal(void 0),i=this._layers[t.index];let o="",s=J;if("card"===t.kind&&i?.card){o=`Edit card: ${i.name??i.card.type}`;const e=Te().rects[t.index],n=Math.round(e?.width||400),a=void 0!==i.height&&"auto"!==i.height&&e?.height?Math.round(e.height):0;s=W`<div class="card-edit">
        <div class="card-edit-form">${this._renderCardEditor(t.index,i)}</div>
        <div class="card-edit-preview">
          <div class="muted">Preview at the layer's size (${n}${a?` × ${a}`:""} px)</div>
          <div class="cp-stage"><div class="cp-box" style="width:${n}px;${a?`height:${a}px;`:""}">${this._cardPreview(i.card)}</div></div>
        </div>
      </div>`}else"add"===t.kind||"change"===t.kind?(o="add"===t.kind?"Add a card":`Change card: ${i?.name??""}`,s=this._renderAddDialog("change"===t.kind?t.index:-1)):"share"===t.kind&&i?.share?(o=`Shared space: ${i.name??""}`,s=this._renderShareDialog(t.index,i)):"import-layers"===t.kind&&this._imp?(o=`Import layers: ${this._imp.file.name}`,s=this._renderImportLayers()):"new"===t.kind?(o="New card",s=this._renderNew()):"ai"===t.kind?(o="✨ Describe it: AI builder",s=this._renderAi()):"designs"===t.kind?(o="Starter designs",s=this._renderGallery()):"design"===t.kind&&this._design?(o=this._design.file.name,s=this._renderDesignForm()):"export"===t.kind?(o="Design file",s=this._renderExport()):"view"===t.kind?(o="View and Config",s=this._renderViewWindow()):"perf"===t.kind?(o="Performance",s=this._renderPerf()):"tips"===t.kind?(o="Canvas tips",s=this._renderTips()):"yaml"===t.kind?(o="Paste YAML: a card or a whole view",s=this._renderYamlImport()):"repeat"===t.kind?(o="Repeat for each entity",s=this._renderRepeat()):"swap"===t.kind?(o="Swap entities",s=this._renderSwap()):"bg-remove"===t.kind&&this._bgr&&i?.picture?(o=`Remove background: ${i.name??"Picture"}`,s=this._renderBgRemove()):"save-design"===t.kind?(o="Save as my design",s=this._renderSaveDesign()):queueMicrotask(e);return W`<div class="modal-back" @pointerdown=${t=>t.target===t.currentTarget&&e()}>
      <div class="modal ${"export"===t.kind?"share":t.kind}">
        <div class="modal-head"><b>${o}</b><span class="spacer"></span><button class="primary-btn" @click=${e}>Done</button></div>
        <div class="modal-body">${s}</div>
      </div>
    </div>`}_openGallery(){this._openModal({kind:"designs",index:-1}),this._loadMyDesigns(),(Nn??=(async()=>{for(const t of Ln)try{const e=await fetch(t+"index.json");if(!e.ok)continue;const i=await e.json(),o=await Promise.all((i.templates??[]).map(e=>fetch(t+e).then(t=>t.ok?t.json():void 0).catch(()=>{}))),s=o.filter($n).map(t=>({...t,slots:t.slots??[],assets:t.assets??{}}));if(s.length)return s}catch{}return[]})(),Nn).then(t=>{t.length&&(this._templates=function(t){const e=new Map(zn.map(t=>[t.id??t.name,t]));for(const i of t)e.set(i.id??i.name,i);return[...e.values()]}(t),this.requestUpdate())})}_openDesign(t){this._design={file:t,map:_n(t.slots,this._hass),pics:{}},this._openModal({kind:"design",index:-1})}_pickDesignFile(){const t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const e=t.files?.[0];if(e)try{this._openDesign(kn(await e.text(),this._hass))}catch(t){this._note=t.message,this.requestUpdate()}},t.click()}_designThumb(t,e){let i=this._thumbs.get(t);i||(i=document.createElement("layer-card"),i.preview=!0,this._thumbs.set(t,i));const o=JSON.stringify(e);if(i._lcJson!==o){i._lcJson=o;try{i.setConfig?.(JSON.parse(o))}catch{}}return i.hass=this._hass,i}_previewConfig(t,e,i={}){const o={};for(const[t,e]of Object.entries(i))this._picUrls.has(e)||this._picUrls.set(e,URL.createObjectURL(e)),o[t]=this._picUrls.get(e);return wn(t,e,o)}_renderGallery(){const t=(t,e,i)=>W`<div class="design-tile-wrap">
        <button class="design-tile" @click=${()=>this._openDesign(t)}>
          <div class="design-thumb">${this._designThumb(e,this._previewConfig(t,_n(t.slots,this._hass)))}</div>
          <b>${t.name}</b>
          ${t.description?W`<span class="muted">${t.description}</span>`:J}
        </button>
        ${W`<button class="tile-del" title="Remove from my designs" @click=${()=>this._storeMyDesigns(this._myDesigns.filter(e=>e!==t))}>✕</button>`}
      </div>`;return W`<div class="gallery">
      <button class="ai-start" @click=${()=>this._openModal({kind:"ai",index:-1})}>✨ <b>Describe it</b> <span class="muted">and the AI builds it with your entities</span></button>
      ${this._myDesigns.length?W`<div class="section-title">My designs</div>
            <div class="gallery-grid">${this._myDesigns.map(e=>t(e,`m:${e.id??e.name}`))}</div>
            <div class="section-title">Starter designs</div>`:J}
      <div class="muted">Pick a design, then choose which of your entities it uses. Previews use your own entities.</div>
      ${function(t){const e=new Map([["",[]]]);for(const i of t){const t=i.pack??"";e.has(t)||e.set(t,[]),e.get(t).push(i)}return[...e].filter(([,t])=>t.length)}(this._templates).map(([t,e])=>W`
        ${t?W`<div class="section-title">${t}</div>`:J}
        <div class="gallery-grid">
          ${e.map(t=>{const e=`g:${t.id??t.name}`;return W`<button class="design-tile" @click=${()=>this._openDesign(t)}>
              <div class="design-thumb">${this._designThumb(e,this._previewConfig(t,_n(t.slots,this._hass)))}</div>
              <b>${t.name}</b>
              ${t.description?W`<span class="muted">${t.description}</span>`:J}
            </button>`})}
        </div>`)}
      <div class="actions">
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
        <span class="muted">${this._note||"Made something nice? File › Export shares it as a file, File › Save as my design keeps it here."}</span>
      </div>
    </div>`}_renderDesignForm(){const t=this._design,e=t.file,i=e=>{this._design={...t,...e}},o=Object.entries(e.assets??{}).filter(([,t])=>t.prompt),s=Object.values(e.assets??{}).filter(t=>t.data).length,n=0===this._layers.length;return W`<div class="design-form">
      <div class="design-fields">
        ${e.description?W`<div class="muted">${e.description}</div>`:J}
        ${e.slots.length&&Object.keys(this._hass?.areas??{}).length?W`<label>For the room <select @change=${t=>{const o=t.target.value;i({map:_n(e.slots,this._hass,o||void 0)})}}><option value="">Any room</option>
              ${Object.values(this._hass.areas).map(t=>W`<option value=${t.area_id}>${t.name}</option>`)}</select></label>`:J}
        ${e.slots.length?W`<div class="section-title">Your entities</div>
              ${e.slots.map(e=>this._entityField(`${e.label??e.id}${e.optional?" (optional, leave empty to leave it out)":""}`,t.map[e.id],o=>i({map:{...t.map,[e.id]:o}}),[e.domain],e.id))}`:J}
        ${o.length?W`<div class="section-title">Your pictures</div>
              ${o.map(([e,o])=>W`<label>${o.prompt}
                <span class="row"><label class="upload-btn">${t.pics[e]?`✓ ${t.pics[e].name}`:"⤒ Choose…"}<input type="file" accept="image/*,video/*" hidden
                  @change=${o=>{const s=o.target.files?.[0];s&&i({pics:{...t.pics,[e]:s}})}} /></label></span></label>`)}
              <div class="muted">You can also add or change pictures later in each layer.</div>`:J}
        ${s?W`<div class="muted">${s} picture${1===s?"":"s"} or video${1===s?"":"s"} inside the file will be uploaded to Home Assistant.</div>`:J}
        ${t.error?W`<div class="upload-error">${t.error}</div>`:J}
        <div class="actions">
          ${n?W`<button class="primary-btn" ?disabled=${!!t.busy} @click=${()=>this._applyDesign("replace")}>${t.busy??"Use this design"}</button>`:W`<button class="primary-btn" ?disabled=${!!t.busy} title="Adds the design's layers in a new folder" @click=${()=>this._applyDesign("add")}>${t.busy??"Add on top"}</button>
                <button ?disabled=${!!t.busy} title="Replaces this card's layers and settings" @click=${()=>this._applyDesign("replace")}>Replace this card</button>`}
          <button ?disabled=${!!t.busy} @click=${()=>this._openGallery()}>Back</button>
        </div>
      </div>
      <div class="design-preview">${this._designThumb("design",this._previewConfig(e,t.map,t.pics))}</div>
    </div>`}_renderNew(){const t=this._new,e=e=>this._new={...t,...e},i=Rn.find(e=>e.id===t.cat)??Rn[0],o=i=>{const o=Math.min(t.width,t.height),s=Math.max(t.width,t.height);e({orientation:i,width:"portrait"===i?o:s,height:"portrait"===i?s:o})},s=e=>{const i=Ie.find(e=>e.id===t.preset),o=Math.max(1,Math.round(t.pages)||1),s=Fn({preset:i?i.id:void 0,orientation:i?t.orientation:void 0,width:Math.max(100,Math.round(t.width)||800),height:Math.max(100,Math.round(t.height)||600),pages:("vertical"===t.movement||"map"===t.movement)&&o>1?o:void 0,pages_across:("horizontal"===t.movement||"map"===t.movement)&&t.across>1?t.across:void 0}),n="custom"===t.background?t.color:t.background,a=Bn.find(t=>t[0]===n),r=Fn({type:this._config?.type??"custom:layer-card",design:s,fit:"screen"===t.fit?"screen":void 0,movement:"static"===t.movement?void 0:t.movement,pages_snap:!(!t.snap||"static"===t.movement||"map"===t.movement)||void 0,page_dots:t.dots&&"static"!==t.movement&&"map"!==t.movement?"horizontal"===t.movement?"bottom":"right":void 0,background:a?void 0:n||void 0,background_gradient:a?{angle:160,colors:a[2]}:void 0,layers:[]});this._commit(r),Te().layout="",Te().scene="",t.grid!==Te().grid&&this._setView({grid:t.grid}),this._setMulti([]),this._select(-1),this._note=this._layers.length?"":"New card. Undo (Ctrl+Z) brings the old one back.",this._openModal(void 0),ze("state");const l=t.start;"gallery"===l?this._openGallery():"ai"===l?this._openModal({kind:"ai",index:-1}):"yaml"===l?(this._yamlText="",this._openModal({kind:"yaml",index:-1})):"psd"===l?this._pickLayeredFile():"picture"===l&&this._importPicture()};return W`<div class="new-doc">
      <div class="nd-cats">
        ${Rn.map(t=>W`<button class="vnav ${t.id===i.id?"on":""}" @click=${()=>e({cat:t.id})}>${t.icon} ${t.label}</button>`)}
      </div>
      <div class="nd-presets">
        <div class="vsub">${i.label}</div>
        <div class="np-grid">
          ${i.presets.map(i=>W`<button class="np ${t.preset===i.id?"on":""}" @click=${()=>(i=>{const o=i.w>=i.h?"landscape":"portrait",s=i.rotate&&t.orientation!==o;e({preset:i.id,width:s?i.h:i.w,height:s?i.w:i.h,orientation:s?t.orientation:o})})(i)}>
            <span class="np-art">${((t,e)=>{const i=34/Math.max(t,e);return W`<span class="np-box" style="width:${Math.round(t*i)}px;height:${Math.round(e*i)}px"></span>`})(i.w,i.h)}</span><b>${i.label}</b><span class="muted">${i.w} × ${i.h} px</span></button>`)}
        </div>
      </div>
      <div class="nd-side">
        <div class="vsub">Size</div>
        <div class="nd-row">
          <label>Width <input type="number" min="100" .value=${String(t.width)} @change=${t=>e({preset:"",width:Number(t.target.value)})} /></label>
          <label>Height <input type="number" min="100" .value=${String(t.height)} @change=${t=>e({preset:"",height:Number(t.target.value)})} /></label>
        </div>
        <div class="nd-row seg">
          <button class="choice ${t.width<t.height?"on":""}" title="Portrait" @click=${()=>o("portrait")}>▯ Portrait</button>
          <button class="choice ${t.width>=t.height?"on":""}" title="Landscape" @click=${()=>o("landscape")}>▭ Landscape</button>
        </div>
        <label>On the dashboard <select @change=${t=>e({fit:t.target.value})}>
          <option value="width" ?selected=${"width"===t.fit}>Fill the card's width</option>
          <option value="screen" ?selected=${"screen"===t.fit}>Fit the whole screen (no scrolling)</option></select></label>

        <div class="vsub">Movement</div>
        <div class="nd-moves">
          ${[["static","Static","One screen, fits"],["vertical","Scroll down","Pages one under another"],["horizontal","Swipe across","Pages side by side"],["map","Map","Pinch, zoom and drag"]].map(([i,o,s])=>W`<button class="choice ${t.movement===i?"on":""}" title=${s} @click=${()=>e({movement:i})}><b>${o}</b><span class="muted">${s}</span></button>`)}
        </div>
        ${"static"!==t.movement?W`<div class="nd-row">
              ${"vertical"===t.movement||"map"===t.movement?W`<label>Pages down <input type="number" min="1" max="20" .value=${String(t.pages)} @change=${t=>e({pages:Number(t.target.value)})} /></label>`:J}
              ${"horizontal"===t.movement||"map"===t.movement?W`<label>Pages across <input type="number" min="1" max="20" .value=${String(t.across)} @change=${t=>e({across:Number(t.target.value)})} /></label>`:J}
            </div>
            ${"map"!==t.movement?W`<label class="check"><input type="checkbox" .checked=${t.snap} @change=${t=>e({snap:t.target.checked})} /> Snap to each page</label>
                  <label class="check"><input type="checkbox" .checked=${t.dots} @change=${t=>e({dots:t.target.checked})} /> Page dots</label>`:J}`:J}

        <div class="vsub">Background</div>
        <div class="nd-bgs">
          ${jn.map(([i,o,s])=>W`<button class="nd-bg ${t.background===i?"on":""}" title=${o} @click=${()=>e({background:i})}>
            <span class="sw" style="background:${s}"></span>${o}</button>`)}
          ${Bn.map(([i,o,s])=>W`<button class="nd-bg ${t.background===i?"on":""}" title=${o} @click=${()=>e({background:i})}>
            <span class="sw" style="background:linear-gradient(160deg, ${s.join(", ")})"></span>${o}</button>`)}
          <label class="nd-bg ${"custom"===t.background?"on":""}"><input type="color" .value=${t.color} @input=${t=>e({background:"custom",color:t.target.value})} /> Colour…</label>
        </div>

        <div class="vsub">Editing</div>
        <label>Grid <select @change=${t=>e({grid:Number(t.target.value)})}>
          ${[0,5,10,20,25,50].map(e=>W`<option value=${e} ?selected=${t.grid===e}>${e?`${e} px`:"Off"}</option>`)}</select></label>

        <div class="vsub">Start with</div>
        <div class="nd-starts">
          ${[["blank","Blank"],["gallery","Starter design"],["ai","✨ Describe it (AI)"],["psd","Photoshop or Figma file"],["picture","A picture"],["yaml","Paste YAML"]].map(([i,o])=>W`<button class="choice ${t.start===i?"on":""}" @click=${()=>e({start:i})}>${o}</button>`)}
        </div>
        ${this._layers.length?W`<div class="muted">This card's ${this._layers.length} layers go. Undo brings them back.</div>`:J}
        <div class="actions"><button class="primary-btn" @click=${()=>s()}>Create</button></div>
      </div>
    </div>`}_openBgRemove(t){const e=this._layers[t]?.picture?.url;if(!e)return;let i="best";try{i=localStorage.getItem("layer-card-bg-method")||"best"}catch{}this._bgr={index:t,method:i in Qs||"colour"===i?i:"best",tolerance:12,edgesOnly:!0,busy:"Opening the picture…"},this._openModal({kind:"bg-remove",index:t}),Cn(e,this._hass).then(e=>{this._bgr?.index===t&&(this._setBgr({src:e,srcUrl:URL.createObjectURL(e),busy:void 0}),"colour"===this._bgr?.method&&this._runBgRemove())}).catch(()=>{this._bgr?.index===t&&this._setBgr({busy:void 0,error:"Couldn't open this picture: its site doesn't let other pages edit it. Upload a copy (drag it in, or ⤒ Upload) and try again."})})}_setBgr(t){this._bgr&&(this._bgr={...this._bgr,...t},this.requestUpdate())}async _runBgRemove(){const t=this._bgr;if(t?.src){try{localStorage.setItem("layer-card-bg-method",t.method)}catch{}this._setBgr({busy:"colour"===t.method?"Working…":"Starting…",percent:void 0,error:void 0});try{const e="colour"===t.method?await async function(t,e){const i=await en(t),o=i.getContext("2d"),s=o.getImageData(0,0,i.width,i.height);return tn(s.data,i.width,i.height,e),o.putImageData(s,0,0),on(i)}(t.src,{tolerance:t.tolerance,edgesOnly:t.edgesOnly}):await nn(t.src,t.method,e=>this._bgr?.index===t.index&&this._setBgr({busy:e.text,percent:e.percent}));if(this._bgr?.index!==t.index)return;this._bgr.outUrl&&URL.revokeObjectURL(this._bgr.outUrl),this._setBgr({out:e,outUrl:URL.createObjectURL(e),busy:void 0,percent:void 0})}catch(t){this._setBgr({busy:void 0,percent:void 0,error:t.message})}}}async _applyBgRemove(){const t=this._bgr,e=t&&this._layers[t.index];if(t?.out&&e?.picture){this._setBgr({busy:"Saving…"});try{const i=await async function(t,e=10485760){let i=t,o=4096;for(;i.size>e&&o>256;)o=Math.round(.7*o),i=await on(await en(t,o));return i}(t.out),o=(e.name??"picture").replace(/[^\w -]+/g,"").trim()||"picture",s=await this._keepPicture(new File([i],`${o} cut out.png`,{type:"image/png"}));this._patchLayer(t.index,{picture:{...e.picture,url:s}});const n=t.index;this._closeBgRemove(),this._note="Background removed. Undo (Ctrl+Z) brings it back.",!1!==Ss().trim_import&&setTimeout(()=>{this._cropToContent(n)},300)}catch(t){this._setBgr({busy:void 0,error:t.message})}}}_closeBgRemove(){this._bgr?.srcUrl&&URL.revokeObjectURL(this._bgr.srcUrl),this._bgr?.outUrl&&URL.revokeObjectURL(this._bgr.outUrl),this._bgr=void 0,this._openModal(void 0)}_renderBgRemove(){const t=this._bgr,e=[["best",Qs.best.label,Qs.best.note],["people",Qs.people.label,Qs.people.note],["colour","Solid colour","Takes out the colour around the edge, for plain backgrounds. Instant, works offline."]],i=t=>{this._setBgr({method:t,out:void 0,error:void 0}),"colour"===t&&this._runBgRemove()},o=t=>{this._setBgr(t),this._runBgRemove()};return W`<div class="bgr">
      <div class="bgr-methods">
        ${e.map(([e,o,s])=>W`<button class="choice ${t.method===e?"on":""}" ?disabled=${!!t.busy&&!!t.src} @click=${()=>i(e)}>
          <b>${o}</b><span class="muted">${s}</span></button>`)}
      </div>
      ${"colour"===t.method?W`<div class="bgr-opts">
            <label>Tolerance <input type="range" min="0" max="60" .value=${String(t.tolerance)}
              @change=${t=>o({tolerance:Number(t.target.value)})} /> ${t.tolerance}</label>
            <label class="check"><input type="checkbox" .checked=${t.edgesOnly} @change=${t=>o({edgesOnly:t.target.checked})} />
              Only background touching the edges (keeps the same colour inside the subject)</label>
          </div>`:J}
      <div class="bgr-view">
        <figure><figcaption>Before</figcaption><div class="bgr-img">${t.srcUrl?W`<img src=${t.srcUrl} alt="" />`:J}</div></figure>
        <figure><figcaption>After</figcaption><div class="bgr-img checker">
          ${t.outUrl&&t.out?W`<img src=${t.outUrl} alt="" />`:J}
          ${t.busy?W`<div class="bgr-busy">${t.busy}${void 0!==t.percent?W`<progress max="100" .value=${t.percent}></progress>`:J}</div>`:J}
        </div></figure>
      </div>
      ${t.error?W`<div class="upload-error">${t.error}</div>`:J}
      ${"colour"!==t.method?W`<div class="muted">Runs on this device: the picture never leaves your browser. The tool comes from cdn.jsdelivr.net and the model from huggingface.co; your browser keeps them after the first time.</div>`:J}
      <div class="actions">
        ${"colour"!==t.method?W`<button class="primary-btn" ?disabled=${!t.src||!!t.busy} @click=${()=>this._runBgRemove()}>${t.out?"Run again":"✂ Cut out"}</button>`:J}
        <button class="primary-btn" ?disabled=${!t.out||!!t.busy} @click=${()=>this._applyBgRemove()}>Use this</button>
        <button @click=${()=>this._closeBgRemove()}>Cancel</button>
      </div>
    </div>`}_pickLayeredFile(){const t=document.createElement("input");t.type="file",t.accept=".psd,.svg,image/svg+xml,image/vnd.adobe.photoshop",t.onchange=()=>{const e=t.files?.[0];e&&this._openLayered(e)},t.click()}_openLayered(t){const e=!this._layers.length;this._imp={file:t,busy:"Reading the file…",canvas:e||!this._config?.design,folder:!e,text:!0},this._openModal({kind:"import-layers",index:-1}),this._readLayered()}async _readLayered(){const t=this._imp;if(t)try{const e=/\.svg$/i.test(t.file.name)||"image/svg+xml"===t.file.type?await async function(t){const e=(new DOMParser).parseFromString(t,"image/svg+xml"),i=e.documentElement;if("svg"!==i.nodeName||e.querySelector("parsererror"))throw new Error("This isn't an SVG file Layer Card can read.");const o=(i.getAttribute("viewBox")??"").split(/[\s,]+/).map(Number),s=4===o.length&&o[2]>0?o[2]:parseFloat(i.getAttribute("width")??"")||1e3,n=4===o.length&&o[3]>0?o[3]:parseFloat(i.getAttribute("height")??"")||1e3,a=4===o.length?o[0]:0,r=4===o.length?o[1]:0,l=document.createElementNS(Ks,"svg");l.setAttribute("viewBox",`${a} ${r} ${s} ${n}`),l.setAttribute("width",String(s)),l.setAttribute("height",String(n)),l.setAttribute("style","position:fixed;left:-99999px;top:0;visibility:hidden");for(const t of[...i.childNodes])l.appendChild(document.importNode(t,!0));document.body.appendChild(l);try{const t=[...l.querySelectorAll(":scope > defs, :scope > style")].map(t=>t.outerHTML).join(""),e=t=>[...t.children].filter(t=>!/^(defs|style|title|desc|metadata|clipPath|mask|linearGradient|radialGradient|filter|pattern|symbol)$/i.test(t.localName));let i=e(l);const o={};for(let t=0;t<4;t++){const t=i.filter(t=>"g"===t.localName);if(!(1===t.length&&i.length<=2&&e(t[0]).length>1))break;{const s=t[0];s.getAttribute("clip-path")&&(o.clip=s.getAttribute("clip-path"));const n=i.filter(t=>t!==s);if(i=[...n,...e(s)],s.getAttribute("transform"))break}}const c=l.getBoundingClientRect(),d=s/(c.width||s),h=n/(c.height||n),p=[];let u=0;for(const e of i){const i=e.getBoundingClientRect?.();if(!i||i.width<=0||i.height<=0)continue;const o={left:(i.left-c.left)*d,top:(i.top-c.top)*h,width:i.width*d,height:i.height*h},s=e.getAttribute("id")?.replace(/_\d+$/,"").replace(/_/g," ")||e.getAttribute("data-name")||`${"g"===e.localName?"Group":e.localName} ${++u}`;if("text"===e.localName&&e.textContent?.trim()){const t=getComputedStyle(e);p.push({kind:"text",name:e.textContent.trim().slice(0,30),rect:o,text:e.textContent.trim(),size:Math.round(parseFloat(t.fontSize)||16),color:e.getAttribute("fill")??void 0,font:t.fontFamily.split(",")[0].replace(/["']/g,"").trim()||void 0,weight:Number(t.fontWeight)||void 0});continue}const n=1,l=a+o.left-n,g=r+o.top-n,m=o.width+2*n,f=o.height+2*n,b=`<svg xmlns="${Ks}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${l} ${g} ${m} ${f}" width="${m}" height="${f}">${t}${e.outerHTML}</svg>`;p.push({kind:"picture",name:s,rect:{left:o.left-n,top:o.top-n,width:m,height:f},blob:await Zs(b,m,f),ext:"png"})}return{width:s,height:n,items:p}}finally{l.remove()}}(await t.file.text()):await Xs(await t.file.arrayBuffer(),void 0,t.text);if(!e.items.length)throw new Error("No layers found in this file.");this._imp={...t,result:e,busy:void 0,error:void 0}}catch(e){this._imp={...t,busy:void 0,error:e.message}}}_renderImportLayers(){const t=this._imp,e=e=>this._imp={...t,...e},i=t.result,o=t=>i?.items.filter(e=>e.kind===t).length??0,s=!/\.svg$/i.test(t.file.name);return W`<div class="design-fields ai-form">
      <div class="muted">Each layer of the file becomes a layer here, in the same place. Pictures are uploaded to Home Assistant.
        ${s?"":"From Figma: select the frame, Export › SVG. Untick “Outline text” to keep text editable."}</div>
      ${t.busy?W`<div>${t.busy}</div>`:J}
      ${t.error?W`<div class="warn">${t.error}</div>`:J}
      ${i?W`<div><b>${i.width} × ${i.height} px</b> · ${o("picture")} pictures, ${o("text")} text, ${o("folder")} groups</div>
            <label class="check"><input type="checkbox" .checked=${t.canvas} @change=${t=>e({canvas:t.target.checked})} />
              Make the canvas ${i.width} × ${i.height} px, the file's size</label>
            <label class="check"><input type="checkbox" .checked=${t.folder} @change=${t=>e({folder:t.target.checked})} />
              Put everything in a folder</label>
            ${s?W`<label class="check"><input type="checkbox" .checked=${t.text} @change=${e=>{this._imp={...t,text:e.target.checked,result:void 0,busy:"Reading the file…"},this._readLayered()}} /> Keep text as text (editable, can show live values)</label>`:J}
            <div class="actions"><button class="primary-btn" ?disabled=${!!t.busy} @click=${()=>this._importLayered()}>${t.busy?"Working…":"Import layers"}</button></div>`:J}
    </div>`}async _importLayered(){const t=this._imp,e=t?.result;if(!t||!e||!this._config)return;const i=e.items.filter(t=>"picture"===t.kind);try{const o=_o(this._config,Te().layout||void 0),s=t.canvas?e.width:o?.width??(Te().canvas.width||e.width),n=t.canvas?e.height:o?.height??(Te().canvas.height||e.height),a=Math.min(s/e.width,n/e.height),r=(s-e.width*a)/2,l=(n-e.height*a)/2,c=t=>({x:us(100*(r+t.left*a)/s),y:us(100*(l+t.top*a)/n),width:us(t.width*a*100/s),height:us(t.height*a*100/n)}),d=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),h=new Map,p=t=>t?h.get(t):void 0,u=[];let g;t.folder&&(g=Eo("folder"),u.push({name:t.file.name.replace(/\.[^.]+$/,""),id:g,folder:{}}));let m=0;for(const o of e.items){const e=p(o.parent)??g,s={name:o.name,...e?{parent:e}:{},...o.hidden?{hidden:!0}:{},...void 0!==o.opacity?{opacity:o.opacity}:{}};if("folder"===o.kind){let t=Eo("folder");for(;d.has(t);)t=Eo("folder");h.set(o.id,t),u.push({...s,id:t,folder:{}})}else if("picture"===o.kind){this._imp={...t,busy:`Uploading ${++m} of ${i.length}…`};const e=await this._upload(new File([o.blob],`${o.name.replace(/[^\w-]+/g,"_").slice(0,40)||"layer"}.${o.ext}`,{type:o.blob.type||"image/png"}));u.push({...s,...c(o.rect),picture:{url:e,fit:"stretch"},...o.blend?{blend_mode:o.blend}:{}})}else u.push({...s,...c(o.rect),text:Fn({content:o.text,size:o.size?Math.max(6,Math.round(o.size*a)):void 0,color:o.color,font:o.font,weight:o.weight,align:o.align,valign:"top"})})}let f={...this._config,layers:[...this._layers,...u]};t.canvas&&(f={...f,design:{...this._config.design??{},width:e.width,height:e.height,preset:void 0,orientation:void 0}}),this._commit(Fn(f)),this._imp=void 0,this._openModal(void 0),this._note=`Imported ${u.length} layers. Undo (Ctrl+Z) takes them out again.`}catch(e){this._imp={...t,busy:void 0,error:e.message}}}_renderAi(){const t=this._ai,e=e=>this._ai={...t,...e},i=(o=this._hass,Object.keys(o?.states??{}).filter(t=>t.startsWith("ai_task.")));var o;const s=Object.values(this._hass?.areas??{}),n=["A living room remote: big title, the lights as toggles, a brightness slider, temperature and humidity, dark glass panels","Wall tablet home screen: time-style heading, weather, who is home, and a row of scene buttons","Minimal bedroom card: lamp toggles, blinds slider, climate knob, soft warm colours"];return W`<div class="design-fields ai-form">
      <div class="muted">Say what you want and Home Assistant's AI Task builds it with your real entities. You can change everything afterwards, and Undo puts the card back.</div>
      ${i.length?J:W`<div class="warn">No AI Task is set up in Home Assistant yet. Add an AI integration (OpenAI, Google Gemini, Anthropic, Ollama…) and pick it under Settings › System › General › AI suggestions, then come back.</div>`}
      <label>What should it look like?
        <textarea rows="5" .value=${t.text} placeholder="e.g. ${n[0]}" @input=${t=>this._ai={...this._ai,text:t.target.value}}></textarea>
      </label>
      <div class="ai-ideas">${n.map(t=>W`<button class="chip" @click=${()=>e({text:t})}>${t.split(":")[0]}</button>`)}</div>
      ${s.length?W`<label>Use the entities in <select .value=${t.area} @change=${t=>e({area:t.target.value})}>
            <option value="">The whole home</option>${s.map(e=>W`<option value=${e.area_id} ?selected=${t.area===e.area_id}>${e.name}</option>`)}</select></label>`:J}
      ${i.length>1?Io(this._hass,qo(["ai_task"]),t.entity,t=>e({entity:String(t??"")}),{label:"AI Task (empty = Home Assistant's default)",fallback:()=>W`<label>AI Task <select @change=${t=>e({entity:t.target.value})}>
              <option value="">Default</option>${i.map(e=>W`<option value=${e} ?selected=${t.entity===e}>${e}</option>`)}</select></label>`}):J}
      <div class="ai-mode">
        <label class="check"><input type="radio" name="ai-mode" .checked=${"replace"===t.mode} @change=${()=>e({mode:"replace"})} /> Replace this card's layers</label>
        <label class="check"><input type="radio" name="ai-mode" .checked=${"add"===t.mode} @change=${()=>e({mode:"add"})} /> Add on top, in a folder</label>
      </div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!t.busy||!t.text.trim()||!i.length} @click=${()=>this._runAi()}>${t.busy?"Designing… (can take a minute)":"✨ Build it"}</button>
      </div>
      ${t.error?W`<div class="warn">${t.error}</div>`:J}
      ${t.notes?.length?W`<div class="muted">${t.notes.map(t=>W`<div>${t}</div>`)}</div>`:J}
    </div>`}async _runAi(){const t=this._ai;if(this._config){this._ai={...t,busy:!0,error:void 0,notes:void 0};try{const e=_o(this._config,Te().layout||void 0),i={width:e?.width??Math.round(Te().canvas.width||800),height:e?.height??Math.round(Te().canvas.height||600)},o=function(t,e,i){const o=e.map(t=>`${t.id} | ${t.name} | ${t.state}${t.unit?` ${t.unit}`:""}${t.area?` | ${t.area}`:""}`).join("\n");return`You design a Home Assistant dashboard card for "Layer Card", a canvas of layers placed in percent.\nCanvas: ${i.width} x ${i.height} px. Return ONLY one JSON object, no prose, no code fences:\n{"name": string, "background": css colour or gradient, "layers": [layer, ...]}\nLayers are listed bottom first. Every layer has "name", and "x", "y", "width", "height" as numbers in percent of the canvas\n(0-100, x/y = top-left corner). Optional on any layer: "radius" (px), "opacity" (0-1), "background" (css colour),\n"backdrop_blur" (px), "shadow" ("0 4px 12px rgba(0,0,0,.3)"), "color" (text colour), "tap_action" ({"action":"toggle"|"more-info","entity":id}).\nEach layer is exactly ONE of:\n- text: {"text": {"content": string, "size": px, "weight": 300-800, "color": css, "align": "left"|"center"|"right", "valign": "top"|"middle"|"bottom"}}\n  Live values in content: {{ sensor.x | round(1) | unit }}, {{ light.x }} for the state, {{ climate.x.temperature }} for an attribute.\n- shape: {"shape": {"type": "rectangle"|"ellipse"|"line", "fill": css, "radius": px, "gradient": {"angle": deg, "colors": [css, css]}}}\n- control: {"control": {"type": "toggle"|"slider"|"knob"|"button"|"stepper"|"gauge", "entity": id, "text": label, "icon": "mdi:name", "color": css}}\n  toggle/button: on/off things (light, switch, fan, input_boolean, scene, script). slider/knob: light brightness, cover position, fan speed,\n  climate temperature, media volume, number. gauge: numeric sensors.\n- card: {"card": {"type": "tile"|"thermostat"|"media-control"|"weather-forecast"|"entity"|"picture-entity", "entity": id}} for richer cards.\nRules: use ONLY entity ids from the list below, never invent one. Keep text readable against what is behind it.\nLeave margins (about 4%), align things on a clear grid, group related items on panels (a rounded rectangle under them).\nA good card has a heading, a few clear groups and no clutter. Pick a coherent palette.\nEntities (id | name | state | room):\n${o||"(none)"}\n\nRequest: ${t}`}(t.text.trim(),function(t,e,i=150){if(!t)return[];const o=t,s=t=>{const e=o.entities?.[t];return e?.area_id??(e?.device_id?o.devices?.[e.device_id]?.area_id??void 0:void 0)??void 0},n=[];for(const[i,a]of Object.entries(t.states)){const t=i.split(".")[0],r=an.indexOf(t);if(r<0)continue;const l=o.entities?.[i];if(l?.hidden||l?.entity_category)continue;const c=s(i);if(e&&c!==e)continue;const d=a.attributes.unit_of_measurement;n.push({id:i,name:String(a.attributes.friendly_name??i),state:String(a.state).slice(0,30),unit:d,area:c?o.areas?.[c]?.name??c:void 0,rank:r})}return n.sort((t,e)=>t.rank-e.rank||t.id.localeCompare(e.id)),n.slice(0,i).map(({rank:t,...e})=>e)}(this._hass,t.area||void 0),i),s=await async function(t,e,i){const o=t?.connection;if(!o?.sendMessagePromise)throw new Error("Not connected to Home Assistant.");const s=await o.sendMessagePromise({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"Layer Card design",instructions:e,...i?{entity_id:i}:{}},return_response:!0}),n=s?.response?.data;if(void 0===n)throw new Error("The AI Task gave no answer.");return n}(this._hass,o,t.entity||void 0),{name:n,config:a,notes:r}=dn(s,this._hass);if("replace"===t.mode)this._commit(Fn({...this._config,...a.background?{background:a.background}:{},layers:a.layers})),this._select(-1);else{const t={name:n,id:Eo("folder"),folder:{}};this._setLayers([...this._layers,t,...a.layers.map(e=>({...e,parent:t.id}))])}this._ai={...this._ai,busy:!1,notes:[`Built “${n}” with ${a.layers.length} layers.`,...r]},r.length||this._openModal(void 0),this._note=`✨ Built “${n}”. Undo (Ctrl+Z) puts the card back.`}catch(t){this._ai={...this._ai,busy:!1,error:t.message}}}}async _applyDesign(t){const e=this._design;if(e&&this._config){this._design={...e,busy:"Uploading…",error:void 0};try{const i={};for(const[t,o]of Object.entries(e.file.assets??{})){const s=e.pics[t]??(o.data?En(o,t):void 0);s&&(i[t]=s.type.startsWith("video/")?await this._uploadVideo(s):await this._upload(s))}const o=wn(e.file,e.map,i);if("replace"===t)this._commit(Fn({...o,type:this._config.type})),this._select(-1);else{const t=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),i={name:e.file.name,id:Eo("folder"),folder:{}},s=vn(o.layers,t).map(t=>t.parent?t:{...t,parent:i.id});this._setLayers([...this._layers,i,...s]),this._select(this._layers.length-s.length-1)}this._design=void 0,this._openModal(void 0)}catch(t){this._design={...e,busy:void 0,error:t.message}}}}_renderExport(){const t=this._export??={name:"My design"};return W`<div class="design-fields">
      <div class="muted">Saves the whole card in one file: layers, settings, and the pictures and videos uploaded to Home Assistant. Opening it on another home asks which entities to use.</div>
      <label>Name <input type="text" .value=${t.name} @input=${e=>this._export={...t,name:e.target.value}} /></label>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!t.busy} @click=${async()=>{this._export={...t,busy:!0,note:void 0};try{const{file:e,skipped:i}=await async function(t,e,i){const{type:o,...s}=t,n=new Map;mn(s,t=>(!pn.test(t)||t.includes("{{")||n.has(t)||n.set(t,`${n.size+1}`),t));const a={},r=[],l={};for(const[t,i]of n)try{const o=await Cn(t,e??{});if(o.size>31457280)throw new Error("too big");a[i]={name:t.split(/[/?#]/).filter(Boolean).pop(),type:o.type,data:await Mn(o)},l[t]=`lc-asset:${i}`}catch{r.push(t)}const c=mn(s,t=>l[t]??t);return{file:{layer_card_design:1,name:i,config:c,slots:Sn(s,e),assets:a},skipped:r}}(this._config,this._hass,t.name),o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,1)],{type:"application/json"})),o.download=`${t.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"design"}.layercard.json`,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);const s=Object.keys(e.assets).length;this._export={name:t.name,note:`Saved ${o.download} with ${s} file${1===s?"":"s"} inside and ${e.slots.length} entit${1===e.slots.length?"y":"ies"} to choose on import.`+(i.length?` Couldn't pack: ${i.join(", ")} (kept as links).`:"")}}catch(e){this._export={name:t.name,note:e.message}}}}>${t.busy?"Packing…":"⤓ Download design file"}</button>
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
      </div>
      ${t.note?W`<div class="muted">${t.note}</div>`:J}
    </div>`}_renderShareDialog(t,e){const i=e.share,o=e=>this._patchLayer(t,{share:{...i,...e}}),s=So(this._layers).kids.get(t)??[],n=this._layers.map((t,e)=>({x:t,j:e})).filter(({x:e,j:i})=>!(i===t||s.includes(i)||e.folder||e.share||e.adjust||Mo(this._layers,t).includes(i))),a=i.arrange??"row",r=t=>{const e=this._layers[t].visibility;if(!e?.length)return{mode:"always",entity:"",state:"on"};const i=e[0];return 1===e.length&&"state"===i.condition&&(i.entity||i.entity_id)?{mode:"entity",entity:String(i.entity??i.entity_id),state:String(i.state??"on")}:{mode:"custom",entity:"",state:""}},l=(t,e,i)=>this._patchLayer(t,{visibility:e?[{condition:"state",entity:e,state:i||"on"}]:void 0});return W`<div class="share-dialog">
      <div class="share-arrange">
        ${[["row","▥ Side by side"],["column","☰ Stacked"],["grid","▦ Grid"],["turns","⟳ Take turns"]].map(([t,e])=>W`<button class="choice ${a===t?"on":""}" @click=${()=>o({arrange:t})}>${e}</button>`)}
      </div>
      <div class="grid2">
        ${"turns"===a?this._range("Each shows for",Number(i.interval??5),1,60,1,"s",t=>o({interval:t})):this._range("Gap",Number(i.gap??8),0,64,1,"px",t=>o({gap:t}))}
        ${"row"===a||"column"===a?W`<label>Line up <select @change=${t=>o({align:t.target.value})}>
              ${[["stretch","Fill"],["start","Start"],["center","Centre"],["end","End"]].map(([t,e])=>W`<option value=${t} ?selected=${(i.align??"stretch")===t}>${e}</option>`)}
            </select></label>`:J}
      </div>
      <div class="muted">Members that are hidden give their space to the others. ${"turns"===a?"Members that are showing take turns.":""}</div>
      <div class="member-list">
        <div class="member head"><span>Member</span><span>Show</span><span>Order</span><span></span></div>
        ${s.map((t,e)=>{const i=this._layers[t],o=r(t);return W`<div class="member">
            <span class="name">${this._kindIcon(i)} ${i.name??i.card?.type??"Layer"}</span>
            <span class="show">
              ${"custom"===o.mode?W`<span class="muted">custom conditions</span> <button @click=${()=>l(t,"","")}>Always</button>`:W`<select @change=${e=>{if("always"===e.target.value)l(t,"","");else{const e=Object.keys(this._hass?.states??{}).find(t=>/^(switch|binary_sensor|light|input_boolean|fan)\./.test(t))??"";l(t,o.entity||e||"binary_sensor.example","on")}}}>
                    <option value="always" ?selected=${"always"===o.mode}>Always</option>
                    <option value="entity" ?selected=${"entity"===o.mode}>When an entity is…</option>
                  </select>
                  ${"entity"===o.mode?W`${this._entityField("",o.entity,e=>l(t,e,o.state))}
                        <input type="text" class="small" .value=${o.state} title="State, e.g. on" @change=${e=>l(t,o.entity,e.target.value.trim())} />
                        <span class="muted">${this._hass?.states?.[o.entity]?`now ${this._hass.states[o.entity].state}`:""}</span>`:J}`}
            </span>
            <span>
              <button class="icon" ?disabled=${0===e} title="Earlier" @click=${()=>this._swap(t,s[e-1])}>↑</button>
              <button class="icon" ?disabled=${e===s.length-1} title="Later" @click=${()=>this._swap(t,s[e+1])}>↓</button>
            </span>
            <button class="icon" title="Take out of the shared space" @click=${()=>this._setParent(t,"")}>✕</button>
          </div>`})}
        ${0===s.length?W`<div class="muted">No members yet.</div>`:J}
      </div>
      ${n.length?W`<label>Add a member <select @change=${t=>{const i=Number(t.target.value);i>=0&&this._setParent(i,e.id)}}>
            <option value="-1">Pick a layer…</option>
            ${n.map(({x:t,j:e})=>W`<option value=${e}>${t.name??t.card?.type??`Layer ${e+1}`}</option>`)}
          </select></label>`:J}
      ${this._entityList()}
    </div>`}_useCards(t,e){if(!t.length)return;if(e>=0)return this._patchLayer(e,{card:t[0]}),void this._openModal({kind:"card",index:e});this._multi.length&&this._setMulti([]);const i=this._layers,o=i[this._selected],s=o?.folder?o.id:void 0,n=t.map((t,e)=>{const i=t.entity,o={name:String(i?this._hass?.states?.[i]?.attributes?.friendly_name??i:t.type),card:t,x:10+4*e,y:10+6*e,width:40,height:"auto"};return s&&(o.parent=s),o}),a=[...i,...n];this._setLayers(a),n.length>1&&this._setMulti(n.map((t,e)=>i.length+e)),this._select(a.length-1),this._panel="settings",1===n.length?this._openModal({kind:"card",index:a.length-1}):this._openModal(void 0)}_cardPreview(t){const e=JSON.stringify(t),i=this._cp;if(i&&i.type===t.type){if(i.json!==e){i.json=e;try{i.el.setConfig?.(JSON.parse(e))}catch{}}return i.el.hass=this._hass,i.el}const o=document.createElement("div");return o.className="preview-wait",o.textContent="Loading preview…",this._cp={el:o,type:String(t.type),json:e},(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(JSON.parse(e));i.hass=this._hass,i.preview=!0,i.addEventListener("ll-rebuild",t=>{t.stopPropagation(),this._cp=void 0,this.requestUpdate()}),this._cp?.el===o&&(this._cp={el:i,type:String(t.type),json:e})}catch{o.textContent="No preview for this card"}this.requestUpdate()})(),o}_preview(t){const e=JSON.stringify(t);let i=this._previews.get(e);return i?(i.hass=this._hass,i):(i=document.createElement("div"),i.className="preview-wait",i.textContent="Loading preview…",this._previews.set(e,i),(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(t);i.hass=this._hass,i.preview=!0,this._previews.set(e,i)}catch{i.textContent="No preview"}this.requestUpdate()})(),i)}_suggestions(t){if(!t.length)return[];const e=this._hass?.states??{},i=t=>e[t]&&isFinite(parseFloat(e[t].state))&&!!e[t].attributes?.unit_of_measurement,o=[];if(1===t.length){const e=t[0],s=e.split(".")[0];o.push({label:"Tile",cards:[{type:"tile",entity:e}]});const n={light:{type:"light",entity:e},climate:{type:"thermostat",entity:e},water_heater:{type:"thermostat",entity:e},humidifier:{type:"humidifier",entity:e},media_player:{type:"media-control",entity:e},camera:{type:"picture-entity",entity:e},weather:{type:"weather-forecast",entity:e,forecast_type:"daily"},alarm_control_panel:{type:"alarm-panel",entity:e},plant:{type:"plant-status",entity:e},todo:{type:"todo-list",entity:e},calendar:{type:"calendar",entities:[e]},person:{type:"entity",entity:e},image:{type:"picture-entity",entity:e}};return n[s]&&o.push({label:String(n[s].type).replace(/-/g," "),cards:[n[s]]}),i(e)&&(o.push({label:"Gauge",cards:[{type:"gauge",entity:e}]}),o.push({label:"Sensor",cards:[{type:"sensor",entity:e,graph:"line"}]}),o.push({label:"History graph",cards:[{type:"history-graph",entities:[e]}]})),["light","switch","input_boolean","fan","script","scene","lock","cover","button","input_button"].includes(s)&&o.push({label:"Button",cards:[{type:"button",entity:e}]}),o.push({label:"Entity",cards:[{type:"entity",entity:e}]}),o}o.push({label:"Entities list",cards:[{type:"entities",entities:t}]}),o.push({label:"Glance",cards:[{type:"glance",entities:t}]}),o.push({label:`A tile for each (${t.length} layers)`,cards:t.map(t=>({type:"tile",entity:t}))});const s=t.filter(i);return s.length&&o.push({label:"History graph",cards:[{type:"history-graph",entities:s}]}),o.push({label:"Tiles in a grid",cards:[{type:"grid",columns:Math.min(4,t.length),square:!1,cards:t.map(t=>({type:"tile",entity:t}))}]}),o}_entityTree(){const t=this._hass,e=`${this._entityIds().length}|${this._areaQuery}`;if(this._treeCache?.key===e&&this._treeCache.regs===t?.entities)return this._treeCache.tree;const i=this._buildTree();return this._treeCache={key:e,tree:i,regs:t?.entities},i}_buildTree(){const t=this._hass??{},e=this._areaQuery.trim().toLowerCase(),i=t.areas??{},o=t.devices??{},s=t.entities??{},n=/^(input_\w+|counter|timer|schedule|template|group|utility_meter|threshold|derivative|min_max)$/,a=new Map,r=(t,e,i,o,s)=>{let n=a.get(t);n||a.set(t,n={id:t,name:e,devices:new Map});let r=n.devices.get(i);r||n.devices.set(i,r={id:i,name:o,ents:[]}),r.ents.push(s)};for(const a of Object.keys(t.states??{}).sort()){const l=s[a];if(l&&(l.hidden||l.hidden_by||l.entity_category))continue;const c=l?.device_id?o[l.device_id]:void 0,d=l?.area_id??c?.area_id,h=d?i[d]:void 0,p=String(t.states[a].attributes?.friendly_name??a),u=c?c.name_by_user||c.name||"Device":"";e&&![a,p,u,h?.name??""].some(t=>t.toLowerCase().includes(e))||(h?r(`area:${d}`,h.name,c?`dev:${l.device_id}`:"dev:-",u||"Other",a):c?r("service"===c.entry_type?"un:services":"un:devices","service"===c.entry_type?"Unassigned: services":"Unassigned: devices",`dev:${l.device_id}`,u,a):n.test(a.split(".")[0])?r("un:helpers","Unassigned: helpers","dev:-","",a):r("un:entities","Unassigned: entities","dev:-","",a))}const l=[...a.values()].map(t=>({id:t.id,name:t.name,devices:[...t.devices.values()].sort((t,e)=>t.name.localeCompare(e.name))}));return l.sort((t,e)=>(t.id.startsWith("un:")?1:0)-(e.id.startsWith("un:")?1:0)||t.name.localeCompare(e.name))}_renderAddDialog(t){const e=this._addTab;return W`<div class="tabs add-tabs">
        <button class=${"entity"===e?"active":""} @click=${()=>this._addTab="entity"}>By entity</button>
        <button class=${"card"===e?"active":""} @click=${()=>this._addTab="card"}>By card</button>
      </div>
      ${"entity"===e?this._renderByEntity(t):this._renderByCard(t)}`}_renderByCard(t){const e=e=>{const i=e.trim();if(!i)return;const o=Object.keys(this._hass?.states??{}),s={type:i};if("custom:layer-card"===i)s.layers=[];else if("markdown"===i)s.content="New layer";else if(["vertical-stack","horizontal-stack","grid"].includes(i))s.cards=[];else if(["tile","entity","button","gauge","sensor","light","thermostat","media-control","picture-entity","weather-forecast"].includes(i)&&o.length){const t={light:"light.",thermostat:"climate.","media-control":"media_player.","weather-forecast":"weather.",gauge:"sensor.",sensor:"sensor.","picture-entity":"camera."};s.entity=o.find(e=>e.startsWith(t[i]??""))??o[0]}else["entities","glance","history-graph"].includes(i)&&o.length&&(s.entities=o.slice(0,3));this._useCards([s],t)};return W`<div class="by-card">
      <div class="quick-grid">${[["tile","Tile"],["entity","Entity"],["entities","Entities"],["button","Button"],["glance","Glance"],["gauge","Gauge"],["sensor","Sensor"],["history-graph","History graph"],["picture","Picture"],["picture-entity","Picture entity"],["markdown","Markdown"],["clock","Clock"],["weather-forecast","Weather"],["thermostat","Thermostat"],["light","Light"],["media-control","Media"],["map","Map"],["iframe","Web page"],["vertical-stack","Vertical stack"],["horizontal-stack","Horizontal stack"],["grid","Grid"],["custom:layer-card","Layer Card"]].map(([t,i])=>W`<button @click=${()=>e(t)}>${i}</button>`)}</div>
      <div class="pair">
        <input type="text" list="lc-custom-types" placeholder="Any card type, e.g. custom:mushroom-template-card" class="type-input"
          @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
        <datalist id="lc-custom-types">
          ${(window.customCards??[]).map(t=>W`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
        </datalist>
        <button @click=${t=>e(t.target.parentElement?.querySelector(".type-input")?.value??"")}>Use</button>
      </div>
      ${this._pickerReady&&this.lovelace?W`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
          ></hui-card-picker>`:W`<div class="muted">Home Assistant's card gallery isn't available here; pick a type above.</div>`}
    </div>`}_renderByEntity(t){return customElements.get("hui-suggestion-picker")?W`<hui-suggestion-picker
        class="ha-suggest"
        .hass=${this._hass}
        @suggestion-picked=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
        @browse-cards=${t=>{t.stopPropagation(),this._addTab="card"}}
      ></hui-suggestion-picker>`:this._renderOwnByEntity(t)}_renderOwnByEntity(t){const e=this._entityTree(),i=this._hass?.states??{},o=this._picked[0],s=t=>{const e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e},n=!!this._areaQuery.trim(),a=o?this._suggestions([o]):[],r=t=>customElements.get("state-badge")?W`<state-badge .hass=${this._hass} .stateObj=${i[t]}></state-badge>`:W`<span class="dot"></span>`,l=t=>String(i[t]?.attributes?.friendly_name??t);return W`<div class="by-entity">
      <div class="ent-side">
        <input type="search" class="ent-search" placeholder="Search entities" .value=${this._areaQuery}
          @input=${t=>this._areaQuery=t.target.value} />
        <div class="ent-tree">
          ${0===e.length?W`<div class="muted pad">No entities found.</div>`:J}
          ${e.map(t=>{const e=n||this._open.has(t.id),i=t.devices.reduce((t,e)=>t+e.ents.length,0);return W`<div class="area">
              <button class="tree-row area-head" @click=${()=>s(t.id)}>
                <span class="chev ${e?"open":""}">›</span><span class="tname">${t.name}</span><span class="count">${i}</span>
              </button>
              ${e?t.devices.map(e=>{const i="dev:-"===e.id,a=n||i||this._open.has(`${t.id}|${e.id}`);return W`${i?J:W`<button class="tree-row dev-head" @click=${()=>s(`${t.id}|${e.id}`)}>
                            <span class="chev ${a?"open":""}">›</span><span class="tname">${e.name}</span><span class="count">${e.ents.length}</span>
                          </button>`}
                      ${a?e.ents.map(t=>W`<button class="tree-row ent ${i?"flat":""} ${o===t?"sel":""}" @click=${()=>this._picked=[t]}>
                              ${r(t)}<span class="ent-text"><span class="tname">${l(t)}</span><span class="ent-id">${t}</span></span>
                            </button>`):J}`}):J}
            </div>`})}
        </div>
      </div>
      <div class="suggest">
        ${o?W`<div class="picked">${r(o)}<div class="ent-text"><b>${l(o)}</b><span class="ent-id">${o}</span></div>
                <button class="link" @click=${()=>this._picked=[]}>✕</button></div>
              <div class="sec-title">Suggested cards</div>
              <div class="sugg-grid">
                ${a.map(e=>W`<button class="sugg" @click=${()=>this._useCards(e.cards,t)}>
                    <div class="sugg-preview">${this._preview(e.cards[0])}</div>
                    <div class="sugg-label">${e.label}</div>
                  </button>`)}
              </div>
              <div class="browse">Didn't find the card you want? <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button></div>`:W`<div class="empty-sugg">
              <h3>Pick an entity</h3>
              <div class="muted">Choose an entity on the left to see cards that suit it.</div>
              <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button>
            </div>`}
      </div>
    </div>`}_swap(t,e){const i=[...this._layers];[i[t],i[e]]=[i[e],i[t]],this._setLayers(i)}_renderOverride(t,e,i,o){const s=s=>{const n=[...e.overrides??[]];null===s?n.splice(o,1):n[o]={...i,...s};const a=[...this._layers];a[t]=Fn({...a[t],overrides:n.length?n:void 0}),this._setLayers(a)},n=t=>{const e={...i.set??{},...t};for(const t of Object.keys(e))void 0===e[t]&&delete e[t];s({set:e})},a=this._ruleOf(t)===o,r=i.set?.animation;return W`<div class="override ${a?"editing":""}">
      <div class="override-head">
        <input class="state-name" type="text" .value=${i.name??""} placeholder=${`State ${o+1}`}
          @change=${t=>s({name:t.target.value.trim()||void 0})} />
        <button class=${a?"active-btn":""} title="Show this state on the canvas: moving, resizing, turning, colours and fading then go into it"
          @click=${()=>this._setRuleEdit(t,a?void 0:o)}>${a?"✓ Done":"✎ Edit on canvas"}</button>
        <button class="danger" @click=${()=>{void 0!==this._ruleOf(t)&&this._setRuleEdit(t,void 0),s(null)}}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],t=>s({conditions:t}))}
      <div class="muted">Animate into this state${void 0===e.transition?" (and back out of it)":""}</div>
      ${this._transitionFields(i.set?.transition,t=>n({transition:t}),"Instant")}
      <div class="grid2">
        <label>Animation in this state
          <select @change=${t=>{const e=t.target.value;n({animation:"none"===e?void 0:{...r??{},type:e,repeat:r?r.repeat:1}})}}>
            <option value="none" ?selected=${!r}>None</option>
            ${Object.entries(Ui).map(([t,e])=>W`<option value=${t} ?selected=${r?.type===t}>${e.label}</option>`)}
          </select>
        </label>
        ${r?W`<label>Plays
              <select @change=${t=>{const e=Number(t.target.value);n({animation:{...r,repeat:e>0?e:void 0}})}}>
                ${[[1,"Once, as it starts"],[2,"Twice"],[3,"3 times"],[0,"On a loop"]].map(([t,e])=>W`<option value=${t} ?selected=${(Number(r.repeat)||0)===t}>${e}</option>`)}
              </select>
            </label>`:J}
      </div>
      <details class="sub">
        <summary>All this state's settings (YAML)</summary>
        <div class="muted">e.g. opacity, blur, rotation, x, background, origin</div>
        ${this._yaml(i.set??{},t=>s({set:t??{}}))}
      </details>
    </div>`}_transitionFields(t,e,i="Off"){const o="object"==typeof t&&t?t:t?{duration:Number(t)}:{},s=t=>{const i={...o,...t};for(const t of Object.keys(i))void 0!==i[t]&&""!==i[t]&&0!==i[t]||delete i[t];if(!Number(i.duration))return e(void 0);e(1===Object.keys(i).length?Number(i.duration):i)},n=t=>{const e=Number(t.target.value);return e>0?e:void 0};return W`<div class="grid3 tr-fields">
      <label>Time <span class="pair"><input type="number" min="0" step="50" .value=${o.duration?String(o.duration):""} placeholder=${i}
        @change=${t=>s({duration:n(t)})} /><span class="muted">ms</span></span></label>
      <label>Feel <select ?disabled=${!o.duration} @change=${t=>{const e=t.target.value;s({easing:"ease"===e?void 0:e})}}>
        ${Object.entries(zi).map(([t,e])=>W`<option value=${t} ?selected=${(o.easing??"ease")===t}>${e}</option>`)}
        ${o.easing&&!zi[o.easing]?W`<option value=${o.easing} selected>${o.easing}</option>`:J}
      </select></label>
      <label>Delay <span class="pair"><input type="number" min="0" step="50" .value=${o.delay?String(o.delay):""} placeholder="0" ?disabled=${!o.duration}
        @change=${t=>s({delay:n(t)})} /><span class="muted">ms</span></span></label>
    </div>`}_originField(t,e){const i=Oi(e.origin),o=(i,o)=>this._setOrigin(t,e,i,o),s="anchor"===Te().mode,n={"0,0":"Top left","50,0":"Top","100,0":"Top right","0,50":"Left","50,50":"Middle","100,50":"Right","0,100":"Bottom left","50,100":"Bottom","100,100":"Bottom right"};return W`<div class="origin-row">
      <span class="origin-label">Anchor point</span>
      <button class=${s?"active-btn":""} title=${s?"Confirm the anchor point (Enter)":"Move the anchor point on the canvas, then press ✓"}
        @click=${()=>{Te().mode=s?"move":"anchor",ze("state"),this.requestUpdate()}}>${s?"✓ Done":"⊕ Adjust"}</button>
      <div class="origin-grid" role="group" aria-label="Anchor point">
        ${[0,50,100].flatMap(t=>[0,50,100].map(e=>W`<button class=${i.x===e&&i.y===t?"on":""} title=${n[`${e},${t}`]}
          aria-label=${n[`${e},${t}`]} aria-pressed=${i.x===e&&i.y===t?"true":"false"} @click=${()=>o(e,t)}></button>`))}
      </div>
      <label>X <span class="pair"><input type="number" step="1" .value=${String(i.x)} @change=${t=>o(Number(t.target.value),i.y)} /><span class="muted">%</span></span></label>
      <label>Y <span class="pair"><input type="number" step="1" .value=${String(i.y)} @change=${t=>o(i.x,Number(t.target.value))} /><span class="muted">%</span></span></label>
    </div>
    <div class="muted">Rotation, slant and animations (spin, pulse, wobble) turn and scale around this point. ⊕ Adjust shows it on the canvas: drag it or click where it should go, then ✓.</div>`}_setOrigin(t,e,i,o){if(!Number.isFinite(i)||!Number.isFinite(o))return;const s=Oi(e.origin),n={origin:Ri(i,o)},a=Te().rects[t],r=Te().canvas;if(!e.folder&&a?.width&&!Ge(e.rotation)&&!Ge(e.x)&&!Ge(e.y)){const{dx:t,dy:l}=De(a,Number(e.rotation)||0,s,{x:i,y:o});(t||l)&&(n.x=Oe(a.left+t,r.width,e.x),n.y=Oe(a.top+l,r.height,e.y))}this._patchLayer(t,n)}_conditionsEditor(t,e){return customElements.get("ha-card-conditions-editor")?W`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${t}
        @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}
      ></ha-card-conditions-editor>`:this._yaml(t,t=>e(Array.isArray(t)?t:[]))}_yaml(t,e){return customElements.get("ha-yaml-editor")?W`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${t}
        @value-changed=${t=>{t.stopPropagation(),!1!==t.detail.isValid&&e(t.detail.value)}}
      ></ha-yaml-editor>`:W`<textarea
      .value=${JSON.stringify(t,null,2)}
      @change=${t=>{try{e(JSON.parse(t.target.value))}catch{}}}
    ></textarea>`}_renderCardEditor(t,e){return this._haReady?W`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${e.card}
        @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._patchLayer(t,{card:e.detail.config})}}
        @GUImode-changed=${On}
      ></hui-card-element-editor>`:W`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}`}_renderPicker(t){const e=e=>{const i=e.trim();if(!i)return;const o="custom:layer-card"===i?{type:i,layers:[]}:{type:i};this._patchLayer(t,{card:o}),this._panel="card"};return W`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${["tile","entity","button","picture","picture-entity","markdown","clock","weather-forecast","gauge","sensor"].map(t=>W`<button @click=${()=>e(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards??[]).map(t=>W`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
          </datalist>
          <button @click=${t=>e(t.target.previousElementSibling?.previousElementSibling?.value??"")}>Use</button>
        </div>
      </div>
      ${this._pickerReady&&this.lovelace?W`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&(this._patchLayer(t,{card:e.detail.config}),this._panel="card")}}
          ></hui-card-picker>`:J}
    `}}Dn.properties={hass:{attribute:!1},lovelace:{attribute:!1},workspace:{type:Boolean,reflect:!0},sheet:{type:String,reflect:!0},_picEntity:{state:!0},_config:{state:!0},_selected:{state:!0},_multi:{state:!0},_note:{state:!0},_addMenu:{state:!0},_addFind:{state:!0},_inline:{state:!0},_styleName:{state:!0},_panel:{state:!0},_sub:{state:!0},_yamlText:{state:!0},_yamlBusy:{state:!0},_swapEnts:{state:!0},_myDesigns:{state:!0},_renaming:{state:!0},_viewSec:{state:!0},_pops:{state:!0},_popTop:{state:!0},_haReady:{state:!0},_pickerReady:{state:!0},_dashWidth:{state:!0},_widthMode:{state:!0},_customWidth:{state:!0},_measured:{state:!0},_fxMenu:{state:!0},_fxOpen:{state:!0},_menu:{state:!0},_dropMenu:{state:!0},_ai:{state:!0},_imp:{state:!0},_new:{state:!0},_modal:{state:!0},_addTab:{state:!0},_areaQuery:{state:!0},_picked:{state:!0},_open:{state:!0}},Dn.STYLE_KEYS=["opacity","background","background_gradient","background_image","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","transition","animation"],Dn.SECTIONS={position:"Position and size",transform:"Transform",motion:"Motion",effects:"Effects",visibility:"Visibility conditions",overrides:"States (conditional)"},Dn.styles=n`
    .popable {
      position: relative;
    }
    .popable > .pop-btn {
      position: absolute;
      top: -9px;
      right: 2px;
      z-index: 2;
      padding: 0 5px;
      font-size: 12px;
      opacity: 0.55;
    }
    .popable:hover > .pop-btn {
      opacity: 1;
    }
    .clip-base {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .clip-btn:not(.on) {
      opacity: 0.35;
    }
    .clip-btn.on {
      color: var(--primary-color, #03a9f4);
    }
    .clip-mark {
      margin-right: 4px;
      color: var(--primary-color, #03a9f4);
      font-weight: 700;
    }
    .sec-out {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border: 1px dashed var(--divider-color, #ccc);
      border-radius: 6px;
      font-size: 12px;
      color: var(--secondary-text-color, #777);
    }
    .sec-out button {
      margin-left: auto;
    }
    .canvas-unit {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .canvas-unit > .pop-btn {
      position: absolute;
      right: 0;
      top: 0;
      z-index: 1;
    }
    .tabs .tab-gap {
      flex: 1;
    }
    .pop-btn {
      margin-left: auto;
      padding: 2px 8px;
      cursor: pointer;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 5px;
      background: var(--secondary-background-color, #f3f3f3);
      color: inherit;
      font-size: 14px;
      line-height: 1.2;
    }
    .panel-title {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .float {
      box-sizing: border-box;
      position: fixed;
      z-index: 50;
      display: flex;
      flex-direction: column;
      min-width: 260px;
      min-height: 120px;
      max-width: 96vw;
      max-height: 94vh;
      resize: both;
      overflow: hidden;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      border: 1px solid #444;
    }
    .float-bar {
      flex: none;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px 6px 12px;
      background: #323232;
      color: #fff;
      cursor: move;
      user-select: none;
      touch-action: none;
    }
    .float-title {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 500;
    }
    .float-bar button {
      cursor: pointer;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid #222;
      background: #4a4a4a;
      color: #fff;
      font: inherit;
      font-size: 12px;
    }
    .float-body {
      flex: 1;
      overflow: auto;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .float-body > .panel {
      border: none;
      padding: 0;
    }
    .pic-field {
      display: flex;
      gap: 6px;
      align-items: flex-end;
    }
    .pic-field > label:first-child {
      flex: 1;
      min-width: 0;
    }
    .pic-field {
      flex-wrap: wrap;
    }
    .pic-entity {
      display: grid;
      gap: 6px;
      padding: 8px;
      margin-top: 4px;
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
    }
    .upload-error {
      color: var(--error-color, #db4437);
      font-size: 12px;
    }
    .upload-btn {
      flex: none;
      cursor: pointer;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
      white-space: nowrap;
      font-size: 13px;
    }
    :host {
      display: block;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .stage {
      position: relative;
      user-select: none;
      overflow: hidden;
    }
    .scaler {
      position: absolute;
      left: 0;
      top: 0;
      transform-origin: 0 0;
    }
    .scaler > layer-card {
      display: block;
      width: 100%;
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    .width-row {
      align-items: center;
      margin-top: 0;
    }
    label.inline {
      flex-direction: row;
      align-items: center;
      gap: 6px;
    }
    .scaler > layer-card {
      pointer-events: none;
    }
    .overlay {
      position: absolute;
      outline: none;
      touch-action: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      border: calc(1px * var(--inv, 1)) dashed rgba(127, 127, 127, 0.6);
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: var(--lc-accent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
    }
    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--lc-accent);
      box-sizing: border-box;
      border-radius: 2px;
    }
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; }
    .rotate {
      position: absolute;
      left: calc(50% - 6px);
      top: -30px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: var(--card-background-color, #fff);
      box-sizing: border-box;
      cursor: grab;
    }
    .rotate::after {
      content: "";
      position: absolute;
      left: 3px;
      top: 10px;
      width: 2px;
      height: 16px;
      background: var(--lc-accent);
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: 100%;
      margin-bottom: 2px;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      white-space: nowrap;
      pointer-events: none;
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: 1px; }
    .guide.h { left: 0; right: 0; height: 1px; }
    .hint,
    .muted {
      color: var(--secondary-text-color, #777);
      font-size: 12px;
    }
    :host([workspace]) .panels {
      flex-direction: column;
      align-items: stretch;
    }
    :host([workspace]) .panel {
      flex: none;
      width: 100%;
    }
    .panel,
    .grid2 > *,
    .pair > input,
    .pair > select {
      min-width: 0;
    }
    .panels {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: flex-start;
    }
    .panel {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
      padding: 8px;
      box-sizing: border-box;
    }
    .panel.layers {
      flex: 1 1 200px;
    }
    .panel.settings {
      flex: 2 1 300px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .panel-title {
      font-weight: 600;
      margin-bottom: 6px;
    }
    .layer-row {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 6px;
      border-radius: 6px;
      cursor: pointer;
    }
    .layer-row:hover {
      background: rgba(127, 127, 127, 0.1);
    }
    .layer-row.selected {
      background: rgba(3, 169, 244, 0.15);
      outline: 1px solid var(--lc-accent);
    }
    .grip {
      cursor: grab;
      color: var(--secondary-text-color, #999);
      letter-spacing: -2px;
    }
    .name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dim {
      opacity: 0.5;
    }
    .icon {
      border: none;
      background: none;
      padding: 2px 4px;
      cursor: pointer;
      color: inherit;
      font-size: 13px;
    }
    .icon.off {
      opacity: 0.5;
    }
    .actions,
    .tabs,
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .tabs {
      margin-top: 0;
    }
    button {
      font: inherit;
      font-size: 13px;
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    button.active {
      border-color: var(--lc-accent);
      color: var(--lc-accent);
      font-weight: 600;
    }
    button.danger {
      color: var(--error-color, #db4437);
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    label.check {
      flex-direction: row;
      align-items: center;
      gap: 6px;
      color: var(--primary-text-color, #222);
      font-size: 13px;
    }
    .card-settings label {
      flex: 1 1 120px;
    }
    .top-actions {
      display: flex;
      gap: 8px;
      margin: 8px 0;
    }
    .top-actions .icon-btn {
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: transparent;
      color: var(--primary-text-color);
      font: 500 13px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .top-actions .icon-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .big-view {
      display: block;
      flex: 1;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent;
      color: var(--primary-color, #03a9f4);
      font: 500 14px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .link-btn {
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: 13px;
      padding: 0 4px;
      opacity: 0.55;
    }
    label.len {
      position: relative;
    }
    label.len .link-btn {
      position: absolute;
      right: 0;
      top: 0;
    }
    .layer-row .icon.on {
      color: var(--primary-color, #03a9f4);
    }
    .link-btn:hover {
      opacity: 1;
    }
    .with-link {
      display: flex;
      align-items: flex-start;
      gap: 4px;
    }
    .with-link > :first-child {
      flex: 1;
    }
    .binding {
      grid-column: 1 / -1;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 8px;
      padding: 8px 10px;
      margin: 6px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .binding-head {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
    }
    .binding-head .unlink {
      margin-left: auto;
      font-size: 12px;
      cursor: pointer;
    }
    .binding textarea {
      width: 100%;
      box-sizing: border-box;
      font-family: monospace;
    }
    .layer-row.multi {
      background: rgba(3, 169, 244, 0.12);
    }
    .group-tag {
      font-size: 10px;
      padding: 1px 6px;
      border-radius: 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .arrange {
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .arrange-row {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .arrange-row button {
      min-width: 32px;
      padding: 4px 8px;
      cursor: pointer;
    }
    .small-hint {
      font-size: 11px;
      margin-top: 6px;
    }
    .view-aids {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      margin: 4px 0 8px;
      font-size: 13px;
    }
    .saved-styles {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    .chip {
      display: inline-flex;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      border-radius: 14px;
      overflow: hidden;
    }
    .chip button {
      border: none;
      background: transparent;
      padding: 3px 8px;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    .chip .chip-x {
      opacity: 0.5;
      padding: 3px 6px;
    }
    .style-name {
      flex: 1;
    }
    .note {
      align-self: center;
      font-size: 12px;
    }
    .thumb {
      position: relative;
      display: inline-block;
      flex: none;
      width: 40px;
      height: 24px;
      border-radius: 3px;
      overflow: hidden;
      background: repeating-conic-gradient(rgba(127, 127, 127, 0.25) 0 25%, transparent 0 50%) 0 0 / 8px 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
    }
    .thumb-layer {
      position: absolute;
      box-sizing: border-box;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 1px;
    }
    .layer-row .twisty {
      border: none;
      background: none;
      padding: 0 2px;
      cursor: pointer;
      color: inherit;
      font-size: 12px;
    }
    .layer-row .kind {
      display: inline-flex;
      width: 40px;
      justify-content: center;
      font-weight: 700;
      opacity: 0.8;
    }
    .layer-row.container .name {
      font-weight: 500;
    }
    .scene-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0;
    }
    .scene-move {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
    }
    .scene-move input[type="number"] {
      width: 70px;
    }
    .layout-note {
      padding: 6px 10px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--lc-accent) 15%, transparent);
      font-size: 13px;
    }
    .layouts-row {
      align-items: center;
    }
    .card-bg-extra {
      border-left: 3px solid color-mix(in srgb, var(--lc-accent) 40%, transparent);
      padding-left: 10px;
    }
    .active-btn {
      background: var(--lc-accent) !important;
      color: #fff !important;
    }
    .primary-btn {
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      border: none;
      border-radius: 6px;
      padding: 6px 14px;
      cursor: pointer;
      font: inherit;
    }
    .stop-pos {
      flex: 0 0 auto;
      align-self: end;
    }
    .action-row {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      padding-top: 6px;
      margin-top: 6px;
    }
    .menu-back {
      position: fixed;
      inset: 0;
      z-index: 1000;
    }
    .ctx-menu {
      position: fixed;
      z-index: 1001;
      min-width: 210px;
      max-height: calc(100vh - 16px);
      overflow: auto;
      display: flex;
      flex-direction: column;
      padding: 4px;
      border-radius: 8px;
      background: #2b2b2b;
      color: #eee;
      border: 1px solid #444;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      font-size: 13px;
    }
    .ctx-menu button {
      text-align: left;
      background: none;
      border: none;
      color: inherit;
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font: inherit;
    }
    .ctx-menu button:hover:not(:disabled) {
      background: var(--lc-accent);
      color: #fff;
    }
    .ctx-menu button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .ctx-menu hr {
      border: none;
      border-top: 1px solid #444;
      margin: 4px 0;
      width: 100%;
    }
    .ctx-title {
      padding: 4px 12px 6px;
      color: #aaa;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .modal-back {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(0, 0, 0, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .modal {
      width: min(1100px, 94vw);
      height: min(86vh, 900px);
      display: flex;
      flex-direction: column;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }
    .gallery {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px;
    }
    .design-tile {
      display: flex;
      flex-direction: column;
      gap: 6px;
      text-align: left;
      padding: 10px;
      border-radius: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .design-tile:hover {
      border-color: var(--primary-color, #03a9f4);
    }
    .design-thumb {
      pointer-events: none;
      border-radius: 8px;
      overflow: hidden;
      background: #0002;
    }
    .design-form {
      display: grid;
      grid-template-columns: minmax(260px, 1fr) minmax(300px, 1.4fr);
      gap: 18px;
      align-items: start;
    }
    .design-fields {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .design-fields label {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .design-preview {
      pointer-events: none;
      border-radius: 10px;
      overflow: hidden;
    }
    .design-file {
      width: 100%;
    }
    button.link {
      background: none;
      border: none;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      padding: 0;
      font: inherit;
    }
    .modal.share {
      width: min(760px, 94vw);
      height: auto;
      max-height: 86vh;
    }
    .modal-head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      font-size: 16px;
    }
    .modal-head .spacer {
      flex: 1;
    }
    .modal-body {
      flex: 1;
      overflow: auto;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 0;
    }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 6px;
    }
    .quick-grid button {
      padding: 10px 6px;
    }
    .by-entity {
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 0;
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .seg-row {
      display: flex;
      gap: 0;
      margin: 6px 0;
    }
    .seg-row button {
      flex: 1;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: transparent;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .seg-row button:first-child {
      border-radius: 4px 0 0 4px;
    }
    .seg-row button:last-child {
      border-radius: 0 4px 4px 0;
    }
    .seg-row button.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: transparent;
    }
    .local-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 12px;
      margin: 6px 0;
    }
    hui-suggestion-picker.ha-suggest {
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .ent-side {
      display: flex;
      flex-direction: column;
      min-height: 0;
      border-right: 1px solid var(--divider-color, #e0e0e0);
    }
    .ent-search {
      margin: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      font: inherit;
    }
    .ent-tree,
    .suggest {
      overflow: auto;
      min-height: 0;
    }
    .ent-tree {
      padding: 0 8px 12px;
    }
    .suggest {
      padding: 16px;
    }
    .tree-row {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 6px 8px;
      border-radius: 8px;
      cursor: pointer;
    }
    .tree-row:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .tree-row .tname {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tree-row .count {
      font-size: 12px;
      opacity: 0.6;
    }
    .chev {
      display: inline-block;
      width: 12px;
      transition: transform 0.15s;
      opacity: 0.7;
    }
    .chev.open {
      transform: rotate(90deg);
    }
    .area-head {
      font-weight: 500;
    }
    .dev-head {
      padding-left: 24px;
    }
    .ent {
      padding-left: 40px;
    }
    .ent.flat {
      padding-left: 24px;
    }
    .ent.sel {
      background: color-mix(in srgb, var(--lc-accent) 18%, transparent);
    }
    .ent-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }
    .ent-id {
      font-size: 11px;
      opacity: 0.6;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dot {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--lc-accent) 25%, transparent);
      flex: 0 0 auto;
    }
    .picked {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--secondary-background-color, #f5f5f5);
    }
    .sec-title {
      margin: 16px 0 8px;
      font-size: 14px;
      font-weight: 500;
      opacity: 0.8;
    }
    .sugg-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
    }
    .sugg {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      padding: 10px;
      cursor: pointer;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
    }
    .sugg:hover {
      border-color: var(--lc-accent);
      box-shadow: 0 0 0 1px var(--lc-accent);
    }
    .sugg-label {
      font-size: 13px;
      font-weight: 500;
      text-transform: capitalize;
    }
    .sugg-preview {
      pointer-events: none;
      max-height: 240px;
      overflow: hidden;
    }
    .browse {
      margin-top: 16px;
      opacity: 0.8;
    }
    .preview-wait {
      padding: 20px;
      text-align: center;
      opacity: 0.6;
    }
    .empty-sugg {
      padding: 60px 10px;
      text-align: center;
    }
    .pad {
      padding: 8px;
    }
    button.link {
      background: none;
      border: none;
      color: var(--lc-accent);
      cursor: pointer;
      padding: 0 4px;
      font: inherit;
    }
    .share-arrange {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .choice {
      padding: 12px 6px;
      border-radius: 8px;
      cursor: pointer;
    }
    .choice.on {
      background: var(--lc-accent);
      color: #fff;
    }
    .member-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .member {
      display: grid;
      grid-template-columns: 1.2fr 2.4fr auto auto;
      gap: 8px;
      align-items: center;
      padding: 4px 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .member.head {
      font-size: 12px;
      opacity: 0.7;
    }
    .member .show {
      display: flex;
      gap: 4px;
      align-items: center;
      flex-wrap: wrap;
    }
    .member .show input {
      min-width: 0;
      flex: 1;
    }
    .member .show input.small {
      flex: 0 0 60px;
    }
    .card-edit {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 16px;
      flex: 1;
      min-height: 0;
    }
    .card-edit-form {
      overflow: auto;
      min-height: 0;
    }
    .card-edit-preview {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-height: 0;
    }
    .cp-stage {
      flex: 1;
      overflow: auto;
      padding: 16px;
      border-radius: 10px;
      background: var(--primary-background-color, #f0f0f0);
      background-image: linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%),
        linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%);
      background-size: 20px 20px;
      background-position: 0 0, 10px 10px;
    }
    .cp-box {
      max-width: 100%;
      margin: 0 auto;
    }
    .cp-box > * {
      display: block;
      height: 100%;
    }
    @media (max-width: 800px) {
      .card-edit {
        grid-template-columns: 1fr;
      }
    }
    .card-type {
      margin-bottom: 6px;
    }
    .launcher {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 24px 8px;
    }
    .edit-btn {
      width: 100%;
      padding: 14px;
      font: 500 16px var(--ha-font-family-body, sans-serif);
      border: none;
      border-radius: 10px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
    }
    .design-size {
      flex: 1 1 100%;
    }
    .pair {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    /* A drop-down's list uses the field's colours, so it stays readable on a dark panel. */
    select option,
    select optgroup {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
    }
    input[type="text"],
    input[type="number"],
    select,
    textarea {
      font: inherit;
      font-size: 13px;
      color-scheme: inherit;
      padding: 4px 6px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      min-width: 0;
    }
    .pair input[type="number"] {
      flex: 1;
      width: 70px;
    }
    .pair input.small {
      flex: 0 0 64px;
    }
    .pair input[type="range"] {
      flex: 1;
    }
    textarea {
      width: 100%;
      min-height: 80px;
      font-family: monospace;
    }
    .section {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-top: 1px solid var(--divider-color, #eee);
      padding-top: 8px;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    summary {
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
    }
    .badge {
      display: inline-block;
      min-width: 16px;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--lc-accent);
      color: #fff;
      font-size: 11px;
      text-align: center;
    }
    .override {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .override-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
    }
    .override.editing {
      border-color: var(--lc-accent);
      box-shadow: 0 0 0 1px var(--lc-accent);
    }
    .override-head .state-name {
      flex: 1;
      min-width: 0;
      font-weight: 600;
    }
    .grid3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }
    .tr-fields input[type="number"] {
      width: 100%;
      min-width: 0;
    }
    .origin-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 6px;
    }
    .origin-row input[type="number"] {
      width: 60px;
    }
    .origin-grid {
      display: grid;
      grid-template-columns: repeat(3, 14px);
      gap: 3px;
      padding: 3px;
      border: 1px solid var(--divider-color, #888);
      border-radius: 4px;
    }
    .origin-grid button {
      width: 14px;
      height: 14px;
      min-width: 0;
      padding: 0;
      border-radius: 50%;
      border: 1px solid var(--divider-color, #888);
      background: transparent;
      cursor: pointer;
    }
    .origin-grid button.on {
      background: var(--lc-accent);
      border-color: var(--lc-accent);
    }
    .empty {
      padding: 8px;
    }
    .fx-head {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .fx-head .add-fx {
      margin-left: auto;
    }
    .fx-menu {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 6px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
    }
    .fx {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 2px 6px;
    }
    .fx.off .fx-name {
      opacity: 0.5;
    }
    .fx-row {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .fx-name {
      cursor: pointer;
      font-size: 13px;
    }
    .fx-defaults {
      display: flex;
      gap: 6px;
      margin-top: 6px;
    }
    .fx-defaults button {
      font-size: 12px;
    }
    .contour-pick {
      align-items: center;
    }
    .contour-ic {
      width: 26px;
      height: 26px;
      flex: none;
    }
    .fx-params {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 6px 0 4px 20px;
    }
    .icon.danger {
      color: var(--error-color, #db4437);
    }
    .quick {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 8px;
    }
    .quick .pair input {
      flex: 1;
    }

    .warn {
      background: rgba(255, 152, 0, 0.14);
      border: 1px solid rgba(255, 152, 0, 0.45);
      border-radius: 6px;
      padding: 8px 10px;
      font-size: 13px;
    }
    .ai-form textarea {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      padding: 8px;
      border-radius: 6px;
      resize: vertical;
    }
    .modal.new {
      width: min(1100px, 96vw);
    }
    .modal.new .modal-body {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .nd-presets {
      overflow: auto;
      min-height: 0;
    }
    .nd-side .actions {
      position: sticky;
      bottom: 0;
      padding: 10px 0 2px;
      background: var(--card-background-color, #2b2b2b);
    }
    :host([sheet]) .modal.new .modal-body {
      overflow: auto;
      display: block;
    }
    .new-doc {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: 170px 1fr 320px;
      gap: 18px;
      min-height: 0;
    }
    .nd-cats {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .np-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px;
    }
    .np {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 12px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #444);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
      text-align: center;
    }
    .np.on {
      border-color: var(--primary-color, #03a9f4);
      box-shadow: 0 0 0 1px var(--primary-color, #03a9f4) inset;
    }
    .np-art {
      height: 40px;
      display: flex;
      align-items: center;
    }
    .np-box {
      display: inline-block;
      border: 2px solid currentColor;
      border-radius: 3px;
      opacity: 0.7;
    }
    .nd-side {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border-left: 1px solid var(--divider-color, #444);
      padding-left: 18px;
      overflow: auto;
    }
    .nd-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .nd-row input[type="number"] {
      width: 80px;
    }
    .nd-moves {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .nd-moves .choice {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
      gap: 2px;
    }
    .nd-bgs,
    .nd-starts {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .nd-bg {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #444);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .nd-bg.on {
      border-color: var(--primary-color, #03a9f4);
    }
    .nd-bg .sw {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      border: 1px solid rgba(127, 127, 127, 0.5);
    }
    .nd-bg input[type="color"] {
      width: 20px;
      height: 18px;
      padding: 0;
      border: none;
      background: none;
    }
    :host([sheet]) .new-doc {
      grid-template-columns: 1fr;
    }
    :host([sheet]) .nd-cats {
      flex-direction: row;
      flex-wrap: wrap;
    }
    :host([sheet]) .nd-side {
      border-left: none;
      padding-left: 0;
    }
    .new-presets {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .new-size {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
      align-items: flex-end;
    }
    .new-size input[type="number"] {
      width: 80px;
    }
    .ai-mode {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 18px;
    }
    .ai-mode label {
      display: inline-flex !important;
      flex-direction: row !important;
      align-items: center;
      gap: 6px;
    }
    .ai-start {
      align-self: flex-start;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .ai-ideas {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .ai-ideas .chip {
      cursor: pointer;
    }

    /* ---------- phone: the side panel is a bottom sheet with one part showing (v1.0) ---------- */
    :host([sheet="add"]) .panel.settings,
    :host([sheet="add"]) .panel.layers > :not(.add-menu):not(.am-back),
    :host([sheet="layers"]) .panel.settings,
    :host([sheet="layers"]) .card-settings,
    :host([sheet="settings"]) .panel.layers,
    :host([sheet]) .split {
      display: none !important;
    }
    :host([sheet="layers"]) .panel.layers {
      flex: 1 !important;
      height: auto !important;
    }
    :host([sheet]) .add-menu {
      left: 0 !important;
      right: 0 !important;
      width: auto !important;
      top: calc(96px + var(--lc-st, 0px)) !important;
      bottom: 0 !important;
      max-height: none;
      border-radius: 0;
      padding: 10px 14px 30px;
      box-sizing: border-box;
      overflow: auto;
      min-width: 0;
    }
    :host([sheet]) .ctx-menu {
      left: 8px !important;
      right: 8px !important;
      top: auto !important;
      bottom: 66px !important;
      max-height: 60vh;
      overflow: auto;
      border-radius: 14px;
    }
    :host([sheet]) .ctx-menu button {
      padding: 10px 14px;
      font-size: 15px;
    }
    :host([sheet]) .layer-row {
      min-height: 50px;
      font-size: 15px;
    }
    :host([sheet]) .layer-row .grip {
      display: none;
    }
    :host([sheet]) .am-back {
      display: none;
    }
    :host([sheet]) .am-row button {
      min-height: 54px;
      font-size: 14px;
    }
    :host([sheet]) .am-row {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
    :host([sheet]) .am-row button {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    :host([sheet]) button,
    :host([sheet]) select,
    :host([sheet]) input:not([type="checkbox"]):not([type="radio"]):not([type="range"]) {
      min-height: 34px;
    }
    :host([sheet]) .modal {
      width: 100vw !important;
      max-width: 100vw !important;
      max-height: 92vh !important;
      border-radius: 14px 14px 0 0 !important;
      align-self: flex-end;
    }

    /* ---------- touch screens (tablets): finger-sized targets (v1.7) ---------- */
    :host([touch]) .layer-row {
      min-height: 44px;
    }
    :host([touch]) .layer-row .icon {
      min-width: 34px;
      min-height: 34px;
      font-size: 16px;
    }
    :host([touch]) .layer-row .grip {
      padding: 10px 6px;
      font-size: 16px;
    }
    :host([touch]) .icon-btn,
    :host([touch]) .add-btn,
    :host([touch]) .pop-btn {
      min-height: 36px;
      min-width: 40px;
    }
    :host([touch]) .link-btn {
      min-width: 30px;
      min-height: 30px;
      font-size: 15px;
    }
    :host([touch]) .ctx-menu {
      min-width: 250px;
    }
    :host([touch]) .ctx-menu button {
      padding: 11px 14px;
      font-size: 15px;
    }
    :host([touch]) .origin-grid {
      grid-template-columns: repeat(3, 26px);
      gap: 6px;
    }
    :host([touch]) .origin-grid button {
      width: 26px;
      height: 26px;
      min-height: 0;
    }
    :host([touch]) button,
    :host([touch]) select {
      min-height: 34px;
    }
    /* 16px and up: Safari zooms the whole page into a smaller field when it gets focus. */
    :host([touch]) input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),
    :host([touch]) select,
    :host([touch]) textarea {
      min-height: 36px;
      font-size: 16px;
      box-sizing: border-box;
    }
    :host([touch]) input[type="checkbox"],
    :host([touch]) input[type="radio"] {
      width: 20px;
      height: 20px;
    }
    :host([touch]) .tabs button,
    :host([touch]) .tab {
      min-height: 40px;
    }

    /* ---------- workspace side panel (v0.50) ---------- */
    :host([workspace]) {
      display: flex;
      flex-direction: column;
      min-height: 0;
      height: 100%;
      font-size: 13px;
    }
    :host([workspace]) .editor {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    :host([workspace]) .panels {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    :host([workspace]) .panel {
      border: none;
      border-radius: 0;
      margin: 0;
      background: transparent;
    }
    :host([workspace]) .panel.layers {
      flex: none;
      display: flex;
      flex-direction: column;
      min-height: 0;
      padding: 8px 12px 6px;
      box-sizing: border-box;
    }
    :host([workspace]) .panel.layers .list {
      flex: 1;
      min-height: 0;
      overflow: auto;
    }
    :host([workspace]) .panel.layers .panel-title {
      justify-content: space-between;
      font-weight: 600;
      font-size: 13px;
      margin-bottom: 6px;
    }
    .head-actions {
      display: flex;
      gap: 4px;
      align-items: center;
    }
    .head-actions button {
      cursor: pointer;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f3f3f3);
      color: inherit;
      font: inherit;
      font-size: 12px;
    }
    .head-actions button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .head-actions .danger {
      color: #e57373;
    }
    .split {
      flex: none;
      height: 6px;
      background: #1a1a1a;
      cursor: row-resize;
      touch-action: none;
    }
    .split:hover {
      background: var(--primary-color, #03a9f4);
    }
    :host([workspace]) .panel.settings {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 0;
    }
    :host([workspace]) .panel.settings > .tabs {
      flex: none;
      padding: 6px 12px 0;
      gap: 2px;
      border-bottom: 1px solid var(--divider-color, #ccc);
      margin: 0;
    }
    :host([workspace]) .panel.settings > .tabs > button:not(.pop-btn) {
      border: none;
      border-bottom: 2px solid transparent;
      border-radius: 0;
      background: transparent;
      padding: 8px 10px;
      color: var(--secondary-text-color, #777);
    }
    :host([workspace]) .panel.settings > .tabs > button.active {
      color: var(--primary-text-color, #212121);
      border-bottom-color: var(--primary-color, #03a9f4);
    }
    .tab-badge {
      font-size: 10px;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .add-menu {
      max-height: 60vh;
      overflow: auto;
      min-width: 280px;
    }
    .inline-back {
      position: fixed;
      inset: 0;
      z-index: 70;
    }
    .inline-text {
      position: fixed;
      z-index: 71;
    }
    .inline-text > layer-card-rte {
      position: absolute;
      inset: 0;
    }
    .am-back {
      position: fixed;
      inset: 0;
      z-index: 59;
    }
    :host([workspace]) .add-menu {
      position: fixed;
      z-index: 60;
      width: 340px;
      max-height: 70vh;
      background: #2b2b2b;
      border-color: #444;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      display: block;
    }
    .add-menu .am-find {
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 4px;
    }
    .am-group {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      opacity: 0.6;
      padding: 6px 6px 2px;
    }
    .am-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    .am-row button {
      justify-content: flex-start;
      text-align: left;
    }
    .am-ic {
      display: inline-block;
      width: 20px;
      text-align: center;
      margin-right: 4px;
    }
    .gap-row input {
      width: 56px;
    }
    .rep-list {
      max-height: 200px;
      overflow: auto;
    }
    .style-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 8px;
    }
    .chip {
      border-radius: 99px;
      padding: 3px 12px;
    }
    .chip.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: transparent;
    }
    .chip.add {
      opacity: 0.8;
      border-style: dashed;
    }
    .typo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 6px 10px;
      margin: 8px 0;
    }
    .typo-grid > :first-child {
      grid-column: span 3;
    }
    .align-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin: 8px 0;
    }
    .seg {
      display: inline-flex;
    }
    .seg button {
      border-radius: 0;
      min-width: 32px;
    }
    .seg button:first-child {
      border-radius: 6px 0 0 6px;
    }
    .seg button:last-child {
      border-radius: 0 6px 6px 0;
    }
    .seg button.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .design-tile-wrap {
      position: relative;
      display: flex;
    }
    .design-tile-wrap > .design-tile {
      flex: 1;
    }
    .tile-del {
      position: absolute;
      top: 6px;
      right: 6px;
      padding: 2px 7px;
      border-radius: 50%;
    }
    .multi-note {
      margin: 8px 12px 0;
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 12px;
      background: rgba(3, 169, 244, 0.15);
      color: var(--primary-text-color);
    }
    :host([workspace]) .tab-body {
      flex: 1;
      min-height: 0;
      overflow: auto;
      padding: 10px 14px 24px;
    }
    :host([workspace]) .tab-body .section {
      padding: 12px 0;
      border-bottom: 1px solid var(--divider-color, #ddd);
    }
    :host([workspace]) .tab-body .section:last-child {
      border-bottom: none;
    }
    .layer-row .grip {
      opacity: 0.7;
      cursor: grab;
      padding: 0 2px;
      font-size: 13px;
      letter-spacing: -3px;
    }
    .layer-row:hover .grip {
      opacity: 1;
    }
    .layer-row input.rename {
      flex: 1;
      min-width: 0;
      font: inherit;
      padding: 2px 6px;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 3px;
      background: var(--primary-background-color, #fff);
      color: inherit;
    }
    .layer-row .name.gone {
      display: none;
    }
    .card-summary {
      padding: 14px !important;
    }
    .card-summary .sum-title {
      font-weight: 600;
      font-size: 14px;
      margin-bottom: 10px;
    }
    .sum-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 6px 14px;
      margin-bottom: 14px;
    }
    .vwin {
      display: grid;
      grid-template-columns: 190px 1fr;
      min-height: 60vh;
      gap: 0;
    }
    .vside {
      display: flex;
      flex-direction: column;
      gap: 2px;
      border-right: 1px solid var(--divider-color, #ddd);
      padding-right: 10px;
    }
    .vgroup {
      font-weight: 600;
      margin: 10px 0 4px;
    }
    .vgroup:first-child {
      margin-top: 0;
    }
    .vnav {
      text-align: left;
      padding: 7px 10px;
      border: none;
      border-radius: 5px;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .vnav.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .vmain {
      padding: 0 4px 0 22px;
      min-width: 0;
    }
    .vmain h3 {
      margin: 0 0 12px;
      font-weight: 600;
    }
    .vsec {
      padding: 0 0 16px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--divider-color, #ddd);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .vsec.grid2 {
      display: grid;
    }
    .vsub {
      font-weight: 600;
    }
    .move-opts {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    .move-opt {
      display: flex;
      flex-direction: column;
      gap: 4px;
      align-items: flex-start;
      text-align: left;
      padding: 12px;
      border-radius: 8px;
      border: 1.5px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f6f6f6);
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .move-opt.on {
      border-color: var(--primary-color, #03a9f4);
      background: rgba(3, 169, 244, 0.14);
    }
    .move-opt .mi {
      font-size: 20px;
    }
    .page-grid {
      display: grid;
      gap: 6px;
    }
    .page-grid span {
      height: 30px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--secondary-background-color, #eee);
      font-size: 12px;
    }
    .page-grid span.first {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .perf-bar {
      height: 10px;
      border-radius: 5px;
      background: var(--secondary-background-color, #eee);
      overflow: hidden;
    }
    .perf-bar span {
      display: block;
      height: 100%;
    }
    .perf-bar .light {
      background: #66bb6a;
    }
    .perf-bar .medium {
      background: #ffb300;
    }
    .perf-bar .heavy {
      background: #e53935;
    }
    .perf-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .perf-item {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 10px;
      align-items: baseline;
    }
    .perf-tip {
      flex-basis: 100%;
      font-size: 12px;
      color: var(--secondary-text-color, #777);
    }
    .ts-table {
      display: grid;
      grid-template-columns: 90px 80px 90px 1fr;
      gap: 6px 10px;
      align-items: center;
    }
    .swap-row {
      display: grid;
      grid-template-columns: 1fr auto 1.4fr;
      gap: 8px;
      align-items: center;
    }
    .swap-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 10px 0;
    }
    .yaml-import textarea {
      width: 100%;
      box-sizing: border-box;
      font-family: ui-monospace, monospace;
    }
    .tips p {
      margin: 0 0 10px;
    }
    .modal.view {
      width: min(980px, 94vw);
    }
    .modal.bg-remove {
      width: min(980px, 94vw);
      height: auto;
      max-height: 90vh;
    }
    .bgr {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .bgr-methods {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    .bgr-methods .choice {
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: left;
      border: 1px solid var(--divider-color, #444);
    }
    .bgr-methods .choice.on .muted {
      color: inherit;
      opacity: 0.85;
    }
    .bgr-opts {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
    }
    .bgr-view {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .bgr-view figure {
      margin: 0;
    }
    .bgr-img {
      position: relative;
      height: min(46vh, 420px);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      background: #2a2a2a;
      overflow: hidden;
    }
    .bgr-img.checker {
      background: repeating-conic-gradient(#bbb 0 25%, #eee 0 50%) 0 0 / 20px 20px;
    }
    .bgr-img img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
    .bgr-busy {
      position: absolute;
      inset: auto 12px 12px;
      padding: 10px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.75);
      color: #fff;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .bgr-busy progress {
      width: 100%;
    }
    @media (max-width: 700px) {
      .bgr-methods,
      .bgr-view {
        grid-template-columns: 1fr;
      }
    }
    .modal.repeat,
    .modal.swap,
    .modal.save-design,
    .modal.yaml {
      width: min(720px, 94vw);
      height: auto;
      max-height: 86vh;
    }
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",Dn);const In=["nw","n","ne","e","se","s","sw","w"];class qn extends ct{constructor(){super(...arguments),this.layers=[],this.rects=[],this.W=0,this.H=0,this.scale=1,this.selected=-1,this.multi=[],this.grid=0,this.rulers=!1,this.mode="move",this._removing=-1,this._guides={x:[],y:[]},this._press=0,this._move=t=>{if(this._op&&t.pointerId===this._op.id)return void this._op.move(t);const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=this.scale||1;if(!e.moved){if(Math.hypot(t.clientX-e.startX,t.clientY-e.startY)<("touch"===t.pointerType?8:1))return;e.moved=!0,clearTimeout(this._press)}const o=(t.clientX-e.startX)*(e.factor??1)/i,s=(t.clientY-e.startY)*(e.factor??1)/i,n=e.rect,a=e.layer,{W:r,H:l}=this,c={},d=12;if("move"===e.mode){let d=n.left+o,h=n.top+s;const p=t.ctrlKey||t.metaKey;if(this.grid>0&&!p){const t=this.grid;d=Math.round(d/t)*t,h=Math.round(h/t)*t,this._guides={x:[],y:[]}}else if(p)this._guides={x:[],y:[]};else{const t=[0,r/2,r],o=[0,l/2,l],s=new Set([e.index,...e.others.map(t=>t.index)]);this.rects.forEach((e,i)=>{!s.has(i)&&e.width&&(t.push(e.left,e.left+e.width/2,e.left+e.width),o.push(e.top,e.top+e.height/2,e.top+e.height))});const a=function(t,e,i,o){const s=(t,e)=>{let i,s=0,n=o+1;for(const o of t)for(const t of e){const e=Math.abs(t-o);e<n&&(n=e,s=t-o,i=t)}return n<=o?{delta:s,guide:i}:{delta:0,guide:void 0}},n=s([t.left,t.left+t.width/2,t.left+t.width],e),a=s([t.top,t.top+t.height/2,t.top+t.height],i);return{left:t.left+n.delta,top:t.top+a.delta,guidesX:void 0===n.guide?[]:[n.guide],guidesY:void 0===a.guide?[]:[a.guide]}}({left:d,top:h,width:n.width,height:n.height},t,o,6/i);d=a.left,h=a.top,this._guides={x:a.guidesX,y:a.guidesY}}a.folder||(c.x=Oe(d,r,a.x),c.y=Oe(h,l,a.y)),this._readout={left:d,top:h+n.height,text:`x ${Math.round(d)}  y ${Math.round(h)} px`};const u=d-n.left,g=h-n.top,m=e.others.map(t=>({index:t.index,patch:this._strip(t.index,{x:Oe(t.rect.left+u,r,t.layer.x),y:Oe(t.rect.top+g,l,t.layer.y)})}));return void this._emit("lc-patch",{index:e.index,patch:c,commit:!1,more:m})}if("rotate"===e.mode){const[i,o]=this._anchorOnScreen(e.index,n);let s=(Number(a.rotation)||0)+je(i,o,t.clientX,t.clientY)-(e.angle0??0);s=((s+180)%360+360)%360-180,t.shiftKey&&(s=15*Math.round(s/15)),c.rotation=Math.round(s),this._readout={left:n.left,top:n.top+n.height,text:`${Math.round(Number(c.rotation))}°`}}else{let{left:i,top:h,width:p,height:u}=n;const g=Number(a.rotation??0)*Math.PI/180,m=Math.cos(g),f=Math.sin(g),b=g?o*m+s*f:o,v=g?-o*f+s*m:s;if(e.mode.includes("e")&&(p=Math.max(d,n.width+b)),e.mode.includes("s")&&(u=Math.max(d,n.height+v)),e.mode.includes("w")&&(p=Math.max(d,n.width-b),i=n.left+n.width-p),e.mode.includes("n")&&(u=Math.max(d,n.height-v),h=n.top+n.height-u),t.altKey&&(e.mode.includes("e")&&(p=Math.max(d,n.width+2*b)),e.mode.includes("w")&&(p=Math.max(d,n.width-2*b)),e.mode.includes("s")&&(u=Math.max(d,n.height+2*v)),e.mode.includes("n")&&(u=Math.max(d,n.height-2*v))),this.grid>0&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey&&!g){const t=this.grid,o=e=>Math.round(e/t)*t;if(e.mode.includes("e")&&(p=Math.max(d,o(i+p)-i)),e.mode.includes("s")&&(u=Math.max(d,o(h+u)-h)),e.mode.includes("w")){const t=n.left+n.width;i=o(i),p=Math.max(d,t-i)}if(e.mode.includes("n")){const t=n.top+n.height;h=o(h),u=Math.max(d,t-h)}}if(t.shiftKey&&2===e.mode.length&&n.height>0){const t=n.width/n.height;p/u>t?p=u*t:u=p/t,e.mode.includes("w")&&(i=n.left+n.width-p),e.mode.includes("n")&&(h=n.top+n.height-u)}if(t.altKey&&(i=n.left+(n.width-p)/2,h=n.top+(n.height-u)/2),g){const o=this._origin(a),s=o.x/100,r=o.y/100,l=t.altKey?.5:e.mode.includes("w")?1:e.mode.includes("e")?0:.5,c=t.altKey?.5:e.mode.includes("n")?1:e.mode.includes("s")?0:.5,d=(t,e)=>[t*m-e*f,t*f+e*m],[g,b]=d((l-s)*n.width,(c-r)*n.height),[v,y]=d((l-s)*p,(c-r)*u);i=n.left+s*n.width+g-s*p-v,h=n.top+r*n.height+b-r*u-y}if(this._readout={left:i,top:h+u,text:`${Math.round(p)} × ${Math.round(u)} px`},a.folder){const t=p/(n.width||1),o=u/(n.height||1),s=Math.sqrt(t*o),a=e.others.map(e=>{const a={x:Oe(i+(e.rect.left-n.left)*t,r,e.layer.x),y:Oe(h+(e.rect.top-n.top)*o,l,e.layer.y),width:Oe(e.rect.width*t,r,e.layer.width??"100%")};"auto"!==Ne(e.layer.height,"auto")&&(a.height=Oe(e.rect.height*o,l,e.layer.height));const c=e.layer.text;return c&&Number(c.size)>0&&(a.text={...c,size:Math.max(1,Math.round(Number(c.size)*s*10)/10)}),{index:e.index,patch:this._strip(e.index,a)}});return void this._emit("lc-patch",{index:e.index,patch:{},commit:!1,more:a})}if(i!==n.left&&(c.x=Oe(i,r,a.x)),h!==n.top&&(c.y=Oe(h,l,a.y)),p!==n.width&&(c.width=Oe(p,r,a.width??"100%")),u!==n.height){const t=Ne(a.height,"auto");c.height=Oe(u,l,a.height,"auto"===t?"px":t)}}this._emit("lc-patch",{index:e.index,patch:c,commit:!1})},this._up=t=>{if(this._op&&t.pointerId===this._op.id){const t=this._op;return this._op=void 0,this._readout=void 0,void t.end()}const e=this._drag;e&&t.pointerId===e.pointerId&&(clearTimeout(this._press),this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0,this._emit("lc-patch",{index:e.index,patch:{},commit:!0,more:e.others.map(t=>({index:t.index,patch:{}}))}))},this._key=t=>{const e=this.selected,i=this.layers[e];if(!i||this._locked(e))return;const o=t.shiftKey?10:1,s=(t,e)=>{if("px"===Ne(t))return`${Math.round(parseFloat(String(t))+e)}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,o=Number((i+e).toFixed(1));return"string"==typeof t?`${o}%`:o},n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!n)return;t.preventDefault(),t.stopPropagation();const a=t=>n[0]?{x:s(t.x,n[0]*o)}:{y:s(t.y,n[1]*o)},r=i.folder?this._folderMembers(e).map(t=>t.index):this.multi.filter(t=>t!==e&&this.layers[t]&&!this._locked(t)),l=r.map(t=>({index:t,patch:this._strip(t,a(this.layers[t]))}));this._emit("lc-patch",{index:e,patch:i.folder?{}:a(i),commit:!0,more:l})}}_emit(t,e){if("lc-patch"===t){const t=e,i=this.layers[t.index]?._bound;if(i?.length){const o={...t.patch};for(const t of i)delete o[t];e={...t,patch:o}}}this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_select(t){t!==this.selected&&(this.selected=t,this._emit("lc-select",t))}_locked(t){let e=this.layers[t];for(let t=0;e&&t<50;t++){if(e.locked)return!0;if(void 0===e.parent)return!1;e=this.layers.find(t=>t.id===e.parent)}return!1}_origin(t){return Oi(t?.origin)}_folderMembers(t){return Mo(this.layers,t).filter(t=>this.layers[t]&&!this.layers[t].folder&&!this._locked(t)&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}}))}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];JSON.stringify(e)!==JSON.stringify(this.multi)&&(this.multi=e,this._emit("lc-multi",e))}_under(t,e){const i=this.renderRoot,o=i.elementsFromPoint?.(t,e)??[],s=[];for(const t of o){const e=t.classList?.contains("box")?Number(t.dataset.i):NaN;Number.isInteger(e)&&!s.includes(e)&&s.push(e)}return s.sort((t,e)=>e-t)}_start(t,e,i){if(t.stopPropagation(),t.preventDefault(),"anchor"===this.mode)return void(e!==this.selected||this._locked(e)?(this._setMulti([]),this._select(e)):this._anchorDrag(t,e,!0));if("move"===i&&t.altKey&&!t.shiftKey&&!t.ctrlKey&&!t.metaKey){const i=this._under(t.clientX,t.clientY);if(i.length>1){const t=i.indexOf(this.selected);e=i[t<0?0:(t+1)%i.length]}}if("move"===i&&(t.shiftKey||t.ctrlKey||t.metaKey)){const t=this.multi.length?this.multi:this.selected>=0?[this.selected]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];return this._setMulti(i),void this._select(i.includes(e)?e:i[i.length-1]??-1)}if("move"===i&&!this.multi.includes(e)){const i=this.layers[e]?.group;this._setMulti(i&&!t.altKey?this.layers.flatMap((t,e)=>t.group===i?[e]:[]):[])}this._select(e),this.renderRoot.querySelector(".overlay")?.focus();const o=this.layers[e];if(!o||this._locked(e))return;this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId);const s=o.folder&&"rotate"!==i?this._folderMembers(e):"move"===i?this.multi.filter(t=>t!==e&&this.layers[t]&&!this._locked(t)&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}})):[];if(this._drag={index:e,mode:i,startX:t.clientX,startY:t.clientY,rect:{...this.rects[e]},layer:{...o},pointerId:t.pointerId,others:s},"rotate"===i){const[i,o]=this._anchorOnScreen(e);this._drag.angle0=je(i,o,t.clientX,t.clientY)}if(clearTimeout(this._press),"touch"===t.pointerType&&"move"===i){const i=t.clientX,o=t.clientY,s=t.pointerId;this._press=window.setTimeout(()=>{const t=this._drag;if(!t||t.index!==e||t.moved)return;this.cancelDrag();const n=t=>{t.stopPropagation(),t.preventDefault()};window.addEventListener("click",n,{capture:!0,once:!0});const a=t=>{t.pointerId===s&&(window.removeEventListener("pointerup",a,!0),window.removeEventListener("pointercancel",a,!0),setTimeout(()=>window.removeEventListener("click",n,{capture:!0}),250))};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),this._emit("lc-context",{index:e,x:i,y:o,under:this._under(i,o)})},550)}}_anchorOnScreen(t,e=this.rects[t]){const i=this.scale||1,o=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),s=this._origin(this.layers[t]);return[o.left+(e.left+e.width*s.x/100)*i,o.top+(e.top+e.height*s.y/100)*i]}_anchorPatch(t,e,i,o=this.rects[t],s){const n=this.layers[t],a={origin:Ri(e,i)};if(!n||n.folder||!o?.width)return a;const{dx:r,dy:l}=De(o,Number(n.rotation)||0,s??this._origin(n),{x:e,y:i});return(r||l)&&(a.x=Oe(o.left+r,this.W,n.x),a.y=Oe(o.top+l,this.H,n.y)),a}_anchorDrag(t,e,i=!1){const o=this.layers[e],s={...this.rects[e]},n=this._origin(o),a=(Number(o?.rotation)||0)*Math.PI/180,r=Math.cos(a),l=Math.sin(a),c=this.scale||1,d=this.renderRoot.querySelector(".overlay"),h=d.getBoundingClientRect();t.stopPropagation(),t.preventDefault(),d.setPointerCapture(t.pointerId);let p={};const u=t=>{const i=s.left+s.width*n.x/100,o=s.top+s.height*n.y/100,a=(t.clientX-h.left)/c-i,d=(t.clientY-h.top)/c-o,p=s.width*n.x/100+a*r+d*l,u=s.height*n.y/100-a*l+d*r;let g=p/(s.width||1)*100,m=u/(s.height||1)*100;if(!t.ctrlKey&&!t.metaKey){const t=(t,e)=>[0,50,100].find(i=>Math.abs((t-i)/100*e)<8/c);g=t(g,s.width)??g,m=t(m,s.height)??m}return g=Math.round(10*g)/10,m=Math.round(10*m)/10,this._readout={left:s.left,top:s.top+s.height,text:`Anchor ${g}% × ${m}%`},this._anchorPatch(e,g,m,s,n)};i&&(p=u(t),this._emit("lc-patch",{index:e,patch:p,commit:!1})),this._op={id:t.pointerId,move:t=>{p=u(t),this._emit("lc-patch",{index:e,patch:p,commit:!1})},end:()=>{this._emit("lc-patch",{index:e,patch:{},commit:!0})}}}cancelDrag(){clearTimeout(this._press);const t=this._drag;if(!t)return;this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0;const e=t=>({x:t.x,y:t.y,width:t.width,height:t.height,rotation:t.rotation,...t.text?{text:t.text}:{}});t.moved&&(this._emit("lc-patch",{index:t.index,patch:e(t.layer),commit:!1}),t.others.forEach(t=>this._emit("lc-patch",{index:t.index,patch:e(t.layer),commit:!1})))}_strip(t,e){const i=this.layers[t]?._bound;if(!i?.length)return e;const o={...e};for(const t of i)delete o[t];return o}remoteDrag(t,e=.5){const i=this.selected,o=this.layers[i],s=this.rects[i];if(!o||this._locked(i)||!s?.width)return!1;this.renderRoot.querySelector(".overlay")?.setPointerCapture(t.pointerId);const n=o.folder?this._folderMembers(i):this.multi.filter(t=>t!==i&&this.layers[t]&&!this._locked(t)&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}}));return this._drag={index:i,mode:"move",startX:t.clientX,startY:t.clientY,rect:{...s},layer:{...o},pointerId:t.pointerId,others:n,factor:e},!0}get dragging(){return!!this._drag?.moved}nudge(t,e=!1){this._key({key:t,shiftKey:e,preventDefault(){},stopPropagation(){}})}_local(t,e){const i=this.scale||1,o=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),s=-1===e?{left:0,top:0,width:this.W,height:this.H}:this.rects[e],n=Number(this.layers[e]?.rotation??0)*Math.PI/180,a=Math.cos(n),r=Math.sin(n),l=-1===e?{x:50,y:50}:this._origin(this.layers[e]),c=s.left+s.width*l.x/100,d=s.top+s.height*l.y/100,h=s.width*(.5-l.x/100),p=s.height*(.5-l.y/100),u=(t.clientX-o.left)/i-(c+h*a-p*r),g=(t.clientY-o.top)/i-(d+h*r+p*a);return[u*a+g*r,-u*r+g*a]}_beginOp(t,e,i,o){t.stopPropagation(),t.preventDefault();this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId),this._op={id:t.pointerId,move:t=>{const o=i(this._local(t,e),t);o&&this._emit("lc-patch",{index:e,patch:o,commit:!1})},end:()=>{const t=o?.()??{};this._emit("lc-patch",{index:e,patch:t,commit:!0})}}}_skewTan(t){const e=t=>Math.tan((Number(t)||0)*Math.PI/180);return[e(t.skew_x),e(t.skew_y)]}_renderTransform(t,e,i){const o=i.width,s=i.height,n=(e.warp??[]).map(t=>Number(t)||0),[a,r]=this._skewTan(e),l=(t,e)=>[t+a*e+o/2,r*t+e+s/2],c=[[-o/2,-s/2],[o/2,-s/2],[o/2,s/2],[-o/2,s/2]].map(([t,e],i)=>l(t+(n[2*i]??0)/100*o,e+(n[2*i+1]??0)/100*s)),d=[["n",0,-s/2],["e",o/2,0],["s",0,s/2],["w",-o/2,0]],h=(e,l)=>{const c=this._local(e,t),d=[...Array(8)].map((t,e)=>n[e]??0),h=1-a*r||1;this._beginOp(e,t,([t,e])=>{const n=t-c[0],p=e-c[1],u=(n-a*p)/h,g=(p-r*n)/h,m=[...d];return m[2*l]=Math.round(10*(d[2*l]+u/o*100))/10,m[2*l+1]=Math.round(10*(d[2*l+1]+g/s*100))/10,this._readout={left:i.left,top:i.top+i.height,text:"Perspective: drag corners · Enter to finish"},{warp:m}})},p=(n,l)=>{const c=this._local(n,t);this._beginOp(n,t,([t,n],d)=>{const h=t-c[0],p=n-c[1],u=t=>{let e=180*Math.atan(t)/Math.PI;return d.shiftKey&&(e=15*Math.round(e/15)),Math.max(-70,Math.min(70,Math.round(10*e)/10))};let g;return g="n"===l?{skew_x:u(a-h/(s/2))}:"s"===l?{skew_x:u(a+h/(s/2))}:"e"===l?{skew_y:u(r+p/(o/2))}:{skew_y:u(r-p/(o/2))},this._readout={left:i.left,top:i.top+i.height,text:`Slant ${g.skew_x??e.skew_x??0}° × ${g.skew_y??e.skew_y??0}°`},g})};return W`<svg class="tx-outline" width=${o} height=${s}><polygon points=${c.map(t=>t.join(",")).join(" ")}></polygon></svg>
      ${c.map(([t,e],i)=>W`<span class="txh corner" style="left:${t}px;top:${e}px" title="Drag for perspective" @pointerdown=${t=>h(t,i)}></span>`)}
      ${d.map(([t,e,i])=>{const[o,s]=l(e,i);return W`<span class="txh slant ${t}" style="left:${o}px;top:${s}px" title="Drag to slant" @pointerdown=${e=>p(e,t)}></span>`})}`}_renderCrop(t,e,i){const o={top:0,right:0,bottom:0,left:0,...e.crop??{}},s=i.width,n=i.height,a=(e,a)=>{const r=this._local(e,t),l={...o};this._beginOp(e,t,([t,e])=>{const o=(t-r[0])/s*100,c=(e-r[1])/n*100,d={...l},h=(t,e)=>Math.round(10*Math.max(0,Math.min(e,t)))/10;return"top"===a&&(d.top=h(l.top+c,99-l.bottom)),"bottom"===a&&(d.bottom=h(l.bottom-c,99-l.top)),"left"===a&&(d.left=h(l.left+o,99-l.right)),"right"===a&&(d.right=h(l.right-o,99-l.left)),this._readout={left:i.left,top:i.top+i.height,text:`Crop ${d.top}% ${d.right}% ${d.bottom}% ${d.left}%`},{crop:d}})},r=o.left/100*s,l=o.top/100*n,c=s-o.right/100*s,d=n-o.bottom/100*n;return W`<div class="dim" style="left:0;top:0;width:${s}px;height:${l}px"></div>
      <div class="dim" style="left:0;top:${d}px;width:${s}px;height:${n-d}px"></div>
      <div class="dim" style="left:0;top:${l}px;width:${r}px;height:${d-l}px"></div>
      <div class="dim" style="left:${c}px;top:${l}px;width:${s-c}px;height:${d-l}px"></div>
      <div class="crop-frame" style="left:${r}px;top:${l}px;width:${c-r}px;height:${d-l}px"></div>
      <span class="croph h" style="left:${(r+c)/2}px;top:${l}px" @pointerdown=${t=>a(t,"top")}></span>
      <span class="croph h" style="left:${(r+c)/2}px;top:${d}px" @pointerdown=${t=>a(t,"bottom")}></span>
      <span class="croph v" style="left:${r}px;top:${(l+d)/2}px" @pointerdown=${t=>a(t,"left")}></span>
      <span class="croph v" style="left:${c}px;top:${(l+d)/2}px" @pointerdown=${t=>a(t,"right")}></span>`}_renderMask(t,e,i){const o=e.mask;if(!o?.type)return J;const s=i.width,n=i.height,a=(t,e)=>null!=t&&""!==t&&Number.isFinite(Number(t))?Number(t):e,r=t=>({mask:{...o,...t}}),l=t=>Math.round(10*t)/10,c=([t,e])=>[t+s/2,e+n/2],d=[o.x,o.y,o.width,o.height,o.feather,o.density].every(t=>void 0===t),h=Math.min(s,n)||1,p="circle"===o.type&&d?.5*Math.sqrt((s*s+n*n)/2):a(o.width,100)/100*(h/2),u="circle"===o.type&&d?{width:l(p/(h/2)*100)}:{},g=a(o.x,50)/100*s,m=a(o.y,50)/100*n,f=e=>this._beginOp(e,t,(t,e)=>{const[o,a]=c(t);let d=o/(s||1)*100,h=a/(n||1)*100;if(!e.ctrlKey&&!e.metaKey){const t=this.scale||1,e=(e,i)=>[0,50,100].find(o=>Math.abs((e-o)/100*i)<8/t);d=e(d,s)??d,h=e(h,n)??h}return this._readout={left:i.left,top:i.top+i.height,text:`Mask centre ${l(d)}% × ${l(h)}%`},r({...u,x:l(d),y:l(h)})}),b=(t,e=g,i=m)=>W`<span class="mcentre ${t?"":"fixed"}" style="left:${e}px;top:${i}px" title=${t?"Mask centre: drag to move it (snaps to the middle and edges; Ctrl: no snap)":"Middle of the fade"}
        @pointerdown=${t?f:void 0}></span>`;if("image"===o.type)return b(!0);if("linear"===o.type){const e=a(o.angle,180)*Math.PI/180,c=Math.abs(s*Math.sin(e))+Math.abs(n*Math.cos(e)),d=Math.sin(e),h=-Math.cos(e),p=t=>[s/2+(t/100-.5)*c*d,n/2+(t/100-.5)*c*h],u=([t,e])=>l(Math.max(0,Math.min(100,100*((t*d+e*h)/(c||1)+.5)))),g=(e,o)=>this._beginOp(e,t,t=>{const e=u(t);return this._readout={left:i.left,top:i.top+i.height,text:`Fade ${"start"===o?"starts":"ends"} at ${e}%`},r({[o]:e})}),m=e=>this._beginOp(e,t,([t,e],o)=>{let s=(180*Math.atan2(t,-e)/Math.PI+360)%360;return s=o.shiftKey?15*Math.round(s/15):Math.round(s),this._readout={left:i.left,top:i.top+i.height,text:`Fade direction ${s}°`},r({angle:s})}),[f,v]=p(0),[y,_]=p(100),[x,w]=p(a(o.start,50)),[$,k]=p(a(o.end,100)),S=18/(this.scale||1);return W`<svg class="grad-line mask-line" width=${s} height=${n}>
          <line x1=${f} y1=${v} x2=${y} y2=${_} class="shadow"></line>
          <line x1=${f} y1=${v} x2=${y} y2=${_}></line>
        </svg>
        ${b(!1,s/2,n/2)}
        <span class="mstop" title="Where the fade starts: drag along the line" style="left:${x}px;top:${w}px" @pointerdown=${t=>g(t,"start")}></span>
        <span class="mstop end" title="Where the fade ends: drag along the line" style="left:${$}px;top:${k}px" @pointerdown=${t=>g(t,"end")}></span>
        <span class="gend" title="Drag to turn the fade (Shift: 15° steps)" style="left:${y+d*S}px;top:${_+h*S}px" @pointerdown=${m}></span>`}const v="circle"===o.type?p:a(o.width,100)/100*(s/2),y="circle"===o.type?p:a(o.height,a(o.width,100))/100*(n/2),_=(e,d)=>this._beginOp(e,t,t=>{const[e,p]=c(t);if("r"===d){const t=Math.hypot(e-g,p-m),o=l(t/(h/2)*100);return this._readout={left:i.left,top:i.top+i.height,text:`Mask size ${o}%`},r({...u,width:o})}const f=l("x"===d?Math.abs(e-g)/(s/2||1)*100:Math.abs(p-m)/(n/2||1)*100);this._readout={left:i.left,top:i.top+i.height,text:`Mask ${"x"===d?"width":"height"} ${f}%`};const b="x"===d&&void 0===o.height?{width:f,height:a(o.width,100)}:{};return r("x"===d?{...b,width:f}:{height:f})}),x="radial"===o.type?[a(o.start,50),a(o.end,100)]:[100];return W`<svg class="grad-line mask-line" width=${s} height=${n}>
        ${x.map(t=>W`<ellipse cx=${g} cy=${m} rx=${v*t/100} ry=${y*t/100} class="shadow"></ellipse>
          <ellipse cx=${g} cy=${m} rx=${v*t/100} ry=${y*t/100}></ellipse>`)}
      </svg>
      ${b(!0)}
      ${"circle"===o.type?W`<span class="msize" title="Drag to resize the circle" style="left:${g+v}px;top:${m}px" @pointerdown=${t=>_(t,"r")}></span>`:W`<span class="msize" title="Drag to change the width" style="left:${g+v}px;top:${m}px" @pointerdown=${t=>_(t,"x")}></span>
            <span class="msize" title="Drag to change the height" style="left:${g}px;top:${m+y}px" @pointerdown=${t=>_(t,"y")}></span>`}`}_gradTarget(t){const e=this.gradEdit.key;if("card"===e)return{g:this.cardGradient,send:t=>({background_gradient:t})};if(!t)return{send:()=>({})};if("shape"===e)return{g:t.shape?.gradient,send:e=>({shape:{...t.shape,gradient:e}})};if(e.startsWith("fx:")){const i=Number(e.slice(3)),o=pe(t),s=o[i];return s&&"gradient_overlay"===s.type?{g:Ft(s),send:t=>({effects:o.map((e,o)=>o===i?{...e,gradient:t}:e)})}:{send:()=>({})}}return{g:t.background_gradient,send:t=>({background_gradient:t})}}_renderGradient(t,e,i){const{g:o,send:s}=this._gradTarget(e);if(!o||(o.colors??[]).length<1)return J;const n=i.width,a=i.height,r=o.colors.length,l=o.colors.map((t,e)=>"number"==typeof o.stops?.[e]?o.stops[e]:r>1?e/(r-1)*100:0),c=(t,e)=>{const i=t.map((t,e)=>e).sort((t,i)=>e[t]-e[i]);return{colors:i.map(e=>t[e]),stops:i.map(t=>e[t])}};let d,h;const p="conic"===o.type,u="radial"===o.type;let g=0,m=0,f=0,b=0;const v=Math.max(12,.35*Math.min(n,a)),y=Number(o.angle??(p?0:180));if(p)h=t=>{const e=(y+3.6*t-90)*Math.PI/180;return[n/2+v*Math.cos(e),a/2+v*Math.sin(e)]},d=([t,e])=>{const i=(180*Math.atan2(t,-e)/Math.PI-y+720)%360;return{pos:Math.round(i/3.6*10)/10,dist:Math.abs(Math.hypot(t,e)-v)}};else{if(u)f=Math.sqrt(n*n+a*a)/2;else{const t=y*Math.PI/180,e=Math.abs(n*Math.sin(t))+Math.abs(a*Math.cos(t));f=Math.sin(t)*e/2,b=-Math.cos(t)*e/2,g=-f,m=-b}h=t=>[g+(f-g)*t/100+n/2,m+(b-m)*t/100+a/2],d=([t,e])=>{const i=f-g,o=b-m,s=((t-g)*i+(e-m)*o)/(i*i+o*o||1),n=Math.abs((t-g)*o-(e-m)*i)/Math.sqrt(i*i+o*o||1);return{pos:Math.round(10*Math.max(0,Math.min(100,100*s)))/10,dist:n}}}const _=(e,n)=>{this._beginOp(e,t,([t,e],a)=>{const r="end"===n?t:-t,l="end"===n?e:-e;let c=(180*Math.atan2(r,-l)/Math.PI+360)%360;return c=a.shiftKey?15*Math.round(c/15):Math.round(c),this._readout={left:i.left,top:i.top+i.height,text:`Angle ${c}°`},s({...o,angle:c})})},x=(e,n,a,r)=>{let l={colors:a,stops:r};const h=40/(this.scale||1);this._beginOp(e,t,t=>{const{pos:e,dist:a}=d(t),r=[...l.stops];return r[n]=e,l={colors:l.colors,stops:r},this._removing=a>h&&l.colors.length>2?n:-1,this._readout={left:i.left,top:i.top+i.height,text:this._removing>=0?"Let go to remove this colour":`${e}%`},s({...o,colors:l.colors,stops:r})},()=>{let t=l.colors,e=l.stops;return this._removing===n&&(t=t.filter((t,e)=>e!==n),e=e.filter((t,e)=>e!==n)),this._removing=-1,s({...o,...c(t,e)})})},w=e=>{const{pos:i}=d(this._local(e,t));let n=0;l.forEach((t,e)=>{Math.abs(t-i)<Math.abs(l[n]-i)&&(n=e)});const a=[...o.colors,o.colors[n]],r=[...l,i];x(e,a.length-1,a,r),this._emit("lc-patch",{index:t,patch:s({...o,colors:a,stops:r}),commit:!1})},$=o.colors.map((t,e)=>{const[i,s]=h(l[e]);return W`<span class="gstop ${this._removing===e?"removing":""}" title="Drag along the ${p?"ring":"line"}; drag away to remove"
        style="left:${i}px;top:${s}px;background:${t}" @pointerdown=${t=>x(t,e,[...o.colors],[...l])}></span>`}),k=18/(this.scale||1);if(p){const t=(y-90)*Math.PI/180,e=n/2+(v+k)*Math.cos(t),i=a/2+(v+k)*Math.sin(t);return W`<svg class="grad-line" width=${n} height=${a}>
          <circle cx=${n/2} cy=${a/2} r=${v} class="shadow"></circle>
          <circle cx=${n/2} cy=${a/2} r=${v}></circle>
          <line x1=${n/2} y1=${a/2} x2=${e} y2=${i}></line>
          <circle cx=${n/2} cy=${a/2} r=${v} class="hit" @pointerdown=${w}><title>Click to add a colour</title></circle>
        </svg>
        <span class="gend" title="Drag to turn the gradient" style="left:${e}px;top:${i}px" @pointerdown=${t=>_(t,"end")}></span>
        ${$}`}const[S,M]=h(0),[C,E]=h(100),L=Math.hypot(C-S,E-M)||1,A=(C-S)/L,T=(E-M)/L;return W`<svg class="grad-line" width=${n} height=${a}>
        <line x1=${S} y1=${M} x2=${C} y2=${E} class="shadow"></line>
        <line x1=${S} y1=${M} x2=${C} y2=${E}></line>
        <line x1=${S} y1=${M} x2=${C} y2=${E} class="hit" @pointerdown=${w}><title>Click to add a colour</title></line>
      </svg>
      ${u?J:W`<span class="gend" title="Drag to turn the gradient" style="left:${S-A*k}px;top:${M-T*k}px" @pointerdown=${t=>_(t,"start")}></span>
        <span class="gend" title="Drag to turn the gradient" style="left:${C+A*k}px;top:${E+T*k}px" @pointerdown=${t=>_(t,"end")}></span>`}
      ${$}`}_renderRulers(){const t=this.scale||1,e=[10,25,50,100,200,250,500].find(e=>e*t>=45)??1e3,i=[];for(let t=0;t<=this.W;t+=e)i.push(t);const o=[];for(let t=0;t<=this.H;t+=e)o.push(t);const s=this.rects[this.selected];return W`<div class="ruler top">
        ${i.map(t=>W`<span class="tick" style="left:${t}px"><i>${t}</i></span>`)}
        ${s?W`<span class="mark" style="left:${s.left}px;width:${s.width}px"></span>`:J}
      </div>
      <div class="ruler left">
        ${o.map(t=>W`<span class="tick" style="top:${t}px"><i>${t}</i></span>`)}
        ${s?W`<span class="mark" style="top:${s.top}px;height:${s.height}px"></span>`:J}
      </div>`}render(){const t=1/(this.scale||1);return W`<div
      class="overlay"
      tabindex="0"
      style="width:${this.W}px;height:${this.H}px;--inv:${t}"
      @pointermove=${this._move}
      @pointerup=${this._up}
      @pointercancel=${this._up}
      @keydown=${this._key}
      @pointerdown=${t=>{2!==t.button&&(this._setMulti([]),this._select(-1))}}
      @contextmenu=${t=>{t.preventDefault(),this._emit("lc-context",{index:-1,x:t.clientX,y:t.clientY,under:this._under(t.clientX,t.clientY)})}}
    >
      ${this.layers.map((t,e)=>{const i=this.rects[e];if(!i||!i.width)return J;const o=e===this.selected;if(t.folder&&(!o||"crop"===this.mode))return J;if(!o&&"transform"===this.mode&&this.layers[this.selected]?.folder)return J;const s=this._locked(e),n=this._origin(t),a=o&&!s&&"anchor"===this.mode&&!t._bound?.includes("rotation"),r=a||o&&!s&&(50!==n.x||50!==n.y)&&"crop"!==this.mode;return W`<div
          class="box ${o?"selected":""} ${this.multi.includes(e)?"multi":""} ${s?"locked":""} ${t.folder?"folder":""} ${a?"anchoring":""}"
          data-i=${e}
          style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${t.folder?1e4:o?9e3:e+1};transform:rotate(${Number(t.rotation??0)}deg);transform-origin:${n.x}% ${n.y}%"
          @dblclick=${t.folder?t=>{const i=this._under(t.clientX,t.clientY).filter(t=>t!==e&&!this.layers[t]?.folder);i.length&&(t.stopPropagation(),this._select(i[0]))}:void 0}
          title=${t.name??t.card?.type??t.shape?.type??(t.text?"Text":t.adjust?"Adjustment":"Layer")}
          @pointerdown=${t=>2!==t.button&&this._start(t,e,"move")}
          @contextmenu=${t=>{t.preventDefault(),t.stopPropagation(),this.multi.includes(e)||(this._setMulti([]),this._select(e)),this._emit("lc-context",{index:e,x:t.clientX,y:t.clientY,under:this._under(t.clientX,t.clientY)})}}
        >
          ${t.share?W`<button class="gear" title="Shared space options" @pointerdown=${t=>t.stopPropagation()}
                @click=${t=>{t.stopPropagation(),this._emit("lc-share",e)}}>⚙</button>`:J}
          ${o&&!s&&"transform"===this.mode?this._renderTransform(e,t,i):J}
          ${o&&!s&&"crop"===this.mode?this._renderCrop(e,t,i):J}
          ${o&&!s&&"move"===this.mode&&this.gradEdit?.index===e?this._renderGradient(e,t,i):J}
          ${o&&!s&&"move"===this.mode&&t.mask?.type&&!this.multi.length?this._renderMask(e,t,i):J}
          ${r?a?W`<span class="anchor" style="left:${n.x}%;top:${n.y}%" title="Anchor point: drag it, or click anywhere in the layer (snaps to corners, edges and middle; Ctrl: no snap); double-click for the middle"
                  @pointerdown=${t=>this._anchorDrag(t,e)}
                  @dblclick=${t=>{t.stopPropagation(),this._emit("lc-patch",{index:e,patch:this._anchorPatch(e,50,50),commit:!0})}}></span>`:W`<span class="anchor passive" style="left:${n.x}%;top:${n.y}%"></span>`:J}
          ${o&&!s&&"move"===this.mode?W`${In.map(t=>W`<span class="handle ${t}" @pointerdown=${i=>this._start(i,e,t)}></span>`)}${t._bound?.includes("rotation")?J:W`<span class="rotate" @pointerdown=${t=>this._start(t,e,"rotate")}></span>`}`:J}
          ${o?W`<span class="tag">${t.name??t.card?.type??t.shape?.type}</span>`:J}
        </div>`})}
      ${-1===this.gradEdit?.index&&"move"===this.mode&&this.W&&this.H?W`<div class="card-grad" style="width:${this.W}px;height:${this.H}px">${this._renderGradient(-1,void 0,{left:0,top:0,width:this.W,height:this.H})}</div>`:J}
      ${this.grid>0?W`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`:J}
      ${this.rulers?this._renderRulers():J}
      ${this._readout?W`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`:J}
      ${this._guides.x.map(t=>W`<div class="guide v" style="left:${t}px"></div>`)}
      ${this._guides.y.map(t=>W`<div class="guide h" style="top:${t}px"></div>`)}
    </div>`}}qn.properties={layers:{attribute:!1},rects:{attribute:!1},W:{type:Number},H:{type:Number},scale:{type:Number},selected:{type:Number},multi:{attribute:!1},grid:{type:Number},rulers:{type:Boolean},mode:{},gradEdit:{attribute:!1},cardGradient:{attribute:!1},_removing:{state:!0},_readout:{state:!0},_guides:{state:!0}},qn.styles=n`
    :host {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 10001;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .overlay {
      position: relative;
      outline: none;
      touch-action: none;
      user-select: none;
    }
    .grid {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background-image: linear-gradient(to right, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0),
        linear-gradient(to bottom, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0);
    }
    .ruler {
      position: absolute;
      pointer-events: none;
      background: rgba(30, 30, 30, 0.75);
      color: #fff;
      overflow: hidden;
    }
    .ruler.top {
      left: 0;
      right: 0;
      top: calc(-16px * var(--inv, 1));
      height: calc(16px * var(--inv, 1));
    }
    .ruler.left {
      top: 0;
      bottom: 0;
      left: calc(-16px * var(--inv, 1));
      width: calc(16px * var(--inv, 1));
    }
    .ruler .tick {
      position: absolute;
      border-left: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      height: 100%;
    }
    .ruler.left .tick {
      border-left: none;
      border-top: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      width: 100%;
      height: auto;
    }
    .ruler i {
      position: absolute;
      font: normal calc(9px * var(--inv, 1)) sans-serif;
      left: calc(2px * var(--inv, 1));
      top: 0;
    }
    .ruler.left i {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      left: 0;
      top: calc(2px * var(--inv, 1));
    }
    .ruler .mark {
      position: absolute;
      background: var(--lc-accent);
      opacity: 0.6;
    }
    .ruler.top .mark {
      top: 0;
      height: 100%;
    }
    .ruler.left .mark {
      left: 0;
      width: 100%;
    }
    .readout {
      position: absolute;
      z-index: 100000;
      margin-top: calc(6px * var(--inv, 1));
      padding: calc(2px * var(--inv, 1)) calc(6px * var(--inv, 1));
      border-radius: calc(4px * var(--inv, 1));
      background: rgba(0, 0, 0, 0.8);
      color: #fff;
      font: calc(11px * var(--inv, 1)) sans-serif;
      white-space: nowrap;
      pointer-events: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      /* Clean view: only the selected layer shows its box; others show a hint on hover. */
      border: calc(1px * var(--inv, 1)) solid transparent;
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: color-mix(in srgb, var(--lc-accent) 60%, transparent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    /* Locked layers let clicks through to the layers under them, even while selected (select them in the list). */
    .box.locked {
      pointer-events: none;
    }
    .box.folder.selected {
      border-style: dashed;
    }
    /* The anchor point layers turn and scale around. */
    .anchor {
      position: absolute;
      width: 14px;
      height: 14px;
      margin: -7px 0 0 -7px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: color-mix(in srgb, var(--card-background-color, #fff) 70%, transparent);
      box-sizing: border-box;
      cursor: crosshair;
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
      z-index: 2;
    }
    .anchor.passive {
      pointer-events: none;
      opacity: 0.75;
      width: 10px;
      height: 10px;
      margin: -5px 0 0 -5px;
    }
    .box.selected.anchoring {
      cursor: crosshair;
    }
    .anchor::before,
    .anchor::after {
      content: "";
      position: absolute;
      background: var(--lc-accent);
      left: 50%;
      top: 50%;
    }
    .anchor::before {
      width: 20px;
      height: 2px;
      margin: -1px 0 0 -10px;
    }
    .anchor::after {
      width: 2px;
      height: 20px;
      margin: -10px 0 0 -1px;
    }
    .box.multi {
      border: calc(2px * var(--inv, 1)) dashed var(--lc-accent);
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    /* Touch screens: bigger handles to grab (the workspace sets --lc-touch). */
    .handle,
    .rotate {
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
    }
    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--lc-accent);
      box-sizing: border-box;
      border-radius: 2px;
    }
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; transform-origin: 100% 100%; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; transform-origin: 50% 100%; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; transform-origin: 0 100%; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 0 50%; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; transform-origin: 0 0; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; transform-origin: 50% 0; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; transform-origin: 100% 0; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 100% 50%; }
    .rotate {
      position: absolute;
      left: calc(50% - 6px);
      top: -30px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: var(--card-background-color, #fff);
      box-sizing: border-box;
      cursor: grab;
      transform-origin: 50% 100%;
    }
    .rotate::after {
      content: "";
      position: absolute;
      left: 3px;
      top: 10px;
      width: 2px;
      height: 16px;
      background: var(--lc-accent);
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: 100%;
      margin-bottom: 2px;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      white-space: nowrap;
      pointer-events: none;
      transform-origin: 0 100%;
      font-family: var(--ha-font-family-body, sans-serif);
    }
    .gear {
      position: absolute;
      right: 4px;
      top: 4px;
      z-index: 3;
      scale: var(--inv, 1);
      transform-origin: 100% 0;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: none;
      background: var(--lc-accent);
      color: #fff;
      font-size: 15px;
      line-height: 26px;
      padding: 0;
      cursor: pointer;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
    }
    .tx-outline,
    .grad-line {
      position: absolute;
      left: 0;
      top: 0;
      overflow: visible;
      pointer-events: none;
    }
    .tx-outline polygon {
      fill: none;
      stroke: var(--lc-accent);
      stroke-width: calc(1.5px * var(--inv, 1));
      stroke-dasharray: calc(5px * var(--inv, 1));
    }
    .txh,
    .croph,
    .gend,
    .gstop {
      position: absolute;
      box-sizing: border-box;
      translate: -50% -50%;
      scale: var(--inv, 1);
      z-index: 2;
    }
    .txh {
      width: 12px;
      height: 12px;
      background: #fff;
      border: 2px solid var(--lc-accent);
    }
    .txh.corner {
      cursor: crosshair;
    }
    .txh.slant {
      border-radius: 50%;
      background: var(--lc-accent);
    }
    .txh.slant.n,
    .txh.slant.s {
      cursor: ew-resize;
    }
    .txh.slant.e,
    .txh.slant.w {
      cursor: ns-resize;
    }
    .dim {
      position: absolute;
      background: rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }
    .crop-frame {
      position: absolute;
      box-sizing: border-box;
      border: calc(1.5px * var(--inv, 1)) dashed #fff;
      outline: calc(1px * var(--inv, 1)) solid rgba(0, 0, 0, 0.5);
      pointer-events: none;
    }
    .croph {
      background: #fff;
      border: 1px solid #000;
    }
    .croph.h {
      width: 28px;
      height: 6px;
      cursor: ns-resize;
    }
    .croph.v {
      width: 6px;
      height: 28px;
      cursor: ew-resize;
    }
    .card-grad {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 9999;
      pointer-events: none;
    }
    .card-grad > * {
      pointer-events: auto;
    }
    .card-grad > svg {
      pointer-events: none;
    }
    .grad-line circle {
      fill: none;
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line circle.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line circle.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .grad-line line {
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line line.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line line.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .gend {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 2px solid #fff;
      background: rgba(0, 0, 0, 0.5);
      cursor: grab;
    }
    .gstop {
      width: 16px;
      height: 16px;
      border-radius: 3px;
      border: 2px solid #fff;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: ew-resize;
    }
    .mask-line ellipse {
      fill: none;
      stroke: #fff;
      stroke-width: calc(1.5px * var(--inv, 1));
      stroke-dasharray: calc(5px * var(--inv, 1));
    }
    .mask-line ellipse.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(3px * var(--inv, 1));
      stroke-dasharray: none;
    }
    .mcentre,
    .msize,
    .mstop {
      position: absolute;
      box-sizing: border-box;
      translate: -50% -50%;
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
      z-index: 3;
    }
    .mcentre {
      width: 14px;
      height: 14px;
      rotate: 45deg;
      border: 2px solid #fff;
      background: #e91e63;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: move;
    }
    .mcentre.fixed {
      cursor: default;
      pointer-events: none;
      width: 10px;
      height: 10px;
    }
    .msize {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid #e91e63;
      background: #fff;
      cursor: nwse-resize;
    }
    .mstop {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      border: 2px solid #fff;
      background: #000;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: grab;
    }
    .mstop.end {
      background: transparent;
    }
    .gstop.removing {
      opacity: 0.35;
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: calc(1px * var(--inv, 1)); }
    .guide.h { left: 0; right: 0; height: calc(1px * var(--inv, 1)); }
  `,customElements.get("layer-card-overlay")||customElements.define("layer-card-overlay",qn);class Wn extends ct{constructor(){super(...arguments),this.url="",this.fit="cover no-repeat",this.position="center",this.under="transparent",this._shown="",this._next="",this._fading=!1,this._loading=""}willUpdate(t){if(!t.has("url")||this.url===this._shown||this.url===this._loading)return;if(!this._shown)return void(this._shown=this.url);const e=this.url;this._loading=e;const i=new Image,o=()=>{this._loading===e&&(this._loading="",this._next=e,this._fading=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>this._fading=!0)),window.setTimeout(()=>{this._next===e&&(this._shown=e,this._next="",this._fading=!1)},1100))};i.onload=o,i.onerror=o,i.src=e}_bg(t){return`background: url("${t.replace(/"/g,"%22")}") ${this.position} / ${this.fit}, ${this.under}`}render(){return W`<div class="pic" style=${this._bg(this._shown)}></div>
      ${this._next?W`<div class="pic next ${this._fading?"in":""}" style=${this._bg(this._next)}></div>`:""}`}}Wn.properties={url:{},fit:{},position:{},under:{},_shown:{state:!0},_next:{state:!0},_fading:{state:!0}},Wn.styles=n`
    :host {
      display: block;
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      border-radius: inherit;
    }
    .pic {
      position: absolute;
      inset: 0;
    }
    .next {
      opacity: 0;
      transition: opacity 1s ease;
    }
    .next.in {
      opacity: 1;
    }
  `,customElements.get("layer-card-bg")||customElements.define("layer-card-bg",Wn);let Hn,Un=!1,Jn=0;const Vn=Element.prototype.getBoundingClientRect,Yn=Element.prototype.getClientRects;function Gn(t,e){const i=t.map(t=>t.style.getPropertyValue("transform")),o=t.map(t=>t.style.getPropertyPriority("transform"));Jn++;try{for(const e of t)e.style.setProperty("transform","none","important");return e()}finally{t.forEach((t,e)=>{i[e]?t.style.setProperty("transform",i[e],o[e]):t.style.removeProperty("transform")}),Jn--}}function Xn(t,e){const i=getComputedStyle(t),o=i.transform;if(!o||"none"===o)return new DOMMatrix;const s=new DOMMatrix(o),n=Gn(e,()=>Vn.call(t)),a=t.offsetWidth?n.width/t.offsetWidth:1,[r,l]=i.transformOrigin.split(" ").map(t=>parseFloat(t)||0),c=n.left+r*a,d=n.top+l*a;return(new DOMMatrix).translate(c,d).scale(a).multiply(s).scale(1/a).translate(-c,-d)}function Kn(t,e,i){if(!Hn)return;const o=Hn.inverse.transformPoint(new DOMPoint(e,i)),s=o.x/(o.w||1),n=o.y/(o.w||1),a=s-e,r=n-i,l=t;for(const[e,i]of[["clientX",s],["clientY",n],["x",s],["y",n],["pageX",l.pageX+a],["pageY",l.pageY+r]])Object.defineProperty(t,e,{value:i,configurable:!0})}function Zn(t){if(Hn=void 0,t.button>0)return;const e=t.composedPath();if(e.some(t=>t instanceof HTMLElement&&("LAYER-CARD-OVERLAY"===t.tagName||t.classList?.contains("tap"))))return;const i=function(t){const e=[];for(const i of t)i instanceof HTMLElement&&i.classList.contains("tf")&&e.unshift(i);return e}(e);if(!i.length)return;let o=new DOMMatrix;for(const t of i)o=o.multiply(Xn(t,i));o.isIdentity||(Hn={chain:i,inverse:o.inverse(),pointerId:t.pointerId},Kn(t,t.clientX,t.clientY))}function Qn(t){Hn&&("pointerId"in t&&t.pointerId!==Hn.pointerId||Kn(t,t.clientX,t.clientY))}function ta(t){if(!Hn)return;if("pointerId"in t&&t.pointerId!==Hn.pointerId)return;Kn(t,t.clientX,t.clientY);const e=Hn;setTimeout(()=>{Hn===e&&(Hn=void 0)},0)}function ea(t,e){let i=t;for(;i;){if(e.includes(i))return!0;i=i.assignedSlot??i.parentNode??i.host??null}return!1}const ia=t=>`url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}")`;const oa=new Map,sa=new Map;function na(t){const e=new Uint8Array(t);let i="";for(let t=0;t<e.length;t+=32768)i+=String.fromCharCode(...e.subarray(t,t+32768));return btoa(i)}async function aa(t){const e=await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}:wght@400;700&display=swap`).then(e=>e.ok?e:fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}&display=swap`)),i=await e.text(),o=i.split(/(?=\/\*)/).filter(t=>/\/\*\s*latin\s*\*\//.test(t));let s="";for(const t of o.length?o:[i]){const e=/url\((https:[^)]+)\)/.exec(t);if(!e)continue;const i=await(await fetch(e[1])).arrayBuffer();s+=t.replace(e[1],`data:font/woff2;base64,${na(i)}`)}return s}const ra=2;class la{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}class ca extends la{constructor(t){if(super(t),this.it=J,t.type!==ra)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===J||null==t)return this._t=void 0,this.it=t;if(t===U)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}ca.directiveName="unsafeHTML",ca.resultType=1;const da=(t=>(...e)=>({_$litDirective$:t,values:e}))(ca);function ha(t,e){const i=t.vw/t.pw,o=Math.min(t.vw/t.cw,t.vh/t.ch);return{min:Math.min(o,i*(e?.min_zoom??100)/100),max:Math.max(o,i*(e?.max_zoom??400)/100),fit:o,one:i}}function pa(t,e,i){const{min:o,max:s}=ha(e,i),n=Math.min(s,Math.max(o,t.s)),a=e.cw*n,r=e.ch*n;return{s:n,x:a<=e.vw?(e.vw-a)/2:Math.min(0,Math.max(e.vw-a,t.x)),y:r<=e.vh?(e.vh-r)/2:Math.min(0,Math.max(e.vh-r,t.y))}}function ua(t,e){const{fit:i,one:o}=ha(t,e),s="center"===e?.start?o:i;return pa({s:s,x:(t.vw-t.cw*s)/2,y:(t.vh-t.ch*s)/2},t,e)}function ga(t,e,i,o,s,n){const a=t.s*e;return pa({s:a,x:i-(i-t.x)/t.s*a,y:o-(o-t.y)/t.s*a},s,n)}function ma(t){return[`font-size:${Number(t.size??24)}px`,`font-weight:${t.weight??400}`,t.font?`font-family:${t.font}`:"",t.color?`color:${t.color}`:"",`text-align:${t.align??"left"}`,"justify-content:"+("center"===t.align?"center":"right"===t.align?"flex-end":"flex-start"),"align-items:"+("middle"===t.valign?"center":"bottom"===t.valign?"flex-end":"flex-start"),t.line_height?`line-height:${t.line_height}`:"",t.letter_spacing?`letter-spacing:${t.letter_spacing}px`:"",t.transform?`text-transform:${t.transform}`:"",t.padding?`padding:${t.padding}px;box-sizing:border-box`:""].filter(Boolean).join(";")}const fa="1.7.0";function ba(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t;if(!Array.isArray(e.layers))throw new Error("layer-card needs a `layers` list");return e.layers.forEach((t,e)=>{if(!t||"object"!=typeof t)throw new Error(`Layer ${e+1} is not an object`);if(t.shape){if("object"!=typeof t.shape||!t.shape.type)throw new Error(`Layer ${e+1}: \`shape\` needs a \`type\``)}else if(t.folder||t.share||t.adjust||t.text||t.picture||t.video||t.control);else if(!t.card||"object"!=typeof t.card||!t.card.type)throw new Error(`Layer ${e+1}${t.name?` (${t.name})`:""} needs a \`card\` with a \`type\`, or a \`shape\``);if(t.overrides&&!Array.isArray(t.overrides))throw new Error(`Layer ${e+1}: \`overrides\` must be a list`);if(t.visibility&&!Array.isArray(t.visibility))throw new Error(`Layer ${e+1}: \`visibility\` must be a list`)}),Je(e.aspect_ratio),Ue(e.height),e}let va=0;function ya(t){return!!(Number(t.rotation)||Number(t.skew_x)||Number(t.skew_y)||Array.isArray(t.warp)&&t.warp.some(t=>Number(t)))}class _a extends ct{constructor(){super(...arguments),this.preview=!1,this.expanded=!1,this._scene=null,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=t=>window.matchMedia(t).matches,this._editing=!1,this._inEditor=!1,this._selected=-1,this._multi=[],this._rects=[],this._scale=1,this._canvasH=0,this._layoutW=0,this._offsetX=0,this._expandBaseW=0,this._offsetY=0,this._zoom=0,this._panX=0,this._panY=0,this._fit=1,this._fxPrefix="lc-fx"+ ++va,this._configJson="",this._editorOpen=!1,this._showAll=Te().showAll,this._offscreen=!1,this._onTemplate=()=>{this._config&&this._recompute(!1)},this._onVisibility=()=>this._setOffscreen("hidden"===document.visibilityState||this._outOfView),this._outOfView=!1,this._onVideoBlocked=t=>{t.stopPropagation();const e=!!t.detail?.blocked,i=this.renderRoot;for(const o of t.composedPath())o instanceof HTMLElement&&o.getRootNode()===i&&("LAYER-CARD-VIDEO"===o.tagName||o.classList.contains("layer"))&&o.classList.toggle("lc-raise",e&&!this._editing)},this._onBusSelect=t=>{this._editing&&(this._selected=t.detail)},this._onBusMulti=t=>{this._editing&&(this._multi=t.detail??[])},this._onOverlayMulti=t=>{t.stopPropagation();const e=t.detail;this._multi=e,Te().multi=e,ze("multi",e)},this._onBusState=()=>{this.preview&&this._config?.scenes?.length&&(Te().scene||void 0)!==(this._scene??void 0)&&this._recompute(!0);const t=this._ruleEdit(),e=t?`${t.layer}:${t.rule}`:"";e!==this._ruleKey&&(this._ruleKey=e,this._config&&(this._playStates(),this._recompute(!0)));const i=Te().active>0;if(i!==this._editorOpen&&(this._editorOpen=i,this._config?.layers.some(t=>Yo(t))&&this.requestUpdate()),Te().showAll!==this._showAll){this._showAll=Te().showAll;for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this.expanded&&this._recompute(!0)}if(this.expanded){const t=Te();if(0===t.active)return void Oo?.close();if(t.configJson&&t.configJson!==this._configJson)try{this.setConfig(JSON.parse(t.configJson))}catch{}}this._checkEditing(),this._editing&&(this._measureEdit(),this.requestUpdate())},this._layout=()=>{const t=this._config;if(!t)return;const e=this._design(),i=this.clientWidth;let o=0,s=1,n=0,a=0;if(this.expanded){const t=this.clientHeight||this._availHeight(),r=48,l=!!(e&&e.width>0&&e.height>0);o=l?e.width:this._wantedWidth()||this._expandBaseW||Te().canvas.width||i-2*r,this._expandBaseW||(this._expandBaseW=o);const c=l?wo(e):this._canvasH;let d=Math.min((i-2*r)/o,c>0?(t-2*r)/c:1/0);(!isFinite(d)||d<=0)&&(d=1),this._fit=d,s=this._zoom>0?this._zoom:d,n=(i-o*s)/2+this._panX,a=Math.max(r/2,(t-c*s)/2)+this._panY}else if(e&&e.width>0&&e.height>0){o=e.width;const a=this._moveMode(),r=We({width:xo(e),height:wo(e)},i,this._availHeight(),t.fit??"width");if("map"===a&&i>0){const o={w:i,h:Math.round(wo(e)*r)};o.w===this._vp.w&&o.h===this._vp.h||(this._vp=o);const a=this._mapBox();a&&(this._mapView=this._mapView&&this._mapTouched?pa(this._mapView,a,t.map):ua(a,t.map)),s=this._mapView?.s??r,n=0}else if("horizontal"===a&&i>0){s=r,n=0;const t={w:i,h:Math.round(e.height*r)};t.w===this._vp.w&&t.h===this._vp.h||(this._vp=t)}else s=We({width:e.width,height:wo(e)},i,this._availHeight(),t.fit??"width"),n=Math.max(0,(i-e.width*s)/2)}else if(this._inEditor){const t=this._wantedWidth();t&&i&&(o=t,s=Math.min(1,i/t))}if(o!==this._layoutW&&(this._layoutW=o),Math.abs(s-this._scale)>5e-4&&(this._scale=s),Math.abs(n-this._offsetX)>.5&&(this._offsetX=n),Math.abs(a-this._offsetY)>.5&&(this._offsetY=a),this.expanded&&Math.abs(s-this._lastZoomSent)>5e-4&&(this._lastZoomSent=s,this.dispatchEvent(new CustomEvent("lc-zoom",{detail:{scale:s,fit:0===this._zoom}}))),this.expanded){const t=`${s.toFixed(4)}|${Math.round(n)}|${Math.round(a)}|${i}|${this.clientHeight}|${this._canvasH}`;t!==this._lastViewSent&&(this._lastViewSent=t,this.dispatchEvent(new CustomEvent("lc-view")))}const r=this.renderRoot?.querySelector(".canvas");r&&r.clientHeight!==this._canvasH&&(this._canvasH=r.clientHeight)},this._lastZoomSent=0,this._lastViewSent="",this._vp={w:0,h:0},this._roFrame=0,this._mapTouched=!1,this._hPage=0,this._vPage=0,this._onHScroll=t=>{const e=t.currentTarget,i=this._vp.w||e.clientWidth,o=i?Math.round(e.scrollLeft/i):0;o!==this._hPage&&(this._hPage=o),this.renderRoot?.querySelectorAll(".dots span").forEach((t,e)=>t.classList.toggle("on",e===o)),this._applyPins()},this._onOverlayPatch=t=>{t.stopPropagation();let e=t.detail;if(!this._config)return;if(-1===e.index)return this._config={...this._config,...e.patch},this._configJson=JSON.stringify(this._config),Te().configJson=this._configJson,this._recompute(!0),void ze("patch",e);const i=this._layoutId(),o=this.preview&&Te().scene||void 0,s=this._ruleEdit();if(s&&(s.layer===e.index||e.more?.some(t=>t.index===s.layer))){const t=this._config.layers,i=(e,i)=>e===s.layer?vo(t[e],i,s.rule):i;e={...e,patch:i(e.index,e.patch),more:e.more?.map(t=>({index:t.index,patch:i(t.index,t.patch)}))}}else if(o){const t=this._config.layers;e={...e,patch:mo(t[e.index],e.patch,o),more:e.more?.map(e=>({index:e.index,patch:mo(t[e.index],e.patch,o)}))}}else if(i){const t=this._config.layers;e={...e,patch:po(t[e.index],e.patch,i),more:e.more?.map(e=>({index:e.index,patch:po(t[e.index],e.patch,i)}))}}const n=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._config.layers[t.index]);if(n.length){const t=[...this._config.layers];for(const e of n)t[e.index]={...t[e.index],...e.patch};this._config={...this._config,layers:t},this._configJson=JSON.stringify(this._config),Te().configJson=this._configJson,this._recompute(!0)}ze("patch",e)},this._onOverlayDbl=t=>{const e=this._selected,i=this._config?.layers[e];if(!i?.text||!this.expanded||this._typing===e)return;const o=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]:not(.ghost)`),s=o?.getBoundingClientRect();!s||t.clientX<s.left-4||t.clientX>s.right+4||t.clientY<s.top-4||t.clientY>s.bottom+4||(t.stopPropagation(),this._startTextEdit(e,!1))},this._typing=-1,this._onTextRequest=t=>{const e=t.detail;this.expanded&&requestAnimationFrame(()=>this._startTextEdit(e.index,!!e.selectAll))},this._onTextEnd=()=>{this._typing<0||(this._typing=-1,this.renderRoot?.querySelectorAll(".text.typing").forEach(t=>t.classList.remove("typing")))},this._onOverlaySelect=t=>{t.stopPropagation();const e=t.detail;this._selected=e,Te().selected=e,ze("select",e)},this._pinFrame=0,this._scrollers=new Set,this._onScroll=()=>{this._pinFrame||(this._pinFrame=requestAnimationFrame(()=>{this._pinFrame=0,this._vertical(),this._applyPins()}))},this._fitRo=new ResizeObserver(t=>{for(const e of t)this._fitOne(e.target)}),this._shownPics=new Map,this._onPicture=()=>{this._recompute(!1),this.requestUpdate()},this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const t=!this.preview&&new URLSearchParams(window.location.search).has("edit");t!==this._editMode&&(this._editMode=t)},this._scaleRo=new ResizeObserver(t=>{for(const e of t){const t=e.target,i=t.querySelector(":scope > .scale-box, :scope > .clip > .scale-box"),o=Number(t.dataset.bw),s=Number(t.dataset.bh);i&&o&&s&&(i.style.transform=`scale(${t.clientWidth/o}, ${t.clientHeight/s})`)}}),this._ruleKey="",this._playTimer=0,this._local=new Map,this._onLocalAction=t=>{t.stopPropagation(),this._editing||this.runLocalAction(t.detail)},this._clipping=-1,this._clipBoxes=new Map,this._sizes=new Map,this._folderBoxes=new Map,this._folderRo=new ResizeObserver(()=>this._measureFolders()),this._warpRo=new ResizeObserver(t=>{let e=!1;for(const i of t){const t=i.target,o=Number(t.dataset.layer),s=t.offsetWidth,n=t.offsetHeight,a=this._sizes.get(o);a&&a.w===s&&a.h===n||(this._sizes.set(o,{w:s,h:n}),e=!0)}e&&this.requestUpdate()})}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(t){const e=ba(t);this._config=e,this._configJson=JSON.stringify(e),this._deps=this._collectDeps(e),this._checkEditing(),this._syncSlots(),this._listenMedia(),this._recompute(!0)}set hass(t){const e=this._hass;this._hass=t,this._inEditor&&!this.expanded&&Oo?.open&&function(t){t&&(Ro&&(Ro.hass=t),jo&&(jo.hass=t))}(t),this._slots.forEach((e,i)=>{e.el&&!1!==this._views[i]?.visible&&(e.el.hass=t)}),this._depsChanged(e,t)&&this._recompute(!1)}get configJson(){return this._configJson}_collectDeps(t){const e=new Set;for(const i of t.layers){if(!Ae(i.visibility,e))return;for(const t of i.overrides??[]){if(!Ae(t.conditions,e))return;for(const i of Object.values(t.set??{}))Ge(i)&&e.add(i.entity)}for(const t of Ve){const o=i[t];Ge(o)&&e.add(o.entity)}ri(i.text?.content,e),ri(i.picture?.url,e),ri(i.background_image?.url,e),ri(i.video?.url,e),ri(i.background_video?.url,e);for(const t of[i.picture?.fade_with,i.video?.entity,i.background_video?.entity,i.control?.entity])t&&e.add(t);for(const t of[...i.video?.play_when??[],...i.background_video?.play_when??[],...i.animation?.when??[]])for(const i of[t.entity,t.entity_id])"string"==typeof i&&e.add(i)}return ri(t.background_image?.url,e),ri(t.background_video?.url,e),t.background_video?.entity&&e.add(t.background_video.entity),[...e]}_depsChanged(t,e){if(!t||!this._deps||t.user!==e.user)return!0;for(const i of this._deps)if(t.states[i]!==e.states[i])return!0;return!1}get hass(){return this._hass}getCardSize(){const t=this._config?.height;return"string"==typeof t&&t.endsWith("px")?Math.max(1,Math.ceil(parseFloat(t)/50)):6}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}_childPreview(){return this.preview&&Te().showAll}_camerasPaused(){return this._offscreen||this._editorOpen&&!0===this._config?.layers.some(t=>Yo(t)&&!0!==t.live_in_editor)}_setOffscreen(t){t!==this._offscreen&&(this._offscreen=t,this._config?.layers.some(t=>Yo(t))&&this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.addEventListener("lc-video-blocked",this._onVideoBlocked),this.addEventListener("lc-local-action",this._onLocalAction),this._mapOff??=function(t){const e={pts:new Map,moved:!1,lastTap:-1/0,lastX:0,lastY:0};let i=-1/0;const o=e=>{const i=t.viewport()?.getBoundingClientRect();return{x:e.clientX-(i?.left??0),y:e.clientY-(i?.top??0)}},s=e=>{const i=t.viewport();return!!i&&e.composedPath().includes(i)&&!e.composedPath().some(t=>t instanceof HTMLElement&&t.classList?.contains("map-ui"))},n=()=>{const i=[...e.pts.values()],o=t.get();if(i.length>=2){const t=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1;e.start={v:o,x:0,y:0,d:t,cx:(i[0].x+i[1].x)/2,cy:(i[0].y+i[1].y)/2}}else e.start=1===i.length?{v:o,x:i[0].x,y:i[0].y,d:0,cx:0,cy:0}:void 0},a=i=>{t.box()&&s(i)&&("mouse"!==i.pointerType||0===i.button)&&(e.pts.set(i.pointerId,o(i)),1===e.pts.size&&(e.moved=!1),n(),e.pts.size>=2&&(e.moved=!0,t.cancelTap()))},r=i=>{if(!e.pts.has(i.pointerId)||!e.start)return;e.pts.set(i.pointerId,o(i));const s=t.box();if(!s)return;const n=[...e.pts.values()],a=e.start;if(n.length>=2&&a.d){const e=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y)||1,o=(n[0].x+n[1].x)/2,r=(n[0].y+n[1].y)/2,l=a.v.s*(e/a.d),c=(a.cx-a.v.x)/a.v.s,d=(a.cy-a.v.y)/a.v.s;return t.set(pa({s:l,x:o-c*l,y:r-d*l},s,t.cfg())),void i.preventDefault()}const r=n[0].x-a.x,l=n[0].y-a.y;if(e.moved||!(Math.hypot(r,l)<8)){if(!e.moved){e.moved=!0,t.cancelTap();try{t.el.setPointerCapture(i.pointerId)}catch{}}t.set(pa({s:a.v.s,x:a.v.x+r,y:a.v.y+l},s,t.cfg())),i.preventDefault()}},l=s=>{if(!e.pts.has(s.pointerId))return;const a=o(s);if(e.pts.delete(s.pointerId),e.moved)s.stopPropagation(),i=performance.now();else if(0===e.pts.size){const i=s.composedPath().some(t=>t instanceof HTMLElement&&(t.classList?.contains("tap")||"LAYER-CARD-CONTROL"===t.tagName)),o=performance.now();if(!i&&o-e.lastTap<300&&Math.hypot(a.x-e.lastX,a.y-e.lastY)<30){e.lastTap=0;const i=t.box(),o=t.cfg()?.double_tap??"zoom";if(i&&"none"!==o){const e=t.get(),{max:s}=ha(i,t.cfg());"reset"===o||e.s>=.98*s?t.set(ua(i,t.cfg()),!0):t.set(ga(e,2,a.x,a.y,i,t.cfg()),!0)}}else e.lastTap=o,e.lastX=a.x,e.lastY=a.y}0===e.pts.size?(e.start=void 0,t.idle()):n()},c=t=>{performance.now()-i<400&&(t.stopPropagation(),t.preventDefault())},d=e=>{if(!e.ctrlKey||!s(e))return;const i=t.box();if(!i)return;e.preventDefault();const n=o(e);t.set(ga(t.get(),Math.exp(.01*-e.deltaY),n.x,n.y,i,t.cfg())),t.idle()},h=t.el;return h.addEventListener("pointerdown",a,!0),h.addEventListener("pointermove",r,!0),h.addEventListener("pointerup",l,!0),h.addEventListener("pointercancel",l,!0),h.addEventListener("click",c,!0),h.addEventListener("wheel",d,{passive:!1,capture:!0}),()=>{h.removeEventListener("pointerdown",a,!0),h.removeEventListener("pointermove",r,!0),h.removeEventListener("pointerup",l,!0),h.removeEventListener("pointercancel",l,!0),h.removeEventListener("click",c,!0),h.removeEventListener("wheel",d,!0)}}({el:this,viewport:()=>"map"===this._moveMode()?this.renderRoot?.querySelector("ha-card"):null,box:()=>"map"===this._moveMode()?this._mapBox():void 0,cfg:()=>this._config?.map,get:()=>this._mapView??{s:this._scale||1,x:0,y:0},set:(t,e)=>this._setMapView(t,e),cancelTap:()=>{const t=this._tapState;t?.timer&&window.clearTimeout(t.timer),t?.pending&&window.clearTimeout(t.pending),this._tapState=void 0},idle:()=>this._mapIdle()}),this._editorOpen=Te().active>0,this._io||"undefined"==typeof IntersectionObserver||(this._io=new IntersectionObserver(([t])=>{this._outOfView=!t.isIntersecting,this._onVisibility()}),this._io.observe(this)),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._layout),this._hostRo||(this._hostRo=new ResizeObserver(()=>{cancelAnimationFrame(this._roFrame),this._roFrame=requestAnimationFrame(()=>this._layout())}),this._hostRo.observe(this)),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),window.addEventListener($e,this._onTemplate),this._listenMedia();const t=Te();this.preview||t.cards.add(this),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("state",this._onBusState),t.addEventListener("edit-text-request",this._onTextRequest),t.addEventListener("edit-text-end",this._onTextEnd),this._checkEditing()}disconnectedCallback(){super.disconnectedCallback(),this._mapOff?.(),this._mapOff=void 0,window.clearTimeout(this._springTimer),window.clearTimeout(this._snapTimer),this._unlistenScroll(),window.clearInterval(this._picTimer),this._picTimer=void 0,this._io?.disconnect(),this._io=void 0,document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._layout),this._hostRo?.disconnect(),this._hostRo=void 0,window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),window.removeEventListener($e,this._onTemplate),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia();const t=Te();t.cards.delete(this),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("state",this._onBusState),t.removeEventListener("edit-text-request",this._onTextRequest),t.removeEventListener("edit-text-end",this._onTextEnd),this._stopEditTimer(),this._pageDefs?.remove(),this._pageDefs=void 0}_checkEditing(){const t=Te(),e=!!this.preview&&t.active>0&&!!this._config&&t.configJson===this._configJson;e!==this._inEditor&&(this._inEditor=e,this._layout());const i=e&&this.expanded;i!==this._editing&&(this._editing=i,i?(this._selected=t.selected,this._multi=t.multi,this._editTimer=window.setInterval(()=>this._measureEdit(),1e3)):this._stopEditTimer(),this._layout())}_stopEditTimer(){this._editTimer&&window.clearInterval(this._editTimer),this._editTimer=void 0}_wantedWidth(){const t=Te();return"custom"===t.widthMode?Math.max(100,t.customWidth):"auto"===t.widthMode?t.dashWidth:0}_availHeight(){const t=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56;return window.innerHeight-t-16}_moveMode(){const t=this._config;if(!t||this.expanded||this._inEditor||this._editing)return;const e=this._design();if(!e||!(e.width>0&&e.height>0))return;const i=t.movement??((e.pages??1)>1?"vertical":void 0);return"horizontal"===i?(e.pages_across??1)>1?"horizontal":void 0:"vertical"===i?(e.pages??1)>1?"vertical":void 0:"map"===i?"map":void 0}_mapBox(){const t=this._design();if(t&&this._vp.w&&this._vp.h)return{vw:this._vp.w,vh:this._vp.h,cw:t.width,ch:t.height,pw:xo(t),ph:wo(t)}}_setMapView(t,e=!1){this._mapView=t,this._mapTouched=!0,this._scale=t.s,window.clearTimeout(this._springTimer),this._applyMap(e)}_applyMap(t=!1){const e=this._mapView,i=this.renderRoot?.querySelector(".scaler");if(!e||!i)return;i.style.transition=t?"transform 0.35s ease":"",i.style.transform=`translate(${e.x}px, ${e.y}px) scale(${e.s})`,t&&window.setTimeout(()=>i.style.transition="",400);const o=this._mapBox(),s=this.renderRoot?.querySelector(".mm-view");if(s&&o){const t=Math.max(0,-e.x/e.s/o.cw),i=Math.max(0,-e.y/e.s/o.ch);s.style.left=100*t+"%",s.style.top=100*i+"%",s.style.width=100*Math.min(1-t,o.vw/e.s/o.cw)+"%",s.style.height=100*Math.min(1-i,o.vh/e.s/o.ch)+"%"}const n=this.renderRoot?.querySelector(".map-reset");if(n&&o){const t=ua(o,this._config?.map);n.classList.toggle("off",Math.abs(t.s-e.s)<.001&&Math.abs(t.x-e.x)<1&&Math.abs(t.y-e.y)<1)}this._applyPins()}_mapIdle(){window.clearTimeout(this._springTimer);const t=Number(this._config?.map?.spring_back)||0;t>0&&(this._springTimer=window.setTimeout(()=>this._mapReset(),1e3*t))}_mapReset(){const t=this._mapBox();t&&(this._setMapView(ua(t,this._config?.map),!0),this._mapTouched=!1)}_mapZoom(t){const e=this._mapBox();e&&this._mapView&&(this._setMapView(ga(this._mapView,t,e.vw/2,e.vh/2,e,this._config?.map),!0),this._mapIdle())}_goHPage(t){const e=this.renderRoot?.querySelector(".hscroller");if(!e)return;const i=t*(this._vp.w||e.clientWidth);e.scrollTo({left:i,behavior:"smooth"}),window.setTimeout(()=>{Math.abs(e.scrollLeft-i)>2&&e.scrollTo({left:i})},700)}_vertical(){const t=this._config,e=this._design(),i=this.renderRoot?.querySelector(".canvas");if(!t||!e||!i||"vertical"!==this._moveMode())return;const o=e.pages??1,s=i.getBoundingClientRect(),n=s.height/o,a=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56,r=Math.max(0,Math.min(o-1,Math.round((a-s.top)/n)));this._vPage=r;const l=this.renderRoot?.querySelector(".dots");if(l){l.querySelectorAll("span").forEach((t,e)=>t.classList.toggle("on",e===r));const e=Math.max(0,a-s.top),i=Math.min(s.height,window.innerHeight-s.top),o=t.page_dots,n="top"===o?e+8:"bottom"===o?i-24:(e+i)/2;l.style.top=`${Math.max(0,Math.min(s.height-16,n))}px`}t.pages_snap&&(window.clearTimeout(this._snapTimer),this._snapTimer=window.setTimeout(()=>{const t=i.getBoundingClientRect();if(t.top>a+2||t.bottom<window.innerHeight-2)return;const e=Math.max(0,Math.min(o-1,Math.round((a-t.top)/(t.height/o))));Math.abs(t.top+e*(t.height/o)-a)>4&&this._scrollToPage(e+1)},180))}get viewInfo(){const t=this._design(),e=t&&t.width>0&&t.height>0?t.height:this._canvasH;return{scale:this._scale||1,offsetX:this._offsetX,offsetY:this._offsetY,viewW:this.clientWidth,viewH:this.clientHeight,canvasW:this._layoutW,canvasH:e}}zoomTo(t,e,i){if(!this.expanded)return;if(t<=0)return this._zoom=0,this._panX=0,this._panY=0,void this._layout();t=Math.min(32,Math.max(.05,t));const o=this._scale||1,s=this.clientWidth,n=this.clientHeight,a=e??s/2,r=i??n/2,l=(a-this._offsetX)/o,c=(r-this._offsetY)/o,d=this._design(),h=d&&d.width>0&&d.height>0?wo(d):this._canvasH;this._zoom=t,this._panX=a-l*t-(s-this._layoutW*t)/2,this._panY=r-c*t-Math.max(24,(n-h*t)/2),this._layout()}remoteDrag(t,e=.5){return this._overlayEl()?.remoteDrag(t,e)??!1}_overlayEl(){return this.renderRoot?.querySelector("layer-card-overlay")}cancelDrag(){this._overlayEl()?.cancelDrag()}nudge(t,e=!1){this._overlayEl()?.nudge(t,e)}zoomBy(t,e,i){this.zoomTo((this._scale||1)*t,e,i)}panBy(t,e){this.expanded&&(0===this._zoom&&(this._zoom=this._scale),this._panX+=t,this._panY+=e,this._layout())}get zoom(){return this._scale}get fitZoom(){return this._fit}_measureEdit(){if(!this._editing)return;const t=this.renderRoot?.querySelector(".canvas");if(!t)return;this._layout();const e=this._config?.layers??[],i=ko(e),o={left:0,top:0,width:0,height:0},s=e.map((s,n)=>{if(s.folder){const t=this._folderBox(n);return t?{left:t.x,top:t.y,width:t.w,height:t.h}:o}const a=void 0!==s.parent?i.get(s.parent):void 0;if(void 0!==a&&e[a]?.share&&!s.share)return o;const r=this.renderRoot?.querySelector(`.layer[data-layer="${n}"]`);if(!r||"none"===r.style.display||!r.offsetParent)return o;let l=r.offsetLeft,c=r.offsetTop,d=r.offsetParent;for(;d&&d!==t&&d.classList.contains("layer");)l+=d.offsetLeft,c+=d.offsetTop,d=d.offsetParent;return{left:l,top:c,width:r.offsetWidth,height:r.offsetHeight}});JSON.stringify(s)!==JSON.stringify(this._rects)&&(this._rects=s);const n=Te(),a={width:t.clientWidth,height:t.clientHeight};JSON.stringify(n.rects)===JSON.stringify(s)&&JSON.stringify(n.canvas)===JSON.stringify(a)||(n.rects=s,n.canvas=a,ze("measured"))}_startTextEdit(t,e){const i=this.renderRoot?.querySelector(`.layer[data-layer="${t}"]:not(.ghost)`),o=i?.querySelector(".text");if(!i||!o)return;const s=i.getBoundingClientRect(),n=getComputedStyle(o),a=[`font-family:${n.fontFamily}`,`font-size:${n.fontSize}`,`font-weight:${n.fontWeight}`,`font-style:${n.fontStyle}`,`color:${n.color}`,`line-height:${n.lineHeight}`,`letter-spacing:${n.letterSpacing}`,`text-align:${n.textAlign}`,`text-transform:${n.textTransform}`,`padding:${n.padding}`,`white-space:${n.whiteSpace}`,`overflow-wrap:${n.overflowWrap}`,"justify-content:"+("center"===n.alignItems?"center":"flex-end"===n.alignItems?"flex-end":"flex-start"),`text-shadow:${n.textShadow}`].join(";"),r=Number(this._config?.layers[t]?.rotation)||0;this._typing=t,o.classList.add("typing"),ze("edit-text",{index:t,selectAll:e,cx:s.left+s.width/2,cy:s.top+s.height/2,w:o.offsetWidth,h:o.offsetHeight,scale:this._scale||1,rotation:Ge(r)?0:r,css:a})}_overlayLayers(){const t=this._layoutId(),e=this._sceneId(),i=this._ruleEdit();return(this._config?.layers??[]).map((o,s)=>{const n=yo(fo(uo(o,t),e),i&&i.layer===s?i.rule:void 0),a=Ve.filter(t=>Ge(n[t]));if(!a.length)return n;const r=this._views[s]?.settings??{},l={...n,_bound:a};for(const t of a)l[t]=r[t];return l})}_scrolled(){let t=window.scrollY||0,e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);i instanceof HTMLElement&&i.scrollTop>0&&(t+=i.scrollTop),e=i}return t}_listenScroll(){const t=new Set([window]);let e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);if(i instanceof HTMLElement){const e=getComputedStyle(i).overflowY;"auto"!==e&&"scroll"!==e&&"overlay"!==e||t.add(i)}e=i}for(const e of this._scrollers)t.has(e)||e.removeEventListener("scroll",this._onScroll);for(const e of t)this._scrollers.has(e)||e.addEventListener("scroll",this._onScroll,{passive:!0});this._scrollers=t}_unlistenScroll(){for(const t of this._scrollers)t.removeEventListener("scroll",this._onScroll);this._scrollers.clear()}_applyPins(){const t=this._config?.layers??[];if(!t.some(t=>t.pinned))return;const e=this._moveMode();if("map"===e||"horizontal"===e)return void this._applyPinsMoving(e);const i=this.expanded||this._editing||this._inEditor,o=this._scale||1,s=i?0:this._scrolled()/o,n=this.renderRoot?.querySelector(".canvas"),a=n?.clientHeight??0;t.forEach((t,e)=>{if(!t.pinned||t.folder)return;const i=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${e}"]`)??[]),o=i.find(t=>!t.classList.contains("ghost"));if(!o)return;const n=o.offsetTop-(parseFloat(o.style.marginTop)||0),r=Math.max(0,a-(n+o.offsetHeight)),l=Math.min(s,r);for(const t of i)t.style.marginTop=l>0?`${l}px`:""})}_applyPinsMoving(t){const e=this._config?.layers??[],i=this._mapBox(),o=this._mapView,s="map"===t&&i?ua(i,this._config?.map):void 0,n=this.renderRoot?.querySelector(".hscroller"),a="horizontal"===t&&n?n.scrollLeft/(this._scale||1):0;e.forEach((e,i)=>{if(!e.pinned||e.folder)return;const n=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${i}"]`)??[]);for(const e of n){if(e.style.marginTop="","horizontal"===t){e.style.translate=a?`${a}px 0px`:"";continue}if(!o||!s)continue;const i=e.offsetLeft+e.offsetWidth/2,n=e.offsetTop+e.offsetHeight/2,r=(s.x+s.s*i-o.x)/o.s-i,l=(s.y+s.s*n-o.y)/o.s-n;e.style.translate=`${r}px ${l}px`,e.style.scale=String(s.s/o.s)}})}_shrinkText(){const t=this.renderRoot?.querySelectorAll(".text.fit")??[];for(const e of t)this._fitRo.observe(e),this._fitOne(e)}_fitOne(t){const e=t.querySelector(":scope > .fitbox");if(!e)return;const i=getComputedStyle(t),o=parseFloat(i.paddingLeft)+parseFloat(i.paddingRight),s=parseFloat(i.paddingTop)+parseFloat(i.paddingBottom),n=t.clientWidth-o,a=t.clientHeight-s,r=`${n}x${a}|${e.innerHTML.length}|${e.textContent}|${t.dataset.fit}`;if(!(n>0&&a>0)||e.dataset.key===r)return;const l="0"!==t.dataset.wrap,c=Number(t.dataset.size)||24,d=Math.max(.02,(Number(t.dataset.min)||1)/c),h="shrink"===t.dataset.fit?1:Math.max(d,(Number(t.dataset.max)||40*c)/c);e.style.transform="none";const p=t=>(e.style.width=l?n/t+"px":"max-content",e.scrollHeight*t<=a+.5&&e.scrollWidth*t<=n+.5);let u=d,g=h;if(p(g))u=g;else for(let t=0;t<18&&g-u>.002;t++){const t=(u+g)/2;p(t)?u=t:g=t}const m=u;p(m);const f=(l?n/m:e.scrollWidth)*m,b=e.scrollHeight*m,v=t.dataset.align??"left",y=t.dataset.valign??"top",_=parseFloat(i.paddingLeft)+("center"===v?(n-f)/2:"right"===v?n-f:0),x=parseFloat(i.paddingTop)+("middle"===y?(a-b)/2:"bottom"===y?a-b:0);e.style.transform=`translate(${_}px, ${x}px) scale(${m})`,e.dataset.key=r}_scanPictures(){const t=this._config?.layers??[];let e=!1;t.forEach((t,i)=>{if(!(t.effects??[]).some(t=>"dominant_color"===t.type&&!1!==t.enabled))return void(this._shownPics.delete(i)&&(e=!0));const o=this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`),s=o?function(t){let e,i=0;const o=(t,i)=>{if(!t||t.startsWith("data:image/svg"))return;const o=i.getBoundingClientRect(),s=o.width*o.height;s>64&&(!e||s>e.area)&&(e={url:t,area:s})},s=t=>{for(const e of Array.from(t.children)){if(++i>3e3)return;if(!e.classList?.contains("ghost")){if(e instanceof HTMLImageElement)o(e.currentSrc||e.src,e);else if(e instanceof HTMLVideoElement)o(e.poster,e);else if(e instanceof HTMLElement){const t=e.style.backgroundImage||(e.getBoundingClientRect().width>40?getComputedStyle(e).backgroundImage:""),i=t&&"none"!==t?/url\(["']?([^"')]+)["']?\)/.exec(t):null;i&&o(i[1],e)}e.shadowRoot&&s(e.shadowRoot),s(e)}}};return s(t),e?.url}(o):void 0;s!==this._shownPics.get(i)&&(s?this._shownPics.set(i,s):this._shownPics.delete(i),e=!0)}),e&&this._onPicture()}_recompute(t){if(!this._config)return;const e=this._hass??{states:{}};let i;try{const t=this._layoutId(),o=Date.now(),s=this.expanded&&Te().showAll,n=this._onPicture,a=this._shownPics,r=this._sceneId();null!==this._scene&&(this._scene??void 0)!==r&&this._views.length&&this._startMorph(),this._scene=r??void 0;const l=this._morph&&o<this._morph.until?this._morph.shown:void 0,c=this._ruleEdit(),d=(i,d,h)=>Wi(i,d,e,this._matcher,this._fxPrefix,{layout:t,scene:r,rule:c&&c.layer===d?c.rule:void 0,fadeHidden:l?.has(d),now:o,color:h,showAll:s,onPicture:n,shownPicture:a.get(d),local:this._local,light:this._config?.light});i=this._config.layers.map((t,e)=>d(t,e)),this._config.layers.forEach((t,e)=>{if(!0!==t.auto_color)return;const o=this._autoColor(e,i);o&&(i[e]=d(t,e,o))})}catch(t){return this._error=t.message,void this.requestUpdate()}this._error=void 0;const o=JSON.stringify(i.map(t=>[t.visible,t.style,t.clip,t.effects,t.bg,t.text,t.picture,t.video,t.videoPlaying,t.bgVideo]));(t||o!==this._viewKey)&&(this._viewKey=o,this._hass&&i.forEach((e,i)=>{const o=this._slots[i]?.el;e.visible&&o&&(t||!1===this._views[i]?.visible)&&(o.hass=this._hass)}),this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const t=this._config?.layers??[],e=new Map;for(const t of this._slots){const i=e.get(t.key)??[];i.push(t),e.set(t.key,i)}this._slots=t.map(t=>{if(!t.card)return{key:"none"};const i=JSON.stringify(t.card),o=e.get(i)?.shift();if(o)return o;const s={key:i};return this._createChild(s,t),s})}async _createChild(t,e){try{const i=(await this._getHelpers()).createCardElement(e.card);this._hass&&(i.hass=this._hass),i.preview=this._childPreview(),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(t,e)},{once:!0}),t.el=i}catch(i){const o=document.createElement("div");o.className="child-error",o.textContent=`Layer "${e.name??e.card?.type}": ${i.message}`,t.el=o}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const t=new Set;let e=!1;for(const i of this._config.layers){Ee(i.visibility,t),e||=Le(i.visibility);for(const o of i.overrides??[])Ee(o.conditions,t),e||=Le(o.conditions)}for(const e of this._config.layouts??[])e.media&&t.add(e.media);e||=this._config.layers.some(t=>function(t){if(!t)return!1;for(const e of t.matchAll(ii)){const[t,...i]=ai(e[1]);if("now"===t||i.some(t=>/^ago\b/.test(t)))return!0}return!1}(t.text?.content));const i=this._config.layers.some(t=>"turns"===t.share?.arrange),o=this._config.layers.some(t=>Number(t.background_image?.refresh)>0)||Number(this._config.background_image?.refresh)>0;if(i||e||o){let t=0;this._clockTimer=window.setInterval(()=>{t++,i&&this.requestUpdate(),t%30==0&&this._recompute(!1)},1e3)}for(const e of t){const t=window.matchMedia(e),i=()=>{this._recompute(!1),this._layout()};t.addEventListener("change",i),this._media.push({mql:t,fn:i})}}_unlistenMedia(){for(const{mql:t,fn:e}of this._media)t.removeEventListener("change",e);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}_syncPageDefs(){const t=this.isConnected&&this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&Kt(t)));if(!t)return this._pageDefs?.remove(),void(this._pageDefs=void 0);this._pageDefs||(this._pageDefs=document.createElementNS("http://www.w3.org/2000/svg","svg"),this._pageDefs.setAttribute("aria-hidden","true"),this._pageDefs.setAttribute("width","0"),this._pageDefs.setAttribute("height","0"),this._pageDefs.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(this._pageDefs)),rt(H`${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?he(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>de(t,`${this._fxPrefix}-${e}-g${i}`,this._fxSize(e))??J)])}`,this._pageDefs)}updated(t){const e="vertical"===this._moveMode()&&!!(this._config?.page_dots&&"none"!==this._config.page_dots||this._config?.pages_snap),i=!!this._config?.layers.some(t=>t.pinned);i||e?this._listenScroll():this._unlistenScroll(),i&&this._applyPins(),e&&this._vertical();const o=(this._config?.layers??[]).some(t=>(t.effects??[]).some(t=>"dominant_color"===t.type));if(o&&!this._picTimer?(this._picTimer=window.setInterval(()=>this._scanPictures(),2e3),requestAnimationFrame(()=>this._scanPictures())):!o&&this._picTimer&&(window.clearInterval(this._picTimer),this._picTimer=void 0),this.renderRoot?.querySelectorAll(".scale-locked").forEach(t=>this._scaleRo.observe(t)),this.renderRoot?.querySelectorAll(".warped, .gradfx").forEach(t=>this._warpRo.observe(t)),this._measureClips(),this._syncPageDefs(),this._shrinkText(),"map"===this._moveMode()&&this._applyMap(),!this._sizeRo){const t=this.renderRoot?.querySelector(".canvas");t&&(this._sizeRo=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);e===this._size.w&&i===this._size.h||(this._size={w:e,h:i})}),this._sizeRo.observe(t))}if(t.has("preview")){this.preview?Te().cards.delete(this):this.isConnected&&Te().cards.add(this);for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this._checkEditing()}requestAnimationFrame(()=>this._measureFolders()),this._editing?requestAnimationFrame(()=>this._measureEdit()):requestAnimationFrame(()=>this._layout())}_ruleEdit(){const t=this.preview&&Te().active>0?Te().ruleEdit:void 0;return t&&this._config?.layers[t.layer]?.overrides?.[t.rule]?t:void 0}_playStates(){const t=this.renderRoot?.querySelector(".canvas");t&&(t.classList.add("play"),window.clearTimeout(this._playTimer),this._playTimer=window.setTimeout(()=>t.classList.remove("play"),3e3))}_sceneId(){const t=this._config?.scenes;if(!t?.length)return;if(this.preview&&Te().active>0)return Te().scene||void 0;if(void 0!==this._pickedScene)return this._pickedScene||void 0;const e=this._hass??{states:{}};for(const i of t)if(i.when?.length&&Ce(i.when,e,this._matcher))return i.id}pickScene(t){const e=this._config?.scenes??[];if("next"===t){const i=["",...e.map(t=>t.id)],o=this._sceneId()??"";t=i[(i.indexOf(o)+1)%i.length]}this._pickedScene=t,this._recompute(!0)}_mm(){const t=this._config?.magic_move??{};return{dur:Math.max(0,Number(t.duration??700)),ease:t.easing||"cubic-bezier(.4,0,.2,1)",stagger:Math.max(0,Number(t.stagger??0))}}_startMorph(){const{dur:t,stagger:e}=this._mm();this._morph&&window.clearTimeout(this._morph.timer);const i=new Set;this._views.forEach((t,e)=>t.visible&&!t.settings.hidden&&i.add(e));const o=t+e*(this._config?.layers.length??0);this._morph={until:Date.now()+o,shown:i,timer:window.setTimeout(()=>{this._morph=void 0,this._recompute(!0)},o+30)},this.updateComplete.then(()=>{this._views.forEach((o,s)=>{if(i.has(s)||!o.visible||o.settings.hidden)return;const n=this.renderRoot?.querySelector(`.layer[data-layer="${s}"]`);n?.animate?.([{opacity:0},{}],{duration:t,delay:e*s,easing:this._mm().ease,fill:"backwards"})})})}_layoutId(){const t=this._config?.layouts;if(t?.length){if(void 0!==this.forceLayout)return this.forceLayout||void 0;if(this.preview&&Te().active>0)return Te().layout||void 0;for(const e of t)if(e.media&&this._matcher(e.media))return e.id}}_design(){return this._config?_o(this._config,this._layoutId()):void 0}_autoColor(t,e){const i=this._config,o=this._design(),s=o?.width||this._size.w||1e3,n=o?.height||this._size.h||600,a=(t,e,i)=>{if("number"==typeof t)return t/100*e;const o=String(t??"");return o.endsWith("px")?parseFloat(o):o.endsWith("%")?parseFloat(o)/100*e:i},r=t=>{const i=e[t].settings;return{x:a(i.x,s,0),y:a(i.y,n,0),w:a(i.width,s,s),h:a(i.height,n,40)}},l=r(t),c=l.x+l.w/2,d=l.y+Math.min(l.h,40)/2,h=ko(i.layers);let p;const u=t=>(p??=getComputedStyle(this)).getPropertyValue(t).trim(),g=()=>this._recompute(!0),m=t=>{const e=(t?.colors??[]).map(ut).filter(t=>!!t&&t[3]>.3);return e.length?e.reduce((t,e)=>t+gt(e),0)/e.length:void 0},f=(t,e,i)=>{if(i?.url)return function(t,e){const i=mt.get(t);if("loading"===i)return void ft.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;mt.set(t,"loading"),ft.set(t,new Set([e]));const o=()=>{const e=ft.get(t);ft.delete(t),e?.forEach(t=>t())},s=new Image;s.crossOrigin="anonymous",s.onload=()=>{try{const e=document.createElement("canvas");e.width=16,e.height=16;const i=e.getContext("2d");i.drawImage(s,0,0,16,16);const o=i.getImageData(0,0,16,16).data;let n=0;for(let t=0;t<o.length;t+=4)n+=gt([o[t],o[t+1],o[t+2]]);mt.set(t,n/(o.length/4))}catch{mt.set(t,null)}o()},s.onerror=()=>{mt.set(t,null),o()},s.src=t}(i.url,g)??null;if(e)return m(e);if("string"==typeof t&&"default"!==t){if("transparent"===t||"none"===t)return;const e=ut(t);return e&&e[3]>.4?gt(e):void 0}};for(let o=t-1;o>=0;o--){const t=i.layers[o],s=e[o];if(!s?.visible||s.settings.hidden||t.folder||t.adjust||t.text||t.share)continue;const n=void 0!==t.parent?h.get(t.parent):void 0;if(void 0!==n&&i.layers[n]?.share)continue;const a=r(o);if(c<a.x||c>a.x+a.w||d<a.y||d>a.y+a.h)continue;let l;if(t.shape)l=t.shape.gradient?m(t.shape.gradient):gt(ut(t.shape.fill??"#03a9f4")??[3,169,244,1]);else if(l=f(s.settings.background,s.settings.background_gradient,s.settings.background_image),void 0===l&&(void 0===s.settings.background||"default"===s.settings.background)){const t=ut(u("--ha-card-background")||u("--card-background-color")||"#ffffff");l=t?gt(t):void 0}if(null===l)return;if(void 0!==l)return l>.3?"#141414":"#ffffff"}let b=f(i.background,i.background_gradient,i.background_image);if(null!==b){if(void 0===b){const t=ut("transparent"===i.background?u("--primary-background-color")||"#fafafa":u("--ha-card-background")||u("--card-background-color")||"#ffffff");b=t?gt(t):1}return b>.3?"#141414":"#ffffff"}}runLocalAction(t){const e=t=>Array.isArray(t)?t.map(String):null==t||""===t?[]:[String(t)],i=new Map(this._local),o=this._config?.layers??[],s=t=>{if(this._local.has(t))return this._local.get(t);const e=o.find(e=>qi(e)===t);return!!e&&!e.hidden};for(const i of e(t.hide))this._local.set(i,!1);for(const i of e(t.show))this._local.set(i,!0);for(const i of e(t.toggle))this._local.set(i,!s(i));if(void 0!==t.page&&this._scrollToPage(Number(t.page)),void 0!==t.scene&&"next"!==t.scene&&(this._pickedScene=String(t.scene)),"next"===t.scene)return void this.pickScene("next");const n=Number(t.reset_after);n>0&&(window.clearTimeout(this._localTimer),this._localTimer=window.setTimeout(()=>{this._local=i,this._recompute(!0),this.requestUpdate()},1e3*n)),this._recompute(!0),this.requestUpdate()}_scrollToPage(t){const e=_o(this._config,this._layoutId()),i=e?.pages??1,o=this.renderRoot?.querySelector(".canvas");if(!o||!e)return;const s=Math.max(1,Math.min(i,Math.round(t)||1)),n=o.getBoundingClientRect(),a=n.top+n.height/i*(s-1);let r=this,l=0;for(;r&&l++<200;){const t=r.parentElement??(r.getRootNode().host||null);if(t instanceof HTMLElement&&/auto|scroll|overlay/.test(getComputedStyle(t).overflowY)&&t.scrollHeight>t.clientHeight)return void t.scrollBy({top:a-t.getBoundingClientRect().top,behavior:"smooth"});r=t}window.scrollBy({top:a,behavior:"smooth"})}_fireAction(t,e){const i=this._config?.layers[t];if(!i)return;const o=i[`${e}_action`];if("layer-card"===o?.action)return this.runLocalAction(o);const s={entity:i.entity??i.card?.entity,tap_action:i.tap_action,hold_action:i.hold_action,double_tap_action:i.double_tap_action};this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:s,action:e},bubbles:!0,composed:!0}))}_actionLabel(t){const e=t.entity??t.card?.entity,i=e?this._hass?.states?.[e]?.attributes?.friendly_name:void 0;return String(t.name||i||e||"Button")}_tapDown(t,e){const i=this._config.layers[e],o=this._tapState?.i===e?this._tapState:void 0,s={i:e,held:!1,last:o?.last??0,pending:o?.pending};this._tapState=s,i.hold_action&&"none"!==i.hold_action.action&&(s.timer=window.setTimeout(()=>{s.held=!0,this._fireAction(e,"hold")},500)),t.stopPropagation()}_tapUp(t,e){const i=this._tapState;if(t.stopPropagation(),!i||i.i!==e)return;if(i.timer&&window.clearTimeout(i.timer),i.held)return;const o=this._config.layers[e];if(!(o.double_tap_action&&"none"!==o.double_tap_action.action))return void this._fireAction(e,"tap");const s=performance.now();if(i.pending&&s-i.last<250)return window.clearTimeout(i.pending),i.pending=void 0,i.last=0,void this._fireAction(e,"double_tap");i.last=s,i.pending=window.setTimeout(()=>{i.pending=void 0,this._fireAction(e,"tap")},250)}_clipBase(t){const e=this._config?.layers??[];for(let i=t-1;i>=0;i--)if(e[i]&&e[i].parent===e[t].parent&&!e[i].clip_to_below)return i;return-1}_clipMask(t){const e=this._clipBase(t),i=this._config?.layers[e],o=this._views[e],s=this._clipBoxes.get(t);if(!(i&&o&&s&&s.w&&s.h))return;const n=t=>[t?.top,t?.right,t?.bottom,t?.left].map(t=>Math.max(0,Math.min(100,Number(t)||0))/100),[a,r,l,c]=n(o.settings.bleed),[d,h,p,u]=n(o.settings.crop),g={...s,x:s.x-c*s.w,y:s.y-a*s.h,w:s.w*(1+c+r),h:s.h*(1+a+l)},m=a||r||l||c||d||h||p||u?`, linear-gradient(#000, #000) ${(c+u)*s.w}px ${(a+d)*s.h}px / ${Math.max(0,s.w*(1-u-h))}px ${Math.max(0,s.h*(1-d-p))}px no-repeat`:"";let f;if(i.shape)f=function(t,e,i){let o;if("rectangle"===t.type)o=`<rect width='${e}' height='${i}' rx='${Math.min(Number(t.radius??0),e/2,i/2)}'/>`;else if("ellipse"===t.type)o=`<ellipse cx='${e/2}' cy='${i/2}' rx='${e/2}' ry='${i/2}'/>`;else if("line"===t.type){const s=Math.max(1,Number(t.stroke_width??0)||2);o=`<rect y='${(i-s)/2}' width='${e}' height='${s}' rx='${s/2}'/>`}else{const s=ti(t).split(" ").map(t=>{const[o,s]=t.split(",").map(Number);return`${(o/100*e).toFixed(2)},${(s/100*i).toFixed(2)}`}).join(" ");o=`<polygon points='${s}'/>`}return`${ia(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}'>${o}</svg>`)} 0 0 / 100% 100% no-repeat`}(i.shape,g.w,g.h);else if(i.picture&&o.picture)f=function(t,e){const i="cover"===t.fit?"cover":"stretch"===t.fit?"100% 100%":"contain";return`url("${e.replace(/"/g,"%22")}") ${t.position??"center"} / ${i} no-repeat`}(i.picture,o.picture);else if(i.text){const t=function(t,e){let i="";for(const o of t){const t=o.trim().replace(/^['"]|['"]$/g,"");if(!Mi(t))continue;const s=oa.get(t);null===s&&sa.get(t)?.add(e),void 0===s?(oa.set(t,null),sa.set(t,new Set([e])),aa(t).then(e=>{oa.set(t,e);for(const e of sa.get(t)??[])e();sa.delete(t)}).catch(e=>{console.warn("layer-card: font for clipping mask",t,e),oa.set(t,"")})):s&&(i+=s)}return i}(Ei(i.text.content,i.text.font),()=>this.requestUpdate());f=function(t,e,i,o,s){const n=document.createElement("div");n.innerHTML=t;const a=(new XMLSerializer).serializeToString(n).replace(/^<div[^>]*>/,"").replace(/<\/div>$/,""),r=`<svg xmlns='http://www.w3.org/2000/svg' width='${o}' height='${s}'><foreignObject width='100%' height='100%'><div xmlns='http://www.w3.org/1999/xhtml' style='position:absolute;inset:0;display:flex;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.2;font-family:Roboto,sans-serif;${e.replace(/'/g,"&quot;")}'><style>${i.replace(/</g,"")} *{color:#000 !important;text-shadow:none !important}</style><div style='width:100%'>${a}</div></div></foreignObject></svg>`;return`${ia(r)} 0 0 / 100% 100% no-repeat`}(o.text??"",ma(i.text),t,g.w,g.h)}if(!f)return;const b=o.transform||"none";let v="none";try{"none"!==b&&(v=new DOMMatrix(b).inverse().toString())}catch{}const y=Oi(o.settings.origin),_=s.x+s.w*y.x/100,x=s.y+s.h*y.y/100;return{...g,mask:f+m,composite:m?";-webkit-mask-composite:source-in;mask-composite:intersect":"",t:b,inv:v,ax:_,ay:x}}_measureClips(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((t,o)=>{if(!t.clip_to_below)return;const s=this._clipBase(o),n=s>=0?this.renderRoot?.querySelector(`.layer[data-layer="${s}"]`):null;if(!n||!n.offsetParent)return;i.add(o);const a=n.offsetParent,r={x:n.offsetLeft,y:n.offsetTop,w:n.offsetWidth,h:n.offsetHeight,pw:a.clientWidth,ph:a.clientHeight};JSON.stringify(r)!==JSON.stringify(this._clipBoxes.get(o))&&(this._clipBoxes.set(o,r),e=!0),this._warpRo.observe(n)});for(const t of[...this._clipBoxes.keys()])i.has(t)||(this._clipBoxes.delete(t),e=!0);e&&this.requestUpdate()}_fxSize(t){const e=this._sizes.get(t);return e?{width:e.w,height:e.h}:this._rects[t]}_folderBox(t){const e=this._config?.layers??[];let i=1/0,o=1/0,s=-1/0,n=-1/0;for(const a of Mo(e,t)){if(e[a]?.folder)continue;const t=this.renderRoot?.querySelector(`.layer[data-layer="${a}"]`);if(!t||"none"===t.style.display||!t.offsetParent)continue;let r=t.offsetLeft,l=t.offsetTop,c=t.offsetParent;for(;c&&c.classList.contains("layer");)r+=c.offsetLeft,l+=c.offsetTop,c=c.offsetParent;i=Math.min(i,r),o=Math.min(o,l),s=Math.max(s,r+t.offsetWidth),n=Math.max(n,l+t.offsetHeight)}return s>i&&n>o?{x:i,y:o,w:s-i,h:n-o}:void 0}_measureFolders(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((o,s)=>{const n=this._views[s]?.settings;if(!o.folder||!n||!ya(n)&&!Vi(n.animation))return;i.add(s);for(const e of Mo(t,s)){const t=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]`);t&&this._folderRo.observe(t)}const a=this._folderBox(s),r=this._folderBoxes.get(s);JSON.stringify(a)!==JSON.stringify(r)&&(a?this._folderBoxes.set(s,a):this._folderBoxes.delete(s),e=!0)});for(const t of[...this._folderBoxes.keys()])i.has(t)||(this._folderBoxes.delete(t),e=!0);e&&this.requestUpdate()}_renderLayer(t,e,i){const o=this._config.layers[t],s=this._views[t];if(!o||!s)return J;if(o.clip_to_below&&this._clipping!==t&&!i){const o=this._clipMask(t);if(o){this._clipping=t;const n=this._renderLayer(t,e,i);this._clipping=-1;const a=s.settings.blend_mode&&"normal"!==s.settings.blend_mode?`;mix-blend-mode:${s.settings.blend_mode}`:"";return W`<div class="cm" data-clip=${t} style="left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;z-index:${t+1};transform-origin:${o.ax-o.x}px ${o.ay-o.y}px;transform:${o.t};-webkit-mask:${o.mask};mask:${o.mask}${o.composite}${a}${s.visible&&!s.settings.hidden?"":";display:none"}">
          <div class="cm-in" style="left:${-o.x}px;top:${-o.y}px;width:${o.pw}px;height:${o.ph}px;transform-origin:${o.ax}px ${o.ay}px;transform:${o.inv}">${n}</div>
        </div>`}}let n=s.style;this._clipping===t&&(n=n.replace(/(^|; )mix-blend-mode: [^;]+/,"")),i&&(n+="turns"===i.arrange?"; left: 0; top: 0; width: 100%; height: 100%":"; position: relative; left: auto; top: auto; width: auto; height: auto; flex: 1 1 0; min-width: 0; min-height: 0",i.shown||(n+="; display: none"));const a=s.settings.warp;let r=!1;if(!o.folder&&a?.some(t=>Number(t))){r=!0;const e=this._sizes.get(t),i=e?Lo(e.w,e.h,a):void 0,o=Oi(s.settings.origin),l=i?e.w*o.x/100:0,c=i?e.h*o.y/100:0;i&&(n+=`; transform: ${s.transform} translate(${-l}px, ${-c}px) ${i} translate(${l}px, ${c}px)`)}const l=e.kids.get(t)??[];if(o.folder){const i=this._folderBoxes.get(t),o=Oi(s.settings.origin);if(i&&ya(s.settings)){const t=i.x+i.w*o.x/100,e=i.y+i.h*o.y/100,r=a?.some(t=>Number(t))?Lo(i.w,i.h,a):void 0;n+=`; transform-origin: ${t}px ${e}px; transform: ${`${s.transform}${r?` translate(${-(t-i.x)}px, ${-(e-i.y)}px) ${r} translate(${t-i.x}px, ${e-i.y}px)`:""}`.trim()||"none"}`}else i&&(n+=`; transform-origin: ${i.x+i.w*o.x/100}px ${i.y+i.h*o.y/100}px`),n+="; transform: none";const r=!!i&&ya(s.settings);return W`<div class="layer folder ${r?"tf":""}" data-layer=${t} style=${n}>${l.map(t=>this._renderLayer(t,e))}</div>`}const c=s.bgVideo?W`<layer-card-video class="lc-bg" .config=${s.bgVideo.config} .hass=${this._hass} url=${s.bgVideo.url} .playing=${s.bgVideo.playing}
          .still=${this._camerasPaused()} style="opacity:${s.settings.background_opacity??1}"></layer-card-video>`:s.bg?W`<layer-card-bg class="lc-bg" .url=${s.bg.url} .fit=${s.bg.fit} .position=${s.bg.position} .under=${s.bg.under} style="opacity:${s.bg.opacity}"></layer-card-bg>`:J,d=!this._editing&&[o.tap_action,o.hold_action,o.double_tap_action].some(t=>t&&"none"!==t.action),h=d?W`<div class="tap" role="button" tabindex="0" aria-label=${this._actionLabel(o)}
          @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),this._fireAction(t,o.tap_action&&"none"!==o.tap_action.action?"tap":o.hold_action&&"none"!==o.hold_action.action?"hold":"double_tap"))}}
          @pointerdown=${e=>this._tapDown(e,t)} @pointerup=${e=>this._tapUp(e,t)}
          @click=${t=>t.stopPropagation()} @contextmenu=${t=>o.hold_action&&t.preventDefault()}></div>`:J,p=s.effects.some(t=>"gradient_overlay"===t.type&&!1!==t.enabled),u=`layer ${r?"warped":""} ${p?"gradfx":""} ${r||s.transform?"tf":""}`;if(o.share){const i=o.share,a=i.arrange??"row",r=l.filter(t=>this._views[t]?.visible&&!this._views[t]?.settings.hidden);let d=-1;if("turns"===a&&r.length&&(d=r[Math.floor(Date.now()/1e3/Math.max(1,Number(i.interval)||5))%r.length]),s.visible&&!s.settings.hidden){const t=Number(i.gap??8),e=i.align&&"stretch"!==i.align?"; align-items: "+("start"===i.align?"flex-start":"end"===i.align?"flex-end":"center"):"";if("row"===a||"column"===a)n+=`; display: flex; flex-direction: ${a}; gap: ${t}px${e}`;else if("grid"===a){const e=Math.max(1,Math.ceil(Math.sqrt(r.length)));n+=`; display: grid; grid-template-columns: repeat(${e}, minmax(0, 1fr)); grid-template-rows: repeat(${Math.max(1,Math.ceil(r.length/e))}, minmax(0, 1fr)); gap: ${t}px`}}return W`<div class="${u} share ${a}" data-layer=${t} style=${n}>${c}${l.map(t=>this._renderLayer(t,e,{arrange:a,shown:"turns"!==a||t===d}))}${h}</div>`}let g=J;if("string"==typeof o.font&&o.font&&Ci([o.font]),o.shape)g=function(t){const e=Qe(t.gradient)??t.fill??"#03a9f4",i=Math.max(0,Number(t.stroke_width??0)),o=t.stroke??"transparent";if("rectangle"===t.type||"ellipse"===t.type){const s="ellipse"===t.type?"50%":`${Number(t.radius??0)}px`;return W`<div class="shape" style="background:${e};border-radius:${s};${i?`border:${i}px solid ${o};`:""}"></div>`}if("line"===t.type)return W`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1,i||2)}px;background:${t.gradient?e:t.stroke??t.fill??"#fff"};border-radius:${Math.max(1,i||2)}px"></div></div>`;const s=ti(t);if(t.gradient){const t=s.split(" ").map(t=>t.split(",").map(t=>`${t}%`).join(" ")).join(", ");return W`<div class="shape" style="background:${e};clip-path:polygon(${t})"></div>`}const n="lc-shape-"+ ++ei;return W`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${n}>
    ${H`<polygon points=${s} fill=${e} stroke=${o} stroke-width=${i} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`}(o.shape);else if(o.picture){const t=o.picture,e="cover"===t.fit?"cover":"stretch"===t.fit?"fill":"contain";g=s.picture?W`<img class="picture" src=${s.picture} alt=${o.name??""} draggable="false" style="object-fit:${e};object-position:${t.position??"center"}" />`:W`<div class="picture empty">🖼</div>`}else if(o.control)g=W`<layer-card-control .config=${o.control} .hass=${this._hass} .editing=${this._editing}></layer-card-control>`;else if(o.video)g=W`<layer-card-video class="video" .config=${o.video} .hass=${this._hass} url=${s.video??""} .playing=${s.videoPlaying}
        .still=${"camera"===o.video.source&&this._camerasPaused()&&!0!==o.live_in_editor}></layer-card-video>`;else if(o.text){const e=o.text,i=ma(e);Ci(Ei(e.content,e.font));const n=s.rich?W`<div class="rt-body">${da(s.text??"")}</div>`:s.text;g=e.fit?W`<div class="text fit ${this._typing===t?"typing":""}" data-fit=${e.fit} data-wrap=${!1===e.fit_wrap?"0":"1"}
            data-size=${Number(e.size??24)} data-min=${e.fit_min??""} data-max=${e.fit_max??""} data-align=${e.align??"left"} data-valign=${e.valign??"top"}
            style=${i}><div class="fitbox" style="white-space:${!1===e.fit_wrap?"pre":"pre-wrap"}">${n}</div></div>`:W`<div class="text ${this._typing===t?"typing":""}" data-size=${Number(e.size??24)} style=${i}>${n}</div>`}else if(o.card){const e=Yo(o);if(e&&this._camerasPaused()){const t=this._offscreen?void 0:this._hass?.states?.[e]?.attributes?.entity_picture;g=W`<div class="cam-snap">${t?W`<img src=${t} alt="" />`:J}${this._offscreen?J:W`<span class="cam-tag">📷 snapshot while editing</span>`}</div>`}else g=this._slots[t]?.el??J}const m=t=>s.clip?W`<div class="clip" style=${s.clip}>${t}</div>`:t,f=o.lock_scale;if(f&&f.width>0&&f.height>0)return W`<div class="${u} fill scale-locked" data-layer=${t} data-bw=${f.width} data-bh=${f.height}
          style=${n.replace(/(^|; )height: auto/,"$1height: "+f.height+"px")}
        >${m(W`${c}<div class="scale-box" style="width:${f.width}px;height:${f.height}px">${g}</div>`)}${h}</div>`;const b=W`<div class="${u} ${s.autoHeight&&!i?"auto-height":"fill"} ${o.adjust?"adjust":""}" data-layer=${t} style=${n}>${m(W`${c}${g}`)}${h}</div>`;if(!s.ghosts.length||!s.visible)return b;const v=n.split(";").filter(t=>!/^\s*(filter|mix-blend-mode|backdrop-filter|-webkit-backdrop-filter)\s*:/.test(t)).join(";"),y=s.ghosts.map(({e:e,j:o})=>W`<div class="${u} ghost ${s.autoHeight&&!i?"auto-height":"fill"}" aria-hidden="true"
        style="${v}; filter: url(#${this._fxPrefix}-${t}-g${o}); mix-blend-mode: ${String(e.blend)}; pointer-events: none">${m(g)}</div>`);return W`${y}${b}`}_moveWrap(t,e){const i=this._config,o=this._design(),s=i.page_dots&&"none"!==i.page_dots?i.page_dots:void 0,n=(t,e,i)=>s&&t>1?W`<div class="dots map-ui dots-${s}">${Array.from({length:t},(t,o)=>W`<span class=${o===e?"on":""} @click=${t=>{t.stopPropagation(),i(o)}}></span>`)}</div>`:J;if("horizontal"===t&&o){const t=o.pages_across??1,s=this._vp.w;return W`<div class="hscroller ${!1===i.pages_snap?"":"snap"}" @scroll=${this._onHScroll}>
          ${e}
          <div class="hspace" style="width:${s*t}px"></div>
          ${Array.from({length:t},(t,e)=>W`<div class="snap-pt" style="left:${e*s}px;width:${s}px"></div>`)}
        </div>
        ${n(t,this._hPage,t=>this._goHPage(t))}`}if("vertical"===t&&o)return W`${e}${n(o.pages??1,this._vPage,t=>this._scrollToPage(t+1))}`;if("map"===t&&o){const t=i.map?.minimap&&"none"!==i.map.minimap?i.map.minimap:void 0,s=t=>t.stopPropagation();return W`${e}
        ${t?W`<div class="minimap map-ui mm-${t}" style="aspect-ratio:${o.width} / ${o.height}"><div class="mm-view"></div></div>`:J}
        <div class="map-btns map-ui ${"bottom-left"===t?"right":""}" @pointerdown=${s} @pointerup=${s}>
          <button aria-label="Zoom in" @click=${()=>this._mapZoom(1.5)}>＋</button>
          <button aria-label="Zoom out" @click=${()=>this._mapZoom(1/1.5)}>－</button>
          <button class="map-reset off" aria-label="Back to the start" @click=${()=>this._mapReset()}>⤢</button>
        </div>`}return e}render(){if(!this._config)return J;if(this._error)return W`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const t=this._config,e=Je(t.aspect_ratio),i=Ue(t.height),o=this._design(),s=o&&o.width>0&&o.height>0?`height: ${o.height}px`:i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${e??"16 / 9"}`,n=t.background,a="number"==typeof t.background_opacity&&t.background_opacity<1?t.background_opacity:void 0,r=Fi(t,void 0,this._hass),l=Qe(t.background_gradient,a),c=r||t.background_video?.url||t.background_video?.entity?"background: transparent":l?`background: ${l}`:"transparent"===n||"none"===n?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":n&&"default"!==n?void 0!==a?`background: ${Ze(n,a)}`:`--ha-card-background: ${n}`:void 0!==a?`background: ${Ze("var(--ha-card-background, var(--card-background-color, #fff))",a)}`:"",d=So(t.layers),h=this._layoutW>0,p=this.expanded,u=this._moveMode(),g="map"===u?this._mapView:void 0,m=g?`width:${this._layoutW}px;transform:translate(${g.x}px, ${g.y}px) scale(${g.s});--inv:${1/g.s}`:h?`width:${this._layoutW}px;transform:scale(${this._scale});${p||"horizontal"===u?"":`margin-left:${this._offsetX}px;`}--inv:${1/(this._scale||1)}`:"";let f="map"!==u&&"horizontal"!==u||!this._vp.h?h&&this._canvasH?`; height:${Math.ceil(this._canvasH*this._scale)}px`:"":`; height:${this._vp.h}px`;p&&h&&(f+=`; width:${this._layoutW*this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`);const b=o&&o.width>0&&o.height>0?o:void 0;return W`
      <ha-card style=${c+f} class="${u?`move-${u}`:""} ${this._editing?"editing":""} ${this._inEditor?"in-editor":""} ${p?"workspace":""} ${t.show_outside?"spill":""}">
        ${this._moveWrap(u,W`        <div class="scaler ${h?"scaled":""}" style=${m}>
        <div class="canvas ${this._morph?"morph":""}" style=${s+(this._morph?`;--lc-mm-d:${this._mm().dur}ms;--lc-mm-e:${this._mm().ease};--lc-mm-s:${this._mm().stagger}ms`:"")}>
          ${this._views.some(t=>t.ghosts.length||t.effects.some(t=>!1!==t.enabled&&Kt(t)))?W`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?he(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>de(t,`${this._fxPrefix}-${e}-g${i}`,this._fxSize(e))??J)])}
              </svg>`:J}
          ${t.background_video&&(t.background_video.url||t.background_video.entity)?W`<layer-card-video class="card-bg" .config=${t.background_video} .hass=${this._hass}
                url=${ui(String(t.background_video.url??""),this._hass)}
                .playing=${Ce(t.background_video.play_when,this._hass,this._matcher)} .still=${this._camerasPaused()}
                style="opacity:${"number"==typeof t.background_opacity?t.background_opacity:1}"></layer-card-video>`:J}
          ${r?W`<layer-card-bg class="card-bg" .url=${r.url} .fit=${r.fit} .position=${r.position} .under=${r.under} style="opacity:${r.opacity}"></layer-card-bg>`:J}
          ${d.top.map(t=>this._renderLayer(t,d))}
          ${this._inEditor&&b?W`<div class="frame"><span class="frame-label">${xo(b)} × ${wo(b)} px${(b.pages??1)*(b.pages_across??1)>1?` · ${(b.pages??1)*(b.pages_across??1)} ${"map"===t.movement?"screens":"pages"}`:""}</span>
                ${Array.from({length:(b.pages??1)-1},(t,e)=>W`<div class="page-line" style="top:${100*(e+1)/(b.pages??1)}%"><span>${(b.pages_across??1)>1?"":`Page ${e+2}`}</span></div>`)}
                ${Array.from({length:(b.pages_across??1)-1},(t,e)=>W`<div class="page-line across" style="left:${100*(e+1)/(b.pages_across??1)}%"></div>`)}
                ${p?W`<div class="page-ctl" @pointerdown=${t=>t.stopPropagation()}>
                      <button title="Make the page one screen taller, for a scrolling page" @click=${()=>Te().dispatchEvent(new CustomEvent("pages",{detail:1}))}>＋ Add page</button>
                      ${(b.pages??1)>1?W`<button title="Remove the last page" @click=${()=>Te().dispatchEvent(new CustomEvent("pages",{detail:-1}))}>－ Remove page</button>`:J}
                    </div>`:J}
              </div>`:J}
          ${this._editMode&&this._size.w?W`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`:J}
        </div>
        ${this._editing?W`<layer-card-overlay
              .layers=${this._overlayLayers()}
              .rects=${this._rects}
              .W=${this._rects.length?this.renderRoot?.querySelector(".canvas")?.clientWidth??0:0}
              .H=${this._canvasH}
              .scale=${this._scale}
              .selected=${this._selected}
              .multi=${this._multi}
              .grid=${Te().grid}
              .rulers=${Te().rulers}
              .mode=${Te().mode}
              .gradEdit=${Te().gradEdit}
              .cardGradient=${this._config?.background_gradient}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
              @dblclick=${this._onOverlayDbl}
              @lc-context=${t=>{t.stopPropagation(),ze("context",t.detail)}}
              @lc-share=${t=>{t.stopPropagation(),ze("share",t.detail)}}
            ></layer-card-overlay>`:J}
        </div>`)}
      </ha-card>
    `}}_a.properties={preview:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},_config:{state:!0},_views:{state:!0},_size:{state:!0},_editMode:{state:!0},_editing:{state:!0},_inEditor:{state:!0},_selected:{state:!0},_multi:{state:!0},_rects:{state:!0},_scale:{state:!0},_canvasH:{state:!0},_offsetX:{state:!0},_offsetY:{state:!0}},_a.styles=n`
    :host {
      display: block;
    }
    /* Magic Move: layers glide to their places in the new scene. */
    .canvas.morph .layer {
      transition-property: left, top, width, height, transform, opacity, color, background-color, background, border-radius, filter !important;
      transition-duration: var(--lc-mm-d, 700ms) !important;
      transition-timing-function: var(--lc-mm-e, ease) !important;
      transition-delay: calc(var(--lc-mm-s, 0ms) * var(--lc-i, 0)) !important;
    }
    ha-card {
      display: block;
      overflow: hidden;
      height: 100%;
    }
    ha-card.editing {
      overflow: visible;
      position: relative;
    }
    .expand-btn {
      position: absolute;
      top: -14px;
      right: 8px;
      z-index: 10001;
      padding: 3px 10px;
      border-radius: 12px;
      border: none;
      font: 500 12px var(--ha-font-family-body, sans-serif);
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      cursor: pointer;
    }
    :host([expanded]) {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    :host([expanded]) ha-card {
      box-shadow: 0 6px 30px rgba(0, 0, 0, 0.35);
    }
    /* The dashboard and HA's preview cut layers off at the frame (unless show_outside); the workspace shows the pasteboard. */
    ha-card:not(.workspace):not(.spill) .canvas {
      overflow: hidden;
    }
    .frame {
      position: absolute;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
      outline: calc(1px * var(--inv, 1)) solid var(--primary-color, #03a9f4);
    }
    ha-card.workspace .frame {
      box-shadow: 0 0 0 100000px rgba(38, 38, 38, 0.62);
    }
    .frame-label {
      position: absolute;
      left: 0;
      bottom: 100%;
      margin-bottom: calc(4px * var(--inv, 1));
      font: calc(11px * var(--inv, 1)) / 1.2 var(--ha-font-family-body, sans-serif);
      color: var(--primary-color, #03a9f4);
      white-space: nowrap;
    }
    .page-line {
      position: absolute;
      left: 0;
      right: 0;
      border-top: calc(2px * var(--inv, 1)) dashed rgba(3, 169, 244, 0.7);
    }
    .page-line.across {
      top: 0;
      bottom: 0;
      right: auto;
      border-top: none;
      border-left: calc(2px * var(--inv, 1)) dashed rgba(3, 169, 244, 0.7);
    }
    .page-line span:empty {
      display: none;
    }
    .page-line span {
      position: absolute;
      right: 0;
      top: 0;
      padding: calc(2px * var(--inv, 1)) calc(6px * var(--inv, 1));
      font: calc(11px * var(--inv, 1)) / 1.2 var(--ha-font-family-body, sans-serif);
      color: #fff;
      background: rgba(3, 169, 244, 0.8);
      border-radius: 0 0 0 calc(4px * var(--inv, 1));
    }
    ha-card:not(.workspace) .page-line {
      display: none;
    }
    .page-ctl {
      position: absolute;
      top: 100%;
      left: 50%;
      translate: -50% 0;
      margin-top: calc(10px * var(--inv, 1));
      display: flex;
      gap: calc(8px * var(--inv, 1));
      pointer-events: auto;
    }
    .page-ctl button {
      font: 500 calc(13px * var(--inv, 1)) / 1 var(--ha-font-family-body, sans-serif);
      padding: calc(7px * var(--inv, 1)) calc(14px * var(--inv, 1));
      border-radius: calc(16px * var(--inv, 1));
      border: none;
      background: #3a3a3a;
      color: #eee;
      cursor: pointer;
      white-space: nowrap;
    }
    .page-ctl button:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    ha-card:not(.workspace) .frame-label {
      display: none;
    }
    ha-card.workspace .frame-label {
      color: #ddd;
    }
    .scaler {
      position: relative;
      width: 100%;
    }
    .scaler.scaled {
      transform-origin: 0 0;
    }
    /* Horizontal pages: the card is a sideways scroller; map style: a fixed viewport the canvas moves in. */
    ha-card.move-horizontal,
    ha-card.move-map {
      position: relative;
      overflow: hidden;
    }
    ha-card.move-map {
      touch-action: none;
      user-select: none;
    }
    ha-card.move-map .scaler {
      transform-origin: 0 0;
      will-change: transform;
    }
    .hscroller {
      position: relative;
      width: 100%;
      height: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      overscroll-behavior-x: contain;
    }
    .hscroller::-webkit-scrollbar {
      display: none;
    }
    .hscroller.snap {
      scroll-snap-type: x mandatory;
    }
    .hscroller > .scaler {
      position: absolute;
      top: 0;
      left: 0;
    }
    .hspace {
      height: 1px;
    }
    .snap-pt {
      position: absolute;
      top: 0;
      height: 1px;
      scroll-snap-align: start;
      pointer-events: none;
    }
    .dots {
      position: absolute;
      z-index: 10000;
      display: flex;
      gap: 7px;
      padding: 5px 8px;
      border-radius: 99px;
      background: rgba(0, 0, 0, 0.25);
      left: 50%;
      transform: translateX(-50%);
    }
    .dots-bottom {
      bottom: 8px;
    }
    .dots-top {
      top: 8px;
    }
    .dots-right {
      right: 8px;
      left: auto;
      transform: translateY(-50%);
      flex-direction: column;
      top: 50%;
    }
    ha-card.move-vertical .dots {
      bottom: auto;
    }
    ha-card.move-vertical .dots-right {
      transform: translateY(-50%);
    }
    .dots span {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.5);
      cursor: pointer;
    }
    .dots span.on {
      background: #fff;
    }
    .minimap {
      position: absolute;
      z-index: 10000;
      width: 90px;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.5);
      border-radius: 4px;
      pointer-events: none;
    }
    .mm-bottom-right {
      right: 8px;
      bottom: 8px;
    }
    .mm-bottom-left {
      left: 8px;
      bottom: 8px;
    }
    .mm-top-right {
      right: 8px;
      top: 8px;
    }
    .mm-top-left {
      left: 8px;
      top: 8px;
    }
    .mm-view {
      position: absolute;
      border: 1.5px solid #ff5252;
      box-sizing: border-box;
    }
    .map-btns {
      position: absolute;
      z-index: 10000;
      left: 8px;
      bottom: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .map-btns.right {
      left: auto;
      right: 8px;
    }
    .map-btns button {
      width: 30px;
      height: 30px;
      border: none;
      border-radius: 6px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font-size: 16px;
      cursor: pointer;
    }
    .map-btns button.off {
      display: none;
    }
    .canvas {
      position: relative;
      width: 100%;
    }
    .layer {
      position: absolute;
      box-sizing: border-box;
      transform-origin: center center;
    }
    .layer > .clip {
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }
    .layer.auto-height > .clip {
      position: relative;
    }
    .layer.fill > *,
    .layer.fill > .clip > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer > .picture,
    .layer > .clip > .picture {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      user-select: none;
    }
    .layer.auto-height > .picture,
    .layer.auto-height > .clip > .picture {
      position: relative;
      height: auto;
    }
    .picture.empty {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      border: 2px dashed rgba(127, 127, 127, 0.5);
      border-radius: 8px;
      box-sizing: border-box;
    }
    .layer > .shape,
    .layer > .clip > .shape {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    .layer > .lc-bg,
    .layer > .clip > .lc-bg {
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .card-bg {
      z-index: 0;
    }
    layer-card-video.card-bg,
    layer-card-video.lc-bg {
      position: absolute;
      inset: 0;
      width: auto;
      height: auto;
      pointer-events: none;
      border-radius: inherit;
    }
    layer-card-video.lc-bg {
      z-index: -1;
    }
    .lc-raise,
    layer-card-video.lc-raise {
      z-index: 100000 !important;
      pointer-events: auto !important;
    }
    .layer > layer-card-video.video,
    .layer > .clip > layer-card-video.video {
      position: absolute;
      inset: 0;
      width: auto;
      height: auto;
    }
    .layer > .tap {
      position: absolute;
      inset: 0;
      z-index: 5;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      border-radius: inherit;
    }
    .layer > .tap:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    /* People who ask their system for less motion get no looping animations or long transitions. */
    @media (prefers-reduced-motion: reduce) {
      .layer,
      .layer * {
        animation-duration: 0.001s !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001s !important;
      }
    }
    .layer.folder > .layer {
      pointer-events: auto;
    }
    .layer.share.turns > .layer {
      position: absolute;
    }
    .layer.share > .layer.auto-height,
    .layer.share > .layer {
      box-sizing: border-box;
    }
    .layer > .text,
    .layer > .clip > .text {
      display: flex;
      position: absolute;
      inset: 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      line-height: 1.2;
      font-family: var(--ha-font-family-body, Roboto, sans-serif);
      color: var(--primary-text-color);
    }
    .cam-snap {
      position: relative;
      overflow: hidden;
      border-radius: var(--ha-card-border-radius, 12px);
      background: #000;
      min-height: 60px;
    }
    .cam-snap img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .layer.auto-height .cam-snap img {
      height: auto;
      aspect-ratio: 16 / 9;
    }
    .cam-tag {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 2px 8px;
      border-radius: 10px;
      font: 11px var(--ha-font-family-body, sans-serif);
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    .rt-body {
      width: 100%;
    }
    .rt-body > div {
      min-height: 1em;
    }
    .layer.auto-height > .text,
    .cm {
      position: absolute;
      transform-origin: center;
      pointer-events: none;
    }
    .cm-in {
      position: absolute;
    }
    .cm-in > * {
      pointer-events: auto;
    }
    .text.fit {
      overflow: hidden;
    }
    .text.fit > .fitbox {
      position: absolute;
      left: 0;
      top: 0;
      transform-origin: 0 0;
      /* Words stay whole: a word too long for the line makes the text smaller instead of breaking. */
      overflow-wrap: normal;
      word-break: normal;
    }
    .text.typing {
      visibility: hidden;
    }
    .layer.auto-height > .clip > .text {
      position: relative;
    }
    .layer.scale-locked > .scale-box,
    .layer.scale-locked > .clip > .scale-box {
      transform-origin: 0 0;
    }
    .layer.scale-locked > .scale-box > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    /* Text keeps its flex box so Align and In the box still place it. */
    .layer.scale-locked > .scale-box > .text {
      display: flex;
    }
    .layer.auto-height > * {
      display: block;
      width: 100%;
    }
    ha-card.editing .layer {
      transition: none !important;
    }
    /* The editor switched a layer's state: play its transition, as the dashboard will. */
    ha-card.editing .canvas.play .layer {
      transition-property: left, top, width, height, transform, transform-origin, opacity, filter, backdrop-filter, color, background, border-radius, box-shadow !important;
      transition-duration: var(--lc-td, 0ms) !important;
      transition-timing-function: var(--lc-te, ease) !important;
      transition-delay: var(--lc-tl, 0ms) !important;
    }
    /* Shapes and text change colour with their layer's transition. */
    .layer .shape,
    .layer .shape polygon,
    .layer .text {
      transition: background var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms), fill var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms),
        border-radius var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms), color var(--lc-td, 0ms) var(--lc-te, ease) var(--lc-tl, 0ms);
    }
    @keyframes lc-spin {
      to {
        rotate: 360deg;
      }
    }
    @keyframes lc-spin_reverse {
      to {
        rotate: -360deg;
      }
    }
    @keyframes lc-pulse {
      0%, 100% {
        scale: 1;
      }
      50% {
        scale: var(--lc-as, 1.08);
      }
    }
    @keyframes lc-breathe {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: var(--lc-ao, 0.35);
      }
    }
    @keyframes lc-float {
      0%, 100% {
        translate: 0 0;
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -6%);
      }
    }
    @keyframes lc-bounce {
      0%, 100% {
        translate: 0 0;
        animation-timing-function: cubic-bezier(0.3, 0, 0.7, 0);
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -15%);
        animation-timing-function: cubic-bezier(0.3, 1, 0.7, 1);
      }
    }
    @keyframes lc-shake {
      0%, 100% {
        translate: 0 0;
      }
      25% {
        translate: calc(-1 * var(--lc-ax, 2%)) calc(-1 * var(--lc-ay, 0%));
      }
      75% {
        translate: var(--lc-ax, 2%) var(--lc-ay, 0%);
      }
    }
    @keyframes lc-wobble {
      0%, 100% {
        rotate: 0deg;
      }
      25% {
        rotate: calc(-1 * var(--lc-ar, 6deg));
      }
      75% {
        rotate: var(--lc-ar, 6deg);
      }
    }
    @keyframes lc-glow {
      0%, 100% {
        filter: brightness(1);
      }
      50% {
        filter: brightness(var(--lc-ab, 1.5)) drop-shadow(0 0 var(--lc-gs, 12px) var(--lc-gc, rgba(255, 255, 255, 0.9)));
      }
    }
    @keyframes lc-ring {
      0%, 40%, 100% {
        rotate: 0deg;
      }
      5%, 15%, 25% {
        rotate: calc(-1 * var(--lc-ar, 12deg));
      }
      10%, 20%, 30% {
        rotate: var(--lc-ar, 12deg);
      }
    }
    @keyframes lc-blink {
      0%, 49% {
        opacity: 1;
      }
      50%, 100% {
        opacity: var(--lc-ao, 0);
      }
    }
    @keyframes lc-move {
      0%, 100% {
        translate: 0 0;
        scale: 1;
        rotate: 0deg;
        opacity: 1;
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -10%);
        scale: var(--lc-as, 1);
        rotate: var(--lc-ar, 0deg);
        opacity: var(--lc-ao, 1);
      }
    }
    .defs {
      position: absolute;
      width: 0;
      height: 0;
    }
    .size-label {
      position: absolute;
      right: 6px;
      bottom: 6px;
      z-index: 10000;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 12px;
      font-family: var(--ha-font-family-body, sans-serif);
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      pointer-events: none;
    }
    .config-error,
    .child-error {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
      font-size: 14px;
    }
  `,customElements.get("layer-card")||(customElements.define("layer-card",_a),function(){if(Un||"undefined"==typeof window)return;Un=!0;const t={capture:!0,passive:!0};window.addEventListener("pointerdown",Zn,t),window.addEventListener("pointermove",Qn,t),window.addEventListener("pointerup",ta,t),window.addEventListener("pointercancel",ta,t);for(const e of["mousedown","mousemove","mouseup","click"])window.addEventListener(e,Qn,t);Element.prototype.getBoundingClientRect=function(){const t=Hn;return t&&!Jn&&ea(this,t.chain)?Gn(t.chain,()=>Vn.call(this)):Vn.call(this)},Element.prototype.getClientRects=function(){const t=Hn;return t&&!Jn&&ea(this,t.chain)?Gn(t.chain,()=>Yn.call(this)):Yn.call(this)}}(),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),window.__layerCardVersion=fa,console.info(`%c LAYER-CARD %c ${fa} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{fa as CARD_VERSION,_a as LayerCard,ba as validateConfig};
