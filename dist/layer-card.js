const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let o=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=n.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&n.set(i,t))}return t}toString(){return this.cssText}};const s=(t,...e)=>{const n=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new o(n,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,m=g?g.emptyScript:"",f=u.reactiveElementPolyfillSupport,b=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!r(t,e),_={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&l(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const s=n?.call(this);o?.call(this,e),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,n)=>{if(e)i.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of n){const n=document.createElement("style"),o=t.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=e.cssText,i.appendChild(n)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=n;const s=o.fromAttribute(e,t.type);this[n]=s??this._$Ej?.get(n)??s,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const s=this.constructor;if(!1===n&&(o=this[t]),i??=s.getPropertyOptions(t),!((i.hasChanged??v)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},s){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),!0!==o||void 0!==s)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,f?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,$=t=>t,k=w.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+C,L=`<${E}>`,A=document,T=()=>A.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,P="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,j=/>/g,B=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,D=/"/g,I=/^(?:script|style|textarea|title)$/i,q=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),H=q(1),W=q(2),U=Symbol.for("lit-noChange"),J=Symbol.for("lit-nothing"),Y=new WeakMap,V=A.createTreeWalker(A,129);function G(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,n=[];let o,s=2===e?"<svg>":3===e?"<math>":"",a=O;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===O?"!--"===l[1]?a=R:void 0!==l[1]?a=j:void 0!==l[2]?(I.test(l[2])&&(o=RegExp("</"+l[2],"g")),a=B):void 0!==l[3]&&(a=B):a===B?">"===l[0]?(a=o??O,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?B:'"'===l[3]?D:F):a===D||a===F?a=B:a===R||a===j?a=O:(a=B,o=void 0);const h=a===B&&t[e+1].startsWith("/>")?" ":"";s+=a===O?i+L:c>=0?(n.push(r),i.slice(0,c)+M+i.slice(c)+C+h):i+C+(-2===c?e:h)}return[G(t,s+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class K{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,s=0;const a=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=K.createElement(l,i),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=V.nextNode())&&r.length<a;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(M)){const e=c[s++],i=n.getAttribute(t).split(C),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:o,name:a[2],strings:i,ctor:"."===a[1]?it:"?"===a[1]?nt:"@"===a[1]?ot:et}),n.removeAttribute(t)}else t.startsWith(C)&&(r.push({type:6,index:o}),n.removeAttribute(t));if(I.test(n.tagName)){const t=n.textContent.split(C),e=t.length-1;if(e>0){n.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],T()),V.nextNode(),r.push({type:2,index:++o});n.append(t[e],T())}}}else if(8===n.nodeType)if(n.data===E)r.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(C,t+1));)r.push({type:7,index:o}),t+=C.length-1}o++}}static createElement(t,e){const i=A.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,n){if(e===U)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const s=N(e)?void 0:e._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),void 0===s?o=void 0:(o=new s(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,n)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??A).importNode(e,!0);V.currentNode=n;let o=V.nextNode(),s=0,a=0,r=i[0];for(;void 0!==r;){if(s===r.index){let e;2===r.type?e=new tt(o,o.nextSibling,this,t):1===r.type?e=new r.ctor(o,r.name,r.strings,this,t):6===r.type&&(e=new st(o,this,t)),this._$AV.push(e),r=i[++a]}s!==r?.index&&(o=V.nextNode(),s++)}return V.currentNode=A,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),N(t)?t===J||null==t||""===t?(this._$AH!==J&&this._$AR(),this._$AH=J):t!==this._$AH&&t!==U&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==J&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Q(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Y.get(t.strings);return void 0===e&&Y.set(t.strings,e=new K(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new tt(this.O(T()),this.O(T()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=$(t).nextSibling;$(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=J,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=J}_$AI(t,e=this,i,n){const o=this.strings;let s=!1;if(void 0===o)t=Z(this,t,e,0),s=!N(t)||t!==this._$AH&&t!==U,s&&(this._$AH=t);else{const n=t;let a,r;for(t=o[0],a=0;a<o.length-1;a++)r=Z(this,n[i+a],e,a),r===U&&(r=this._$AH[a]),s||=!N(r)||r!==this._$AH[a],r===J?t=J:t!==J&&(t+=(r??"")+o[a+1]),this._$AH[a]=r}s&&!n&&this.j(t)}j(t){t===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===J?void 0:t}}class nt extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==J)}}class ot extends et{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??J)===U)return;const i=this._$AH,n=t===J&&i!==J||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==J&&(i===J||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const at=w.litHtmlPolyfillSupport;at?.(K,tt),(w.litHtmlVersions??=[]).push("3.3.3");const rt=(t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new tt(e.insertBefore(T(),t),t,void 0,i??{})}return o._$AI(t),o},lt=globalThis;let ct=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=rt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;let ht;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const pt=new Map;function ut(t){if(!t)return null;const e=t.trim().toLowerCase();if(pt.has(e))return pt.get(e);let i=null;const n=/^#([0-9a-f]{3,8})$/.exec(e);if(n){let t=n[1];t.length<=4&&(t=[...t].map(t=>t+t).join(""));const e=e=>parseInt(t.slice(e,e+2),16);i=[e(0),e(2),e(4),t.length>=8?e(6)/255:1]}else if(!e.includes("var(")){const t=/^rgba?\(([^)]+)\)$/.exec(e);if(t){const e=t[1].split(/[\s,/]+/).filter(Boolean).map(t=>t.endsWith("%")?parseFloat(t)/100*255:parseFloat(t)),n=t[1].split(/[\s,/]+/).filter(Boolean)[3];i=[e[0],e[1],e[2],void 0===n?1:n.endsWith("%")?parseFloat(n)/100:parseFloat(n)]}else if("undefined"!=typeof document&&(void 0===ht&&(ht=document.createElement("canvas").getContext("2d")),ht)){ht.fillStyle="#010203",ht.fillStyle=e;const t=String(ht.fillStyle);"#010203"===t&&"#010203"!==e||(i=t.startsWith("#")?ut(t):ut(t.replace(/\s+/g,"")))}}return pt.set(e,i),i}function gt(t){const e=t=>{const e=t/255;return e<=.03928?e/12.92:((e+.055)/1.055)**2.4};return.2126*e(t[0])+.7152*e(t[1])+.0722*e(t[2])}const mt=new Map,ft=new Map;const bt=new Map,yt=new Map;function vt(t,e){const i=bt.get(t);if("loading"===i)return void yt.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;bt.set(t,"loading"),yt.set(t,new Set([e]));const n=e=>{bt.set(t,e);const i=yt.get(t);yt.delete(t),i?.forEach(t=>t())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const t=48,e=document.createElement("canvas");e.width=t,e.height=t;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(o,0,0,t,t),n(function(t){const e=new Map;for(let i=0;i<t.length;i+=4){if(t[i+3]<128)continue;const n=t[i],o=t[i+1],s=t[i+2],a=Math.max(n,o,s),r=Math.min(n,o,s),l=(a+r)/510,c=(.15+(a===r?0:(a-r)/(255-Math.abs(a+r-255))))*(l<.08||l>.94?.2:1),d=n>>5<<6|o>>5<<3|s>>5,h=e.get(d)??{n:0,r:0,g:0,b:0,w:0};h.n++,h.r+=n,h.g+=o,h.b+=s,h.w+=c,e.set(d,h)}let i;for(const t of e.values())(!i||t.w>i.w)&&(i=t);if(!i)return null;const n=t=>Math.round(t/i.n).toString(16).padStart(2,"0");return`#${n(i.r)}${n(i.g)}${n(i.b)}`}(i.getImageData(0,0,t,t).data))}catch{n(null)}},o.onerror=()=>n(null),o.src=t}const _t={angle:120,altitude:30},xt={linear:["Linear",[0,1]],cone:["Cone",[0,1,0]],cone_inverted:["Cone, inverted",[1,0,1]],gaussian:["Gaussian",[0,.02,.1,.3,.6,.85,.97,1]],half_round:["Half round",[0,.44,.6,.71,.8,.87,.92,.96,.99,1]],ring:["Ring",[0,1,0,1]],ring_double:["Ring, double",[0,1,0,1,0,1]],rolling_slope:["Rolling slope",[0,.35,.25,.6,1]],sawtooth:["Sawtooth",[0,1,0,1,0,1,0,1]],cove_deep:["Cove, deep",[0,.05,.15,.35,1]],cove_shallow:["Cove, shallow",[0,.3,.55,.8,1]]},wt=(t,e,i)=>({key:t,label:e,kind:"color",default:i}),$t=(t,e,i,n,o)=>({key:t,label:e,kind:"px",default:i,min:n,max:o,step:1}),kt=(t=1)=>({key:"opacity",label:"Opacity",kind:"opacity",default:t,min:0,max:1,step:.01}),St=(t,e,i,n=200)=>({key:t,label:e,kind:"percent",default:i,min:0,max:n,step:1}),Mt=(t,e="Angle")=>({key:"angle",label:e,kind:"angle",default:t,min:0,max:360,step:1,light:!0}),Ct=(t="contour",e="Contour")=>({key:t,label:e,kind:"contour",default:"linear"}),Et={key:"noise",label:"Noise",kind:"percent",default:0,min:0,max:100,step:1},Lt=(t,e,i,n,o)=>({key:t,label:e,kind:"select",default:i,options:n,show:o}),At=t=>void 0===t.x&&void 0===t.y&&void 0===t.blur&&void 0===t.css,Tt=t=>!!t.style,Nt=(t="color")=>Lt("fill","Fill with",t,[["color","Colour"],["gradient","Gradient"]]),zt=t=>e=>(e.fill??"color")===t,Pt=[["softer","Softer"],["precise","Precise"]],Ot={drop_shadow:{label:"Drop shadow",params:[wt("color","Colour","#000000"),kt(.5),Mt(90),$t("distance","Distance",5,0,100),St("spread","Spread",0,100),$t("size","Size",7,0,100),Ct(),Et]},inner_shadow:{label:"Inner shadow",params:[wt("color","Colour","#000000"),kt(.6),Mt(90),$t("distance","Distance",3,0,60),St("choke","Choke",0,100),$t("size","Size",5,0,60),Ct(),Et]},outer_glow:{label:"Outer glow",params:[Nt(),{...wt("color","Colour","#fffbbe"),show:zt("color")},{key:"gradient",label:"Gradient",kind:"gradient",default:"",show:zt("gradient")},kt(.75),Lt("technique","Technique","softer",Pt),St("spread","Spread",0,100),$t("size","Size",10,0,100),Ct(),St("range","Range",50,100),Et]},inner_glow:{label:"Inner glow",params:[Nt(),{...wt("color","Colour","#fffbbe"),show:zt("color")},{key:"gradient",label:"Gradient",kind:"gradient",default:"",show:zt("gradient")},kt(.75),Lt("technique","Technique","softer",Pt),Lt("source","Source","edge",[["edge","Edge"],["center","Centre"]]),St("choke","Choke",0,100),$t("size","Size",6,0,60),Ct(),St("range","Range",50,100),Et]},stroke:{label:"Stroke",params:[$t("size","Size",2,1,40),Lt("position","Position","outside",[["outside","Outside"],["inside","Inside"],["center","Centre"]]),Nt(),{...wt("color","Colour","#ffffff"),show:zt("color")},{key:"gradient",label:"Gradient",kind:"gradient",default:"",show:zt("gradient")},kt(1)]},color_overlay:{label:"Colour overlay",params:[wt("color","Colour","#ffd600"),kt(1)]},dominant_color:{label:"Dominant colour fill",params:[wt("fallback","Colour until it's known","#444444"),kt(1)]},gradient_overlay:{label:"Gradient overlay",params:[kt(1),Lt("shape","Style","",[["","As the gradient (linear, radial, angle)"],["reflected","Reflected"],["diamond","Diamond"]]),{key:"reverse",label:"Reverse",kind:"bool",default:!1},St("scale","Scale",100,150)]},pattern_overlay:{label:"Pattern overlay",params:[{key:"url",label:"Pattern picture",kind:"url",default:""},$t("tile","Pattern size",64,4,512),kt(1)]},satin:{label:"Satin",params:[wt("color","Colour","#000000"),kt(.5),Mt(19,"Angle"),$t("distance","Distance",11,0,100),$t("size","Size",14,0,100),{...Ct(),default:"gaussian"},{key:"invert",label:"Invert",kind:"bool",default:!0}]},bevel_emboss:{label:"Bevel and emboss",params:[Lt("style","Style","inner",[["inner","Inner bevel"],["outer","Outer bevel"],["emboss","Emboss"],["pillow","Pillow emboss"],["stroke","Stroke emboss"]]),{...Lt("technique","Technique","smooth",[["smooth","Smooth"],["chisel_hard","Chisel hard"],["chisel_soft","Chisel soft"]]),show:Tt},{key:"depth",label:"Depth",kind:"percent",default:100,min:1,max:1e3,step:1,show:Tt},{...Lt("direction","Direction","up",[["up","Up"],["down","Down"]]),show:Tt},{...$t("size","Size",5,0,60)},{...$t("soften","Soften",0,0,16),show:Tt},{...Mt(120),show:Tt},{key:"altitude",label:"Altitude",kind:"angle",default:30,min:0,max:90,step:1,light:!0},{...Ct("gloss","Gloss contour"),show:Tt},{...Ct("contour","Contour"),show:Tt},{...St("range","Contour range",50,100),show:t=>Tt(t)&&"linear"!==(t.contour??"linear")},{key:"highlight_mode",label:"Highlight mode",kind:"blend",default:"screen",show:Tt},wt("highlight","Highlight","#ffffff"),{key:"highlight_opacity",label:"Highlight opacity",kind:"opacity",default:.5,min:0,max:1,step:.01,show:Tt},{key:"shadow_mode",label:"Shadow mode",kind:"blend",default:"multiply",show:Tt},{...wt("shadow","Shadow","#000000"),show:Tt},{key:"shadow_opacity",label:"Shadow opacity",kind:"opacity",default:.5,min:0,max:1,step:.01,show:Tt},{key:"texture",label:"Texture picture (optional)",kind:"url",default:"",show:Tt},{...St("texture_scale","Texture scale",100,400),show:t=>Tt(t)&&!!t.texture},{...St("texture_depth","Texture depth",100,1e3),show:t=>Tt(t)&&!!t.texture},{...kt(.8),show:t=>!Tt(t)}]},blur:{label:"Blur",params:[$t("amount","Amount",3,0,40)]},backdrop_blur:{label:"Backdrop blur",params:[$t("amount","Amount",8,0,40)]},brightness:{label:"Brightness",params:[St("amount","Amount",120,300)]},contrast:{label:"Contrast",params:[St("amount","Amount",130,300)]},saturation:{label:"Saturation",params:[St("amount","Amount",150,300)]},hue_rotate:{label:"Hue rotate",params:[{key:"amount",label:"Degrees",kind:"angle",default:90,min:0,max:360,step:1}]},grayscale:{label:"Greyscale",params:[St("amount","Amount",100,100)]},invert:{label:"Invert",params:[St("amount","Amount",100,100)]},sepia:{label:"Sepia",params:[St("amount","Amount",100,100)]}},Rt=new Set(["drop_shadow","inner_shadow","satin","bevel_emboss"]);function jt(t){if(("drop_shadow"===t.type||"inner_shadow"===t.type)&&!At(t)&&void 0===t.css){const e=Vt(t.x??0),i=Vt(t.y??("drop_shadow"===t.type?4:2)),n={...t,opacity:t.opacity??1,color:t.color??("drop_shadow"===t.type?"rgba(0,0,0,0.5)":"rgba(0,0,0,0.6)"),angle:Math.round((180*Math.atan2(i,-e)/Math.PI+360)%360),distance:Math.round(10*Math.hypot(e,i))/10,size:Vt(t.blur??("drop_shadow"===t.type?10:4))};return delete n.x,delete n.y,delete n.blur,n}return t}function Bt(t){const e={type:t};for(const i of Ot[t].params)"gradient"!==i.kind&&"url"!==i.kind&&""!==i.default&&(e[i.key]=i.default);return"gradient_overlay"===t&&(e.gradient={type:"linear",angle:90,colors:["#ff6a00","#ee0979"]}),"outer_glow"!==t&&"inner_glow"!==t&&"stroke"!==t||(e.gradient={type:"linear",angle:90,colors:["#fffbbe","#ffb000"]}),Rt.has(t)&&(e.global_light=!0),"bevel_emboss"===t&&delete e.opacity,e}function Ft(t){const e=t.gradient;return e&&Array.isArray(e.colors)?e:{type:"linear",angle:Number(t.angle??90),colors:[String(t.from??"#ff6a00"),String(t.to??"#ee0979")]}}function Dt(t,e){if(!("drop_shadow"!==t.type&&"inner_shadow"!==t.type||At(t)||void 0!==t[e]&&null!==t[e])){if("opacity"===e)return 1;if("color"===e)return"drop_shadow"===t.type?"rgba(0,0,0,0.5)":"rgba(0,0,0,0.6)"}const i=Ot[t.type]?.params.find(t=>t.key===e),n=t[e],o=null==n||""===n?i?.default??0:n;return"boolean"==typeof o?o?"true":"":o}const It=(t,e)=>{const i=t[e]??Ot[t.type]?.params.find(t=>t.key===e)?.default;return!0===i||"true"===i},qt=new Set(["inner_shadow","inner_glow","color_overlay","dominant_color","gradient_overlay","pattern_overlay","satin","bevel_emboss"]),Ht=new Set(["drop_shadow","outer_glow","stroke"]);function Wt(t,e){return e&&!1!==t.enabled&&Ht.has(t.type)&&!!t.blend&&"normal"!==t.blend}function Ut(t,e){return e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}const Jt=["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"];function Yt(t,e){return e&&"normal"!==e?W`<feBlend in=${t} in2="SourceGraphic" mode=${String(e)} result="bl" /><feComposite in="bl" in2="SourceAlpha" operator="in" />`:W`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in=${t} /></feMerge>`}const Vt=t=>"number"==typeof t?t:parseFloat(String(t))||0,Gt=new Set(["inner_shadow","inner_glow","stroke","color_overlay","dominant_color","gradient_overlay","pattern_overlay","satin","bevel_emboss"]);function Xt(t){if(void 0!==t.css)return!0;const e=e=>Vt(Dt(t,e));return!(e("noise")>0||e("spread")>0||"linear"!==String(Dt(t,"contour")))&&("outer_glow"!==t.type||"color"===(t.fill??"color")&&"softer"===String(Dt(t,"technique")))}const Kt=t=>Gt.has(t.type)||("drop_shadow"===t.type||"outer_glow"===t.type)&&!Xt(t);function Zt(t){if(void 0===t.distance&&(void 0!==t.x||void 0!==t.y))return[Vt(t.x??0),Vt(t.y??("drop_shadow"===t.type?4:2))];const e=Vt(Dt(t,"distance")),i=Vt(Dt(t,"angle"))*Math.PI/180;return[Math.round(-Math.cos(i)*e*100)/100,Math.round(Math.sin(i)*e*100)/100]}const Qt=t=>void 0===t.size&&void 0!==t.blur?Vt(t.blur):Vt(Dt(t,"size"));const te=t=>t.replace(/'/g,"").replace(/[<>&]/g,"");function ee(t,e,i){let n=0;for(;n<e.length-1&&e[n+1]<i;)n++;if(i<=e[0])return t[0];if(i>=e[e.length-1])return t[t.length-1];const o=ut(t[n]),s=ut(t[n+1]);if(!o||!s)return t[n];const a=(i-e[n])/(e[n+1]-e[n]||1),r=o.map((t,e)=>t+(s[e]-t)*a);return`rgba(${Math.round(r[0])},${Math.round(r[1])},${Math.round(r[2])},${r[3].toFixed(3)})`}function ie(t,e,i,n={}){e=Math.max(1,e),i=Math.max(1,i);let o=t.colors.length?t.colors:["#000","#fff"];const s=o.length;let a=o.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:s>1?i/(s-1)*100:0);n.reverse&&(o=[...o].reverse(),a=a.map(t=>100-t).reverse());const r=Math.max(.05,(n.scale??100)/100);1!==r&&(a=a.map(e=>"diamond"===n.shape||"radial"===t.type?e*r:50+(e-50)*r));const l=o.map((t,e)=>`<stop offset='${a[e]/100}' stop-color='${te(t)}'/>`).join("");let c;if("reflected"===n.shape){const n=Number(t.angle??180)*Math.PI/180,s=Math.abs(e*Math.sin(n))+Math.abs(i*Math.cos(n)),r=Math.sin(n)*s/2,l=-Math.cos(n)*s/2,d=o.map((t,e)=>`<stop offset='${(50+a[e]/2)/100}' stop-color='${te(t)}'/>`),h=o.map((t,e)=>`<stop offset='${(50-a[e]/2)/100}' stop-color='${te(t)}'/>`).reverse();c=`<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${e/2-r}' y1='${i/2-l}' x2='${e/2+r}' y2='${i/2+l}'>${h.join("")}${d.join("")}</linearGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`}else if("diamond"===n.shape){const t=[],n=(e+i)/2;for(let s=64;s>=0;s--){const r=s/64,l=r*n;t.push(`<path d='M${e/2},${i/2-l}L${e/2+l},${i/2}L${e/2},${i/2+l}L${e/2-l},${i/2}Z' fill='${te(ee(o,a,100*r))}'/>`)}c=t.join("")}else if("radial"===t.type)c=`<defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='${e/2}' cy='${i/2}' r='${Math.hypot(e,i)/2}'>${l}</radialGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`;else if("conic"===t.type){const n=Math.hypot(e,i),s=e/2,r=i/2,l=Number(t.angle??0),d=[];for(let t=0;t<360;t++){const e=t=>{const e=(l+t-90)*Math.PI/180;return`${(s+n*Math.cos(e)).toFixed(2)},${(r+n*Math.sin(e)).toFixed(2)}`};d.push(`<path d='M${s},${r}L${e(t)}L${e(t+1.5)}Z' fill='${te(ee(o,a,t/360*100+100/720))}'/>`)}c=d.join("")}else{const n=Number(t.angle??180)*Math.PI/180,o=Math.abs(e*Math.sin(n))+Math.abs(i*Math.cos(n)),s=Math.sin(n)*o/2,a=-Math.cos(n)*o/2;c=`<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${e/2-s}' y1='${i/2-a}' x2='${e/2+s}' y2='${i/2+a}'>${l}</linearGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`}return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}' preserveAspectRatio='none'>${c}</svg>`)}`}function ne(t,e,i,n="contour",o=!1){return((t,e="contour")=>"linear"===String(Dt(t,e))&&50===Vt(Dt(t,"range")||50))(e,n)&&!o?W`<feComponentTransfer in=${t} result=${i}><feFuncA type="identity" /></feComponentTransfer>`:W`<feComponentTransfer in=${t} result=${i}><feFuncA type="table" tableValues=${function(t,e=50,i=!1){const n=(xt[String(t)]??xt.linear)[1],o=t=>{const e=Math.max(0,Math.min(1,t))*(n.length-1),i=Math.min(n.length-2,Math.floor(e));return n[i]+(n[i+1]-n[i])*(e-i)},s=Math.max(1,e)/50,a=[];for(let t=0;t<=32;t++){const e=o(t/32/s);a.push((i?1-e:e).toFixed(3))}return a.join(" ")}(Dt(e,n),Vt(Dt(e,"range")||50),o)} /></feComponentTransfer>`}function oe(t,e,i){if(e<=0)return W`<feComponentTransfer in=${t} result=${i}><feFuncA type="identity" /></feComponentTransfer>`;const n=Math.min(1,e/100);return W`<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result=${i+"t"} />
    <feColorMatrix in=${i+"t"} type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -0.3" result=${i+"n"} />
    <feComposite in=${t} in2=${i+"n"} operator="arithmetic" k1=${n} k2=${1-n} k3="0" k4="0" result=${i} />`}function se(t,e,i,n="color"){const o=Vt(Dt(e,"opacity"));if("gradient"===(e.fill??"color")&&e.gradient){const n=e.gradient,s=n.colors.length?n.colors:["#fff","#000"],a=s.map((t,e)=>"number"==typeof n.stops?.[e]?n.stops[e]:s.length>1?e/(s.length-1)*100:0),r=Array.from({length:17},(t,e)=>ut(ee(s,a,100-e/16*100))??[0,0,0,1]),l=t=>r.map(e=>(e[t]/255).toFixed(3)).join(" ");return W`<feColorMatrix in=${t} type="matrix" values="0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 0" result=${i+"i"} />
      <feComponentTransfer in=${i+"i"} result=${i}>
        <feFuncR type="table" tableValues=${l(0)} /><feFuncG type="table" tableValues=${l(1)} /><feFuncB type="table" tableValues=${l(2)} />
        <feFuncA type="linear" slope=${o} />
      </feComponentTransfer>`}return W`<feFlood flood-color=${String(Dt(e,n))} flood-opacity=${o} result=${i+"c"} />
    <feComposite in=${i+"c"} in2=${t} operator="in" result=${i} />`}const ae=(t,e,i=50)=>W`<filter id=${t} x=${`-${i}%`} y=${`-${i}%`} width=${100+2*i+"%"} height=${100+2*i+"%"} color-interpolation-filters="sRGB">${e}</filter>`;function re(t){const[e,i]=Zt(t),n=Qt(t),o=Math.min(100,Vt(Dt(t,"spread")))/100;return W`${o>0?W`<feMorphology in="SourceAlpha" operator="dilate" radius=${n*o/2} result="sp" />`:W`<feComponentTransfer in="SourceAlpha" result="sp"><feFuncA type="identity" /></feComponentTransfer>`}
    <feGaussianBlur in="sp" stdDeviation=${n*(1-o)/2} result="b" />
    <feOffset in="b" dx=${e} dy=${i} result="o" />
    ${ne("o",t,"oc")}
    ${oe("oc",Vt(Dt(t,"noise")),"on")}
    ${se("on",t,"sh")}`}function le(t){const e=Vt(Dt(t,"size")),i=Math.min(100,Vt(Dt(t,"spread")))/100,n="precise"===Dt(t,"technique");return W`${n||i>0?W`<feMorphology in="SourceAlpha" operator="dilate" radius=${n?e*Math.max(i,.5):e*i/2} result="sp" />`:W`<feComponentTransfer in="SourceAlpha" result="sp"><feFuncA type="identity" /></feComponentTransfer>`}
    <feGaussianBlur in="sp" stdDeviation=${n?Math.max(.5,e*(1-Math.max(i,.5))/2):e*(1-i)/2} result="b" />
    ${ne("b",t,"bc")}
    ${oe("bc",Vt(Dt(t,"noise")),"bn")}
    ${se("bn",t,"sh")}`}function ce(t,e){const i=Vt(Dt(t,"size")),n=String(Dt(t,"position")),o="inside"===n?W`<feMorphology in="SourceAlpha" operator="erode" radius=${i} result="er" /><feComposite in="SourceAlpha" in2="er" operator="out" result="ring" />`:"center"===n?W`<feMorphology in="SourceAlpha" operator="dilate" radius=${i/2} result="di" /><feMorphology in="SourceAlpha" operator="erode" radius=${i/2} result="er" />
            <feComposite in="di" in2="er" operator="out" result="ring" />`:W`<feMorphology in="SourceAlpha" operator="dilate" radius=${i} result="di" /><feComposite in="di" in2="SourceAlpha" operator="out" result="ring" />`,s="gradient"===(t.fill??"color")&&t.gradient;return W`${o}
    ${s?W`<feImage href=${ie(t.gradient,e?.width||100,e?.height||100)} x="0" y="0" width=${e?.width||100} height=${e?.height||100} preserveAspectRatio="none" result="gi" />
          <feComponentTransfer in="gi" result="gio"><feFuncA type="linear" slope=${Vt(Dt(t,"opacity"))} /></feComponentTransfer>
          <feComposite in="gio" in2="ring" operator="in" result="sh" />`:se("ring",t,"sh")}`}function de(t,e,i){switch(t.type){case"drop_shadow":return ae(e,re(t));case"outer_glow":return ae(e,le(t));case"stroke":return ae(e,W`${ce({...t,position:"inside"===Dt(t,"position")?"outside":Dt(t,"position")},i)}<feComposite in="sh" in2="SourceAlpha" operator="out" />`);default:return}}function he(t,e,i){const n=e=>Vt(Dt(t,e)),o=e=>String(Dt(t,e));switch(t.type){case"drop_shadow":if(Xt(t))return;return ae(e,W`${re(t)}<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`);case"outer_glow":if(Xt(t))return;return ae(e,W`${le(t)}<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`);case"inner_shadow":{const[i,o]=Zt(t),s=Qt(t),a=Math.min(100,n("choke"))/100;return ae(e,W`
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        ${a>0?W`<feMorphology in="inv" operator="dilate" radius=${s*a/2} result="ch" />`:W`<feComponentTransfer in="inv" result="ch"><feFuncA type="identity" /></feComponentTransfer>`}
        <feOffset in="ch" dx=${i} dy=${o} result="off" />
        <feGaussianBlur in="off" stdDeviation=${s*(1-a)/2} result="b" />
        ${ne("b",t,"bc")}
        ${oe("bc",n("noise"),"bn")}
        ${se("bn",t,"sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Yt("inner",t.blend)}`,20)}case"inner_glow":{const i=n("size"),o=Math.min(100,n("choke"))/100,s="precise"===Dt(t,"technique"),a="center"===Dt(t,"source");return ae(e,W`
        ${a?W`<feMorphology in="SourceAlpha" operator="erode" radius=${i/2} result="ch" />`:W`<feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
              ${o>0||s?W`<feMorphology in="inv" operator="dilate" radius=${s?i*Math.max(o,.5):i*o/2} result="ch" />`:W`<feComponentTransfer in="inv" result="ch"><feFuncA type="identity" /></feComponentTransfer>`}`}
        <feGaussianBlur in="ch" stdDeviation=${s?Math.max(.5,i*(1-Math.max(o,.5))/2):i*(1-o)/2} result="b" />
        ${ne("b",t,"bc")}
        ${oe("bc",n("noise"),"bn")}
        ${se("bn",t,"sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Yt("inner",t.blend)}`,20)}case"stroke":{const n=String(Dt(t,"position"));return ae(e,W`${ce(t,i)}
        ${"outside"===n?W`<feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>`:t.blend&&"normal"!==t.blend?W`<feBlend in="sh" in2="SourceGraphic" mode=${String(t.blend)} result="bl" /><feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="bl" /></feMerge>`:W`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sh" /></feMerge>`}`,20)}case"dominant_color":case"color_overlay":return W`<filter id=${e} color-interpolation-filters="sRGB">
        <feFlood flood-color=${o("dominant_color"===t.type?"fallback":"color")} flood-opacity=${n("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        ${Yt("o",t.blend)}
      </filter>`;case"gradient_overlay":return W`<filter id=${e} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${ie(Ft(t),i?.width||100,i?.height||100,{shape:String(t.shape??""),reverse:!!t.reverse,scale:void 0===t.scale?100:n("scale")})} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${n("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        ${Yt("o",t.blend)}
      </filter>`;case"pattern_overlay":{const i=String(t.url??"");if(!i)return W`<filter id=${e}><feMerge><feMergeNode in="SourceGraphic" /></feMerge></filter>`;const o=Math.max(4,n("tile"));return W`<filter id=${e} x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feImage href=${i} x="0" y="0" width=${o} height=${o} preserveAspectRatio="xMidYMid slice" result="p0" />
        <feTile in="p0" result="p1" />
        <feComponentTransfer in="p1" result="p2"><feFuncA type="linear" slope=${n("opacity")} /></feComponentTransfer>
        <feComposite in="p2" in2="SourceAlpha" operator="in" result="o" />
        ${Yt("o",t.blend)}
      </filter>`}case"satin":{const i=n("angle")*Math.PI/180,o=n("distance")/2,s=Math.cos(i)*o,a=-Math.sin(i)*o;return ae(e,W`
        <feOffset in="SourceAlpha" dx=${s} dy=${a} result="a1" />
        <feOffset in="SourceAlpha" dx=${-s} dy=${-a} result="a2" />
        <feComposite in="a1" in2="a2" operator="arithmetic" k2="1" k3="-1" result="d1" />
        <feComposite in="a2" in2="a1" operator="arithmetic" k2="1" k3="-1" result="d2" />
        <feComposite in="d1" in2="d2" operator="arithmetic" k2="1" k3="1" result="dd" />
        <feGaussianBlur in="dd" stdDeviation=${n("size")/2} result="b" />
        ${ne("b",t,"bc","contour",It(t,"invert"))}
        ${se("bc",t,"sh")}
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Yt("inner",t.blend??"multiply")}`,10)}case"bevel_emboss":return t.style?ae(e,function(t){const e=e=>Vt(Dt(t,e)),i=String(Dt(t,"style")),n=String(Dt(t,"technique")),o=Math.max(.5,e("size")),s=Math.max(1,Math.min(89,e("altitude"))),a=Math.sin(s*Math.PI/180),r="inner"===i,l="outer"===i,c=r||l?o:o/2;let d;if("smooth"===n)d=W`<feGaussianBlur in="SourceAlpha" stdDeviation=${c/2} result="h0" />`;else{const t=8,e=[];for(let i=0;i<t;i++){const n=c*(i+.5)/t;e.push(W`<feMorphology in="SourceAlpha" operator=${l?"dilate":r?"erode":i%2?"dilate":"erode"} radius=${n} result=${`m${i}`} />`)}d=W`${e}
      <feComposite in="m0" in2="m1" operator="arithmetic" k2="0.5" k3="0.5" result="a0" />
      <feComposite in="m2" in2="m3" operator="arithmetic" k2="0.5" k3="0.5" result="a1" />
      <feComposite in="m4" in2="m5" operator="arithmetic" k2="0.5" k3="0.5" result="a2" />
      <feComposite in="m6" in2="m7" operator="arithmetic" k2="0.5" k3="0.5" result="a3" />
      <feComposite in="a0" in2="a1" operator="arithmetic" k2="0.5" k3="0.5" result="b0" />
      <feComposite in="a2" in2="a3" operator="arithmetic" k2="0.5" k3="0.5" result="b1" />
      <feComposite in="b0" in2="b1" operator="arithmetic" k2="0.5" k3="0.5" result="b2" />
      <feComposite in="b2" in2="SourceAlpha" operator="arithmetic" k2="0.9" k3="0.1" result="hc" />
      <feGaussianBlur in="hc" stdDeviation=${"chisel_hard"===n?Math.max(.6,c/16):Math.max(1.2,c/6)} result="h0" />`}const h="pillow"===i,p="down"===Dt(t,"direction"),u=String(t.texture??""),g=Math.max(4,64*(e("texture_scale")||100)/100),m=r?W`<feComponentTransfer in="SourceAlpha" result="rg"><feFuncA type="identity" /></feComponentTransfer>`:W`<feMorphology in="SourceAlpha" operator="dilate" radius=${o} result="rg" />`;return W`${d}
    ${ne("h0",t,"h1")}
    ${h?W`<feComponentTransfer in="h1" result="h2"><feFuncA type="table" tableValues="1 0 1" /></feComponentTransfer>`:W`<feComponentTransfer in="h1" result="h2"><feFuncA type="identity" /></feComponentTransfer>`}
    ${u?W`<feImage href=${u} x="0" y="0" width=${g} height=${g} preserveAspectRatio="none" result="tx0" /><feTile in="tx0" result="tx1" />
          <feColorMatrix in="tx1" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.3 0.59 0.11 0 0" result="tx2" />
          <feComposite in="h2" in2="tx2" operator="arithmetic" k2="1" k3=${(e("texture_depth")||100)/1e3} k4=${-(e("texture_depth")||100)/2e3} result="h3" />`:W`<feComponentTransfer in="h2" result="h3"><feFuncA type="identity" /></feComponentTransfer>`}
    ${p?W`<feComponentTransfer in="h3" result="hh"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>`:W`<feComponentTransfer in="h3" result="hh"><feFuncA type="identity" /></feComponentTransfer>`}
    <feDiffuseLighting in="hh" surfaceScale=${o*(e("depth")||100)/100} diffuseConstant="1" lighting-color="#ffffff" result="lit">
      <feDistantLight azimuth=${-e("angle")} elevation=${s} />
    </feDiffuseLighting>
    <feColorMatrix in="lit" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="la" />
    <feComponentTransfer in="la" result="hm0"><feFuncA type="linear" slope=${2.2/(1-a+.001)} intercept=${-2.2*a/(1-a+.001)} /></feComponentTransfer>
    <feComponentTransfer in="la" result="sm0"><feFuncA type="linear" slope=${-1/a} intercept="1" /></feComponentTransfer>
    ${ne("hm0",t,"hm1","gloss")}
    ${ne("sm0",t,"sm1","gloss")}
    <feGaussianBlur in="hm1" stdDeviation=${e("soften")/2} result="hm2" />
    <feGaussianBlur in="sm1" stdDeviation=${e("soften")/2} result="sm2" />
    ${m}
    ${"stroke"===i?W`<feComposite in="rg" in2="SourceAlpha" operator="out" result="rg2" />`:W`<feComponentTransfer in="rg" result="rg2"><feFuncA type="identity" /></feComponentTransfer>`}
    <feComposite in="hm2" in2="rg2" operator="in" result="hm" />
    <feComposite in="sm2" in2="rg2" operator="in" result="sm" />
    <feFlood flood-color=${String(Dt(t,"highlight"))} flood-opacity=${e("highlight_opacity")} result="hc0" />
    <feComposite in="hc0" in2="hm" operator="in" result="hi" />
    <feFlood flood-color=${String(Dt(t,"shadow"))} flood-opacity=${e("shadow_opacity")} result="sc0" />
    <feComposite in="sc0" in2="sm" operator="in" result="lo" />
    <feBlend in="lo" in2="SourceGraphic" mode=${String(Dt(t,"shadow_mode"))} result="b1" />
    <feBlend in="hi" in2="b1" mode=${String(Dt(t,"highlight_mode"))} result="b2" />
    ${r?W`<feComposite in="b2" in2="SourceAlpha" operator="in" />`:W`<feMerge result="all"><feMergeNode in="SourceGraphic" /><feMergeNode in="rg2" /></feMerge>
          <feComposite in="b2" in2="all" operator="in" />`}
    ${J}`}(t),20):W`<filter id=${e} color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation=${n("size")} result="b" />
          <feSpecularLighting in="b" surfaceScale=${Vt(t.depth??3)} specularConstant="1" specularExponent="18" lighting-color=${o("highlight")} result="spec">
            <feDistantLight azimuth=${n("angle")} elevation=${n("altitude")} />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
          <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${Vt(t.opacity??.8)} /></feComponentTransfer>
          ${t.blend&&"normal"!==t.blend?Yt("sio",t.blend):W`<feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />`}
        </filter>`;default:return}}function pe(t){if(Array.isArray(t.effects))return t.effects;const e=[];t.tint&&e.push({type:"color_overlay",color:t.tint,opacity:1}),void 0!==t.blur&&0!==Vt(t.blur)&&e.push({type:"blur",amount:Vt(t.blur)});const i=t.shadow;return i&&"none"!==i&&("string"==typeof i?e.push({type:"drop_shadow",css:i}):e.push({type:"drop_shadow",x:Vt(i.x??0),y:Vt(i.y??4),blur:Vt(i.blur??8),color:i.color??"rgba(0,0,0,0.4)"})),void 0!==t.backdrop_blur&&0!==Vt(t.backdrop_blur)&&e.push({type:"backdrop_blur",amount:Vt(t.backdrop_blur)}),e}const ue=["sun","mon","tue","wed","thu","fri","sat"];function ge(t){const e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());if(e)return 60*Number(e[1])+Number(e[2])+(e[3]?Number(e[3])/60:0)}const me=t=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(t).matches;function fe(t){return null==t?[]:(Array.isArray(t)?t:[t]).map(t=>String(t))}function be(t,e){if(null==e||""===e)return;if("number"==typeof e)return e;const i=Number(e);if(!Number.isNaN(i))return i;const n=t.states[e]?.state,o=Number(n);return void 0===n||Number.isNaN(o)?void 0:o}function ye(t){return fe(t).flatMap(t=>t.split(",")).map(t=>t.trim()).filter(Boolean)}function ve(t,e,i){const n=t.states[e],o=t.states[i];if(!n)return!1;if("zone.home"===i&&"home"===n.state)return!0;if(o&&n.state===o.attributes?.friendly_name)return!0;if(n.state===i.replace(/^zone\./,""))return!0;const s=Number(n.attributes?.latitude),a=Number(n.attributes?.longitude),r=Number(o?.attributes?.latitude),l=Number(o?.attributes?.longitude),c=Number(o?.attributes?.radius??100);if(![s,a,r,l].every(Number.isFinite))return!1;const d=Math.PI/180,h=Math.sin((r-s)*d/2)**2+Math.cos(s*d)*Math.cos(r*d)*Math.sin((l-a)*d/2)**2;return 12742e3*Math.asin(Math.sqrt(h))<=c+Number(n.attributes?.gps_accuracy??0)}function _e(t){if(null==t||""===t)return 0;if("number"==typeof t)return 1e3*t;if("object"==typeof t){const e=t;return 1e3*(60*(60*(e.hours??0)+(e.minutes??0))+(e.seconds??0))}const e=/^(-)?(\d+):(\d{2})(?::(\d{2}))?$/.exec(String(t).trim());return e?(e[1]?-1:1)*(60*(60*Number(e[2])+Number(e[3]))+Number(e[4]??0))*1e3:1e3*Number(t)||0}function xe(t,e,i){const n=t.states["sun.sun"],o=Date.parse(String(n?.attributes?.["sunrise"===e?"next_rising":"next_setting"]??""));if(Number.isNaN(o))return;return new Date(o).toDateString()===i.toDateString()?o:o-864e5}const we=new Map,$e="layer-card-template";function ke(t,e){const i=String(t.value_template??"");if(!i)return!1;if(!we.has(i)){we.set(i,void 0);const t=e.connection;t?.subscribeMessage?.(t=>{if(!t||!("result"in t))return;const e=function(t){if("boolean"==typeof t)return t;if("number"==typeof t)return 0!==t;const e=String(t??"").trim().toLowerCase();if(["true","yes","on","enable"].includes(e))return!0;const i=Number(e);return""!==e&&!Number.isNaN(i)&&0!==i}(t.result);we.get(i)!==e&&(we.set(i,e),"undefined"!=typeof window&&window.dispatchEvent(new Event($e)))},{type:"render_template",template:i})?.catch(()=>{})}return!0===we.get(i)}function Se(t,e){const i=function(t,e){const i="string"==typeof t.entity_id?t.entity_id:void 0;if(i&&e.states[i])return i;const n=e.entities??{},o=Object.values(n),s=i?o.find(t=>t.id===i):void 0;if(s)return s.entity_id;const a=t.domain?`${t.domain}.`:"",r=o.filter(e=>e.device_id&&e.device_id===t.device_id&&e.entity_id.startsWith(a));return r.find(t=>e.states[t.entity_id])?.entity_id??r[0]?.entity_id}(t,e),n=i?e.states[i]:void 0;if(!n)return!1;const o=String(t.type??""),s=i=>{const n=Number(i);return null!=i&&""!==i&&!Number.isNaN(n)&&((void 0===t.above||n>Number(be(e,t.above)))&&(void 0===t.below||n<Number(be(e,t.below))))},a=i.split(".")[0];if("is_position"===o)return s(n.attributes?.current_position);if("is_tilt_position"===o)return s(n.attributes?.current_tilt_position);if("is_hvac_mode"===o)return n.state===t.hvac_mode;if("is_preset_mode"===o)return n.attributes?.preset_mode===t.preset_mode;if("is_mode"===o)return n.attributes?.mode===t.mode;if("selected_option"===o)return n.state===t.option;if("is_value"===o||"sensor"===a||"number"===a||"input_number"===a)return s(n.state);if("binary_sensor"===a)return/^is_(no|not)_|^is_off$/.test(o)?"off"===n.state:"on"===n.state;if("is_not_home"===o)return"not_home"===n.state;const r=/^is_(not_)?(.+)$/.exec(o);if(!r)return!1;const l=r[2];return r[1]?n.state!==l:n.state===l}function Me(t,e,i=me,n=()=>new Date){const o=t.entity_id||t.entity;switch(t.condition){case"numeric_state":{const i=function(t,e,i){if(!e)return;const n=t.states[e];if(n){if(i){const t=n.attributes?.[i];return null==t?void 0:String(t)}return n.state}}(e,o,t.attribute),n=Number(i);if(void 0===i||""===i||Number.isNaN(n))return!1;const s=be(e,t.above),a=be(e,t.below);return(void 0===t.above||void 0!==s&&n>s)&&(void 0===t.below||void 0!==a&&n<a)}case"screen":return!!t.media_query&&i(t.media_query);case"user":return!!e.user&&fe(t.users).includes(e.user.id);case"time":return function(t,e){if(t.weekdays?.length&&!t.weekdays.includes(ue[e.getDay()]))return!1;const i=60*e.getHours()+e.getMinutes()+e.getSeconds()/60,n=t.after?ge(t.after):void 0,o=t.before?ge(t.before):void 0;return void 0!==n&&void 0!==o&&n>o?i>=n||i<o:!(void 0!==n&&i<n||void 0!==o&&i>=o)}(t,n());case"location":{const i=e.user?.id,n=i?Object.values(e.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes?.user_id===i):void 0;if(!n)return!1;if(t.target&&"object"==typeof t.target){const i=function(t,e){const i=new Set(ye(e.entity_id).filter(t=>t.startsWith("zone."))),n=Object.values(t.entities??{}).filter(t=>t.entity_id.startsWith("zone.")),o=t.areas??{},s=new Set(ye(e.area_id));for(const t of ye(e.floor_id))for(const[e,i]of Object.entries(o))i.floor_id===t&&s.add(e);const a=new Set(ye(e.label_id));for(const t of n)(t.area_id&&s.has(t.area_id)||t.labels?.some(t=>a.has(t)))&&i.add(t.entity_id);return[...i]}(e,t.target),o="active_zone"===t.match_mode?i.some(t=>n.state===e.states[t]?.attributes?.friendly_name||"zone.home"===t&&"home"===n.state):i.some(t=>ve(e,n.entity_id,t));return!!o||!0===t.away&&"not_home"===n.state}return!!fe(t.locations).includes(n.state)||!0===t.away&&"not_home"===n.state}case"device":return Se(t,e);case"sun":return function(t,e,i){const n=i.getTime();if(t.after){const o=xe(e,String(t.after),i);if(void 0===o||n<o+_e(t.after_offset))return!1}if(t.before){const o=xe(e,String(t.before),i);if(void 0===o||n>=o+_e(t.before_offset))return!1}return!0}(t,e,n());case"zone":{const i=ye(t.entity_id??t.entity),n=ye(t.zone);return i.length>0&&n.length>0&&i.every(t=>n.some(i=>ve(e,t,i)))}case"template":return ke(t,e);case"and":return!t.conditions||Ce(t.conditions,e,i,n);case"or":return!t.conditions||t.conditions.some(t=>Me(t,e,i,n));case"not":return!t.conditions||!Ce(t.conditions,e,i,n);default:{const i=o?e.states[o]:void 0;let n="unknown";if(i)if(t.attribute){const e=i.attributes?.[t.attribute];n=null==e?"unknown":String(e)}else n=i.state;const s=t.state??t.state_not;if(void 0===s)return!1;const a=fe(s);for(const t of[...a])e.states[t]&&a.push(e.states[t].state);return void 0!==t.state&&null!==t.state?a.includes(n):!a.includes(n)}}}function Ce(t,e,i=me,n=()=>new Date){return(t??[]).every(t=>Me(t,e,i,n))}function Ee(t,e=new Set){for(const i of t??[])"screen"===i.condition&&i.media_query&&e.add(i.media_query),i.conditions&&Ee(i.conditions,e);return e}function Le(t){return(t??[]).some(t=>"time"===t.condition||"sun"===t.condition||Le(t.conditions))}function Ae(t,e){for(const i of t??[])if(i){if("location"===i.condition)return!1;if("device"===i.condition||"template"===i.condition)return!1;if("sun"===i.condition&&e.add("sun.sun"),"zone"===i.condition)for(const t of[...ye(i.zone),...ye(i.entity_id)])e.add(t);for(const t of[i.entity,i.entity_id])"string"==typeof t&&t&&e.add(t);for(const t of[...fe(i.state),...fe(i.state_not),i.above,i.below])"string"==typeof t&&t.includes(".")&&e.add(t);if(i.conditions&&!Ae(i.conditions,e))return!1}return!0}function Te(){const t=window;if(!t.__layerCardBus){const e=new EventTarget;e.active=0,e.selected=-1,e.multi=[],e.cards=new Set;let i={};try{i=JSON.parse(localStorage.getItem("layer-card-view")??"{}")}catch{}e.grid=Number(i.grid)||0,e.rulers=!!i.rulers,e.dashWidth=0,e.widthMode="auto",e.customWidth=1200,e.rects=[],e.canvas={width:0,height:0},e.mode="move",e.showAll=!!i.showAll,e.layout="",e.scene="",t.__layerCardBus=e}return t.__layerCardBus}function Ne(t,e){Te().dispatchEvent(new CustomEvent(t,{detail:e}))}function ze(t,e="%"){if(null==t||""===t)return e;if("number"==typeof t)return"%";const i=t.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const Pe=(t,e)=>Math.round(t/e)*e;function Oe(t,e,i,n){if("px"===(n??ze(i))||e<=0)return`${Math.round(t)}px`;const o=Number(Pe(t/e*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${o}%`:o}function Re(t,e,i,n){if("auto"===e)return"auto";const o="auto"===ze(t)||void 0===t?n:function(t,e,i=0){if(null==t||""===t)return i;if("number"==typeof t)return t/100*e;const n=t.trim();return"auto"===n?i:n.endsWith("px")?parseFloat(n):parseFloat(n)/100*e}(t,i,n);return"px"===e?`${Math.round(o)}px`:Number(Pe(o/i*100,.1).toFixed(1))}function je(t,e,i,n,o){let s=180*Math.atan2(n-e,i-t)/Math.PI+90;return s>180&&(s-=360),Math.round(s)}function Be(t,e,i){const n=[...t],[o]=n.splice(e,1);return n.splice(Math.max(0,Math.min(n.length,i)),0,o),n}function Fe(t,e){if(t.length<3)return t;const i="x"===e?"left":"top",n="x"===e?"width":"height",o=t.map((t,e)=>({r:t,i:e})).sort((t,e)=>t.r[i]-e.r[i]),s=o[0].r,a=o[o.length-1].r,r=o.reduce((t,e)=>t+e.r[n],0),l=(a[i]+a[n]-s[i]-r)/(o.length-1),c=[...t];let d=s[i];for(const t of o)c[t.i]={...t.r,[i]:d},d+=t.r[n]+l;return c}function De(t,e,i,n){const o=(Number(e)||0)*Math.PI/180;if(!o)return{dx:0,dy:0};const s=(i.x-n.x)/100*t.width,a=(i.y-n.y)/100*t.height,r=Math.cos(o),l=Math.sin(o);return{dx:s-(s*r-a*l),dy:a-(s*l+a*r)}}const Ie=[{id:"iphone",label:"iPhone",width:393,height:852,orientation:"portrait"},{id:"iphone_max",label:"iPhone Pro Max / Plus",width:430,height:932,orientation:"portrait"},{id:"ipad_97",label:'iPad, older 9.7"',width:768,height:1024,orientation:"landscape"},{id:"ipad_102",label:'iPad, 10.2"',width:810,height:1080,orientation:"landscape"},{id:"ipad_11",label:'iPad, newer 11" / Air',width:820,height:1180,orientation:"landscape"},{id:"ipad_pro_13",label:'iPad Pro 12.9" / 13"',width:1024,height:1366,orientation:"landscape"},{id:"hd_16_9",label:"16:9 (1920 × 1080)",width:1080,height:1920,orientation:"landscape"},{id:"4_3",label:"4:3 (1024 × 768)",width:768,height:1024,orientation:"landscape"}];function qe(t,e){const i=Math.min(t.width,t.height),n=Math.max(t.width,t.height);return"portrait"===e?{width:i,height:n}:{width:n,height:i}}function He(t,e,i,n="width"){if(t.width<=0||t.height<=0||e<=0)return 1;const o=e/t.width;return"screen"===n&&i>0?Math.min(o,i/t.height):o}const We=/^-?\d+(\.\d+)?(px|%)$/;function Ue(t,e){if(null==t||""===t)return e;if("number"==typeof t)return`${t}%`;const i=t.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(We.test(i))return i;throw new Error(`Invalid length "${t}". Use a number, "NNpx", "NN%" or "auto".`)}function Je(t){if(null==t||""===t)return;if("number"==typeof t){if(t<=0)throw new Error("aspect_ratio must be positive");return String(t)}const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(e)return`${e[1]} / ${e[2]}`;if(/^\d+(\.\d+)?$/.test(t.trim()))return t.trim();throw new Error(`Invalid aspect_ratio "${t}". Use e.g. "16:9".`)}const Ye=["x","y","width","height","rotation","opacity","background","color"],Ve=new Set(["x","y","width","height"]);function Ge(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&"string"==typeof t.entity}function Xe(t,e,i){const n=i.states?.[t.entity],o=n?t.attribute?n.attributes?.[t.attribute]:n.state:void 0;if(null==o)return t.default;if(t.map){const e=t.map[String(o)];return void 0!==e?e:t.map.default??t.default}const s="number"==typeof o?o:parseFloat(String(o));if(void 0!==t.min&&void 0!==t.max){if(!isFinite(s))return t.default;const i=t.max===t.min?0:Math.min(1,Math.max(0,(s-t.min)/(t.max-t.min))),n=t.from??t.min,o=t.to??t.max,a=Number((n+i*(o-n)).toFixed(3));return Ve.has(e)&&"px"===t.unit?`${a}px`:a}return Ve.has(e)||"rotation"===e||"opacity"===e?isFinite(s)?Ve.has(e)&&"px"===t.unit?`${s}px`:s:t.default:String(o)}const Ke={rectangle:"Rectangle",ellipse:"Ellipse",line:"Line",triangle:"Triangle",polygon:"Polygon",star:"Star"};function Ze(t,e){return void 0===e||e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}function Qe(t,e){const i=(t?.colors??[]).filter(Boolean).map(t=>Ze(t,e));if(!t||0===i.length)return;if(1===i.length)return i[0];const n=t.stops,o=i.map((t,e)=>n&&"number"==typeof n[e]?`${t} ${n[e]}%`:t).join(", ");return"radial"===t.type?`radial-gradient(circle, ${o})`:"conic"===t.type?`conic-gradient(from ${Number(t.angle??0)}deg, ${o})`:`linear-gradient(${Number(t.angle??180)}deg, ${o})`}function ti(t){if("triangle"===t.type)return"50,0 100,100 0,100";const e=Math.max(3,Math.min(24,Math.round(Number(t.sides??("star"===t.type?5:6))))),i=[],n="star"===t.type?2*e:e;for(let e=0;e<n;e++){const o="star"===t.type&&e%2?20:50,s=2*Math.PI*e/n-Math.PI/2;i.push(`${(50+o*Math.cos(s)).toFixed(2)},${(50+o*Math.sin(s)).toFixed(2)}`)}return i.join(" ")}let ei=0;const ii=/\{\{\s*(.+?)\s*\}\}/g;const ni=/^(?:states\(\s*['"]([a-z_]+\.[\w]+)['"]\s*\)|([a-z_]+\.[\w]+)(?:\.([\w]+))?)$/,oi=/^(\w+)(?:\((.*)\))?$/,si=new Set(["round","unit","upper","lower","title","default","ago","time","date","datetime","number","multiply","divide","add","subtract","abs","map","replace","digit"]);function ai(t){const e=[];let i="",n="",o=0;for(const s of t){if(n)s===n&&(n="");else if("'"===s||'"'===s)n=s;else if("("===s)o++;else if(")"===s)o--;else if("|"===s&&0===o){e.push(i.trim()),i="";continue}i+=s}return e.push(i.trim()),e}function ri(t,e){if(t)for(const i of t.matchAll(ii)){const[t]=ai(i[1]),n=ni.exec(t.trim());n&&e.add(n[1]??n[2])}}const li=new Map;function ci(t,e){if(!li.has(t)){li.set(t,void 0);const i=e?.connection,n=i?.subscribeMessage?.(e=>{if(!e||!("result"in e))return;const i=null===e.result||void 0===e.result?"":String(e.result);li.get(t)!==i&&(li.set(t,i),"undefined"!=typeof window&&window.dispatchEvent(new Event("layer-card-template")))},{type:"render_template",template:t});n?n.catch(()=>li.delete(t)):li.delete(t)}return li.get(t)??""}function di(t){if(t instanceof Date)return t;if("number"==typeof t)return new Date(t>1e12?t:1e3*t);const e=String(t??"").trim();if(!e)return;if(/^\d+(\.\d+)?$/.test(e))return di(Number(e));const i=new Date(e);return isNaN(i.getTime())?void 0:i}function hi(t,e){const i=(t.getTime()-Date.now())/1e3,n=Math.abs(i),o=[["second",1],["minute",60],["hour",3600],["day",86400],["week",604800],["month",2629800],["year",31557600]];let s=o[0];for(const t of o)n>=t[1]&&(s=t);return n<45?new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(0,"second"):new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(Math.round(i/s[1]),s[0])}function pi(t){return t?function(t){const e=[];let i="",n="";for(const o of t){if(n)o===n&&(n="");else if("'"===o||'"'===o)n=o;else if(","===o){e.push(i),i="";continue}i+=o}return e.push(i),e}(t).map(t=>t.trim().replace(/^['"]|['"]$/g,"")):[]}function ui(t,e,i=!1){const n=t=>{const e=null==t?"":String(t);return i?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):e};if(t.includes("{%")||t.includes("{#"))return ci(t,e);const o=function(t){return(t?.locale?.language??t?.language)||void 0}(e);return t.replace(ii,(t,i)=>{if(!function(t){const[e,...i]=ai(t);return!("now"!==e&&!ni.test(e))&&i.every(t=>{const e=oi.exec(t);return!!e&&si.has(e[1])})}(i))return n(ci(`{{ ${i} }}`,e));const[s,...a]=ai(i);let r,l;if("now"===s)l=new Date;else{const t=ni.exec(s),i=t[1]??t[2];r=e?.states?.[i];const n=t[3];l=r?n&&"state"!==n?"last_changed"===n||"last_updated"===n?r[n]:r.attributes?.[n]:r.state:void 0}for(const t of a){const e=oi.exec(t);if(!e)continue;const i=(e[2]??"").trim(),[n,s]=pi(i),a=parseFloat(String(l));switch(e[1]){case"round":isFinite(a)&&(l=a.toFixed(Math.max(0,Number(n)||0)));break;case"number":if(isFinite(a)){const t=void 0===n||""===n?void 0:Math.max(0,Number(n)||0);l=new Intl.NumberFormat(o,void 0===t?{}:{minimumFractionDigits:t,maximumFractionDigits:t}).format(a)}break;case"unit":{const t=r?.attributes?.unit_of_measurement;void 0!==l&&t&&(l=`${l}${"%"===t||String(t).startsWith("°")?"":" "}${t}`);break}case"upper":l=String(l??"").toUpperCase();break;case"lower":l=String(l??"").toLowerCase();break;case"title":l=String(l??"").replace(/\b\w/g,t=>t.toUpperCase());break;case"default":null!=l&&""!==l&&"unavailable"!==l&&"unknown"!==l||(l=n??"");break;case"ago":{const t=di(l);t&&(l=hi(t,o));break}case"time":case"date":case"datetime":{const t=di(l);if(!t)break;const i=["short","medium","long","full"].includes(n??"")?n:"time"===e[1]?"short":"medium";l=new Intl.DateTimeFormat(o,"time"===e[1]?{timeStyle:i}:"date"===e[1]?{dateStyle:i}:{dateStyle:i,timeStyle:"short"}).format(t);break}case"multiply":isFinite(a)&&(l=a*Number(n));break;case"divide":isFinite(a)&&Number(n)&&(l=a/Number(n));break;case"add":isFinite(a)&&(l=a+Number(n));break;case"subtract":isFinite(a)&&(l=a-Number(n));break;case"abs":isFinite(a)&&(l=Math.abs(a));break;case"map":{const t=pi(i),e=String(l??"");let n;for(let i=0;i+1<t.length;i+=2)t[i]===e&&(n=t[i+1]);void 0===n&&t.length%2==1&&(n=t[t.length-1]),void 0!==n&&(l=n);break}case"digit":{if(!isFinite(a))break;const t=String(Math.round(Math.abs(a))),e=Math.max(0,Math.floor(Number(n)||0));l=e<t.length?t[t.length-1-e]:"";break}case"replace":void 0!==n&&(l=String(l??"").split(n).join(s??""))}}return n(l)})}const gi="fonts";let mi;function fi(){return mi||(mi=new Promise(t=>{try{const e=indexedDB.open("layer-card-fonts",1);e.onupgradeneeded=()=>e.result.createObjectStore(gi,{keyPath:"name"}),e.onsuccess=()=>t(e.result),e.onerror=()=>t(void 0)}catch{t(void 0)}}),mi)}async function bi(t,e){if("undefined"==typeof indexedDB||"undefined"==typeof FontFace)return;const i=await async function(t){const e=await fi();if(e)return new Promise(i=>{try{const n=e.transaction(gi).objectStore(gi).get(t);n.onsuccess=()=>i(n.result),n.onerror=()=>i(void 0)}catch{i(void 0)}})}(t);if(i?.faces.length&&function(t){for(const e of t.faces)try{const i=new FontFace(t.name,e.data,{weight:e.weight,style:e.style,...e.range?{unicodeRange:e.range}:{},display:"swap"});document.fonts.add(i),i.load().catch(()=>{})}catch{}}(i),!(i&&Date.now()-i.t<2592e6||"undefined"!=typeof navigator&&!1===navigator.onLine))try{let i="";for(const t of e){const e=await fetch(t);if(e.ok){i=await e.text();break}}const n=function(t){const e=[],i=/(?:\/\*\s*([\w-]+)\s*\*\/\s*)?@font-face\s*{([^}]*)}/g;for(const n of t.matchAll(i)){const t=n[1];if(t&&"latin"!==t&&"latin-ext"!==t)continue;const i=n[2],o=/src:\s*url\(([^)]+)\)/.exec(i)?.[1]?.replace(/^['"]|['"]$/g,"");o&&e.push({url:o,weight:/font-weight:\s*([^;]+)/.exec(i)?.[1].trim()??"400",style:/font-style:\s*([^;]+)/.exec(i)?.[1].trim()??"normal",range:/unicode-range:\s*([^;]+)/.exec(i)?.[1].trim()})}return e}(i);if(!n.length)return;const o=new Map;for(const t of n)o.has(t.url)||o.set(t.url,fetch(t.url).then(t=>t.ok?t.arrayBuffer():Promise.reject(new Error(String(t.status)))));const s={name:t,t:Date.now(),faces:[]};for(const t of n)s.faces.push({weight:t.weight,style:t.style,range:t.range,data:await o.get(t.url)});await async function(t){const e=await fi();e&&await new Promise(i=>{try{const n=e.transaction(gi,"readwrite");n.objectStore(gi).put(t),n.oncomplete=()=>i(),n.onerror=()=>i()}catch{i()}})}(s)}catch{}}const yi=new Set(["B","STRONG","I","EM","U","S","STRIKE","BR","DIV","P","SPAN","FONT"]),vi=new Set(["font-family","font-size","color","font-weight","font-style","text-decoration","text-decoration-line","text-align","background-color","letter-spacing"]);function _i(t){return!!t&&/<\/?(b|strong|i|em|u|s|strike|br|div|p|span|font)\b/i.test(t)}function xi(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function wi(t){const e=[];for(const i of t.split(";")){const t=i.indexOf(":");if(t<0)continue;const n=i.slice(0,t).trim().toLowerCase(),o=i.slice(t+1).trim();vi.has(n)&&o&&!/url\(|expression|javascript:|[<>]/i.test(o)&&e.push(`${n}: ${o}`)}return e.join("; ")}const $i={1:"10px",2:"13px",3:"16px",4:"18px",5:"24px",6:"32px",7:"48px"};function ki(t,e){if(3===t.nodeType)return[e.createTextNode(t.textContent??"")];if(1!==t.nodeType)return[];const i=t,n=[...i.childNodes].flatMap(t=>ki(t,e));if(i.dataset?.expr)return[e.createTextNode(`{{ ${i.dataset.expr} }}`)];if(!yi.has(i.tagName))return n;let o=i.tagName.toLowerCase(),s=wi(i.getAttribute("style")??"");if("font"===o){const t=[],e=i.getAttribute("face"),n=i.getAttribute("color"),a=i.getAttribute("size");e&&t.push(`font-family: ${e}`),n&&t.push(`color: ${n}`),a&&$i[a]&&t.push(`font-size: ${$i[a]}`),s=wi([s,...t].filter(Boolean).join("; ")),o="span"}"p"===o&&(o="div");const a=e.createElement(o);s&&a.setAttribute("style",s);for(const t of n)a.appendChild(t);return"span"!==o||s?[a]:n}const Si=new Map;function Mi(t){const e=Si.get(t);if(void 0!==e)return e;let i;if("undefined"==typeof DOMParser)i=t.replace(/<[^>]*>/g,"");else{const e=(new DOMParser).parseFromString(`<body>${t}</body>`,"text/html"),n=e.createElement("div");for(const t of[...e.body.childNodes].flatMap(t=>ki(t,e)))n.appendChild(t);i=n.innerHTML}return Si.size>200&&Si.clear(),Si.set(t,i),i}const Ci=["Roboto","Open Sans","Lato","Montserrat","Poppins","Inter","Raleway","Nunito","Oswald","Playfair Display","Merriweather","Source Sans 3","Ubuntu","Rubik","Work Sans","Quicksand","Mulish","Barlow","Bebas Neue","Anton","Archivo","Josefin Sans","Kanit","Fira Sans","PT Serif","Lora","Libre Baskerville","DM Sans","DM Serif Display","Manrope","Space Grotesk","Outfit","Lexend","Comfortaa","Pacifico","Lobster","Dancing Script","Caveat","Shadows Into Light","Permanent Marker","Satisfy","Great Vibes","Righteous","Orbitron","Audiowide","Press Start 2P","VT323","Share Tech Mono","Roboto Mono","JetBrains Mono","Abril Fatface","Alfa Slab One","Teko","Exo 2","Cinzel"],Ei=new Set(["system-ui","sans-serif","serif","monospace","cursive","fantasy","arial","helvetica","georgia","times new roman","courier new","verdana","tahoma","trebuchet ms","impact","inherit","initial"]),Li=new Set;function Ai(t){const e=t.trim().replace(/^['"]|['"]$/g,"");return!!e&&!e.startsWith("var(")&&!Ei.has(e.toLowerCase())}function Ti(t){if("undefined"==typeof document)return;const e=[];for(const i of t){const t=i.trim().replace(/^['"]|['"]$/g,"");!t||t.startsWith("var(")||Ei.has(t.toLowerCase())||Li.has(t)||(Li.add(t),e.push(t))}if(!e.length)return;const i=["wght@100;200;300;400;500;600;700;800;900",""],n=(t,e,o)=>{const s=document.createElement("link");s.rel="stylesheet",s.href=`https://fonts.googleapis.com/css2?family=${e}${i[o]?":"+i[o]:""}&display=swap`,o<i.length-1&&(s.onerror=()=>{s.remove(),n(t,e,o+1)}),document.head.appendChild(s)};for(const t of e){const e=encodeURIComponent(t).replace(/%20/g,"+");n(t,e,0),bi(t,i.map(t=>`https://fonts.googleapis.com/css2?family=${e}${t?":"+t:""}&display=swap`))}}function Ni(t,e){const i=[];e&&i.push(e.split(",")[0]);for(const e of(t??"").matchAll(/font-family:\s*([^;"]+|"[^"]+")/gi))i.push(e[1].split(",")[0].replace(/&quot;/g,""));for(const e of(t??"").matchAll(/face="([^"]+)"/gi))i.push(e[1].split(",")[0]);return i}const zi=["x","y","width","height","rotation","opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","background_gradient","background_image","background_opacity","background_video","auto_color","text_shadow","skew_x","skew_y","warp","crop","transition","animation","interactive","overflow","hidden","css","origin","font","font_scale","bleed"];function Pi(t,e,i,n,o=!1,s=!1){const a=[],r=(t,e)=>{void 0!==e&&a.push(`${t}: ${e}`)};r("left",Ue(t.x,"0%")),r("top",Ue(t.y,"0%")),r("width",Ue(t.width,"100%"));r("height",Ue(t.height,"auto")),r("z-index",String(i)),r("--lc-i",String(i-1));const l=Ii(t);l&&r("transform",l);const c=Fi(t.origin);50===c.x&&50===c.y||r("transform-origin",`${c.x}% ${c.y}%`),void 0!==t.opacity&&null!==t.opacity&&r("opacity",String(Math.min(1,Math.max(0,Number(t.opacity)))));const d=[],h=[];if(pe(t).forEach((t,e)=>{if(!1===t.enabled||Wt(t,s))return;if("backdrop_blur"===t.type)return void h.push(`blur(${Number(Dt(t,"amount"))||0}px)`);const i=function(t,e){const i=e=>Vt(Dt(t,e));switch(t.type){case"drop_shadow":{if("string"==typeof t.css)return`drop-shadow(${t.css})`;if(!Xt(t))return`url(#${e})`;const[n,o]=Zt(t);return`drop-shadow(${n}px ${o}px ${Qt(t)}px ${Ut(String(Dt(t,"color")),i("opacity"))})`}case"outer_glow":return Xt(t)?`drop-shadow(0 0 ${i("size")}px ${Ut(String(Dt(t,"color")),i("opacity"))})`:`url(#${e})`;case"blur":return`blur(${i("amount")}px)`;case"brightness":return`brightness(${i("amount")}%)`;case"contrast":return`contrast(${i("amount")}%)`;case"saturation":return`saturate(${i("amount")}%)`;case"hue_rotate":return`hue-rotate(${i("amount")}deg)`;case"grayscale":return`grayscale(${i("amount")}%)`;case"invert":return`invert(${i("amount")}%)`;case"sepia":return`sepia(${i("amount")}%)`;case"backdrop_blur":return;default:return Gt.has(t.type)?`url(#${e})`:void 0}}(t,`${n??"lc"}-${e}`);i&&d.push(i)}),d.length&&r("filter",d.join(" ")),h.length&&(r("backdrop-filter",h.join(" ")),r("-webkit-backdrop-filter",h.join(" "))),t.font){const e=/[,'"]|^var\(/.test(t.font)?t.font:`'${t.font}', var(--ha-font-family-body, Roboto, sans-serif)`;r("font-family",e);for(const t of["--ha-font-family-body","--ha-font-family-heading","--paper-font-common-base_-_font-family","--mdc-typography-font-family","--primary-font-family"])r(t,e)}if("number"==typeof t.font_scale&&t.font_scale>0&&1!==t.font_scale){const e=t.font_scale,i=[["xs",10],["s",12],["m",14],["l",16],["xl",20],["2xl",24],["3xl",28],["4xl",32],["5xl",40]];for(const[t,n]of i)r(`--ha-font-size-${t}`,Math.round(n*e*10)/10+"px");r("--lc-font-scale",String(e))}if(t.color){r("color",t.color);for(const e of["--primary-text-color","--secondary-text-color","--state-icon-color","--paper-item-icon-color","--ha-card-header-color","--mdc-theme-text-primary-on-background"])r(e,t.color)}let p=t.background;const u=t.background_image,g="number"==typeof t.background_opacity&&t.background_opacity<1?Math.max(0,t.background_opacity):void 0,m=Qe(t.background_gradient,u?.url?void 0:g);if(u?.url||t.background_video?.url||t.background_video?.entity?p="transparent-fill":m&&(p=m),"transparent"===p||"none"===p)r("--ha-card-background","transparent"),r("--card-background-color","transparent"),r("--ha-card-box-shadow","none"),r("--ha-card-border-width","0"),r("--ha-card-backdrop-filter","none");else if("transparent-fill"===p)r("--ha-card-background","transparent"),r("--ha-card-backdrop-filter","none");else if(p&&"default"!==p){const t=m?p:Ze(p,g);r("--ha-card-background",t),m||r("--card-background-color",t)}else void 0!==g&&r("--ha-card-background",Ze("var(--card-background-color, #fff)",g));if(t.blend_mode&&"normal"!==t.blend_mode&&r("mix-blend-mode",t.blend_mode),void 0!==t.radius&&""!==t.radius&&0!==t.radius){const e="number"==typeof t.radius?`${t.radius}px`:String(t.radius);r("border-radius",e),r("overflow","hidden"),r("--ha-card-border-radius",e)}const f=function(t){if(null==t)return;const e="object"==typeof t?t:{duration:Number(t)},i=Math.max(0,Number(e.duration)||0);return i?{ms:i,ease:ji(e.easing),delay:Math.max(0,Number(e.delay)||0)}:void 0}(t.transition);if(f){const t=`${f.ms}ms ${f.ease}${f.delay?` ${f.delay}ms`:""}`;r("transition",Oi.map(e=>`${e} ${t}`).join(", ")),r("--lc-td",`${f.ms}ms`),r("--lc-te",f.ease),r("--lc-tl",`${f.delay}ms`)}const b=Ki(t.animation);if(b&&r("animation",b),b)for(const[e,i]of function(t){if(!t?.type||!Gi[t.type])return[];const e=[],i=e=>void 0!==t[e]&&""!==t[e]&&Number.isFinite(Number(t[e]))?Number(t[e]):void 0,n=i("x"),o=i("y"),s=i("scale"),a=i("angle"),r=i("fade"),l=i("brightness"),c=i("glow_size");void 0!==n&&e.push(["--lc-ax",`${n}%`]);void 0!==o&&e.push(["--lc-ay",`${o}%`]);void 0!==s&&e.push(["--lc-as",String(s)]);void 0!==a&&e.push(["--lc-ar",`${a}deg`]);void 0!==r&&e.push(["--lc-ao",String(Math.max(0,Math.min(1,r)))]);void 0!==l&&e.push(["--lc-ab",String(l)]);void 0!==c&&e.push(["--lc-gs",`${c}px`]);"string"==typeof t.glow_color&&t.glow_color&&e.push(["--lc-gc",t.glow_color]);return e}(t.animation))r(e,i);if(b&&r("will-change","rotate, scale, translate, opacity"),!o){const e=qi(t);e&&a.push(e)}if("difference"===t.auto_color){r("color","#fff");for(const t of["--primary-text-color","--secondary-text-color","--state-icon-color"])r(t,"#fff");t.blend_mode&&"normal"!==t.blend_mode||r("mix-blend-mode","difference")}if(t.text_shadow){r("text-shadow",gt(ut(t.color)??[255,255,255,1])>.5?"0 1px 3px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.4)":"0 1px 3px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.45)")}!1===t.interactive&&r("pointer-events","none"),"scroll"===t.overflow?(r("overflow","auto"),r("overscroll-behavior","contain")):"clip"===t.overflow&&r("overflow","hidden"),e&&!t.hidden||r("display","none");let y=a.join("; ");return t.css&&(y+=`; ${t.css}`),y}const Oi=["left","top","width","height","transform","transform-origin","opacity","filter","backdrop-filter","color","background","border-radius","box-shadow"],Ri={ease:"Ease","ease-in-out":"Smooth","ease-out":"Slow down","ease-in":"Speed up",linear:"Steady",spring:"Springy (overshoots)",snappy:"Snappy",bounce:"Bouncy"};function ji(t){return t?"spring"===t?"cubic-bezier(0.34, 1.56, 0.64, 1)":"snappy"===t?"cubic-bezier(0.7, 0, 0.3, 1)":"bounce"===t?"linear(0, 0.063, 0.25, 0.563, 1 36.4%, 0.813, 0.75, 0.813, 1 72.7%, 0.953, 0.938, 0.953, 1 90.9%, 0.984, 1)":t:"ease"}const Bi={left:[0,void 0],right:[100,void 0],top:[void 0,0],bottom:[void 0,100],center:[void 0,void 0],centre:[void 0,void 0],middle:[void 0,void 0]};function Fi(t){const e={x:50,y:50};if(!t||"string"!=typeof t)return e;const i=t.trim().toLowerCase().split(/[\s,]+/).filter(Boolean),n=[];for(const t of i){const i=Bi[t];i?(void 0!==i[0]&&(e.x=i[0]),void 0!==i[1]&&(e.y=i[1])):/^-?\d+(\.\d+)?%?$/.test(t)&&n.push(parseFloat(t))}n.length&&(e.x=n[0],e.y=n.length>1?n[1]:e.y);const o=t=>Math.round(10*Math.max(-100,Math.min(200,t)))/10;return{x:o(e.x),y:o(e.y)}}function Di(t,e){const i=Math.round(10*t)/10,n=Math.round(10*e)/10;if(50===i&&50===n)return;const o={0:"left",50:"center",100:"right"},s={0:"top",50:"center",100:"bottom"};return o[i]&&s[n]?50===i?s[n]:50===n?o[i]:`${s[n]} ${o[i]}`:`${i}% ${n}%`}function Ii(t){const e=[];return t.rotation&&e.push(`rotate(${Number(t.rotation)}deg)`),(t.skew_x||t.skew_y)&&e.push(`skew(${Number(t.skew_x??0)}deg, ${Number(t.skew_y??0)}deg)`),e.join(" ")}function qi(t){const e=[],i=t.bleed,n=[i?.top,i?.right,i?.bottom,i?.left].map(t=>Math.max(0,Number(t)||0)/100);if(n.some(Boolean)){const[i,o,s,a]=n;e.push(`inset: ${100*-i}% ${100*-o}% ${100*-s}% ${100*-a}%; width: auto; height: auto`);const r=t.crop??{},l=[r.top,r.right,r.bottom,r.left].map(t=>Math.max(0,Math.min(100,Number(t)||0))/100),c=1+a+o,d=1+i+s,h=t=>Math.round(1e5*t)/1e3+"%",p=void 0!==t.radius&&""!==t.radius&&0!==t.radius?` round ${"number"==typeof t.radius?`${t.radius}px`:t.radius}`:"";e.push(`clip-path: inset(${h((i+l[0])/d)} ${h((o+l[1])/c)} ${h((s+l[2])/d)} ${h((a+l[3])/c)}${p})`);for(const[i,n]of Vi(t.mask))"clip-path"!==i&&e.push(`${i}: ${n}`);return e.join("; ")}const o=function(t){const e=t.crop;if(!e)return;const i=[e.top,e.right,e.bottom,e.left].map(t=>Math.max(0,Math.min(100,Number(t)||0)));if(!i.some(Boolean))return;const n=void 0!==t.radius&&""!==t.radius&&0!==t.radius?` round ${"number"==typeof t.radius?`${t.radius}px`:t.radius}`:"";return`inset(${i.map(t=>`${t}%`).join(" ")}${n})`}(t);o&&e.push(`clip-path: ${o}`);for(const[i,n]of Vi(t.mask))o&&"clip-path"===i||e.push(`${i}: ${n}`);return e.join("; ")}function Hi(t,e=Date.now(),i){const n=t.background_image;if(!n?.url)return;let o=n.url.includes("{{")?ui(n.url,i):n.url;if(!o)return;const s=Number(n.refresh);s>0&&(o+=`${o.includes("?")?"&":"?"}_lc=${Math.floor(e/(6e4*s))}`);const a="contain"===n.fit?"contain":"stretch"===n.fit?"100% 100%":"tile"===n.fit?"auto":"cover",r="string"==typeof t.background?t.background:void 0,l=Qe(t.background_gradient)??(r&&"default"!==r&&"transparent"!==r&&"none"!==r?r:"transparent"),c="number"==typeof t.background_opacity?Math.max(0,Math.min(1,t.background_opacity)):1;return{url:o,fit:`${a} ${"tile"===n.fit?"repeat":"no-repeat"}`,position:n.position||"center",under:l,opacity:c}}const Wi={hue:t=>`hue-rotate(${t}deg)`,saturation:t=>`saturate(${t}%)`,grayscale:t=>`grayscale(${t}%)`,invert:t=>`invert(${t}%)`,sepia:t=>`sepia(${t}%)`,brightness:t=>`brightness(${t}%)`,contrast:t=>`contrast(${t}%)`},Ui={hue:{label:"Hue shift",amount:90,min:-180,max:180,unit:"°"},colorize:{label:"Colorize",amount:100,min:0,max:100,unit:"%"},saturation:{label:"Saturation",amount:0,min:0,max:300,unit:"%"},grayscale:{label:"Black and white",amount:100,min:0,max:100,unit:"%"},invert:{label:"Invert",amount:100,min:0,max:100,unit:"%"},sepia:{label:"Sepia",amount:100,min:0,max:100,unit:"%"},brightness:{label:"Brightness",amount:80,min:0,max:300,unit:"%"},contrast:{label:"Contrast",amount:130,min:0,max:300,unit:"%"}};function Ji(t){return t.id||t.name||void 0}function Yi(t,e,i,n,o="lc-fx",s={}){const a=s.showAll||Ce(t.visibility,i,n),r=function(t,e){let i;for(const n of Ye){const o=t[n];if(!Ge(o))continue;i??={...t};const s=Xe(o,n,e);void 0===s?delete i[n]:i[n]=s}return i??t}(function(t,e,i,n,o,s){const a={};for(const e of zi)void 0!==t[e]&&(a[e]=t[e]);const r=n?t.layouts?.[n]:void 0;if(r)for(const[t,e]of Object.entries(r))void 0!==e&&(a[t]=e);const l=o?t.scenes?.[o]:void 0;if(l)for(const[t,e]of Object.entries(l))void 0!==e&&(a[t]=e);const c=new Set,d=void 0!==s&&s>=0?t.overrides?.[s]:void 0;for(const n of d?[d]:t.overrides??[])if(d||Ce(n.conditions,e,i))for(const[t,e]of Object.entries(n.set??{}))c.has(t)||(c.add(t),a[t]=e);if(void 0===a.transition){const e=(t.overrides??[]).find(t=>void 0!==t.set?.transition)?.set.transition;void 0!==e&&(a.transition=e)}return a}(t,i,n,s.layout,s.scene,s.rule),i),l=Ji(t);!s.showAll&&l&&s.local?.has(l)&&(r.hidden=!s.local.get(l)),s.fadeHidden&&r.hidden&&(r.hidden=void 0,r.opacity=0);const c=pe(r);c.some(t=>"dominant_color"===t.type)&&(r.effects=c.map(e=>{if("dominant_color"!==e.type)return e;const n=function(t,e){if(!t)return;let i=t;try{const e=new URL(t,"undefined"!=typeof location?location.href:"http://localhost/");if("undefined"==typeof location||e.origin===location.origin||"data:"===e.protocol||"blob:"===e.protocol)return t;i=e.href}catch{return t}for(const n of Object.values(e?.states??{})){const e=n.attributes;if(e?.entity_picture_local&&e.entity_picture&&(e.entity_picture===t||e.entity_picture===i))return e.entity_picture_local}return t}(s.shownPicture||function(t,e,i,n){const o=t=>i?.states?.[t]?.attributes?.entity_picture;if(t.picture?.url)return ui(t.picture.url,i)||void 0;const s=Hi(e,n,i);if(s?.url)return s.url;const a=t.card;for(const e of[t.entity,a?.entity,t.control?.entity])if(e&&o(e))return o(e);return a?.image&&ui(a.image,i)||void 0}(t,r,i,s.now),i),o=n?vt(n,s.onPicture??(()=>{})):null;return{...e,type:"color_overlay",color:o||String(Dt(e,"fallback")),opacity:Dt(e,"opacity")}}));const d=pe(r);d.some(t=>t.global_light)&&(r.effects=d.map(t=>function(t,e){return e&&t.global_light&&Rt.has(t.type)?{...t,angle:e.angle,..."bevel_emboss"===t.type?{altitude:e.altitude}:{}}:t}(t,{..._t,...s.light??{}}))),s.color&&(r.color=s.color);const h=r.animation;if(h?.when?.length&&!Ce(h.when,i,n)&&(r.animation=void 0),t.picture?.fade_with){const e=function(t,e){if(!t)return 1;const i=e?.states?.[t];if(!i)return 0;if(!["on","open","opening","playing","home","heat","cool","heat_cool","auto","unlocked"].includes(String(i.state)))return 0;const n=Number(i.attributes?.brightness);return Number.isFinite(n)&&n>0?Math.min(1,n/255):1}(t.picture.fade_with,i);r.opacity=(void 0===r.opacity?1:Number(r.opacity))*e,r.transition||(r.transition=600)}const p=!t.folder&&!t.share,u=!!(t.shape||t.text||t.picture||t.control);let g=Pi(r,a,e+1,`${o}-${e}`,p,u);t.folder&&(g+="; left: 0; top: 0; width: 100%; height: 100%; isolation: isolate; pointer-events: none",/(^|; )filter:/.test(g)||(g+="; filter: opacity(1)"));const m=t.adjust;if(m){const t=Ui[m.type],e=Number(m.amount??t?.amount??100);"colorize"===m.type?g+=`; background: ${Ze(m.color||"#ff9800",e/100)}; mix-blend-mode: color`:Wi[m.type]&&(g+=`; backdrop-filter: ${Wi[m.type](e)}; -webkit-backdrop-filter: ${Wi[m.type](e)}`),g+="; pointer-events: none"}return{visible:a,settings:r,effects:pe(r),video:t.video?ui(String(t.video.url??""),i):void 0,videoPlaying:!t.video||Ce(t.video.play_when,i,n),bgVideo:r.background_video?.url||r.background_video?.entity?{config:r.background_video,url:ui(String(r.background_video.url??""),i),playing:Ce(r.background_video.play_when,i,n)}:void 0,ghosts:pe(r).map((t,e)=>({e:t,j:e})).filter(({e:t})=>Wt(t,u)),style:g,clip:p?qi(r):"",transform:Ii(r),bg:Hi(r,s.now,i),text:t.text?_i(t.text.content)?Mi(ui(Mi(String(t.text.content)),i,!0)):ui(String(t.text.content??""),i):void 0,rich:!!t.text&&_i(t.text.content),picture:t.picture?.url?ui(t.picture.url,i):void 0,autoHeight:!t.folder&&"auto"===Ue(r.height,"auto")}}function Vi(t){if(!t||!t.type)return[];const e=(t,e)=>null!=t&&""!==t&&Number.isFinite(Number(t))?Number(t):e,i=Math.max(0,Math.min(100,e(t.density,100)))/100,n=i>=1?"transparent":`rgba(0, 0, 0, ${Math.round(1e3*(1-i))/1e3})`,o=t.invert?n:"#000",s=t.invert?"#000":n,a=e(t.start,50),r=e(t.end,100),l=e(t.x,50),c=e(t.y,50),d=Math.max(0,e(t.width,100)),h=Math.max(0,e(t.height,d)),p=Math.max(0,e(t.feather,0)),u=t=>p?`${o} calc(${t} - ${p}px), ${s} ${t}`:`${o} ${t}, ${s} ${t}`,g=[t.x,t.y,t.width,t.height,t.feather,t.density].every(t=>void 0===t),m=t=>[["-webkit-mask-image",t],["mask-image",t]],f=t=>Math.round(1e3*t)/1e3;switch(t.type){case"linear":return m(`linear-gradient(${e(t.angle,180)}deg, ${o} ${a}%, ${s} ${r}%)`);case"radial":return m(g?`radial-gradient(closest-side, ${o} ${a}%, ${s} ${r}%)`:`radial-gradient(ellipse ${f(d/2)}% ${f(h/2)}% at ${l}% ${c}%, ${o} ${a}%, ${s} ${r}%)`);case"circle":{if(g)return[["clip-path","circle(50% at 50% 50%)"]];const t=t=>`${f((150-t)/2)}%`;return[...m(`radial-gradient(circle closest-side, ${u(`${f(d/3)}%`)})`),["-webkit-mask-size","300% 300%"],["mask-size","300% 300%"],["-webkit-mask-position",`${t(l)} ${t(c)}`],["mask-position",`${t(l)} ${t(c)}`],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]}case"ellipse":return g?[["clip-path","ellipse(50% 50% at 50% 50%)"]]:m(`radial-gradient(ellipse ${f(d/2)}% ${f(h/2)}% at ${l}% ${c}%, ${u("100%")})`);case"image":{if(!t.url)return[];const e="contain"===t.fit||"cover"===t.fit?void 0!==t.width?`${d}% auto`:t.fit:`${d}% ${h}%`,n=i<1?`, linear-gradient(rgba(0, 0, 0, ${f(1-i)}), rgba(0, 0, 0, ${f(1-i)}))`:"",o=(t,e)=>n?`${t}, ${e}`:t;return[...m(`url("${t.url.replace(/"/g,"%22")}")${n}`),["-webkit-mask-size",o(e,"100% 100%")],["mask-size",o(e,"100% 100%")],["-webkit-mask-position",o(`${l}% ${c}%`,"0 0")],["mask-position",o(`${l}% ${c}%`,"0 0")],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]}}return[]}const Gi={spin:{label:"Spin",duration:2},spin_reverse:{label:"Spin backwards",duration:2},pulse:{label:"Pulse",duration:1.2,params:{scale:1.08}},breathe:{label:"Breathe (fade in and out)",duration:3,params:{fade:.35}},float:{label:"Float up and down",duration:3,params:{x:0,y:-6}},bounce:{label:"Bounce",duration:1,params:{x:0,y:-15}},shake:{label:"Shake",duration:.5,params:{x:2,y:0}},wobble:{label:"Wobble",duration:1.5,params:{angle:6}},blink:{label:"Blink",duration:1,params:{fade:0}},glow:{label:"Glow pulse",duration:1.5,params:{brightness:1.5,glow_size:12,glow_color:"rgba(255, 255, 255, 0.9)"}},ring:{label:"Ring (like a bell)",duration:1.6,params:{angle:12}},move:{label:"Custom move (you set it)",duration:2,params:{x:0,y:-10,scale:1,angle:0,fade:1}}},Xi={auto:"Automatic",linear:"Steady",ease:"Ease","ease-in":"Speed up","ease-out":"Slow down","ease-in-out":"Smooth",spring:"Springy",steps:"Ticking (steps)"};function Ki(t){if(!t?.type||"none"===t.type||!Gi[t.type])return;const e=Number(t.duration)>0?Number(t.duration):Gi[t.type].duration,i=t.easing&&"auto"!==t.easing?t.easing:t.type.startsWith("spin")?"linear":"ease-in-out",n="spring"===i?"cubic-bezier(0.34, 1.56, 0.64, 1)":"steps"===i?"steps(8, end)":i,o=Number(t.delay)>0?` ${Number(t.delay)}s`:"",s=Number(t.repeat)>0?String(Math.round(Number(t.repeat))):"infinite",a="reverse"===t.direction||"alternate"===t.direction?` ${t.direction}`:"";return`lc-${t.type} ${e}s ${n}${o} ${s}${a}${Number(t.repeat)>0?" both":""}`}function Zi(t,e,i,n=8){let o=e,s=i,a=-1,r=-1;for(let l=0;l<i;l++){const i=l*e*4;for(let c=0;c<e;c++)t[i+4*c+3]>n&&(c<o&&(o=c),c>a&&(a=c),l<s&&(s=l),r=l)}return a<0?null:{x0:o,y0:s,x1:a+1,y1:r+1}}const Qi=/\.(png|jpe?g|gif|webp|avif|bmp|svg|ico|heic|heif|tiff?)$/i,tn=/\.psd$/i;function en(t){return t.type.startsWith("image/")||Qi.test(t.name)||tn.test(t.name)||/\.json$/i.test(t.name)||"application/json"===t.type}function nn(t){if(!t)return!1;const e=Array.from(t.types??[]);return e.includes("Files")||e.includes("text/uri-list")||e.includes("text/html")||e.includes("DownloadURL")}function on(t){return/^(https?:|data:image\/|blob:)/i.test(t)||t.startsWith("/")}function sn(t){if(t.startsWith("data:"))return"Picture";try{const e=decodeURIComponent(new URL(t,"http://x/").pathname.split("/").filter(Boolean).pop()??"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").trim();return e&&e.length<=40&&!/^[\da-f]{16,}$/i.test(e.replace(/\s/g,""))?e:"Picture"}catch{return"Picture"}}function an(t){if(!t)return[];const e=[];if(t.files?.length)e.push(...Array.from(t.files));else for(const i of Array.from(t.items??[]))if("file"===i.kind){const t=i.getAsFile();t&&e.push(t)}const i=e.filter(en);if(i.length)return i.map(t=>({kind:"file",file:t}));const n=e=>{try{return t.getData(e)??""}catch{return""}},o=/^[\w.+-]+\/[\w.+-]+:([^:]*):(.+)$/.exec(n("DownloadURL")),s=function(t,e){try{const i=(new DOMParser).parseFromString(t,"text/html"),n=[];if(i.querySelectorAll("img").forEach(t=>{const i=(t.getAttribute("srcset")??"").split(",").map(t=>t.trim().split(/\s+/)).filter(t=>t[0]).map(t=>({u:t[0],w:parseFloat(t[1]??"")||0})).sort((t,e)=>e.w-t.w)[0]?.u,o=t.getAttribute("src")||i,s=i&&/\dw$/.test(t.getAttribute("srcset")??"")?i:o;if(s)try{n.push(e?new URL(s,e).href:s)}catch{n.push(s)}}),!n.length){const t=i.querySelector("svg");t&&(t.getAttribute("xmlns")||t.setAttribute("xmlns","http://www.w3.org/2000/svg"),n.push(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t.outerHTML)}`))}return n}catch{return[]}}(n("text/html"),location.href).filter(on),a=n("text/uri-list").split(/\r?\n/).map(t=>t.trim()).filter(t=>t&&!t.startsWith("#")&&on(t)),r=n("text/plain").trim(),l=/^\S+$/.test(r)&&on(r)?[r]:[],c=s.length?s:o?[o[2]]:a.length?a:l,d=new Set;return c.filter(t=>!d.has(t)&&!!d.add(t)).slice(0,20).map(t=>({kind:"url",url:t,name:o&&t===o[2]&&o[1]?sn(o[1]):sn(t)}))}const rn=new Set(["image/png","image/jpeg","image/gif"]),ln=10485760,cn=4096;const dn=(t,e,i)=>new Promise((n,o)=>t.toBlob(t=>t?n(t):o(new Error("Couldn't convert the picture")),e,i));async function hn(t,e={}){let i=t.type||(/\.svg$/i.test(t.name)?"image/svg+xml":""),n=t;"image/svg+xml"!==i||t.type||(n=new Blob([await t.text()],{type:i}));const o=await function(t){const e=URL.createObjectURL(t);return new Promise((t,i)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>i(new Error("This browser can't open that picture")),n.src=e}).finally(()=>setTimeout(()=>URL.revokeObjectURL(e),0))}(n);let s=o.naturalWidth||512,a=o.naturalHeight||512;const r="image/svg+xml"===i;if(e.trim&&"image/gif"!==i&&"image/jpeg"!==i){const e=function(t,e,i,n){const o=Math.min(n?2:1,cn/Math.max(e,i)),s=document.createElement("canvas");s.width=Math.max(1,Math.round(e*o)),s.height=Math.max(1,Math.round(i*o));const a=s.getContext("2d",{willReadFrequently:!0});let r;a.drawImage(t,0,0,s.width,s.height);try{r=Zi(a.getImageData(0,0,s.width,s.height).data,s.width,s.height)}catch{return}if(!r)return;const l=r.x1-r.x0,c=r.y1-r.y0;if(l>=s.width-2&&c>=s.height-2)return;const d=document.createElement("canvas");return d.width=l,d.height=c,d.getContext("2d").drawImage(s,r.x0,r.y0,l,c,0,0,l,c),{canvas:d,width:l/(n?2:1),height:c/(n?2:1)}}(o,s,a,r);if(e){let i=await dn(e.canvas,"image/png");if(i.size>ln){const t=.9*Math.sqrt(ln/i.size),n=document.createElement("canvas");n.width=Math.max(1,Math.round(e.canvas.width*t)),n.height=Math.max(1,Math.round(e.canvas.height*t)),n.getContext("2d").drawImage(e.canvas,0,0,n.width,n.height),i=await dn(n,"image/png")}if(i.size<=ln){const n=t.name.replace(/\.[^.]+$/,"")||"picture";return{file:new File([i],`${n}.png`,{type:"image/png"}),width:e.width,height:e.height,trimmed:!0}}}}if(rn.has(i)&&t.size<=ln&&Math.max(s,a)<=cn)return{file:t,width:s,height:a};if("image/gif"===i&&t.size<=ln)return{file:t,width:s,height:a};const l=Math.min(r?2:1,cn/Math.max(s,a)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(s*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(o,0,0,c.width,c.height);let d=await dn(c,"image/png");if(i="image/png",d.size>ln&&(d=await dn(c,"image/jpeg",.9),i="image/jpeg"),d.size>ln)throw new Error("That picture is too big, even made smaller");const h=t.name.replace(/\.[^.]+$/,"")||"picture";return s=c.width/(r?2:1),a=c.height/(r?2:1),{file:new File([d],`${h}.${"image/png"===i?"png":"jpg"}`,{type:i}),width:s,height:a}}function pn(t){return new Promise(e=>{const i=new Image,n=setTimeout(()=>e(void 0),8e3);i.onload=()=>{clearTimeout(n),e(i.naturalWidth?{width:i.naturalWidth,height:i.naturalHeight}:void 0)},i.onerror=()=>{clearTimeout(n),e(void 0)},i.src=t})}function un(t){if(t.startsWith("/"))return t;try{const e=new URL(t);return e.pathname+e.search}catch{return t}}function gn(t,e,i){const n=e.width,o=e.height,s=t?.width||.4*n,a=t?.height||.5*o,r=Math.min(.6*n/s,.6*o/a,1),l=s*r*100/n,c=a*r*100/o,d=i?i.x:50,h=i?i.y:50,p=t=>Math.round(100*t)/100;return{x:p(Math.max(0,Math.min(100-l,d-l/2))),y:p(Math.max(0,Math.min(100-c,h-c/2))),width:p(l),height:p(c)}}const mn=["x","y","width","height","rotation","hidden"];function fn(t,e,i){if(!i||!t)return e;const n={},o={};for(const[t,i]of Object.entries(e))(mn.includes(t)?n:o)[t]=i;if(!Object.keys(n).length)return e;const s={...t.layouts?.[i]??{},...n};for(const t of Object.keys(s))void 0===s[t]&&delete s[t];return{...o,layouts:{...t.layouts??{},[i]:s}}}function bn(t,e){const i=e?t.layouts?.[e]:void 0;return i?{...t,...i}:t}const yn=["x","y","width","height","rotation","opacity","hidden","background","color","radius","blur"];function vn(t,e,i){if(!i||!t)return e;const n={},o={};for(const[t,i]of Object.entries(e))(yn.includes(t)?n:o)[t]=i;if(!Object.keys(n).length)return e;const s={...t.scenes?.[i]??{},...n};for(const t of Object.keys(s))void 0===s[t]&&delete s[t];const a={...t.scenes??{},[i]:s};return Object.keys(s).length||delete a[i],{...o,scenes:Object.keys(a).length?a:void 0}}function _n(t,e){const i=e?t.scenes?.[e]:void 0;return i?{...t,...i}:t}const xn=["x","y","width","height","rotation","opacity","hidden","background","background_gradient","background_image","background_opacity","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","skew_x","skew_y","warp","crop","transition","animation","origin","font","font_scale","bleed","auto_color","text_shadow","interactive","overflow","css"];function wn(t,e,i){if(void 0===i||i<0||!t?.overrides?.[i])return e;const n={},o={};for(const[t,i]of Object.entries(e))(xn.includes(t)?n:o)[t]=i;if(!Object.keys(n).length)return e;const s={...t.overrides[i].set??{},...n};for(const t of Object.keys(s))void 0===s[t]&&delete s[t];const a=t.overrides.map((t,e)=>e===i?{...t,set:s}:t);return{...o,overrides:a}}function $n(t,e){const i=void 0!==e&&e>=0?t.overrides?.[e]:void 0;return i?.set?{...t,...i.set}:t}function kn(t,e){const i=e?t.layouts?.find(t=>t.id===e)?.design:void 0,n=i&&i.width>0&&i.height>0?i:t.design,o=Math.max(1,Math.round(Number(n?.pages)||1)),s=Math.max(1,Math.round(Number(n?.pages_across)||1));return n&&(o>1||s>1)?{...n,height:n.height*o,width:n.width*s,pages:o,pages_across:s}:n}function Sn(t){return t?t.width/Math.max(1,Math.round(Number(t.pages_across)||1)):0}function Mn(t){if(!t)return 0;const e=Math.max(1,Math.round(Number(t.pages)||1));return t.height/e}function Cn(t,e,i){return"number"==typeof t?Math.round(t*e/i*100)/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(parseFloat(t)*e/i*100)/100+"%":t}function En(t){const e=new Map;return t.forEach((t,i)=>{t.id&&(t.folder||t.share)&&e.set(t.id,i)}),e}function Ln(t){const e=En(t),i=[],n=new Map;t.forEach((o,s)=>{const a=void 0!==o.parent?e.get(o.parent):void 0;if(void 0===a||a===s||o.share&&t[a].share)i.push(s);else{const t=n.get(a)??[];t.push(s),n.set(a,t)}});const o=new Set,s=t=>{if(!o.has(t)){o.add(t);for(const e of n.get(t)??[])s(e)}};return i.forEach(s),t.forEach((t,e)=>{if(!o.has(e)){for(const[t,i]of n)i.includes(e)&&n.set(t,i.filter(t=>t!==e));i.push(e),s(e)}}),i.sort((t,e)=>t-e),{top:i,kids:n}}function An(t,e){const{kids:i}=Ln(t),n=[],o=t=>{for(const s of i.get(t)??[])n.includes(s)||s===e||(n.push(s),o(s))};return o(e),n}let Tn=0;function Nn(t){return`${t}_${Date.now().toString(36)}${(++Tn).toString(36)}`}function zn(t,e,i){if(!t||!e||!i||i.length<8||!i.some(t=>Number(t)))return;const n=i.map(t=>Number(t)||0),o=n[0]/100*t,s=n[1]/100*e,a=t+n[2]/100*t,r=n[3]/100*e,l=t+n[4]/100*t,c=e+n[5]/100*e,d=n[6]/100*t,h=e+n[7]/100*e,p=o-a+l-d,u=s-r+c-h,g=a-l,m=d-l,f=r-c,b=h-c,y=g*b-m*f;if(!y)return;const v=(p*b-m*u)/y,_=(g*u-p*f)/y,x=d-o+_*d,w=r-s+v*r,$=h-s+_*h,k=t=>Number(t.toFixed(8));return`matrix3d(${k((a-o+v*a)/t)}, ${k(w/t)}, 0, ${k(v/t)}, ${k(x/e)}, ${k($/e)}, 0, ${k(_/e)}, 0, 0, 1, 0, ${k(o)}, ${k(s)}, 0, 1)`}function Pn(t){if(!t||"undefined"==typeof performance||!performance.getEntriesByName)return 0;try{const e=new URL(t,location.href).href,i=performance.getEntriesByName(e)[0];return i&&(i.decodedBodySize||i.encodedBodySize||i.transferSize)||0}catch{return 0}}const On=t=>`${(t/1048576).toFixed(1)} MB`;function Rn(t){const e=(t.layers??[]).map((t,e)=>{const i=function(t){let e=1;const i=[];let n;const o=Array.isArray(t.effects)?t.effects:[],s=o.filter(t=>t&&"backdrop_blur"===t.type).length+(/backdrop-filter/.test(String(t.css??""))?1:0);s&&(e+=6*s,i.push(s>1?`${s} background blurs`:"background blur"),n="Background blur redraws whatever is behind on every change. A see-through colour looks close and costs little.");const a=o.filter(t=>t&&/blur|shadow|glow|stroke/.test(String(t.type))&&"backdrop_blur"!==t.type).length;if(a&&(e+=1.5*a,i.push(`${a} effect${a>1?"s":""}`)),t.video){const o=/camera|webrtc|go2rtc|youtube/.test(String(t.video.source??""));e+=o?10:8,i.push(o?"live stream":"video"),n??="Videos and streams keep the tablet busy all the time. Hide them with a condition when nobody's looking."}t.background_video&&(e+=8,i.push("video background"));const r=t.picture?.url??t.background_image?.url;if(r){const t=Pn(r);e+=1+Math.min(10,t/524288),t>1572864?(i.push(`picture ${On(t)}`),n??=`This picture is ${On(t)}. Saving it at the screen's size (about 1.5 MB or less) loads faster and uses less memory.`):i.push("picture")}if(t.animation&&t.animation.type&&"none"!==t.animation.type){const n="infinite"===t.animation.repeat||/pulse|spin|float|glow|breathe|shimmer/.test(String(t.animation.type));e+=n?3:1,i.push(n?"looping animation":"animation")}return t.blend_mode&&"normal"!==t.blend_mode&&(e+=1,i.push(`${t.blend_mode} blend`)),t.card&&(e+=1.5),{cost:e,why:i,tip:n}}(t);return{index:e,name:t.name??`Layer ${e+1}`,...i}});let i=e.reduce((t,e)=>t+e.cost,0);t.background_video&&(i+=8);const n=Pn(t.background_image?.url);i+=t.background_image?1+Math.min(10,n/524288):0;return{score:i,level:i<45?"light":i<90?"medium":"heavy",items:e.filter(t=>t.why.length).sort((t,e)=>e.cost-t.cost)}}const jn=["#ffffff","#000000","#03a9f4","#ff9800","#4caf50","#f44336","#9c27b0","#ffeb3b","transparent"];function Bn(t){const{dialog:e,view:i}=t,n=Te(),o=window.matchMedia("(max-width: 700px)"),s=window.matchMedia("(pointer: coarse)"),a=e.querySelector(".pmenu"),r=e.querySelector(".pm-back"),l=e.querySelector(".p-strip"),c=e.querySelector(".p-title"),d=e.querySelector(".p-hint"),h=e.querySelector(".p-ht");let p="",u="move",g=!1;const m=()=>e.classList.contains("phone"),f=()=>{const t=(()=>{try{return JSON.parse(n.configJson??"null")??void 0}catch{return}})()?.layers?.[n.selected];return t?_n(bn(t,n.layout||void 0),n.scene||void 0):void 0},b=(t,e=!0)=>n.dispatchEvent(new CustomEvent("set-layer",{detail:{patch:t,commit:e}})),y=t=>n.dispatchEvent(new CustomEvent("menu",{detail:t}));let v=0;const _=(t,e)=>{if(e)try{if(localStorage.getItem(`layer-card-hint-${e}`))return;localStorage.setItem(`layer-card-hint-${e}`,"1")}catch{}d.textContent=t,d.classList.add("on"),clearTimeout(v),v=window.setTimeout(()=>d.classList.remove("on"),3200)},x=i=>{p=i,e.classList.toggle("page-open",!!i&&m());const n=t.editor();n&&(m()?n.setAttribute("sheet",i||"layers"):n.removeAttribute("sheet")),h.textContent="layers"===i?"Layers":"add"===i?"Add":"settings"===i?f()?.name??"Settings":"","add"!==i&&y("close-popups")},w=t=>null==t||""===t?"–":"number"==typeof t?Math.round(10*t)/10+"%":String(t),$=(t,e)=>{if("string"==typeof t&&/px$/.test(t))return`${Math.max(1,Math.round(parseFloat(t)+4*e))}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,n=Math.max(.5,Math.round(10*(i+e))/10);return"string"==typeof t?`${n}%`:n},k=t=>t.text?"text":t.shape?"shape":t.control?"control":t.picture?"picture":t.card?"card":"other",S=(t,e)=>{const i=document.createElement("div");i.className="sw";for(const n of jn){const o=document.createElement("button");o.style.background="transparent"===n?"repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px":n,o.title=n,(t??"").toLowerCase()===n&&o.classList.add("on"),o.addEventListener("click",()=>e(n)),i.appendChild(o)}const n=document.createElement("label");n.title="Any colour";const o=document.createElement("input");return o.type="color",o.value=/^#[0-9a-f]{6}$/i.test(t??"")?t:"#03a9f4",o.addEventListener("input",()=>e(o.value)),n.appendChild(o),i.appendChild(n),i},M=(t,e,i,n,o)=>{const s=document.createElement("input");return s.type="range",s.min=String(t),s.max=String(e),s.step=String(i),s.value=String(n),s.addEventListener("input",()=>o(Number(s.value),!1)),s.addEventListener("change",()=>o(Number(s.value),!0)),s},C=t=>{const e=document.createElement("div");return e.innerHTML=t,e.firstElementChild},E=t=>C(`<div class="lbl">${t}</div>`),L=(t,e,i="pb")=>{const n=document.createElement("button");return n.className=i,n.textContent=t,n.addEventListener("click",e),n},A=()=>{const i=f();if(l.textContent="",e.querySelectorAll(".p-chips [data-chip]").forEach(t=>t.classList.toggle("on",t.dataset.chip===u)),i)if("move"===u){const e=C(`<div class="row"><div class="num"><small>X</small><b class="vx">${w(i.x)}</b></div><div class="num"><small>Y</small><b class="vy">${w(i.y)}</b></div></div>`);l.appendChild(e);const n=C('<div class="row"></div>');for(const[e,i]of[["ArrowLeft","◀"],["ArrowUp","▲"],["ArrowDown","▼"],["ArrowRight","▶"]])n.appendChild(L(i,()=>t.card()?.nudge(e,g)));const o=L(g?"10 px":"1 px",()=>{g=!g,o.textContent=g?"10 px":"1 px"});o.classList.add("wide"),n.appendChild(o),l.appendChild(n),l.appendChild(C('<div class="muted">Drag anywhere on the canvas to move it, finer than your finger.</div>'))}else if("size"===u){for(const t of["width","height"]){const e=C('<div class="row"></div>'),n=C(`<div class="num"><small>${"width"===t?"Width":"Height"}</small><b class="v${t[0]}">${w(i[t])}</b></div>`);e.appendChild(L("−",()=>b({[t]:$(f()?.[t],-1)}))),e.appendChild(n),e.appendChild(L("+",()=>b({[t]:$(f()?.[t],1)}))),l.appendChild(e)}l.appendChild(E(`Rotation <span class="vr">${Math.round(Number(i.rotation??0))}°</span>`)),l.appendChild(M(-180,180,1,Number(i.rotation??0),(t,e)=>b({rotation:t||void 0},e)))}else if("style"===u){const t=k(i);if("text"===t){l.appendChild(E("Text colour")),l.appendChild(S(i.text?.color,t=>b({text:{...f().text,color:t}}))),l.appendChild(E("Size")),l.appendChild(M(8,160,1,Number(i.text?.size??24),(t,e)=>b({text:{...f().text,size:t}},e)));const t=C('<div class="row"></div>'),e=Number(i.text?.weight??400)>=600||"bold"===i.text?.weight,n=L("B  Bold",()=>b({text:{...f().text,weight:e?400:700}}));n.classList.add("wide"),e&&n.classList.add("on"),t.appendChild(n);for(const[e,n]of[["left","⟸"],["center","≡"],["right","⟹"]]){const o=L(n,()=>b({text:{...f().text,align:e}}));(i.text?.align??"left")===e&&o.classList.add("on"),t.appendChild(o)}l.appendChild(t)}else"shape"===t?(l.appendChild(E("Fill")),l.appendChild(S(i.shape?.fill,t=>b({shape:{...f().shape,fill:t,gradient:void 0}})))):"control"===t?(l.appendChild(E("Colour")),l.appendChild(S(i.control?.color,t=>b({control:{...f().control,color:t}})))):(l.appendChild(E("Background")),l.appendChild(S("string"==typeof i.background?i.background:void 0,t=>b({background:"transparent"===t?void 0:t}))));if("text"!==t){const e="shape"===t&&"rectangle"===(i.shape?.type??"rectangle"),n=e?Number(i.shape?.radius??0):parseFloat(String(i.radius??0))||0;l.appendChild(E("Corners")),l.appendChild(M(0,80,1,n,(t,i)=>b(e?{shape:{...f().shape,radius:t||void 0}}:{radius:t||void 0},i)))}l.appendChild(E("Opacity")),l.appendChild(M(0,1,.01,Number(i.opacity??1),(t,e)=>b({opacity:t>=1?void 0:t},e)))}else if("entity"===u){const e=k(i),o="control"===e?i.control?.entity:"card"===e?i.card?.entity:i.entity;if("text"===e)l.appendChild(C('<div class="muted">Text shows live values: double-tap the text, then ＋ Value.</div>')),l.appendChild(L("✎ Edit the text",()=>n.dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:n.selected,selectAll:!1}})),"pb wide"));else if("control"===e||"card"===e||i.entity){const i=t=>{const i=f();b("control"===e?{control:{...i.control,entity:t}}:"card"===e?{card:{...i.card,entity:t}}:{entity:t||void 0})},n=t.hass();if(n&&customElements.get("ha-selector")){const t=document.createElement("ha-selector");t.className="ent",t.hass=n,t.selector={entity:{}},t.value=o,t.label="Entity",t.addEventListener("value-changed",t=>{t.stopPropagation(),i(String(t.detail?.value??""))}),l.appendChild(t)}else{const t=document.createElement("select"),e=o?.split(".")[0],s=Object.keys(n?.states??{}).filter(t=>!e||t.startsWith(`${e}.`)).sort();t.innerHTML=s.map(t=>`<option value="${t}" ${t===o?"selected":""}>${String(n?.states[t]?.attributes?.friendly_name??t).replace(/</g,"&lt;")}</option>`).join(""),t.addEventListener("change",()=>i(t.value)),l.appendChild(t)}}else l.appendChild(C('<div class="muted">This layer doesn\'t follow an entity. You can show it only when an entity is on, in All settings › When.</div>')),l.appendChild(L("⋯ All settings",()=>x("settings"),"pb wide"))}else if("tap"===u){const t=i.tap_action?.action??"none",e=i.control?.entity??i.card?.entity??i.entity;l.appendChild(E("When tapped"));const n=C('<div class="row"></div>'),o=[["none","Nothing"],["toggle","Toggle"],["more-info","More info"]];for(const[i,s]of o){const o=L(s,()=>b({tap_action:"none"===i?void 0:{action:i,...e?{entity:e}:{}}}),"pb wide");t===i&&o.classList.add("on"),n.appendChild(o)}l.appendChild(n);const s=!["none","toggle","more-info"].includes(t);l.appendChild(L(s?`${t}… (change in All settings)`:"Other: open a page, a popup, a scene…",()=>x("settings"),"pb wide"))}},T=()=>{const t=n.selected>=0;e.classList.toggle("has-sel",t&&m());const i=f();c.textContent=t?i?.name??"Layer":"Layer Card";const o=e.querySelector('.p-acts [data-p="lock"]');o?.classList.toggle("on",!!i?.locked),o&&(o.lastChild.textContent=i?.locked?"Locked":"Lock")};let N=0;let z=-1;const P=()=>{if(T(),m()){if(n.selected>=0&&n.selected!==z){u="move",A(),"layers"!==p&&"add"!==p||x("");const e=n.selected;window.setTimeout(()=>{0===N&&n.selected===e&&(e=>{const i=t.card(),o=n.rects[e];if(!i||!o?.width||!o.height)return;let s=i.viewInfo;const a=o.width*s.scale,r=o.height*s.scale;if(a<120||r<40){const t=Math.min(4,Math.max(s.scale,Math.min(.55*s.viewW/o.width,.4*s.viewH/o.height)));i.zoomTo(t),s=i.viewInfo}const l=s.offsetX+(o.left+o.width/2)*s.scale,c=s.offsetY+(o.top+o.height/2)*s.scale;(!(l>40&&l<s.viewW-40&&c>40&&c<s.viewH-40)||a<120||r<40)&&i.panBy(s.viewW/2-l,.45*s.viewH-c)})(e)},260),_("Tip: drag anywhere on the canvas to move it","remote-drag")}else n.selected>=0&&A();n.selected<0&&"settings"===p&&x(""),z=n.selected}},O=()=>{T(),m()&&n.selected>=0&&(()=>{const t=f();if(!t)return;const e=(t,e)=>{const i=l.querySelector(t);i&&(i.textContent=e)};e(".vx",w(t.x)),e(".vy",w(t.y)),e(".vw",w(t.width)),e(".vh",w(t.height)),e(".vr",`${Math.round(Number(t.rotation??0))}°`)})()},R=()=>{a.classList.remove("on"),r.classList.remove("on")};a.innerHTML=[...e.querySelectorAll(".menubar > .m")].map(t=>`<h4>${t.querySelector(":scope > button").textContent??""}</h4>${[...t.querySelectorAll(".menu button")].map(t=>t.outerHTML).join("")}`).join(""),r.addEventListener("pointerdown",R),a.querySelectorAll("button[data-a]").forEach(e=>e.addEventListener("click",()=>{R(),t.act(e.dataset.a)}));e.querySelectorAll("[data-p]").forEach(e=>e.addEventListener("click",i=>{i.stopPropagation(),(e=>{if("menu"===e){const e=t.flags();a.querySelectorAll("button.tg").forEach(t=>t.classList.toggle("on",!!e[t.dataset.a])),a.classList.add("on"),r.classList.add("on")}else"back"===e?x(""):"layers"===e?x("layers"):"settings"===e?x("settings"):"add"===e?(x("add"),y("add")):"card"===e?t.act("view-page"):"scenes"===e?t.act("scenes"):"lock"===e?b({locked:!f()?.locked||void 0}):y(e)})(e.dataset.p)})),e.querySelectorAll(".p-chips [data-chip]").forEach(t=>t.addEventListener("click",()=>{u=t.dataset.chip,A()}));const j=new Map;let B,F;const D=()=>{const[t,e]=[...j.values()];return{d:Math.hypot(t.x-e.x,t.y-e.y),x:(t.x+e.x)/2,y:(t.y+e.y)/2}},I=(t,e)=>t.composedPath().some(t=>e.some(e=>t?.classList?.contains?.(e))),q=t=>{const e=t.composedPath().find(t=>t?.classList?.contains?.("box"));return void 0!==e?.dataset?.i?Number(e.dataset.i):-1},H=e=>{if("touch"===e.pointerType&&(N=Math.max(0,N-1)),j.has(e.pointerId))if(j.delete(e.pointerId),B)e.stopPropagation(),j.size<2&&(B=void 0);else if(F&&e.pointerId===F.id){const i=!F.moved&&"pointerup"===e.type,{remote:o,box:s}=F;F=void 0,o||e.stopPropagation(),i&&(o&&t.card()?.cancelDrag(),s>=0?(n.selected=s,n.dispatchEvent(new CustomEvent("select",{detail:s}))):y("deselect"))}},W=t=>t.preventDefault(),U=t=>{t.touches.length>1&&t.preventDefault()};let J,Y;e.addEventListener("gesturestart",W),e.addEventListener("gesturechange",W),e.addEventListener("touchmove",U,{passive:!1});let V=0;i.addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(J=0===j.size?{id:t.pointerId,x:t.clientX,y:t.clientY,t:t.timeStamp}:void 0)},!0),i.addEventListener("pointerup",t=>{const e=J;if(!e||t.pointerId!==e.id||"pointerup"!==t.type)return;if(J=void 0,Math.hypot(t.clientX-e.x,t.clientY-e.y)>12||t.timeStamp-e.t>400)return Y=void 0;const n=Y;if(Y={x:t.clientX,y:t.clientY,t:t.timeStamp},!n||t.timeStamp-n.t>420||Math.hypot(t.clientX-n.x,t.clientY-n.y)>30)return;Y=void 0,V=performance.now();const o=t.composedPath()[0]??i,s=t.clientX,a=t.clientY;setTimeout(()=>o.dispatchEvent(new MouseEvent("dblclick",{bubbles:!0,composed:!0,clientX:s,clientY:a,detail:2})))},!0),i.addEventListener("dblclick",t=>{t.isTrusted&&performance.now()-V<600&&t.stopPropagation()},!0),i.addEventListener("pointerdown",i=>{if("touch"===i.pointerType)if(N++,j.set(i.pointerId,{x:i.clientX,y:i.clientY}),2===j.size)i.stopPropagation(),i.preventDefault(),t.card()?.cancelDrag(),F=void 0,B=D();else if(1===j.size&&(m()||e.classList.contains("tablet")&&"move"===(t.tool?.()??"move")&&!(t=>I(t,["handle","rotate","mode-bar","pv","gear","lc-text-edit","box","anchor"]))(i))&&!(t=>I(t,["handle","rotate","mode-bar","pv","gear","lc-text-edit"])||(n.selected>=0?I(t,["selected"]):I(t,["box"])))(i)){i.stopPropagation(),i.preventDefault();const e=m()&&n.selected>=0&&!!t.card()?.remoteDrag(i,.5);F={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1,remote:e,box:q(i)}}},!0),i.addEventListener("pointermove",e=>{if(j.has(e.pointerId))if(j.set(e.pointerId,{x:e.clientX,y:e.clientY}),B&&j.size>=2){e.stopPropagation();const n=D(),o=i.getBoundingClientRect();B.d>0&&n.d>0&&t.card()?.zoomTo(t.card().viewInfo.scale*n.d/B.d,n.x-o.left,n.y-o.top),t.card()?.panBy(n.x-B.x,n.y-B.y),B=n}else if(F&&e.pointerId===F.id){const i=e.clientX-F.x,n=e.clientY-F.y;if(!F.moved&&Math.hypot(i,n)<8)return void(F.remote||e.stopPropagation());if(F.moved=!0,F.remote)return;e.stopPropagation(),t.card()?.panBy(i,n),F.x=e.clientX,F.y=e.clientY}},!0),i.addEventListener("pointerup",H,!0),i.addEventListener("pointercancel",H,!0);const G=e.querySelector(".st-hint"),X=()=>{const i=s.matches||o.matches;e.classList.toggle("touch",i),e.classList.toggle("tablet",s.matches&&!o.matches),t.editor()?.toggleAttribute("touch",i),G&&(G.textContent=i?"Pinch to zoom · drag the empty canvas to pan · hold a layer for its menu · double-tap text to type":"Space+drag pans · Ctrl+wheel zooms · wheel scrolls");const n=m();e.classList.toggle("phone",o.matches),n!==o.matches&&(x(""),requestAnimationFrame(()=>{const e=t.card();e?.zoomTo(0);const i=e?.viewInfo;if(e&&i&&o.matches&&i.canvasW){const t=Math.min((i.viewW-16)/i.canvasW,(i.viewH-24)/i.canvasH);t>i.scale&&e.zoomTo(t)}})),T(),m()&&(A(),_("Tap a layer · pinch to zoom · two fingers to pan","phone-intro"))},K=window.visualViewport;let Z=0;const Q=()=>{if(!K)return;const t=window.innerHeight-K.height,i=e.classList.contains("touch")&&t>120;e.classList.toggle("kb",i),i?(e.style.setProperty("--lc-vvh",`${Math.round(K.height)}px`),e.style.setProperty("--lc-vvtop",`${Math.round(K.offsetTop)}px`),clearTimeout(Z),Z=window.setTimeout(()=>{const t=(()=>{let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0})();t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)&&t.scrollIntoView({block:"center"})},60)):(e.style.removeProperty("--lc-vvh"),e.style.removeProperty("--lc-vvtop"))};return K?.addEventListener("resize",Q),K?.addEventListener("scroll",Q),n.addEventListener("select",P),n.addEventListener("config-json",O),n.addEventListener("state",O),o.addEventListener("change",X),s.addEventListener("change",X),X(),()=>{o.removeEventListener("change",X),s.removeEventListener("change",X),n.removeEventListener("select",P),n.removeEventListener("config-json",O),n.removeEventListener("state",O),clearTimeout(v),clearTimeout(Z),K?.removeEventListener("resize",Q),K?.removeEventListener("scroll",Q),e.removeEventListener("gesturestart",W),e.removeEventListener("gesturechange",W),e.removeEventListener("touchmove",U)}}let Fn,Dn,In,qn;function Hn(){return Fn?.open?Dn:void 0}const Wn=new Set(["ha-state-icon","ha-icon","ha-svg-icon","state-badge","ha-tile-icon"]),Un=new Set(["ha-switch","ha-entity-toggle","mwc-switch","ha-control-switch","ha-formfield"]),Jn=new Set(["ha-slider","ha-control-slider","ha-control-circular-slider","mwc-slider","round-slider","ha-state-control-light-brightness"]),Yn=new Set(["ha-icon-button","mwc-icon-button","ha-button","mwc-button","ha-control-button","button"]),Vn=new Set([...Wn,...Un,...Jn,"ha-icon-button","mwc-icon-button","img","svg","ha-svg-icon","ha-markdown"]),Gn=new Set(["style","script","template","slot","link","meta","ha-ripple","mwc-ripple","md-ripple","md-focus-ring","paper-ripple"]);function Xn(t){return"undefined"!=typeof CSS&&CSS.escape?CSS.escape(t):t.replace(/[^\w-]/g,"\\$&")}function Kn(t,e){const i=[];let n=t;for(;n&&n!==e&&n.parentNode;){const t=n.tagName.toLowerCase(),o=[...n.classList].filter(t=>/^[a-z][\w-]*$/i.test(t)&&!/^(focused|active|on|off|pressed|hover|selected|checked|disabled|has-|lc-)/.test(t)).slice(0,2);let s=t+o.map(t=>`.${Xn(t)}`).join("");const a=n.parentNode,r=[...a.children].filter(t=>t.tagName===n.tagName);if(r.length>1&&(s+=`:nth-of-type(${r.indexOf(n)+1})`),i.unshift(s),a===e)break;n=a}return i.join(" > ")||":host"}function Zn(t){let e="";for(const i of t.childNodes)3===i.nodeType&&(e+=i.textContent??"");return e.replace(/\s+/g," ").trim()}function Qn(t){const e=t.getBoundingClientRect();if(e.width<2||e.height<2)return!1;const i=getComputedStyle(t);return"none"!==i.display&&"hidden"!==i.visibility}function to(t){return t.getRootNode()}function eo(t,e){try{let i=t.shadowRoot??t;for(let t=0;t<e.length;t++){const n=i.querySelector(e[t]);if(!n)return;if(t===e.length-1)return n;if(!n.shadowRoot)return;i=n.shadowRoot}}catch{}}function io(t,e){const i=[],n=new Map;try{(e?.off?[]:e?.parts??[]).forEach((e,o)=>{const s=function(t){const e=[];t.hide&&e.push("display: none !important"),t.color&&("background"===t.kind?e.push(`background: ${t.color} !important`):e.push(`color: ${t.color} !important`,`--state-icon-color: ${t.color}`,`--tile-color: ${t.color}`,`--icon-primary-color: ${t.color}`,`--primary-text-color: ${t.color}`,`--secondary-text-color: ${t.color}`,`--switch-checked-color: ${t.color}`,`--control-slider-color: ${t.color}`)),"number"==typeof t.opacity&&1!==t.opacity&&e.push(`opacity: ${t.opacity} !important`),t.font&&e.push(`font-family: ${t.font} !important`),t.size&&e.push(`font-size: ${t.size}px !important`,`--mdc-icon-size: ${t.size}px`);const i=[];return(t.dx||t.dy)&&i.push(`translate(${t.dx??0}px, ${t.dy??0}px)`),t.scale&&100!==t.scale&&i.push(`scale(${t.scale/100})`),i.length&&e.push(`transform: ${i.join(" ")} !important`,"transform-origin: center"),e.length?e.join("; "):""}(e),a=eo(t,e.path);if(!a)return void(s&&i.push(o));if(!s)return;const r=a.getRootNode(),l=e.path[e.path.length-1],c=n.get(r)??[];c.push(`${l} { ${s} }`),n.set(r,c)});const o=new Set(function(t){const e=[],i=(t,n)=>{n>14||(t.querySelectorAll("style[data-lc-tweaks]").forEach(t=>e.push(t)),t.querySelectorAll("*").forEach(t=>{t.shadowRoot&&i(t.shadowRoot,n+1)}))};try{i(t.shadowRoot??t,0)}catch{}return e}(t));for(const[t,e]of n){const i=e.join("\n");let n=[...o].find(e=>e.parentNode===t);n?o.delete(n):(n=document.createElement("style"),n.setAttribute("data-lc-tweaks",""),t.appendChild(n)),n.textContent!==i&&(n.textContent=i)}o.forEach(t=>t.remove())}catch{}return{missing:i}}let no;function oo(){return!!customElements.get("ha-selector")}function so(t,e,i,n,o){return t&&oo()?H`<ha-selector
    class="ha-sel"
    .hass=${t}
    .selector=${e}
    .value=${i}
    .label=${o.label}
    .helper=${o.helper}
    .placeholder=${o.placeholder}
    .required=${!!o.required}
    @value-changed=${t=>{t.stopPropagation(),n(t.detail?.value)}}
    @config-changed=${t=>t.stopPropagation()}
  ></ha-selector>`:o.fallback()}function ao(t,e=!1,i){return{entity:{...t?.length?{filter:[{domain:t}]}:{},...e?{multiple:!0}:{},...i?{include_entities:i}:{}}}}function ro(t,e){const i=t?.states?.[e];if(!i)return[["","State"]];const n=t=>{const e="object"==typeof t?JSON.stringify(t):String(t);return e.length>40?`${e.slice(0,40)}…`:e};return[["",`State — ${n(i.state)}`],...Object.entries(i.attributes??{}).map(([t,e])=>[t,`${t} — ${n(e)}`]),...["last_changed","last_updated"].filter(t=>i[t]).map(t=>[t,`${"last_changed"===t?"Last changed":"Last updated"} — ${n(i[t])}`])]}function lo(t){const e=[];return"number"===t.show?e.push(""!==t.round?`number(${t.round})`:"number"):""!==t.round&&e.push(`round(${t.round})`),t.show&&"number"!==t.show&&e.push(t.show),e.push(...t.extra),t.unit&&e.push("unit"),t.textCase&&e.push(t.textCase),t.fallback&&e.push(`default('${t.fallback.replace(/'/g,"’")}')`),[`${t.entity}${t.attribute?`.${t.attribute}`:""}`,...e].join(" | ")}function co(t){const e=function(t){const[e,...i]=ai(t),n=ni.exec(e);if(n)return{entity:n[1]??n[2],attribute:n[3],filters:i}}(t),i={entity:e?.entity??"",attribute:e?.attribute??"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]};for(const t of e?.filters??[]){const e=/^(\w+)(?:\((.*)\))?$/.exec(t);if(!e)continue;const n=(e[2]??"").trim().replace(/^['"]|['"]$/g,"");"round"===e[1]?i.round=n||"0":"unit"===e[1]?i.unit=!0:"upper"===e[1]||"lower"===e[1]||"title"===e[1]?i.textCase=e[1]:"default"===e[1]?i.fallback=n:"number"===e[1]?(i.show="number",n&&(i.round=n)):["ago","time","date","datetime"].includes(e[1])&&!n?i.show=e[1]:i.extra.push(t)}return i}const ho=[10,12,14,16,18,20,24,28,32,40,48,64,80,96,128,160,200];class po extends ct{constructor(){super(...arguments),this.content="",this.entityIds=[],this.inline=!1,this.boxStyle="",this.textCss="",this.selectAll=!1,this._source=!1,this._focused=!1,this._fonts=!1,this._fontQuery="",this._saveRange=()=>{const t=this._selection(),e=this._root;if(!t||!t.rangeCount||!e)return;const i=t.getRangeAt(0);e.contains(i.commonAncestorContainer)&&(this._range=i.cloneRange())},this._changed=()=>{clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._emit(),250)}}get _root(){return this.renderRoot?.querySelector(".rt")??null}_selection(){const t=this.shadowRoot;return t?.getSelection?.()??document.getSelection()}_restoreRange(){const t=this._root;if(!t)return;t.focus();const e=this._selection();e&&this._range&&(e.removeAllRanges(),e.addRange(this._range))}updated(t){const e=this._root;var i;if(e&&!this._source&&this.content!==this._last&&(this._last=this.content,e.innerHTML=(_i(i=this.content??"")?Mi(i):i.split("\n").map(t=>`<div>${xi(t)||"<br>"}</div>`).join("")).replace(/\{\{\s*(.+?)\s*\}\}/g,(t,e)=>`<span class="chip" contenteditable="false" data-expr="${xi(e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">"))}"></span>`)),e&&(t.has("hass")||t.has("content"))&&this._labelBlocks(),e&&this.inline&&!this._focused){this._focused=!0,e.focus();const t=this._selection(),i=document.createRange();i.selectNodeContents(e),this.selectAll||i.collapse(!1),t?.removeAllRanges(),t?.addRange(i)}}get popupOpen(){return!!this._block||this._fonts}closePopup(){this._block=void 0,this._fonts=!1}flush(){clearTimeout(this._timer),this._source||this._emit()}connectedCallback(){super.connectedCallback(),document.addEventListener("selectionchange",this._saveRange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("selectionchange",this._saveRange)}_labelBlocks(){for(const t of this._root?.querySelectorAll(".chip")??[]){const e=t.dataset.expr??"",i=co(e),n=this.hass?.states?.[i.entity]?.attributes?.friendly_name??i.entity,o=ui(`{{ ${e} }}`,this.hass)||"—";t.textContent!==o&&(t.textContent=o),t.title=`${n} · ${i.attribute||"state"}\n{{ ${e} }}\nClick to change`}}_emit(){const t=this._root;if(!t)return;const e=function(t){const e=Mi(t.innerHTML);if(/<(b|strong|i|em|u|s|strike|span)\b|style=/i.test(e))return e;const i=document.createElement("div");i.innerHTML=e;const n=[];let o="";for(const t of[...i.childNodes])"DIV"===t.nodeName?(o&&n.push(o),o="",n.push(t.innerHTML.replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&nbsp;/g," "))):"BR"===t.nodeName?(n.push(o),o=""):o+=t.textContent??"";o&&n.push(o);const s=n.join("\n").replace(/\u00a0/g," ");return _i(s)?e:s}(t);this._last=e,this.dispatchEvent(new CustomEvent("content-changed",{detail:e}))}_chipsInRange(){const t=this._range,e=this._root;return t&&e?[...e.querySelectorAll(".chip")].filter(e=>t.intersectsNode(e)):[]}_chipWrap(t){const e=t.parentElement;if(e&&"SPAN"===e.tagName&&e!==this._root&&1===e.childNodes.length)return e;const i=document.createElement("span");return t.replaceWith(i),i.appendChild(t),i}_chipsOn(t,e){if(!t.length)return!1;const i={bold:t=>Number(t.fontWeight)>=600,italic:t=>"italic"===t.fontStyle};if("underline"===e||"strikeThrough"===e){const i="underline"===e?"underline":"line-through";return t.every(t=>this._decoOf(t).has(i))}const n=i[e];return!!n&&t.every(t=>n(getComputedStyle(t)))}_decoOf(t){const e=new Set;for(let i=t;i&&i!==this._root;i=i.parentElement)for(const t of(getComputedStyle(i).textDecorationLine||"").split(" "))t&&"none"!==t&&e.add(t);return e}_formatChips(t,e,i,n=!1){if(!t.length)return;const o=e=>{for(const i of t){const t=this._chipWrap(i),o=new Set((t.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t));if(n){o.delete(e);for(let i=t.parentElement;i&&i!==this._root&&"SPAN"===i.tagName&&(getComputedStyle(i).textDecorationLine||"").includes(e);i=t.parentElement){const n=i.cloneNode(!1);for(;t.nextSibling;)n.appendChild(t.nextSibling);i.after(t),n.childNodes.length&&t.after(n),i.childNodes.length||i.remove();for(const e of["fontWeight","fontStyle","fontFamily","fontSize","color"])i.style[e]&&!t.style[e]&&(t.style[e]=i.style[e]);const s=(i.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t&&t!==e);s.forEach(t=>o.add(t))}}else o.add(e);t.style.textDecorationLine=o.size?[...o].join(" "):""}};switch(e){case"bold":for(const e of t)this._chipWrap(e).style.fontWeight=n?"normal":"bold";break;case"italic":for(const e of t)this._chipWrap(e).style.fontStyle=n?"normal":"italic";break;case"underline":o("underline");break;case"strikeThrough":o("line-through");break;case"foreColor":for(const e of t)this._chipWrap(e).style.color=i??"";break;case"fontName":for(const e of t)this._chipWrap(e).style.fontFamily="inherit"===i?"":i??"";break;case"fontSize":for(const e of t)this._chipWrap(e).style.fontSize=i??"";break;case"removeFormat":for(const e of t){const t=e.parentElement;t&&"SPAN"===t.tagName&&t!==this._root&&1===t.childNodes.length&&t.replaceWith(e)}}}_targetAll(){const t=this._root;if(!t)return;const e=this._range;if(e&&!e.collapsed&&t.contains(e.commonAncestorContainer))return;const i=document.createRange();i.selectNodeContents(t),this._range=i}_cmd(t,e){this._targetAll(),this._restoreRange();const i=this._chipsInRange(),n=this._chipsOn(i,t);document.execCommand("styleWithCSS",!1,"true"),document.execCommand(t,!1,e),this._formatChips(i,t,e,n),this._saveRange(),this._emit()}_fontSize(t){this._targetAll(),this._restoreRange();const e=this._chipsInRange();document.execCommand("styleWithCSS",!1,"true"),document.execCommand("fontSize",!1,"7");const i=this._root;i?.querySelectorAll('[style*="xxx-large"]').forEach(e=>e.style.fontSize=`${t}px`),i?.querySelectorAll('font[size="7"]').forEach(e=>{const i=document.createElement("span");for(i.style.fontSize=`${t}px`;e.firstChild;)i.appendChild(e.firstChild);e.replaceWith(i)}),this._formatChips(e,"fontSize",`${t}px`),this._emit()}_align(t){const e=this._root;if(!e)return;this._restoreRange();const i=this._range,n=[...e.childNodes].filter(t=>!!i&&i.intersectsNode(t));let o;for(const t of[...e.childNodes])"DIV"!==t.nodeName?"BR"!==t.nodeName?(o||(o=document.createElement("div"),t.before(o)),o.appendChild(t)):(o||(o=document.createElement("div"),t.before(o)),t.remove(),o=void 0):o=void 0;let s=[...new Set(n.map(t=>t.parentNode===e?t:t.parentNode).filter(t=>!!t&&"DIV"===t.nodeName))];!s.length&&e.lastElementChild&&(s=[e.lastElementChild]);for(const e of s)e.style.textAlign=t,e.querySelectorAll("[style]").forEach(t=>t.style.removeProperty("text-align"));this._emit()}_font(t){this._fonts=!1,t&&Ti([t]),t?this._cmd("fontName",/\s/.test(t)?`'${t}'`:t):this._cmd("fontName","inherit")}_openBlock(t){const e=t?t.offsetTop+t.offsetHeight+46:46;this._block={el:t,at:this._range?.cloneRange(),b:t?co(t.dataset.expr??""):{entity:"",attribute:"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]},top:e}}_applyBlock(){const t=this._block;if(!t||!t.b.entity)return;const e=lo(t.b);if(t.el)t.el.dataset.expr=e;else{const i=document.createElement("span");i.className="chip",i.contentEditable="false",i.dataset.expr=e;const n=this._root;n.focus();let o=t.at;o&&n.contains(o.commonAncestorContainer)||(o=document.createRange(),o.selectNodeContents(n.lastElementChild??n),o.collapse(!1)),o.deleteContents();const s=document.createTextNode(" ");o.insertNode(s),o.insertNode(i);const a=i.previousSibling;a&&(3!==a.nodeType||/\S$/.test(a.textContent??""))&&i.before(document.createTextNode(" ")),o.setStartAfter(s),o.collapse(!0);const r=this._selection();r?.removeAllRanges(),r?.addRange(o)}this._block=void 0,this._labelBlocks(),this._emit()}_removeBlock(){this._block?.el?.remove(),this._block=void 0,this._emit()}_renderBlockMenu(){const t=this._block,e=t.b,i=i=>this._block={...t,b:{...e,...i}},n=e.entity?ui(`{{ ${lo(e)} }}`,this.hass):"";return H`<div class="pop" @mousedown=${t=>t.stopPropagation()}>
      ${this.inline?H`<div class="dlg-title">${t.el?"Change the value":"Insert a value"}</div>`:J}
      ${so(this.hass,ao(),e.entity||void 0,t=>i({entity:"string"==typeof t?t:"",attribute:""}),{label:"Entity",fallback:()=>H`<label>Entity <input list="rte-ents" .value=${e.entity} placeholder="Search entities…"
            @change=${t=>i({entity:t.target.value.trim(),attribute:""})} /></label>
          <datalist id="rte-ents">${this.entityIds.map(t=>H`<option value=${t}>${this.hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}
      <label>Value <select @change=${t=>i({attribute:t.target.value})}>
        ${ro(this.hass,e.entity).map(([t,i])=>H`<option value=${t} ?selected=${e.attribute===t}>${i}</option>`)}
      </select></label>
      <label>Show as <select @change=${t=>i({show:t.target.value})}>
        ${[["","As it is"],["number","Number in your language (1,234.5)"],["ago","How long ago (5 minutes ago)"],["time","Time"],["date","Date"],["datetime","Date and time"]].map(([t,i])=>H`<option value=${t} ?selected=${e.show===t}>${i}</option>`)}
      </select></label>
      <div class="grid2">
        <label>Round <select @change=${t=>i({round:t.target.value})}>
          ${[["","As is"],["0","Whole number"],["1","1 decimal"],["2","2 decimals"]].map(([t,i])=>H`<option value=${t} ?selected=${e.round===t}>${i}</option>`)}
        </select></label>
        <label>Case <select @change=${t=>i({textCase:t.target.value})}>
          ${[["","As is"],["upper","UPPER"],["lower","lower"],["title","Title Case"]].map(([t,i])=>H`<option value=${t} ?selected=${e.textCase===t}>${i}</option>`)}
        </select></label>
      </div>
      <label class="check"><input type="checkbox" .checked=${e.unit} @change=${t=>i({unit:t.target.checked})} /> Add the unit (°C, W, %…)</label>
      <label>When it has no value, show <input type="text" .value=${e.fallback} placeholder="nothing"
        @change=${t=>i({fallback:t.target.value})} /></label>
      <div class="muted">Shows: <b>${n||"—"}</b></div>
      <div class="row">
        <button class="primary" ?disabled=${!e.entity} @click=${()=>this._applyBlock()}>${t.el?"Done":"Insert"}</button>
        ${t.el?H`<button @click=${()=>this._removeBlock()}>Remove</button>`:J}
        <button @click=${()=>this._block=void 0}>Cancel</button>
      </div>
    </div>`}_renderFonts(){const t=this._fontQuery.toLowerCase(),e=Ci.filter(e=>!t||e.toLowerCase().includes(t));return H`<div class="pop fonts" @mousedown=${t=>t.stopPropagation()}>
      ${this.inline?H`<div class="dlg-title">Font</div>`:J}
      <input type="text" placeholder="Search, or type any Google Font name" .value=${this._fontQuery}
        @input=${t=>this._fontQuery=t.target.value}
        @keydown=${t=>"Enter"===t.key&&this._fontQuery.trim()&&this._font(this._fontQuery.trim())} />
      <div class="font-list">
        <button class="font-item" @click=${()=>this._font("")}>Default font</button>
        ${e.map(t=>H`<button class="font-item" style="font-family:'${t}'" @click=${()=>this._font(t)}>${t}</button>`)}
        ${this._fontQuery.trim()&&!e.some(e=>e.toLowerCase()===t)?H`<button class="font-item" style="font-family:'${this._fontQuery.trim()}'" @click=${()=>this._font(this._fontQuery.trim())}>Use “${this._fontQuery.trim()}”</button>`:J}
      </div>
      <div class="muted">Google Fonts load from the internet on each device.</div>
    </div>`}render(){const t=t=>t.preventDefault(),e=(e,i,n,o="")=>H`<button class="tb ${o}" title=${i} @mousedown=${t} @click=${n}>${e}</button>`,i=!!this.baseColor&&gt(ut(this.baseColor)??[0,0,0,1])>.6;return H`
      <div class="toolbar">
        ${e("B","Bold",()=>this._cmd("bold"),"b")}
        ${e("I","Italic",()=>this._cmd("italic"),"i")}
        ${e("U","Underline",()=>this._cmd("underline"),"u")}
        ${e("S","Strikethrough",()=>this._cmd("strikeThrough"),"s")}
        <span class="sep"></span>
        <button class="tb font-btn" title="Font" @mousedown=${t} @click=${()=>{this._fonts=!this._fonts,this._fonts&&Ti(Ci)}}>Font ▾</button>
        <select class="tb" title="Size" @change=${t=>{const e=Number(t.target.value);t.target.value="",e&&this._fontSize(e)}}><option value="">Size</option>${ho.map(t=>H`<option value=${t}>${t}px</option>`)}</select>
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
      ${this._source?H`<textarea class="source" rows="5" .value=${this.content??""}
            @input=${t=>this.dispatchEvent(new CustomEvent("content-changed",{detail:t.target.value}))}></textarea>`:H`<div class="rt ${i?"dark":""}" contenteditable="true" spellcheck="false"
            style=${this.inline?`${this.textCss};${this.boxStyle}`:this.baseFont?`font-family:${this.baseFont}`:""}
            @input=${this._changed} @blur=${()=>this._emit()} @keyup=${this._saveRange} @mouseup=${this._saveRange}
            @click=${t=>{const e=t.target.closest?.(".chip");e&&this._openBlock(e)}}></div>`}
      ${this.inline&&(this._fonts||this._block)?H`<div class="dlg-back" @mousedown=${t=>{t.preventDefault(),this.closePopup()}}></div>`:J}
      ${this._fonts?this._renderFonts():J}
      ${this._block?this._renderBlockMenu():J}
    `}}function uo(t){const e=t.card;if(!e)return;for(const t of["camera_image","camera_entity","entity"]){const i=e[t];if("string"==typeof i&&i.startsWith("camera."))return i}const i=String(e.type??"");if(/webrtc|frigate|advanced-camera|camera/i.test(i)){const t=e.cameras?.[0]?.camera_entity;if(t)return t;if("string"==typeof e.entity)return e.entity}}function go(t){const e=t.trim();return/^[\w-]+$/.test(e)||/^rtsps?:\/\//i.test(e)}function mo(t){const e=t.trim();if(/^[\w-]{11}$/.test(e))return e;const i=/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(e);return i?.[1]}function fo(t){if(t.source)return t.source;const e=t.url??"";return mo(e)&&/youtu/.test(e)?"youtube":t.entity?.startsWith("camera.")?"camera":"url"}po.properties={content:{attribute:!1},hass:{attribute:!1},entityIds:{attribute:!1},baseFont:{attribute:!1},baseColor:{attribute:!1},inline:{type:Boolean,reflect:!0},boxStyle:{attribute:!1},textCss:{attribute:!1},selectAll:{attribute:!1},_source:{state:!0},_block:{state:!0},_fonts:{state:!0},_fontQuery:{state:!0}},po.styles=s`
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
  `,customElements.get("layer-card-rte")||customElements.define("layer-card-rte",po);let bo=0;const yo=new Map,vo=new Map;class _o extends ct{constructor(){super(...arguments),this.config={},this.url="",this.playing=!0,this.still=!1,this._src="",this._paused=!1,this._error="",this._resolved="",this._chroma="lc-chroma-"+ ++bo,this._visible=!0,this._box={w:0,h:0},this._live=!1,this._onTab=()=>{this._setLive(),this._sync()},this._ytReady=!1,this._ytBlocked=!1,this._ytTries=0,this._ytListen=()=>{window.clearInterval(this._ytHello),this._ytReady=!1;let t=0;const e=()=>{if(this._ytReady||++t>60)return window.clearInterval(this._ytHello);this._frame?.contentWindow?.postMessage(JSON.stringify({event:"listening",id:this._chroma}),"*")};e(),this._ytHello=window.setInterval(e,250)},this._onMessage=t=>{const e=this._frame;if(!e||!this._yt||t.source!==e.contentWindow)return;let i;try{i="string"==typeof t.data?JSON.parse(t.data):t.data}catch{return}if(!i)return;this._ytReady||(this._ytReady=!0,window.clearInterval(this._ytHello),this._ytPlaying=void 0,this._sync());const n=i.info;if("onError"===i.event)return this._ytError=Number(n),void this.requestUpdate();const o="number"==typeof n&&"onStateChange"===i.event?n:"object"==typeof n?n?.playerState:void 0;"number"==typeof o&&o!==this._ytState&&(this._ytState=o);const s="object"==typeof n?n?.currentTime:void 0;"number"==typeof s&&(this._ytBlocked&&void 0!==this._ytT&&s!==this._ytT&&1===this._ytState&&(this._ytTries=0,this._setBlocked(!1)),this._ytT=s,vo.set(this._yt.id,{t:s,at:performance.now()}))},this._time=()=>{const t=this._video;if(!t)return;this._remember();const e=Number(this.config.start)||0,i=Number(this.config.end)||0;i>e&&t.currentTime>=i&&(!1===this.config.loop?t.pause():t.currentTime=e)},this._tap=t=>{"toggle"===this.config.tap&&(t.stopPropagation(),this._paused=!this._paused)}}_setLive(){!!this.config?.keep_streaming||this._visible&&"hidden"!==document.visibilityState?(window.clearTimeout(this._liveTimer),this._liveTimer=void 0,this._live||void 0!==this._startTimer||(this._startTimer=window.setTimeout(()=>{this._startTimer=void 0,this._live=!0,this.requestUpdate()},250))):void 0!==this._startTimer?(window.clearTimeout(this._startTimer),this._startTimer=void 0):this._live&&void 0===this._liveTimer&&(this._liveTimer=window.setTimeout(()=>{this._liveTimer=void 0,this._live=!1,this.requestUpdate()},5e3))}connectedCallback(){super.connectedCallback(),this._io=new IntersectionObserver(([t])=>{this._visible=t.isIntersecting,this._setLive(),this._sync()}),document.addEventListener("visibilitychange",this._onTab),this.config?.keep_streaming&&this._setLive(),this._io.observe(this),window.addEventListener("message",this._onMessage),this._ro=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);if(e!==this._box.w||i!==this._box.h){this._box={w:e,h:i};const t=fo(this.config);"youtube"!==t&&"webrtc"!==t||this.requestUpdate()}}),this._ro.observe(this),this._fitTimer=window.setInterval(()=>this._fitCamera(),1e3)}disconnectedCallback(){super.disconnectedCallback(),this._remember(),this._io?.disconnect(),this._ro?.disconnect(),window.removeEventListener("message",this._onMessage),window.clearInterval(this._fitTimer),window.clearInterval(this._ytHello),window.clearTimeout(this._ytWatch),this._ytBlocked&&this._setBlocked(!1),document.removeEventListener("visibilitychange",this._onTab),window.clearTimeout(this._liveTimer),window.clearTimeout(this._startTimer),this._liveTimer=this._startTimer=void 0}get _fit(){const t=this.config?.fit;return"contain"===t?"contain":"stretch"===t?"fill":"cover"}_fitCamera(){const t=fo(this.config);if("camera"!==t&&"webrtc"!==t)return;const e=this._fit,i=this.config.position??"center",n=t=>{for(const o of Array.from(t.querySelectorAll("*"))){const t=o.tagName;if("VIDEO"===t||"IMG"===t){const n=o.style;n.objectFit===e&&n.objectPosition===i||(n.setProperty("width","100%","important"),n.setProperty("height","100%","important"),n.setProperty("max-height","none","important"),n.objectFit=e,n.objectPosition=i),"VIDEO"===t&&o.controls&&!this.config.controls&&(o.controls=!1)}else t.includes("-")&&(o.style.display="block",o.style.width="100%",o.style.height="100%");o.shadowRoot&&n(o.shadowRoot)}},o=this.renderRoot?.querySelector("ha-camera-stream, webrtc-camera");o?.shadowRoot&&n(o.shadowRoot),o&&"WEBRTC-CAMERA"===o.tagName&&n(o)}_rtcCard(t){const e=this.config,i={url:t,mode:e.mode||"webrtc,mse,hls,mjpeg",media:e.sound?"video,audio":"video",muted:!e.sound,ui:!!e.controls,background:!0,intersection:0},n=JSON.stringify(i);if(this._rtc?.key!==n){const t=document.createElement("webrtc-camera");try{t.setConfig?.(i)}catch(t){console.warn("layer-card: WebRTC Camera card refused",i,t)}t.style.cssText="display:block;width:100%;height:100%",this._rtc={key:n,el:t}}return this.hass&&this._rtc.el.hass!==this.hass&&(this._rtc.el.hass=this.hass),window.setTimeout(()=>this._fitCamera(),300),this._rtc.el}_frameStyle(){const{w:t,h:e}=this._box,i=this._fit;if(!t||!e||"contain"===i)return"";const n=16/9;if("cover"===i){const i=Math.max(t,e*n),o=Math.max(e,t/n);return`width:${i}px;height:${o}px;left:${(t-i)/2}px;top:${(e-o)/2}px;`}const o=Math.min(t,e*n),s=o/n;return`width:${o}px;height:${s}px;left:${(t-o)/2}px;top:${(e-s)/2}px;transform:scale(${t/o},${e/s});`}get _video(){return this.renderRoot?.querySelector("video")??null}willUpdate(t){if(t.has("url")||t.has("config")){const t=this.url||this.config.url||"";t.startsWith("media-source://")?t!==this._resolved&&(this._resolved=t,this._resolve(t)):this._src=t}}async _resolve(t){const e=this.hass;if(e?.callWS)try{const i=await e.callWS({type:"media_source/resolve_media",media_content_id:t,expires:86400});this._src=i.url,this._error=""}catch(e){this._error=`Can't open ${t.replace("media-source://media_source/","")}: ${e.message??e}`}else this._error="Home Assistant media needs Home Assistant"}updated(){this._setLive(),this._fitCamera();const t=this._video;if(!t)return this._sync();const e=this.config;t.playbackRate=Number(e.speed)>0?Number(e.speed):1,t.muted=!0!==e.sound,this._sync()}get _frame(){return this.renderRoot?.querySelector("iframe")??null}_ytCommand(t,e=[]){this._frame?.contentWindow?.postMessage(JSON.stringify({event:"command",func:t,args:e}),"*")}_ytCheck(){window.clearTimeout(this._ytWatch),this._yt&&this.playing&&this._visible&&!this._ytError&&(this._ytWatch=window.setTimeout(()=>{if(!this._yt||!this.playing||!this._visible||this._ytError)return;const t=1===this._ytState&&void 0!==this._ytT&&this._ytT!==this._ytLastT;this._ytLastT=this._ytT,t?(this._ytTries=0,this._setBlocked(!1)):(this._ytTries++,1===this._ytTries?(this._ytCommand("mute"),this._ytCommand("playVideo")):this._ytTries>=3&&this._setBlocked(!0)),this._ytCheck()},4e3))}_setBlocked(t){this._ytBlocked!==t&&(this._ytBlocked=t,this.requestUpdate(),this.dispatchEvent(new CustomEvent("lc-video-blocked",{detail:{blocked:t},bubbles:!0,composed:!0})))}_sync(){if(this._yt&&this._frame){const t=this.playing&&this._visible;t!==this._ytPlaying&&(this._ytPlaying=t,this._ytCommand(t?"playVideo":"pauseVideo"),this._ytTries=0,t?this._ytCheck():(window.clearTimeout(this._ytWatch),this._setBlocked(!1)))}const t=this._video;if(!t)return;const e=this.playing&&this._visible&&!this._paused;e&&t.paused?t.play().catch(()=>{}):e||t.paused||t.pause()}_remember(){const t=this._video;t&&this._src&&t.currentTime>0&&yo.set(this._key,{t:t.currentTime,at:performance.now(),dur:t.duration||0,loop:t.loop||!1!==this.config?.loop})}get _key(){return(this._resolved||this._src).replace(/[?&]authSig=[^&]*/,"")}_resume(t){const e=yo.get(this._key);if(!e||performance.now()-e.at>3e4)return!1;let i=e.t+(this.playing?(performance.now()-e.at)/1e3:0);const n=t.duration||e.dur;return n>0&&(i=e.loop?i%n:Math.min(i,n)),t.currentTime=i,!0}_chromaFilter(){const t=this.config.chroma;if(!t?.color||"none"===t.color)return J;const e=Math.max(1,Number(t.strength??4)),i=("blue"===t.color?`${-e/2} ${-e/2} ${e} 0`:"red"===t.color?`${e} ${-e/2} ${-e/2} 0`:`${-e/2} ${e} ${-e/2} 0`).split(" ").map(t=>String(-Number(t))).join(" ");return H`<svg class="defs" width="0" height="0" aria-hidden="true"><filter id=${this._chroma} color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  ${i} 1" />
    </filter></svg>`}render(){const t=this.config,e="contain"===t.fit?"contain":"stretch"===t.fit?"fill":"cover",i=fo(t),n=t.chroma?.color&&"none"!==t.chroma.color?`filter:url(#${this._chroma});`:"";if(this._error)return H`<div class="msg">${this._error}</div>`;if("youtube"===i){const e=mo(this.url||t.url||"");if(!e)return H`<div class="msg">Paste a YouTube link</div>`;const i=`${e}|${t.sound}|${t.controls}|${t.loop}|${t.start}|${t.end}`;if(this._yt?.base!==i){const n=vo.get(e),o=n&&performance.now()-n.at<3e4?Math.floor(n.t+(performance.now()-n.at)/1e3):0,s=Math.max(o,Math.floor(Number(t.start)||0)),a=new URLSearchParams({autoplay:"1",mute:t.sound?"0":"1",controls:t.controls?"1":"0",playsinline:"1",rel:"0",modestbranding:"1",enablejsapi:"1",origin:location.origin,...!1!==t.loop?{loop:"1",playlist:e}:{},...s>0?{start:String(s)}:{},...Number(t.end)>0?{end:String(Math.floor(Number(t.end)))}:{}});this._yt={base:i,id:e,src:`https://www.youtube-nocookie.com/embed/${e}?${a}`},this._ytState=void 0,this._ytT=this._ytLastT=void 0,this._ytBlocked&&queueMicrotask(()=>this._setBlocked(!1)),this._ytError=void 0,this._ytTries=0}const n=this._ytError?101===this._ytError||150===this._ytError?"The video's owner doesn't allow it to play on other sites.":153===this._ytError?"YouTube refused to play it here (error 153).":`YouTube couldn't play this video (error ${this._ytError}).`:"";return H`<iframe class="frame" src=${this._yt.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" @load=${this._ytListen}
        allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"
        style="${this._frameStyle()}pointer-events:${t.controls||this._ytBlocked?"auto":"none"}"></iframe>
        ${n?H`<div class="msg yt-note">${n}</div>`:this._ytBlocked?H`<div class="yt-tap">▶ Tap the video to start it</div>`:J}`}if("webrtc"===i){const e=this.url||t.url||"";if(!e)return H`<div class="msg">Type a go2rtc stream name (such as driveway) or paste a stream page address</div>`;if(!this._live)return H``;if(go(e))return customElements.get("webrtc-camera")?H`${this._chromaFilter()}<div class="media rtc" style="${n}">${this._rtcCard(e.trim())}</div>`:H`<div class="msg">Stream names play through the WebRTC Camera card. Install it from HACS (AlexxIT/WebRTC), or paste a go2rtc stream page address.</div>`;const i=function(t){let e,i=t.trim();/^[a-z][a-z0-9+.-]*:\/\//i.test(i)||i.startsWith("/")||!/^[\w.-]+(:\d+)?(\/|$)/.test(i)||(i=`http://${i}`);try{e=new URL(i,"undefined"==typeof location?"http://homeassistant.local:8123/":location.href)}catch{return}if(e.origin!==("undefined"==typeof location?"http://homeassistant.local:8123":location.origin)||/^\/(local|api|hacsfiles|media)\//.test(e.pathname))return e.href}(e);return i?H`<iframe class="frame" src=${i} allow="autoplay; fullscreen" style="${this._frameStyle()}pointer-events:${t.controls?"auto":"none"}"></iframe>`:H`<div class="msg">That address opens Home Assistant itself. Use the go2rtc stream page, such as
          http://192.168.1.10:1984/stream.html?src=front&amp;mode=webrtc</div>`}if("camera"===i){const i=t.entity?this.hass?.states?.[t.entity]:void 0;if(!i)return H`<div class="msg">Pick a camera</div>`;if(!this._live)return H``;if(this.still||!this.playing||!customElements.get("ha-camera-stream")){const t=i.attributes?.entity_picture;return H`${this._chromaFilter()}<img class="media" src=${t??""} alt="" style="object-fit:${e};${n}" />`}return H`${this._chromaFilter()}<ha-camera-stream class="media cam" .hass=${this.hass} .stateObj=${i} .muted=${!t.sound} .controls=${!!t.controls}
        style="${n}" @playing=${()=>this._fitCamera()}></ha-camera-stream>`}return/^rtsps?:\/\//i.test(this._src)?H`<div class="msg">Browsers can't play rtsp:// links. Add the camera to Home Assistant (or go2rtc) and pick it as a camera.</div>`:this._src?H`${this._chromaFilter()}<video class="media" src=${this._src} poster=${t.poster??""} playsinline muted
      ?loop=${!1!==t.loop&&!(Number(t.end)>0)} ?controls=${!!t.controls} preload="auto"
      style="object-fit:${e};object-position:${t.position??"center"};${n}"
      @loadedmetadata=${e=>{const i=e.target;!this._resume(i)&&Number(t.start)>0&&(i.currentTime=Number(t.start)),this._sync()}}
      @timeupdate=${this._time} @ended=${()=>!1!==this.config.loop&&this._video&&(this._video.currentTime=Number(t.start)||0,this._sync())}
      @error=${()=>this._src.includes("authSig")&&this._resolved&&this._resolve(this._resolved)}
      @click=${this._tap}></video>`:H`<div class="msg">🎬</div>`}}_o.properties={config:{attribute:!1},hass:{attribute:!1},url:{},playing:{type:Boolean},still:{type:Boolean},_src:{state:!0},_paused:{state:!0},_error:{state:!0}},_o.styles=s`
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
  `,customElements.get("layer-card-video")||customElements.define("layer-card-video",_o);const xo=(t,e)=>Number.isFinite(Number(t))?Number(t):e;function wo(t,e,i){if(!e)return;const n=e.entity_id,o=n.split(".")[0],s=e.attributes??{},a=!["off","closed","idle","paused","standby","unavailable","unknown","locked"].includes(e.state),r=()=>"media_player"===o?i("media_player","media_play_pause",{entity_id:n}):"cover"===o?i("cover","toggle",{entity_id:n}):"lock"===o?i("lock",a?"lock":"unlock",{entity_id:n}):i("homeassistant","toggle",{entity_id:n}),l={on:a,toggle:r,setOn:t=>{const s={entity_id:n};return"media_player"===o?"off"===e.state?i("media_player",t?"turn_on":"turn_off",s):i("media_player",t?"media_play":"media_pause",s):"cover"===o?i("cover",t?"open_cover":"close_cover",s):"valve"===o?i("valve",t?"open_valve":"close_valve",s):"lock"===o?i("lock",t?"unlock":"lock",s):"vacuum"===o?i("vacuum",t?"start":"return_to_base",s):i("homeassistant",t?"turn_on":"turn_off",s)}},c=t.attribute;if("light"===o&&(!c||"brightness"===c))return{...l,value:a?Math.round(xo(s.brightness,0)/255*100):0,min:0,max:100,step:t.step??1,unit:"%",set:t=>t<=0?i("light","turn_off",{entity_id:n}):i("light","turn_on",{entity_id:n,brightness_pct:Math.round(t)})};if("fan"===o&&(!c||"percentage"===c))return{...l,value:a?xo(s.percentage,0):0,min:0,max:100,step:t.step??xo(s.percentage_step,1),unit:"%",set:t=>i("fan","set_percentage",{entity_id:n,percentage:Math.round(t)})};if("cover"===o&&(!c||"current_position"===c||"position"===c))return{...l,value:xo(s.current_position,a?100:0),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("cover","set_cover_position",{entity_id:n,position:Math.round(t)})};if("media_player"===o&&(!c||"volume_level"===c))return{...l,value:Math.round(100*xo(s.volume_level,0)),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("media_player","volume_set",{entity_id:n,volume_level:Math.round(t)/100})};if(!("climate"!==o&&"water_heater"!==o||c&&"temperature"!==c)){const e=s.temperature_unit??"°";return{...l,value:xo(s.temperature,xo(s.min_temp,16)),min:t.min??xo(s.min_temp,7),max:t.max??xo(s.max_temp,35),step:t.step??xo(s.target_temp_step,.5),unit:e,set:t=>i(o,"set_temperature",{entity_id:n,temperature:t})}}return"input_number"===o||"number"===o?{...l,value:xo(e.state,0),min:t.min??xo(s.min,0),max:t.max??xo(s.max,100),step:t.step??xo(s.step,1),unit:s.unit_of_measurement??"",set:t=>i(o,"set_value",{entity_id:n,value:t})}:"sensor"===o||"counter"===o||"input_text"===o&&Number.isFinite(Number(e.state))?{...l,value:xo(e.state,0),min:t.min??0,max:t.max??("battery"===s.device_class||s.unit_of_measurement,100),step:t.step??1,unit:s.unit_of_measurement??"",set:()=>{}}:c&&c in s&&Number.isFinite(Number(s[c]))?{...l,value:xo(s[c],0),min:t.min??0,max:t.max??100,step:t.step??1,unit:"",set:()=>{}}:{...l,value:a?1:0,min:0,max:1,step:1,unit:"",set:t=>Boolean(t)!==a?r():void 0}}const $o={slider:[["track","Track"],["fill","Filled part"],["thumb","Handle"]],knob:[["face","Face (stays still)"],["knob","Knob (turns with the value)"],["thumb","Handle"]],toggle:[["track","Background, off"],["track_on","Background, on"],["thumb","Handle, off"],["thumb_on","Handle, on"]],button:[["background","Background, off"],["background_on","Background, on"],["icon","Icon, off"],["icon_on","Icon, on"]],gauge:[["face","Face"],["needle","Needle (turns with the value)"],["fill","Filled part"]],stepper:[["background","Background"],["minus","Minus button"],["plus","Plus button"]],select:[["background","Background"],["option_on","Chosen option"]]};const ko={slider:[["classic","Classic"],["pill","Pill"],["flat","Flat"],["neon","Neon"],["line","Line"]],knob:[["arc","Arc"],["ring","Ring"],["dial","Dial"],["segments","Segments"],["neon","Neon"]],toggle:[["switch","Switch"],["ios","iOS"],["square","Square"],["label","Label"],["checkbox","Checkbox"],["neon","Neon"]],button:[["round","Round"],["pill","Pill"],["square","Square"],["glass","Glass"],["neon","Neon"],["flat","Flat"]],stepper:[["pill","Pill"],["buttons","Buttons"],["minimal","Minimal"]],select:[["pill","Pill"],["tabs","Tabs"],["chips","Chips"],["dropdown","Dropdown"]],gauge:[["bar","Bar"],["ring","Ring"],["speedometer","Speedometer"],["battery","Battery"]]};function So(t,e,i){if(!e)return;const n=e.entity_id,o=n.split(".")[0],s=e.attributes??{},a=t=>Array.isArray(t)?t.map(String):[];let r=[],l=e.state,c=()=>{};return"input_select"===o||"select"===o?(r=a(s.options),c=t=>i(o,"select_option",{entity_id:n,option:t})):"climate"===o?(r=a(s.hvac_modes),c=t=>i("climate","set_hvac_mode",{entity_id:n,hvac_mode:t})):"fan"===o?(r=a(s.preset_modes),l=String(s.preset_mode??""),c=t=>i("fan","set_preset_mode",{entity_id:n,preset_mode:t})):"media_player"===o?(r=a(s.source_list),l=String(s.source??""),c=t=>i("media_player","select_source",{entity_id:n,source:t})):"light"===o?(r=a(s.effect_list),l=String(s.effect??""),c=t=>i("light","turn_on",{entity_id:n,effect:t})):"humidifier"===o?(r=a(s.available_modes),l=String(s.mode??""),c=t=>i("humidifier","set_mode",{entity_id:n,mode:t})):"water_heater"===o&&(r=a(s.operation_list),l=String(s.operation_mode??e.state),c=t=>i("water_heater","set_operation_mode",{entity_id:n,operation_mode:t})),t.options?.length&&(r=t.options.filter(t=>r.includes(t)||!r.length)),{options:r,current:l,pick:c}}const Mo=t=>t?t.charAt(0).toUpperCase()+t.slice(1).replace(/_/g," "):t;class Co extends ct{constructor(){super(...arguments),this.editing=!1,this._gates=new Map,this._lastSend=0,this._call=(t,e,i)=>{const n=this.hass;return n?.callService?.(t,e,i)},this._busy=!1,this._down=t=>{if(this.editing||0!==t.button)return;const e=this._target;e&&(t.stopPropagation(),"toggle"!==this.config.type?(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._pointer=t.pointerId,this._drag=this._valueAt(this._fraction(t),e),this._send(this._drag)):this._flip(e.on))},this._move=t=>{if(this._pointer!==t.pointerId||void 0===this._drag)return;if("mouse"===t.pointerType&&!(1&t.buttons))return this._up(t);const e=this._target;if(!e)return;const i=this._valueAt(this._fraction(t),e);i!==this._drag&&(this._drag=i,this._send(i))},this._wheel=t=>{if(this.editing||void 0!==this._pointer)return;const e=this._target;if(!e)return;const i=Math.abs(t.deltaY)>=Math.abs(t.deltaX)?-t.deltaY:t.deltaX;i&&(t.preventDefault(),t.stopPropagation(),this._nudge(Math.sign(i),"stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/50)))},this._up=t=>{void 0!==this._pointer&&this._pointer===t.pointerId&&(this._pointer=void 0,void 0!==this._drag&&(this._busy?this._pending=this._drag:this._sent!==this._drag&&this._send(this._drag),this._holdShown()))},this._key=t=>{if(this.editing)return;const e=this._target;if(!e)return;if("toggle"===this.config.type)return void(" "!==t.key&&"Enter"!==t.key||(t.preventDefault(),t.stopPropagation(),this._flip(e.on)));const i=Math.max(e.step||1,(e.max-e.min)/10),n="stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/100);let o=!0;"ArrowUp"===t.key||"ArrowRight"===t.key?this._nudge(1,n):"ArrowDown"===t.key||"ArrowLeft"===t.key?this._nudge(-1,n):"PageUp"===t.key?this._nudge(1,i):"PageDown"===t.key?this._nudge(-1,i):"Home"===t.key?this._nudge(-1,e.max-e.min):"End"===t.key?this._nudge(1,e.max-e.min):o=!1,o&&(t.preventDefault(),t.stopPropagation())},this._stop=t=>{this.editing||t.stopPropagation()},this._press=t=>{if(this.editing)return;t.stopPropagation();const e=this.config;if("layer-card"===e.action?.action)return void this.dispatchEvent(new CustomEvent("lc-local-action",{detail:e.action,bubbles:!0,composed:!0}));if(e.action)return void this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:e.entity,tap_action:e.action},action:"tap"},bubbles:!0,composed:!0}));if(!e.entity)return;const i=e.entity.split(".")[0];"scene"===i||"script"===i?this._call(i,"turn_on",{entity_id:e.entity}):"button"===i||"input_button"===i?this._call(i,"press",{entity_id:e.entity}):"automation"===i?this._call("automation","trigger",{entity_id:e.entity}):this._target&&this._flip(this._buttonOn(this.hass?.states?.[e.entity]))}}_latest(t,e){let i=this._gates.get(t);if(i||this._gates.set(t,i={busy:!1}),i.busy)return void(i.next=e);i.busy=!0;const n=performance.now();let o=!1;const s=i,a=()=>{o||(o=!0,window.setTimeout(()=>{s.busy=!1;const e=s.next;s.next=void 0,e&&this._latest(t,e)},Math.max(0,80-(performance.now()-n))))},r=e();r&&"function"==typeof r.then?(r.then(a,a),window.setTimeout(a,2e3)):a()}_expire(t,e){window.setTimeout(()=>{this[t]!==e||this._gates.get(t)?.busy||(this[t]=void 0)},6e3)}willUpdate(t){if(!t.has("hass"))return;const e=this.hass?.states?.[this.config?.entity];if(void 0!==this._want&&!this._gates.get("_want")?.busy&&!this._gates.get("_want")?.next){("button"===this.config?.type?this._buttonOn(e):this._target?.on)===this._want&&(this._want=void 0)}if(void 0!==this._choice&&!this._gates.get("_choice")?.busy){const t="select"===this.config?.type?So(this.config,e,()=>{}):void 0;t?.current===this._choice&&(this._choice=void 0)}}_flip(t){const e=!(this._want??t);this._want=e,this._latest("_want",()=>this._target?.setOn(e)),this._expire("_want",e)}_buttonOn(t){const e=this.config;return!!t&&!["off","closed","idle","paused","standby","unavailable","unknown","locked","not_home"].includes(t.state)&&!/^(scene|script|button|input_button)\./.test(e.entity)}get _target(){return wo(this.config,this.hass?.states?.[this.config?.entity],this._call)}_fraction(t){const e=this.getBoundingClientRect(),i=this.config;if("knob"===i.type){const n=e.left+e.width/2,o=e.top+e.height/2,s=xo(i.start_angle,225),a=xo(i.sweep,270);let r=180*Math.atan2(t.clientX-n,-(t.clientY-o))/Math.PI;return r=(r-s+720)%360,r>a&&(r=r-a<(360-a)/2?a:0),r/a}return i.vertical?1-(t.clientY-e.top)/e.height:(t.clientX-e.left)/e.width}_valueAt(t,e){const i=e.min+Math.max(0,Math.min(1,t))*(e.max-e.min),n=e.step||1;return Math.round(Math.round(i/n)*n*1e3)/1e3}_send(t){const e=this._target;if(!e)return;if(this._busy)return void(this._pending=t);this._busy=!0,this._pending=void 0,this._sent=t,this._lastSend=performance.now();let i=!1;const n=()=>{if(i)return;i=!0;const t=Math.max(0,80-(performance.now()-this._lastSend));window.setTimeout(()=>{this._busy=!1;const t=this._pending;void 0!==t&&this._send(t)},t)},o=e.set(t);o&&"function"==typeof o.then?(o.then(n,n),window.setTimeout(n,2e3)):n()}_lastValue(){return this._target?.value}_holdShown(){const t=this._drag,e=performance.now(),i=()=>{if(this._drag!==t||void 0!==this._pointer)return;const n=this._lastValue(),o=this._target;!(void 0!==n&&o&&Math.abs(n-(t??0))<=Math.max(o.step||1,(o.max-o.min)/100)||performance.now()-e>6e3)||this._busy||void 0!==this._pending?window.setTimeout(i,250):this._drag=void 0};window.setTimeout(i,250)}_nudge(t,e){const i=this._target;if(!i)return;const n=e??(i.step||1),o=this._drag??i.value,s=this._valueAt((o+t*n-i.min)/(i.max-i.min||1),i);s!==o&&(this._drag=s,this._send(s),window.clearTimeout(this._wheelTimer),this._wheelTimer=window.setTimeout(()=>{this._holdShown()},300))}_name(){const t=this.config,e=this.hass?.states?.[t.entity];return t.text||String(e?.attributes?.friendly_name??t.entity??t.type)}_aria(t,e,i){return{tabindex:this.editing?"-1":"0",label:this._name(),min:String(t.min),max:String(t.max),now:String(Math.round(100*e)/100),text:i}}_pic(t,e="fill"){const i=this.config?.images?.[t];return i?function(t,e="fill"){const i=t.replace(/["\\\n]/g,t=>encodeURIComponent(t));return`url("${i}") center / ${"fill"===e?"100% 100%":"contain"} no-repeat`}(i,e):void 0}_track(t,e="track"){const i=this.config.vertical;return H`<div class="track" data-part=${e}><div class="bar" data-part="fill" style=${t?"background:transparent":""}></div>${t?H`<div class="fillimg" data-part="fill" style="background:${t};clip-path:${i?"inset(calc(100% - var(--f)) 0 0 0)":"inset(0 calc(100% - var(--f)) 0 0)"}"></div>`:J}</div>`}_svgPic(t,e,i,n,o=0){const s=this.config?.images?.[t];return s?W`<image href=${s} data-part=${t} x=${e-n/2} y=${i-n/2} width=${n} height=${n} preserveAspectRatio="xMidYMid meet" transform=${o?`rotate(${o} ${e} ${i})`:""} />`:J}_icon(t){return t?t.startsWith("mdi:")||t.includes(":")&&!/\s/.test(t)&&customElements.get("ha-icon")?H`<ha-icon class="ic" .icon=${t}></ha-icon>`:H`<span class="ic">${t}</span>`:J}render(){const t=this.config;if(!t)return J;const e=this.hass?.states?.[t.entity],i=t.color??"var(--primary-color, #03a9f4)",n=t.track??"rgba(127,127,127,0.35)",o=t.thumb??"#fff",s=t.images??{},a=(t,e="fill")=>this._pic(t,e),r=`--fill:${i};--track:${n};--thumb:${o}`,l=t.style??ko[t.type]?.[0]?.[0]??"",c=!!t.icon_only,d=this._icon(t.icon);if("button"===t.type){if(!e&&!t.action)return H`<div class="msg">Pick an entity or an action</div>`;const i=this._want??this._buttonOn(e),n=t.text??(e?String(e.attributes?.friendly_name??t.entity):""),o=a("background"),d=a("background_on")??o,h=`${r}${o?`;--track:${o}`:""}${d?`;--fill:${d}`:""}`,p=i?s.icon_on??s.icon:s.icon,u=i&&s.icon_on?"icon_on":"icon";return H`<button class="hit btn s-${l} ${i?"on":""} ${o||d?"pic":""}" style=${h} data-part=${i?"background_on":"background"}
        @pointerdown=${this._stop} @click=${this._press}
        tabindex=${this.editing?"-1":"0"} aria-label=${c||!n?this._name():J} aria-pressed=${e&&!t.action&&/^(light|switch|fan|input_boolean|siren|humidifier)\./.test(t.entity)?i?"true":"false":J}>
        <span class="btn-in ${c?"io":""}">${p?H`<img class="ic pimg" alt="" draggable="false" src=${p} data-part=${u} />`:H`<span class="icw" data-part=${u}>${this._icon(t.icon)}</span>`}${n&&!c?H`<span class="tx">${n}</span>`:J}</span>
      </button>`}if("select"===t.type){const i=So(t,e,this._call);if(!i)return H`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;if(!i.options.length)return H`<div class="msg">${t.entity} has no options to pick from</div>`;const n=t=>{this.editing||(this._choice=t,this._latest("_choice",()=>i.pick(t)),this._expire("_choice",t))};if(i.current=this._choice??i.current,"dropdown"===l)return H`<select class="hit dd" style=${r} ?disabled=${this.editing} @pointerdown=${this._stop} aria-label=${this._name()}
          @change=${t=>n(t.target.value)}>
          ${i.options.map(t=>H`<option value=${t} ?selected=${t===i.current}>${Mo(t)}</option>`)}
        </select>`;const o=a("background"),s=a("option_on");return H`<div class="hit seg s-${l}" style="${r}${o?`;--track:${o}`:""}" role="radiogroup" aria-label=${this._name()} data-part="background">
        ${i.options.map(t=>H`<button class="opt ${t===i.current?"on":""}" style=${t===i.current&&s?`background:${s}`:""} data-part=${t===i.current?"option_on":"background"} role="radio" aria-checked=${t===i.current?"true":"false"} tabindex=${this.editing?"-1":"0"} @pointerdown=${this._stop} @click=${e=>{e.stopPropagation(),n(t)}}>${Mo(t)}</button>`)}
      </div>`}const h=this._target;if(!h)return H`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;const p=this._drag??h.value,u=Math.max(0,Math.min(1,h.max>h.min?(p-h.min)/(h.max-h.min):0)),g=`${Math.round(10*p)/10}${h.unit}`,m={down:this._down,move:this._move,up:this._up};if("toggle"===t.type){const e=this._want??h.on,i=a("track"),n=a("track_on")??i,o=e?a("thumb_on","contain")??a("thumb","contain"):a("thumb","contain"),s=`${r}${i?`;--track:${i}`:""}${n?`;--fill:${n}`:""}`;return H`<div class="hit toggle s-${l} ${e?"on":""}" @pointerdown=${m.down} @keydown=${this._key}
          tabindex=${this.editing?"-1":"0"} aria-label=${this._name()} data-part=${e?"track_on":"track"}
          style=${s} role="switch" aria-checked=${e?"true":"false"}>
        ${"label"!==l||c?J:H`<span class="tl">${e?"ON":"OFF"}</span>`}
        ${"checkbox"===l?H`<div class="box" data-part=${e?"thumb_on":"thumb"} style=${o?`background:${o};border-color:transparent`:""}>${o?J:c&&t.icon?d:e?"✓":""}</div>`:H`<div class="knobdot ${o?"pic":""}" data-part=${e?"thumb_on":"thumb"} style=${o?`background:${o}`:""}>${c&&!o?d:J}</div>`}
      </div>`}if("stepper"===t.type){const t=t=>e=>{e.stopPropagation(),this.editing||this._nudge(t)},[e,i]="minimal"===l?["‹","›"]:["−","+"],n=this._aria(h,p,g),o=a("background"),s=(e,i,n,o)=>{const s=a(e,"contain");return H`<button class="sb ${s?"pic":""}" tabindex="-1" @click=${t(i)} aria-label=${o} data-part=${e} style=${s?`background:${s}`:""}>${s?J:n}</button>`};return H`<div class="hit stepper s-${l}" style=${o?`${r};background:${o}`:r} data-part="background" @pointerdown=${this._stop} @wheel=${this._wheel} @keydown=${this._key}
        role="spinbutton" tabindex=${n.tabindex} aria-label=${n.label} aria-valuemin=${n.min} aria-valuemax=${n.max} aria-valuenow=${n.now} aria-valuetext=${n.text}>
        ${s("minus",-1,e,"Down")}
        <span class="sv">${c?d:g}</span>
        ${s("plus",1,i,"Up")}
      </div>`}if("gauge"===t.type)return H`<div class="hit ro" role="meter" aria-label=${this._name()} aria-valuemin=${h.min} aria-valuemax=${h.max} aria-valuenow=${p} aria-valuetext=${g}>${this._gauge(l,u,g,r,i,n)}</div>`;const f=this._aria(h,p,g);if("knob"===t.type)return H`<div class="hit kb" role="slider" tabindex=${f.tabindex} aria-label=${f.label} aria-valuemin=${f.min} aria-valuemax=${f.max}
      aria-valuenow=${f.now} aria-valuetext=${f.text} @keydown=${this._key}>${this._knob(l,u,g,i,n,o,m)}</div>`;const b=c?t.icon?H`<span class="thumb-ic">${d}</span>`:J:t.label||"line"===l?H`<span class="tip">${g}</span>`:J,y=c?t.icon?H`<span class="inlabel">${d}</span>`:J:t.label?H`<span class="inlabel">${g}</span>`:J,v=Math.max(2,xo(t.thickness,"pill"===l?40:"line"===l?2:8)),_=100*u+"%",x=a("track"),w=a("thumb","contain"),$=Math.max(.05,Math.min(1,xo(t.image_size,0))),k=`${r};--t:${v}px;--k:${v>14?.75:"line"===l?6:2.2};--f:${_}${x?`;--track:${x}`:""}${w?`;--thumb:${w}`:""}${w&&t.image_size?`;--ts:${100*$}${t.vertical?"cqw":"cqh"}`:""}`;return H`<div class="hit slider s-${l} ${t.vertical?"v":"h"} ${w?"thumb-pic":""}" style=${k}
        @pointerdown=${m.down} @pointermove=${m.move} @pointerup=${m.up} @pointercancel=${m.up} @lostpointercapture=${m.up} @wheel=${this._wheel}
        @keydown=${this._key} role="slider" tabindex=${f.tabindex} aria-label=${f.label} aria-valuemin=${f.min} aria-valuemax=${f.max}
        aria-valuenow=${f.now} aria-valuetext=${f.text} aria-orientation=${t.vertical?"vertical":"horizontal"}>
      ${this._track(a("fill"))}
      ${"flat"===l||"pill"===l?J:H`<div class="thumb" data-part="thumb">${b}</div>`}
      ${"pill"===l||"flat"===l?y:J}
    </div>`}_valOrIcon(t,e,i,n,o){const s=this.config;return s.icon_only?s.icon?W`<foreignObject x=${e-o/2} y=${i-o/2} width=${o} height=${o}><div class="fo" style="--s:${o}">${this._icon(s.icon)}</div></foreignObject>`:J:!1!==s.label?W`<text x=${e} y=${i} text-anchor="middle" dominant-baseline="central" class="val ${n}">${t}</text>`:J}_inl(t){const e=this.config;return e.icon_only?e.icon?H`<span class="inlabel">${this._icon(e.icon)}</span>`:J:!1!==e.label?H`<span class="inlabel">${t}</span>`:J}_arc(t,e,i){const n=e=>{const i=(e-90)*Math.PI/180;return[50+t*Math.cos(i),50+t*Math.sin(i)]},[o,s]=n(e),[a,r]=n(i);return`M ${o} ${s} A ${t} ${t} 0 ${i-e>180?1:0} 1 ${a} ${r}`}_knob(t,e,i,n,o,s,a){const r=this.config,l="ring"===t,c=l?0:xo(r.start_angle,225),d=l?359.9:xo(r.sweep,270),h=Math.max(2,xo(r.thickness,l?6:10)),p=50-h/2-("neon"===t?4:1),u=c+d*e,g=(u-90)*Math.PI/180,[m,f]=[50+p*Math.cos(g),50+p*Math.sin(g)],b="segments"===t?"3 2.2":"",y="segments"===t?"butt":"round";let v;if("dial"===t){const t=Array.from({length:11},(t,i)=>{const s=(c+d*i/10-90)*Math.PI/180;return W`<line x1=${50+44*Math.cos(s)} y1=${50+44*Math.sin(s)} x2=${50+38*Math.cos(s)} y2=${50+38*Math.sin(s)} stroke=${i/10<=e?n:o} stroke-width="2" stroke-linecap="round" />`});v=W`<circle cx="50" cy="50" r="34" fill=${s} stroke="rgba(0,0,0,0.15)" stroke-width="1" />
        ${t}
        <line x1="50" y1="50" x2=${50+26*Math.cos(g)} y2=${50+26*Math.sin(g)} stroke=${n} stroke-width="4" stroke-linecap="round" />
        <circle cx="50" cy="50" r="4" fill=${n} />
        ${this._valOrIcon(i,50,92,"small",14)}`}else v=W`<path d=${this._arc(p,c,c+d-.01)} fill="none" stroke=${o} stroke-width=${h} stroke-linecap=${y} stroke-dasharray=${b} />
        ${e>.001?W`<path class=${"neon"===t?"glow":""} d=${this._arc(p,c,u)} fill="none" stroke=${n} stroke-width=${h} stroke-linecap=${y} stroke-dasharray=${b} />`:J}
        ${l||"segments"===t?J:r.images?.thumb?this._svgPic("thumb",m,f,r.image_size?Math.max(5,Math.min(100,100*r.image_size)):2*h):W`<circle cx=${m} cy=${f} r=${.62*h} fill=${s} stroke="rgba(0,0,0,0.25)" stroke-width="0.6" data-part="thumb" />`}
        ${this._valOrIcon(i,50,50,l?"big":"",34)}`;const _=100-2*(h+3),x=W`${this._svgPic("face",50,50,100)}${this._svgPic("knob",50,50,_,u)}`;return H`<svg class="hit" viewBox="0 0 100 100" style="--fill:${n}" @pointerdown=${a.down} @pointermove=${a.move} @pointerup=${a.up} @pointercancel=${a.up} @lostpointercapture=${a.up} @wheel=${this._wheel}>${x}${v}</svg>`}_gauge(t,e,i,n,o,s){const a=this.config,r=(t,e="fill")=>this._pic(t,e);if("ring"===t||"speedometer"===t){const n="speedometer"===t,r=n?270:0,l=n?180:359.9,c=Math.max(2,xo(a.thickness,n?12:8)),d=50-c/2-1,h=r+l*e,p=(h-90)*Math.PI/180,u=a.images?.face,g=a.images?.needle;return H`<svg class="hit ro" viewBox=${n?"0 0 100 66":"0 0 100 100"}>
        ${u?W`<image href=${u} data-part="face" x="0" y="0" width="100" height=${n?66:100} preserveAspectRatio="none" />`:J}
        ${W`<path d=${this._arc(d,r,r+l-.01)} fill="none" stroke=${s} stroke-width=${c} stroke-linecap=${n?"butt":"round"} />
          ${e>.001?W`<path d=${this._arc(d,r,h)} fill="none" stroke=${o} stroke-width=${c} stroke-linecap=${n?"butt":"round"} />`:J}
          ${g?this._svgPic("needle",50,50,2*d,h):J}
          ${n&&!g?W`<line x1="50" y1="50" x2=${50+(d-c)*Math.cos(p)} y2=${50+(d-c)*Math.sin(p)} stroke="currentColor" stroke-width="2.5" stroke-linecap="round" /><circle cx="50" cy="50" r="3.5" fill="currentColor" />`:J}
          ${this._valOrIcon(i,50,n?59:50,n?"small":"big",n?16:34)}`}
      </svg>`}if("battery"===t){const t=a.color?o:e<.2?"#e53935":e<.5?"#fb8c00":"#43a047";return H`<div class="hit ro battery" style=${n}>
        <div class="cell" data-part="face" style=${r("face")?`background:${r("face")}`:""}><div class="level" data-part="fill" style="width:${100*e}%;background:${t}${r("fill")?`;background:${r("fill")};background-size:${e>0?100/e:100}% 100%;background-position:left center`:""}"></div>${this._inl(i)}</div>
        <div class="nub"></div>
      </div>`}const l=r("face");return H`<div class="hit ro slider s-flat ${a.vertical?"v":"h"}" style="${n};--t:100%;--f:${100*e}%${l?`;--track:${l}`:""}">
      ${this._track(r("fill"),"face")}${this._inl(i)}
    </div>`}}Co.properties={config:{attribute:!1},hass:{attribute:!1},editing:{type:Boolean},_drag:{state:!0},_want:{state:!0},_choice:{state:!0}},Co.styles=s`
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
  `,customElements.get("layer-card-control")||customElements.define("layer-card-control",Co);let Eo;const Lo=[["💡","light bulb lamp"],["🔆","bright"],["🌙","moon night"],["☀️","sun day"],["⭐","star favourite"],["🔥","fire heat"],["❄️","snow cold cool"],["🌡️","thermometer temperature"],["💧","water drop humidity"],["🌧️","rain"],["⛅","cloud weather"],["🌬️","wind fan"],["🏠","home house"],["🛋️","sofa lounge living"],["🛏️","bed bedroom"],["🛁","bath bathroom"],["🚿","shower"],["🍳","kitchen cooking"],["🧺","laundry"],["🚪","door"],["🪟","window blind"],["🔒","lock locked"],["🔓","unlock unlocked"],["🔑","key"],["🚗","car garage"],["🚲","bike"],["🌳","garden tree"],["🌱","plant"],["🏊","pool"],["🐶","dog pet"],["🐱","cat pet"],["📺","tv television"],["🎵","music note"],["🎧","headphones"],["🔊","speaker volume loud"],["🔇","mute"],["▶️","play"],["⏸️","pause"],["⏹️","stop"],["⏭️","next"],["⏮️","previous"],["🎬","movie film"],["🎮","game"],["📷","camera"],["🔔","bell doorbell alert"],["🚨","alarm siren"],["🛡️","security shield"],["👀","motion eyes"],["🚶","walk person motion"],["⚡","power energy electricity"],["🔋","battery"],["🔌","plug socket"],["☕","coffee"],["🍽️","dinner"],["🧹","clean vacuum"],["⏰","alarm clock time"],["📅","calendar"],["✅","done check"],["❌","cross off"],["⚙️","settings"],["❤️","heart love"],["👍","thumbs up"],["😴","sleep"],["🎉","party"],["🌅","sunrise morning"],["🌇","sunset evening"],["🗑️","bin rubbish trash"],["📦","package delivery"],["✉️","mail post"],["🧊","fridge ice"],["🌀","fan spin"],["💨","air"],["🪴","pot plant"]];class Ao extends ct{constructor(){super(...arguments),this.value="",this.label="Icon",this._open=!1,this._q="",this._tab="mdi"}_set(t){this.value=t,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}_toggle(){this._open=!this._open,this._open&&!this._icons&&(Eo??=fetch("https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/mdi-icons.txt").then(t=>t.ok?t.text():Promise.reject(new Error(String(t.status)))).then(t=>t.split("\n").filter(Boolean).map(t=>{const[e,i=""]=t.split("|");return{name:e,words:`${e} ${i}`.toLowerCase()}})).catch(()=>fetch("https://cdn.jsdelivr.net/npm/@mdi/svg@7/meta.json").then(t=>t.json()).then(t=>t.map(t=>({name:t.name,words:[t.name,...t.aliases??[],...t.tags??[]].join(" ").toLowerCase()})))).catch(()=>(Eo=void 0,[])),Eo).then(t=>this._icons=t),this._open&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}_preview(t){return t?t.startsWith("mdi:")?H`<ha-icon .icon=${t}></ha-icon>`:H`<span class="emo">${t}</span>`:H`<span class="none">–</span>`}render(){const t=this._q.trim().toLowerCase();let e;if("emoji"===this._tab){const i=Lo.filter(([e,i])=>!t||i.includes(t)||e===t);e=i.map(([t,e])=>H`<button class="cell ${this.value===t?"on":""}" title=${e} @click=${()=>this._set(t)}><span class="emo">${t}</span></button>`)}else if(this._icons)if(this._icons.length){const i=t.replace(/^mdi:/,"").split(/\s+/).filter(Boolean),n=this._icons.filter(t=>i.every(e=>t.words.includes(e)));i.length&&n.sort((t,e)=>Number(!t.name.startsWith(i[0]))-Number(!e.name.startsWith(i[0])));const o=n.slice(0,240);e=H`${o.map(t=>H`<button class="cell ${this.value===`mdi:${t.name}`?"on":""}" title=${t.name} @click=${()=>this._set(`mdi:${t.name}`)}><ha-icon .icon=${`mdi:${t.name}`}></ha-icon></button>`)}${n.length>o.length?H`<div class="msg">${n.length-o.length} more: type to narrow it down</div>`:J}${n.length?J:H`<div class="msg">No icons match</div>`}`}else e=H`<div class="msg">Couldn't load the icon list (offline?). Type a name like mdi:lightbulb below.</div>`;else e=H`<div class="msg">Loading icons…</div>`;return H`<div class="field">
        <span class="lbl">${this.label}</span>
        <button class="current" @click=${()=>this._toggle()}>${this._preview(this.value)}<span class="name">${this.value||"Choose an icon…"}</span><span class="caret">▾</span></button>
        ${this.value?H`<button class="clear" title="No icon" @click=${()=>this._set("")}>✕</button>`:J}
      </div>
      ${this._open?H`<div class="pop">
            <div class="top">
              <button class="tab ${"mdi"===this._tab?"on":""}" @click=${()=>this._tab="mdi"}>Icons</button>
              <button class="tab ${"emoji"===this._tab?"on":""}" @click=${()=>this._tab="emoji"}>Emoji</button>
              <input type="search" placeholder=${"mdi"===this._tab?"Search: lamp, fan, door…":"Search emoji"} .value=${this._q}
                @input=${t=>this._q=t.target.value}
                @keydown=${t=>{t.stopPropagation(),"Escape"===t.key&&(this._open=!1),"Enter"===t.key&&/^mdi:[\w-]+$/.test(this._q.trim())&&this._set(this._q.trim())}} />
            </div>
            <div class="grid">${e}</div>
          </div>`:J}`}}function To(t){const e=(t,e,i)=>"number"==typeof t?Math.round(100*(t+e))/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(100*(parseFloat(t)+e))/100+"%":"string"==typeof t&&/^-?[\d.]+px$/.test(t.trim())?`${parseFloat(t)+i}px`:t;return t.folder||t.share||void 0===t.x&&void 0===t.y?t:{...t,x:e(t.x??0,2,16),y:e(t.y??0,2,16)}}Ao.properties={value:{},label:{},_open:{state:!0},_q:{state:!0},_tab:{state:!0},_icons:{state:!0}},Ao.styles=s`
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
  `,customElements.get("layer-card-icon-picker")||customElements.define("layer-card-icon-picker",Ao);const No=t=>Math.round(100*t)/100,zo=t=>!!t&&"object"==typeof t&&!Array.isArray(t);function Po(t,e,i=[],n=[]){if(zo(t)&&zo(e))for(const o of new Set([...Object.keys(t),...Object.keys(e)]))Po(t[o],e[o],[...i,o],n);else JSON.stringify(t)!==JSON.stringify(e)&&n.push({path:i,value:e});return n}const Oo=new Set(["name","id","parent","x","y","layouts","folder","share","entity","url","content","card"]),Ro=["text","control","shape","picture","video","adjust","card"];function jo(t,e,i){const n=JSON.parse(JSON.stringify(t));for(const{path:t,value:o}of Po(e,i)){if(!t.length||Oo.has(t[0])||t.length>1&&Oo.has(t[t.length-1]))continue;if(Ro.includes(t[0])&&void 0===n[t[0]])continue;let e=n;for(const i of t.slice(0,-1))zo(e[i])||(e[i]={}),e=e[i];const i=t[t.length-1];void 0===o?delete e[i]:e[i]=JSON.parse(JSON.stringify(o))}return n}function Bo(t){return t&&/text-align/i.test(t)?t.replace(/\s*text-align\s*:\s*[a-z-]+\s*;?/gi,"").replace(/\sstyle=(["'])\s*\1/gi,""):t}const Fo={Title:{size:44,weight:600,line_height:1.1},Heading:{size:28,weight:600,line_height:1.15},Body:{size:16,weight:400,line_height:1.35},Caption:{size:12,weight:500,line_height:1.3,letter_spacing:.5}},Do="layer_card_prefs",Io="layer-card-prefs";let qo,Ho=!1;const Wo=new Set;function Uo(){return qo||(qo=function(){try{const t=JSON.parse(localStorage.getItem(Io)??"null");if(t)return t;const e=JSON.parse(localStorage.getItem("layer-card-styles")??"null");return e?{styles:e}:{}}catch{return{}}}()),qo}function Jo(t,e){qo={...Uo(),...e};for(const t of Object.keys(qo))void 0===qo[t]&&delete qo[t];try{localStorage.setItem(Io,JSON.stringify(qo))}catch{}Wo.forEach(t=>t());const i=t?.connection;i?.sendMessagePromise?.({type:"frontend/set_user_data",key:Do,value:qo})?.catch(()=>{})}function Yo(){return{...Fo,...Uo().text_styles??{}}}function Vo(t,e=0){const i=" ".repeat(e),n=t=>{if(null==t)return"null";if("number"==typeof t||"boolean"==typeof t)return String(t);const e=String(t);return""===e?'""':/^[\s]|[\s]$|^[-?:,[\]{}#&*!|>'"%@`]|: |\s#|^(true|false|null|yes|no|on|off|~)$|^[-+]?[\d.]+(e[-+]?\d+)?$|\n/i.test(e)?JSON.stringify(e):e};if(Array.isArray(t))return t.length?t.map(t=>{if(t&&"object"==typeof t&&!Array.isArray(t)&&Object.keys(t).length){const n=Vo(t,e+2).replace(/^\s+/,"");return`${i}- ${n}`}return Array.isArray(t)&&t.length?`${i}-\n${Vo(t,e+2)}`:`${i}- ${t&&"object"==typeof t?Array.isArray(t)?"[]":"{}":n(t)}`}).join("\n"):"[]";if(t&&"object"==typeof t){const o=Object.keys(t).filter(e=>void 0!==t[e]);return o.length?o.map(o=>{const s=t[o],a=n(o);return s&&"object"==typeof s&&(Array.isArray(s)?s.length:Object.keys(s).length)?`${i}${a}:\n${Vo(s,e+2)}`:"string"==typeof s&&s.includes("\n")?`${i}${a}: |-\n${s.split("\n").map(t=>`${i}  ${t}`).join("\n")}`:`${i}${a}: ${s&&"object"==typeof s?Array.isArray(s)?"[]":"{}":n(s)}`}).join("\n"):"{}"}return i+n(t)}let Go;async function Xo(t,e,i,n){const o=await function(){const t=window;return Go??=t.loadCardHelpers?t.loadCardHelpers().catch(()=>{}):Promise.resolve(void 0),Go}();if(!o)return 120;const s=o.createCardElement(t);i&&(s.hass=i);const a=document.createElement("div");a.style.cssText=`width:${e}px;position:absolute;left:0;top:0;`,a.appendChild(s),n.appendChild(a);let r=0;for(let t=0;t<20;t++){await new Promise(t=>setTimeout(t,50));const e=a.getBoundingClientRect().height;if(e>0&&Math.abs(e-r)<1&&t>3)break;r=e}if(r<10)try{const t=await(s.getCardSize?.());t&&(r=50*t)}catch{}return a.remove(),Math.max(40,Math.round(r||120))}async function Ko(t,e,i,n,o,s,a){const r=Array.isArray(t.cards)?t.cards:[];if("vertical-stack"===t.type&&r.length){let t=i;for(const i of r)t+=await Ko(i,e,t,n,o,s,a)+8;return t-i-8}if("horizontal-stack"===t.type&&r.length){const t=(n-8*(r.length-1))/r.length;let l=0;for(let n=0;n<r.length;n++)l=Math.max(l,await Ko(r[n],e+n*(t+8),i,t,o,s,a));return l}if("grid"===t.type&&r.length){const l=Math.max(1,Math.min(r.length,Number(t.columns)||3)),c=(n-8*(l-1))/l,d=!1!==t.square;let h=i;for(let t=0;t*l<r.length;t++){let i=0;const n=a.length;for(let n=0;n<l&&t*l+n<r.length;n++){const p=d?c:await Ko(r[t*l+n],e+n*(c+8),h,c,o,s,a);d&&a.push({card:r[t*l+n],x:e+n*(c+8),y:h,w:c,h:c}),i=Math.max(i,p)}for(let t=n;t<a.length;t++)a[t].y!==h||d||(a[t].h=Math.max(a[t].h,i));h+=i+8}return h-i-8}const l=await Xo(t,n,o,s);return a.push({card:t,x:e,y:i,w:n,h:l}),l}async function Zo(t,e,i,n,o){const s=Array.isArray(t.sections)?t.sections:void 0;if(s?.length){const a=Math.max(1,Math.min(s.length,Number(t.max_columns)||4,Math.floor(e/320)||1)),r=(e-16*(a-1))/a,l=new Array(a).fill(0);for(const t of s){const e=l.indexOf(Math.min(...l)),s=e*(r+16);let a=l[e];const c=Array.isArray(t.cards)?t.cards:[];let d=0,h=0;const p=(r-88)/12;for(const t of c){const e=t.grid_options??{},r="full"===e.columns?12:Math.max(1,Math.min(12,Number(e.columns)||("heading"===t.type?12:"tile"===t.type?6:12)));d+r>12&&(a+=h+8,d=0,h=0);const l=r*p+8*(r-1),c=Number(e.rows),u=c?56*c+8*(c-1):await Ko(t,s+d*(p+8),a,l,i,n,o);c&&o.push({card:t,x:s+d*(p+8),y:a,w:l,h:u}),h=Math.max(h,u),d+=r}l[e]=a+h+24}return Math.max(...l)}const a=Array.isArray(t.cards)?t.cards:[];if("panel"===t.type&&a[0])return Ko(a[0],0,0,e,i,n,o);const r=Math.max(1,Math.min(a.length,Math.floor(e/400)||1)),l=(e-8*(r-1))/r,c=new Array(r).fill(0);for(const t of a){const e=c.indexOf(Math.min(...c));c[e]+=await Ko(t,e*(l+8),c[e],l,i,n,o)+8}return Math.max(...c)}async function Qo(t,e,i){const n=document.createElement("div");n.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;",document.body.appendChild(n);const o=[];let s=0;try{const a=t&&"object"==typeof t&&Array.isArray(t.views)?t.views:void 0,r=a?.[0]??t;Array.isArray(r)?s=await Zo({cards:r},e,i,n,o):!function(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&(Array.isArray(t.sections)||Array.isArray(t.cards)&&!t.type?.toString().includes("stack")&&"grid"!==t.type)}(r)?r&&"object"==typeof r&&(s=await Ko(r,0,0,e,i,n,o)):s=await Zo(r,e,i,n,o)}finally{n.remove()}const a=o.map((t,e)=>({name:String(t.card.name??t.card.title??t.card.entity??t.card.heading??`${t.card.type??"card"} ${e+1}`).replace(/^custom:/,""),card:t.card,x:`${Math.round(t.x)}px`,y:`${Math.round(t.y)}px`,width:`${Math.round(t.w)}px`,height:`${Math.round(t.h)}px`}));return{layers:a,height:Math.round(s)}}const ts=t=>[t?.top,t?.right,t?.bottom,t?.left].map(t=>Math.max(0,Number(t)||0)/100),es=t=>Math.round(100*t)/100,is=t=>{const e={};for(const i of["top","right","bottom","left"])t[i]>.004&&(e[i]=es(t[i]));return Object.keys(e).length?e:void 0};function ns(t){return!!t&&!t.folder&&!t.share&&"auto"!==ze(t.height,"auto")&&"object"!=typeof t.x&&"object"!=typeof t.y&&"object"!=typeof t.width}function os(t,e,i){const n=(Number(t.rotation)||0)*Math.PI/180;if(!n)return[0,0];const o=Fi(t.origin),s=e.left+e.width*o.x/100-(i.left+i.width*o.x/100),a=e.top+e.height*o.y/100-(i.top+i.height*o.y/100),r=Math.cos(n),l=Math.sin(n);return[s-(s*r-a*l),a-(s*l+a*r)]}function ss(t,e,i,n){return{x:Oe(e.left,i,t.x),y:Oe(e.top,n,t.y),width:Oe(e.width,i,t.width??"100%"),height:Oe(e.height,n,t.height)}}function as(t,e){const[i,n,o,s]=ts(t.bleed);return{left:e.left-s*e.width,top:e.top-i*e.height,width:e.width*(1+s+n),height:e.height*(1+i+o)}}function rs(t,e,i,n){if(!ns(t)||!e.width||!e.height)return;const[o,s,a,r]=ts(t.crop);if(!(o||s||a||r))return;const l=as(t,e);let c={left:e.left+r*e.width,top:e.top+o*e.height,width:e.width*(1-r-s),height:e.height*(1-o-a)};if(c.width<1||c.height<1)return;const[d,h]=os(t,e,c);c={...c,left:c.left+d,top:c.top+h};const p={...l,left:l.left+d,top:l.top+h},u=is({left:(c.left-p.left)/c.width*100,top:(c.top-p.top)/c.height*100,right:(p.left+p.width-(c.left+c.width))/c.width*100,bottom:(p.top+p.height-(c.top+c.height))/c.height*100});return{...ss(t,c,i,n),crop:void 0,bleed:u}}function ls(t,e){const i=as(t,e),[n,o]=os(t,e,i);return{...i,left:i.left+n,top:i.top+o}}function cs(t,e,i,n){if(!(t.bleed&&ns(t)&&e.width&&e.height))return;const o=as(t,e),s=ls(t,e),a=s.left-o.left,r=s.top-o.top,l={...e,left:e.left+a,top:e.top+r},[c,d,h,p]=ts(t.crop),u=is({top:(l.top+c*l.height-s.top)/s.height*100,left:(l.left+p*l.width-s.left)/s.width*100,bottom:(s.top+s.height-(l.top+l.height-h*l.height))/s.height*100,right:(s.left+s.width-(l.left+l.width-d*l.width))/s.width*100});return{...ss(t,s,i,n),crop:u,bleed:void 0}}const ds="https://cdn.jsdelivr.net/npm/ag-psd@34.2.5/+esm",hs={multiply:"multiply",screen:"screen",overlay:"overlay",darken:"darken",lighten:"lighten","color dodge":"color-dodge","color burn":"color-burn","hard light":"hard-light","soft light":"soft-light",difference:"difference",exclusion:"exclusion",hue:"hue",saturation:"saturation",color:"color",luminosity:"luminosity"},ps=t=>Math.round(Math.max(0,Math.min(255,t))).toString(16).padStart(2,"0");function us(t){if(t)return void 0!==t.fr?`#${ps(255*t.fr)}${ps(255*(t.fg??0))}${ps(255*(t.fb??0))}`:void 0!==t.r?`#${ps(t.r)}${ps(t.g??0)}${ps(t.b??0)}`:void 0}function gs(t){if(!t)return{};const[e,i=""]=t.split("-"),n=i.toLowerCase(),o=/black|heavy/.test(n)?900:/extrabold|ultrabold/.test(n)?800:/semibold|demibold/.test(n)?600:/bold/.test(n)?700:/medium/.test(n)?500:/extralight|ultralight/.test(n)?200:/light/.test(n)?300:/thin/.test(n)?100:void 0;return{font:e.replace(/MT$|PS$/,"").replace(/([a-z])([A-Z])/g,"$1 $2").trim()||void 0,weight:o}}const ms=t=>new Promise((e,i)=>t.toBlob(t=>t?e(t):i(new Error("Couldn't save a layer as a picture")),"image/png"));async function fs(t,e,i=!0){const n=(e??await async function(){const t=window.__layerCardPsdLib??ds;try{const e=await(import(t)),i="function"==typeof e.readPsd?e:e.default;if(!i||"function"!=typeof i.readPsd)throw new Error("bad module");return i}catch{throw new Error("Couldn't load the PSD reader (it comes from cdn.jsdelivr.net). Check the internet connection and try again.")}}()).readPsd(t,{skipThumbnail:!0,skipCompositeImageData:!0,skipLinkedFilesData:!0}),o=[];let s=0;const a=async(t,e)=>{for(const n of t){const t=n.name||"Layer",r=void 0!==n.opacity&&n.opacity<1?Math.round(100*n.opacity)/100:void 0;if(n.children){const i="psd_"+ ++s;o.push({kind:"folder",id:i,name:t,parent:e,hidden:n.hidden||void 0,opacity:r}),await a(n.children,i);continue}const l={left:n.left??0,top:n.top??0,width:(n.right??0)-(n.left??0),height:(n.bottom??0)-(n.top??0)};if(!(l.width<=0||l.height<=0)){if(i&&n.text?.text?.trim()){const i=n.text.style??{},s=Math.abs(n.text.transform?.[3]??1)||1,a=n.text.paragraphStyle?.justification;o.push({kind:"text",name:t,parent:e,rect:l,text:n.text.text.replace(/\r/g,"\n").trim(),size:i.fontSize?Math.round(i.fontSize*s):void 0,color:us(i.fillColor),...gs(i.font?.name),...i.fauxBold?{weight:700}:{},align:"center"===a?"center":"right"===a?"right":void 0,hidden:n.hidden||void 0,opacity:r});continue}n.canvas&&o.push({kind:"picture",name:t,parent:e,rect:l,blob:await ms(n.canvas),ext:"png",hidden:n.hidden||void 0,opacity:r,blend:hs[n.blendMode??""]})}}};return await a(n.children??[]),{width:n.width,height:n.height,items:o}}const bs="http://www.w3.org/2000/svg";async function ys(t,e,i,n=2){const o=URL.createObjectURL(new Blob([t],{type:"image/svg+xml"}));try{const t=new Image;await new Promise((e,i)=>{t.onload=()=>e(),t.onerror=()=>i(new Error("Couldn't draw part of the SVG")),t.src=o});const s=Math.min(n,4096/Math.max(e,i,1)),a=document.createElement("canvas");return a.width=Math.max(1,Math.round(e*s)),a.height=Math.max(1,Math.round(i*s)),a.getContext("2d").drawImage(t,0,0,a.width,a.height),await ms(a)}finally{URL.revokeObjectURL(o)}}const vs={best:{id:"onnx-community/BiRefNet_lite-ONNX",dtype:"fp16",size:"115 MB",label:"Auto: anything",note:"Best for objects, devices, furniture, logos and people. Downloads 115 MB once."},people:{id:"Xenova/modnet",dtype:"fp32",size:"26 MB",label:"Auto: people and pets",note:"Fast portrait cut-out. Downloads 26 MB once."}};function _s(t,e,i,n){const[o,s,a]=n.colour??function(t,e,i){const n=new Map,o=(i,o)=>{const s=4*(o*e+i);if(t[s+3]<128)return;const a=t[s]>>4<<8|t[s+1]>>4<<4|t[s+2]>>4,r=n.get(a)??{n:0,r:0,g:0,b:0};r.n++,r.r+=t[s],r.g+=t[s+1],r.b+=t[s+2],n.set(a,r)};for(let t=0;t<e;t++)o(t,0),o(t,i-1);for(let t=0;t<i;t++)o(0,t),o(e-1,t);let s;for(const t of n.values())(!s||t.n>s.n)&&(s=t);return s?[Math.round(s.r/s.n),Math.round(s.g/s.n),Math.round(s.b/s.n)]:[255,255,255]}(t,e,i),r=Math.max(0,Math.min(100,n.tolerance))/100*441.7,l=(n.softness??8)/100*441.7,c=e*i,d=e=>{const i=4*e,n=t[i]-o,r=t[i+1]-s,l=t[i+2]-a;return Math.sqrt(n*n+r*r+l*l)};let h=0;const p=(e,i)=>{const n=(t=>t<=r?0:l>0&&t<r+l?(t-r)/l:1)(i);if(n>=1)return;const o=4*e+3,s=Math.round(t[o]*n);s!==t[o]&&(t[o]=s,h++)};if(!n.edgesOnly){for(let t=0;t<c;t++)p(t,d(t));return h}const u=new Uint8Array(c),g=[],m=e=>{u[e]||(u[e]=1,(d(e)<r+l||0===t[4*e+3])&&g.push(e))};for(let t=0;t<e;t++)m(t),m((i-1)*e+t);for(let t=0;t<i;t++)m(t*e),m(t*e+e-1);for(;g.length;){const i=g.pop(),n=d(i);if(p(i,n),n>r&&0!==t[4*i+3])continue;const o=i%e;o>0&&m(i-1),o<e-1&&m(i+1),i>=e&&m(i-e),i<c-e&&m(i+e)}return h}async function xs(t,e=4096){const i=URL.createObjectURL(t);try{const t=new Image;await new Promise((e,n)=>{t.onload=()=>e(),t.onerror=()=>n(new Error("This browser can't open that picture")),t.src=i});const n=t.naturalWidth||512,o=t.naturalHeight||512,s=Math.min(1,e/Math.max(n,o)),a=document.createElement("canvas");return a.width=Math.max(1,Math.round(n*s)),a.height=Math.max(1,Math.round(o*s)),a.getContext("2d").drawImage(t,0,0,a.width,a.height),a}finally{URL.revokeObjectURL(i)}}const ws=t=>new Promise((e,i)=>t.toBlob(t=>t?e(t):i(new Error("Couldn't save the picture")),"image/png"));const $s=new Map;async function ks(t,e,i){const n=vs[e];let o,s=$s.get(n.id);s||(s=(async()=>{i({text:"Loading the cut-out tool…"});const t=await async function(){const t=window.__layerCardBgLib??"https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";try{const e=await(import(t));return e.pipeline?e:e.default}catch{throw new Error("Couldn't load the cut-out tool from cdn.jsdelivr.net. Check the internet connection, or use Solid colour.")}}();t.env&&(t.env.allowLocalModels=!1);const e=await async function(){try{const t=navigator.gpu;return!!t&&!!await t.requestAdapter()}catch{return!1}}();return i({text:`Downloading the model (${n.size}, only the first time)…`,percent:0}),t.pipeline("background-removal",n.id,{dtype:n.dtype,device:e?"webgpu":"wasm",progress_callback:t=>{"progress_total"===t.status&&"number"==typeof t.progress&&i({text:`Downloading the model (${n.size}, only the first time)…`,percent:Math.round(t.progress)})}})})(),$s.set(n.id,s),s.catch(()=>$s.delete(n.id)));try{o=await s}catch(t){const e=t.message??"";throw new Error(/cut-out tool/.test(e)?e:`Couldn't load the model from huggingface.co (${e||"network error"}).`)}i({text:"Cutting out… (this can take a few seconds, longer on a slow device)"});const a=await xs(t,2048),r=URL.createObjectURL(await ws(a));try{const t=await o(r),e=Array.isArray(t)?t[0]:t;return await e.toBlob("image/png")}finally{URL.revokeObjectURL(r)}}const Ss=["light","switch","fan","cover","climate","media_player","lock","scene","script","sensor","binary_sensor","weather","vacuum","camera","input_boolean","input_number","number","select","input_select","person","alarm_control_panel"];const Ms=new Set(["name","x","y","width","height","rotation","opacity","background","background_gradient","color","radius","shadow","backdrop_blur","blend_mode","text","shape","control","card","entity","tap_action","animation","text_shadow"]),Cs=["text","shape","control","card"];const Es=(t,e,i,n)=>{const o="number"==typeof t?t:parseFloat(String(t??""));return Number.isFinite(o)?Math.round(10*Math.min(i,Math.max(e,o)))/10:n};function Ls(t,e){const i=function(t){if(t&&"object"==typeof t)return t;const e=String(t??""),i=/```(?:json)?\s*([\s\S]*?)```/.exec(e),n=i?i[1]:e,o=n.indexOf("{"),s=n.lastIndexOf("}");if(o<0||s<=o)throw new Error("The AI didn't answer with a design. Try again or describe it differently.");try{return JSON.parse(n.slice(o,s+1))}catch{throw new Error("The AI's answer wasn't valid JSON. Try again.")}}(t),n=[],o=t=>!("string"!=typeof t||e&&!e.states[t]),s=[],a=Array.isArray(i.layers)?i.layers:[];for(const t of a){if(!t||"object"!=typeof t)continue;const e=t,i=Cs.find(t=>e[t]&&"object"==typeof e[t]);if(!i)continue;const a={};for(const[t,i]of Object.entries(e))Ms.has(t)&&(a[t]=i);for(const t of Cs)t!==i&&delete a[t];const r=Es(e.x,-20,100,0),l=Es(e.y,-20,100,0);a.x=r,a.y=l,a.width=Es(e.width,.5,140,20),a.height=Es(e.height,.5,140,10),void 0!==a.opacity&&(a.opacity=Es(a.opacity,0,1,1)),void 0!==a.rotation&&(a.rotation=Es(a.rotation,-360,360,0)),"string"!=typeof a.name&&(a.name="text"===i?"Text":"shape"===i?"Panel":"control"===i?"Control":"Card");const c="control"===i?a.control.entity:"card"===i?a.card.entity:void 0;if("control"===i||"card"===i){if("card"===i&&"string"!=typeof a.card.type)continue;if("control"===i&&"string"!=typeof a.control.type)continue;if(void 0!==c&&!o(c)){n.push(`Left out "${a.name}": ${String(c)} isn't in this home.`);continue}if("control"===i&&void 0===c)continue}if("text"===i){const t=a.text;if("string"!=typeof t.content)continue;t.content=t.content.replace(/\{\{\s*([a-z_]+\.\w+)[^}]*\}\}/g,(t,e)=>o(e)||o(e.split(".").slice(0,2).join("."))?t:(n.push(`Removed a value from ${e} in "${a.name}" (not in this home).`),""))}void 0===a.entity||o(a.entity)||delete a.entity;const d=a.tap_action;d&&("object"!=typeof d||void 0!==d.entity&&!o(d.entity))&&delete a.tap_action,s.push(a)}if(!s.length)throw new Error("The AI's design had no layers Layer Card can use. Try describing it in more detail.");const r="string"==typeof i.background&&i.background.length<300?i.background:void 0;return{name:"string"==typeof i.name?i.name.slice(0,60):"AI design",config:{...r?{background:r}:{},layers:s},notes:n}}const As=new Set(["x","y"]),Ts=new Set(["x","y","width","height"]);function Ns(t){return t?t.name||(t.text?"Text":t.picture?"Picture":t.shape?"Shape":t.control?"Control":t.folder?"Folder":t.card?.type?.replace(/^custom:/,"")||"Layer"):"layer"}const zs={opacity:"opacity",effects:"effects",text:"text",picture:"picture",shape:"shape",rotation:"rotation",hidden:"visibility",locked:"lock",overrides:"states",visibility:"conditions",background:"background",background_gradient:"background",blend_mode:"blend mode",control:"control",card:"card settings",animation:"animation",transition:"transition",mask:"mask",radius:"corners",name:"name",parent:"folder",clip_to_below:"clipping",tap_action:"tap action"};const Ps=/^lc-asset:([\w-]+)$/,Os=/^(\/(api\/image\/serve|local|media\/local)\/|media-source:\/\/media_source\/)/,Rs=["light","switch","sensor","binary_sensor","media_player","cover","climate","camera","fan","weather","input_boolean","input_number","input_select","input_text","input_datetime","number","select","lock","person","sun","scene","script","automation","vacuum","alarm_control_panel","water_heater","button","device_tracker","zone","calendar","update","image","remote","humidifier","event","todo","valve","lawn_mower","siren","timer","counter"],js=new RegExp(`(?<![\\w./:-])((?:${Rs.join("|")})\\.[a-z0-9_]+)(?![\\w(])`,"g");function Bs(t,e,i){if("string"==typeof t)return e(t);if(Array.isArray(t))return t.map(t=>Bs(t,e,i));if(t&&"object"==typeof t){const n={};for(const[o,s]of Object.entries(t))n[o]=i?.has(o)?s:Bs(s,e,i);return n}return t}const Fs=new Set(["perform_action","service"]);function Ds(t){const e=new Set;return Bs(t,t=>{for(const i of t.matchAll(js))e.add(i[1]);return t},Fs),[...e]}function Is(t,e){const i=Object.entries(e).filter(([t,e])=>e&&t!==e);if(!i.length)return t;const n=new RegExp(`(?<![\\w./:-])(${i.map(([t])=>t.replace(/\./g,"\\.")).join("|")})(?![\\w(])`,"g"),o=Object.fromEntries(i);return Bs(t,t=>t.replace(n,t=>o[t]??t),Fs)}function qs(t,e){const i={};for(const n of t){if(!n.id||!e.has(n.id))continue;let t=2;for(;e.has(`${n.id}-${t}`);)t++;i[n.id]=`${n.id}-${t}`,e.add(i[n.id])}return t.map(t=>({...t,...t.id&&i[t.id]?{id:i[t.id]}:{},...t.parent&&i[t.parent]?{parent:i[t.parent]}:{}}))}const Hs=t=>t.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>1&&!Rs.includes(t));function Ws(t,e,i,n=!1){const o={},s=e?.states??{},a=new Set,r=new Set(i?Hs(String(e?.areas?.[i]?.name??i)):[]);for(const l of t){if(s[l.id]&&!i){o[l.id]=l.id,a.add(l.id);continue}const t=new Set([...Hs(l.id),...Hs(l.label??"")]);let c="",d=-1/0;for(const[o,h]of Object.entries(s)){if(!o.startsWith(`${l.domain}.`))continue;const s=h.attributes?.device_class;let p=0;l.device_class&&(p+=s===l.device_class?5:-5);for(const e of[...Hs(o),...Hs(String(h.attributes?.friendly_name??""))])t.has(e)&&!r.has(e)&&(p+=2);if(i&&(p+=Us(o,e)===i?12:-12),n&&o===l.id&&(p-=20),a.has(o)){if(l.optional)continue;p-=4}"unavailable"===h.state&&(p-=1),p>d&&(d=p,c=o)}o[l.id]=c,c&&a.add(c)}return o}function Us(t,e){const i=e,n=i?.entities?.[t];if(n)return n.area_id??(n.device_id?i?.devices?.[n.device_id]?.area_id??void 0:void 0)??void 0}function Js(t,e,i){const n=t.slots.filter(t=>t.optional&&!e[t.id]).map(t=>t.id);n.length&&(t={...t,config:{...t.config,layers:t.config.layers.filter(t=>!Ds(t).some(t=>n.includes(t)))}});const o=function(t,e){return Bs(t,t=>{const i=Ps.exec(t);return i?e[i[1]]??"":t})}(t.config,{...Object.fromEntries(Object.entries(t.assets??{}).map(([t,e])=>[t,e.url??e.data??""])),...i}),s=Is(o,e);return{...s,type:"custom:layer-card",layers:s.layers??[]}}function Ys(t){const e=t;return!!e&&"object"==typeof e&&1===e.layer_card_design&&!!e.config&&Array.isArray(e.config.layers)}function Vs(t,e){let i;try{i=JSON.parse(t)}catch{throw new Error("That file isn't a Layer Card design (not JSON)")}if(Ys(i))return{...i,slots:i.slots??[],assets:i.assets??{}};const n=i;if(n&&Array.isArray(n.layers))return{layer_card_design:1,name:"Imported card",config:n,slots:Gs(n,e),assets:{}};throw new Error("That file isn't a Layer Card design")}function Gs(t,e){return Ds(t).map(t=>{const i=e?.states?.[t];return{id:t,domain:t.split(".")[0],...i?.attributes?.friendly_name?{label:String(i.attributes.friendly_name)}:{},...i?.attributes?.device_class?{device_class:String(i.attributes.device_class)}:{}}})}function Xs(t){return new Promise((e,i)=>{const n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>i(n.error),n.readAsDataURL(t)})}async function Ks(t,e){let i=t;if(t.startsWith("media-source://")){if(!e.callWS)throw new Error("no connection");i=(await e.callWS({type:"media_source/resolve_media",media_content_id:t})).url}const n=e.fetchWithAuth&&i.startsWith("/api/")?await e.fetchWithAuth(i):await fetch(i);if(!n.ok)throw new Error(`${n.status}`);return n.blob()}function Zs(t,e){const i=/^data:([^;,]*)(;base64)?,(.*)$/s.exec(t.data??"");if(!i)return;const n=i[2]?atob(i[3]):decodeURIComponent(i[3]),o=new Uint8Array(n.length);for(let t=0;t<n.length;t++)o[t]=n.charCodeAt(t);const s=i[1]||t.type||"application/octet-stream";return new File([o],t.name||`${e}.${s.split("/")[1]??"bin"}`,{type:s})}const Qs=["https://raw.githubusercontent.com/wayj84/layer-card/main/templates/","https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/index.json".replace(/index\.json$/,"")],ta=(t="rgba(255,255,255,0.16)")=>({shape:{type:"rectangle",fill:t,radius:999},effects:[{type:"backdrop_blur",amount:10}]}),ea=(t,e=14,i=500,n="center")=>({text:{content:t,size:e,weight:i,align:n,valign:"middle",color:"#ffffff",font:"Inter"},interactive:!1}),ia=[{layer_card_design:1,id:"room",name:"Room photo with status pills",description:"Your room photo, a light-on photo that fades in with the light, and tappable status pills.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:160,colors:["#3a3f4b","#16181d"]},layers:[{name:"Room photo",picture:{url:"lc-asset:room",fit:"cover"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Light on",picture:{url:"lc-asset:room_on",fit:"cover",fade_with:"light.room"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Shade",shape:{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#00000000","#000000b0"]}},x:0,y:45,width:100,height:55,interactive:!1},{name:"Room name",...ea("Living room",26,700,"left"),x:5,y:62,width:60,height:14},{name:"Light pill",...ta(),x:5,y:80,width:27,height:12,tap_action:{action:"toggle",entity:"light.room"}},{name:"Light pill on",shape:{type:"rectangle",fill:"#ffc107d9",radius:999},x:5,y:80,width:27,height:12,interactive:!1,transition:300,visibility:[{condition:"state",entity:"light.room",state:"on"}]},{name:"Light text",...ea("💡 {{ light.room }}",14,600),x:5,y:80,width:27,height:12},{name:"Temp pill",...ta(),x:35,y:80,width:27,height:12,tap_action:{action:"more-info",entity:"sensor.room_temperature"}},{name:"Temp text",...ea("🌡 {{ sensor.room_temperature | round(1) | unit }}",14,600),x:35,y:80,width:27,height:12},{name:"Humidity pill",...ta(),x:65,y:80,width:30,height:12,tap_action:{action:"more-info",entity:"sensor.room_humidity"}},{name:"Humidity text",...ea("💧 {{ sensor.room_humidity | round(0) | unit }}",14,600),x:65,y:80,width:30,height:12}]},slots:[{id:"light.room",domain:"light",label:"Room light"},{id:"sensor.room_temperature",domain:"sensor",label:"Room temperature",device_class:"temperature"},{id:"sensor.room_humidity",domain:"sensor",label:"Room humidity",device_class:"humidity"}],assets:{room:{prompt:"Photo of the room (light off)"},room_on:{prompt:"Same photo with the light on (optional)"}}},{layer_card_design:1,id:"music",name:"Music player",description:"Blurred album art behind the cover, title, artist, controls and a volume slider.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:180,colors:["#222","#111"]},layers:[{name:"Blurred art",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:-10,y:-20,width:120,height:140,interactive:!1,effects:[{type:"blur",amount:28},{type:"brightness",amount:60}]},{name:"Cover",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:4,y:10,width:33,height:66,radius:14,effects:[{type:"drop_shadow",color:"rgba(0,0,0,0.6)",x:0,y:8,blur:24,opacity:1}],tap_action:{action:"more-info",entity:"media_player.music"}},{name:"Title",...ea("{{ media_player.music.media_title | default('Nothing playing') }}",22,700,"left"),x:41,y:10,width:56,height:16},{name:"Artist",...ea("{{ media_player.music.media_artist }}",15,400,"left"),x:41,y:27,width:56,height:12,opacity:.8},{name:"Previous",...ea("⏮",26),interactive:!0,x:41,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_previous_track",target:{entity_id:"media_player.music"}}},{name:"Play / pause",...ea("⏯",34),interactive:!0,x:56,y:42,width:16,height:24,tap_action:{action:"perform-action",perform_action:"media_player.media_play_pause",target:{entity_id:"media_player.music"}}},{name:"Next",...ea("⏭",26),interactive:!0,x:73,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_next_track",target:{entity_id:"media_player.music"}}},{name:"Volume",control:{type:"slider",entity:"media_player.music",color:"#ffffff",track:"rgba(255,255,255,0.25)",thickness:6},x:41,y:72,width:54,height:"12%"}]},slots:[{id:"media_player.music",domain:"media_player",label:"Music player"}],assets:{}},{layer_card_design:1,id:"weather",name:"Weather",description:"Big temperature, the condition with a floating icon, humidity and wind.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:160,colors:["#4a90e2","#1c3d6e"]},layers:[{name:"Sun",...ea("☀️",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:5},visibility:[{condition:"state",entity:"weather.home",state:["sunny","clear-night","exceptional"]}]},{name:"Cloud",...ea("⛅",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:6},visibility:[{condition:"state",entity:"weather.home",state:["cloudy","partlycloudy","fog","windy","windy-variant"]}]},{name:"Rain",...ea("🌧",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:4},visibility:[{condition:"state",entity:"weather.home",state:["rainy","pouring","lightning","lightning-rainy","hail","snowy","snowy-rainy"]}]},{name:"Temperature",...ea("{{ weather.home.temperature | round(0) }}°",72,700,"left"),x:6,y:8,width:55,height:45},{name:"Condition",...ea("{{ weather.home | title }}",20,500,"left"),x:6,y:54,width:60,height:14},{name:"Humidity",...ea("💧 {{ weather.home.humidity }}%",15,500,"left"),x:6,y:76,width:30,height:12,opacity:.85},{name:"Wind",...ea("💨 {{ weather.home.wind_speed | round(0) }} {{ weather.home.wind_speed_unit }}",15,500,"left"),x:38,y:76,width:40,height:12,opacity:.85},{name:"Tap area",shape:{type:"rectangle",fill:"transparent"},x:0,y:0,width:100,height:100,tap_action:{action:"more-info",entity:"weather.home"}}]},slots:[{id:"weather.home",domain:"weather",label:"Weather"}],assets:{}},{layer_card_design:1,id:"blinds",name:"Blinds panel",description:"Three blinds with vertical sliders you drag to set the position.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:180,colors:["#2b2f36","#1a1c20"]},layers:[{name:"Title",...ea("Blinds",22,700,"left"),x:6,y:4,width:60,height:12},...[1,2,3].flatMap(t=>{const e=8+30*(t-1),i=`cover.blind_${t}`;return[{name:`Blind ${t} panel`,...ta("rgba(255,255,255,0.07)"),shape:{type:"rectangle",fill:"rgba(255,255,255,0.07)",radius:18},x:e-3,y:19,width:26,height:76,tap_action:{action:"more-info",entity:i}},{name:`Blind ${t}`,control:{type:"slider",entity:i,vertical:!0,color:"#90caf9",thickness:40,label:!0},x:e+4,y:23,width:12,height:52},{name:`Blind ${t} name`,...ea(`{{ ${i}.friendly_name }}`,12,500),x:e-3,y:78,width:26,height:8},{name:`Blind ${t} state`,...ea(`{{ ${i}.current_position | default('–') }}%`,12,400),x:e-3,y:86,width:26,height:7,opacity:.7}]})]},slots:[1,2,3].map(t=>({id:`cover.blind_${t}`,domain:"cover",label:`Blind ${t}`,optional:t>1})),assets:{}},{layer_card_design:1,id:"security",name:"Cameras and security",description:"Two live cameras, the front door lock and the alarm, with a ring when motion is seen.",config:{design:{preset:"custom",width:480,height:320},background_gradient:{type:"linear",angle:180,colors:["#1b1e22","#0d0f11"]},layers:[{name:"Front camera",video:{source:"camera",entity:"camera.front",fit:"cover"},x:2,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.front"}},{name:"Back camera",video:{source:"camera",entity:"camera.back",fit:"cover"},x:51,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.back"}},{name:"Motion ring",shape:{type:"rectangle",fill:"transparent",stroke:"#ff5252",stroke_width:4,radius:12},x:2,y:3,width:47,height:62,interactive:!1,animation:{type:"pulse",duration:1,when:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},visibility:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},{name:"Front label",...ea("Front",13,600,"left"),x:4,y:5,width:20,height:9},{name:"Back label",...ea("Back",13,600,"left"),x:53,y:5,width:20,height:9},{name:"Lock pill",...ta(),x:2,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"lock.front_door"},overrides:[{conditions:[{condition:"state",entity:"lock.front_door",state:"unlocked"}],set:{background:"#ff525240"}}]},{name:"Lock text",...ea("🔒 Front door: {{ lock.front_door }}",15,600),x:2,y:71,width:47,height:24},{name:"Alarm pill",...ta(),x:51,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"alarm_control_panel.home"}},{name:"Alarm text",...ea("🛡 Alarm: {{ alarm_control_panel.home }}",15,600),x:51,y:71,width:47,height:24}]},slots:[{id:"camera.front",domain:"camera",label:"Front camera"},{id:"camera.back",domain:"camera",label:"Back camera",optional:!0},{id:"binary_sensor.front_motion",domain:"binary_sensor",label:"Front motion",device_class:"motion",optional:!0},{id:"lock.front_door",domain:"lock",label:"Front door lock",optional:!0},{id:"alarm_control_panel.home",domain:"alarm_control_panel",label:"Alarm",optional:!0}],assets:{}}];let na;const oa=(t,e,i)=>t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0})),sa=t=>t.stopPropagation(),aa=[{id:"phone",label:"Phone",icon:"📱",presets:[{id:"iphone",label:"iPhone",w:393,h:852,rotate:!0},{id:"iphone_max",label:"iPhone Pro Max / Plus",w:430,h:932,rotate:!0},{id:"iphone_se",label:"iPhone SE / mini",w:375,h:667,rotate:!0},{id:"android",label:"Android phone",w:412,h:915,rotate:!0},{id:"pixel_fold",label:"Foldable, open",w:840,h:900,rotate:!0}]},{id:"tablet",label:"Tablet",icon:"📟",presets:[{id:"ipad_11",label:'iPad 11" / Air',w:1180,h:820,rotate:!0},{id:"ipad_102",label:'iPad 10.2"',w:1080,h:810,rotate:!0},{id:"ipad_97",label:'iPad 9.7" (older)',w:1024,h:768,rotate:!0},{id:"ipad_pro_13",label:'iPad Pro 13"',w:1366,h:1024,rotate:!0},{id:"ipad_mini",label:"iPad mini",w:1133,h:744,rotate:!0},{id:"android_tab",label:"Android / Fire HD 10",w:1280,h:800,rotate:!0}]},{id:"wall",label:"Wall panel & TV",icon:"🖼",presets:[{id:"panel_7",label:'7" wall panel',w:1024,h:600,rotate:!0},{id:"panel_10",label:'10" wall panel',w:1280,h:800,rotate:!0},{id:"hd_16_9",label:"TV / monitor 16:9",w:1920,h:1080},{id:"4_3",label:"4:3 screen",w:1024,h:768,rotate:!0},{id:"ultrawide",label:"Ultrawide 21:9",w:2560,h:1080}]},{id:"desktop",label:"Computer",icon:"💻",presets:[{id:"laptop",label:"Laptop",w:1440,h:900},{id:"laptop_s",label:"Small laptop",w:1280,h:800},{id:"desktop_hd",label:"Desktop 1080p",w:1920,h:1080},{id:"macbook",label:"MacBook Air",w:1470,h:956}]},{id:"card",label:"Dashboard card",icon:"▦",presets:[{id:"square",label:"Square",w:400,h:400},{id:"tile",label:"Tile",w:400,h:200},{id:"wide",label:"Wide card",w:800,h:400},{id:"banner",label:"Banner",w:1200,h:300},{id:"tall",label:"Tall card",w:400,h:800},{id:"column",label:"Sidebar column",w:360,h:1200}]}],ra=[["","Theme","var(--card-background-color, #fff)"],["transparent","Transparent","repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px"],["#111111","Dark","#111"],["#ffffff","White","#fff"]],la=[["g:night","Night",["#0f2027","#203a43","#2c5364"]],["g:dusk","Dusk",["#41295a","#2f0743"]],["g:ocean","Ocean",["#1e3c72","#2a5298"]],["g:warm","Warm",["#3a1c1c","#8e3e1e"]],["g:mint","Mint",["#d4fc79","#96e6a1"]]],ca=t=>{const e={...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];return e};class da extends ct{constructor(){super(...arguments),this.workspace=!1,this._selected=-1,this._multi=[],this._note="",this._addMenu=!1,this._panel="settings",this._sub="layer",this._yamlText="",this._yamlBusy="",this._swapEnts={map:{},area:""},this._myDesigns=[],this._renaming=-1,this._viewSec="size",this._popTop="",this._pops=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-pops")??"{}")}catch{return{}}})(),this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._measured=0,this._fxMenu=!1,this._registered=!1,this._ai={text:"",area:"",entity:"",mode:"replace"},this._new={cat:"tablet",preset:"ipad_11",orientation:"landscape",width:1180,height:820,fit:"width",movement:"static",pages:2,across:2,snap:!0,dots:!0,background:"",color:"#1e2a38",grid:0,start:"blank"},this._templates=ia,this._thumbs=new Map,this._picUrls=new Map,this._galleryOffered=!1,this._addTab="card",this._areaQuery="",this._picked=[],this._open=new Set,this._previews=new Map,this._idCache={n:-1,ids:[]},this._live=!1,this._lastRender=0,this._undo=[],this._redo=[],this._undoLabels=[],this._redoLabels=[],this._onBusConfig=t=>{const e=t.detail;this._config=e,this._savedJson=JSON.stringify(e),this._publish(),oa(this,"config-changed",{config:e})},this._onBusState=()=>{const t=Te().configJson;if(t&&t!==JSON.stringify(this._config))try{this.setConfig(JSON.parse(t))}catch{}this._watchCrop()},this._lastMode="move",this._cropAt=-1,this._onBusUndo=()=>this.undo(),this._onBusPages=t=>{if(!this.workspace)return;const e=this._config;if(!e?.design)return;const i=Te().layout||void 0,n=kn(e,i)?.pages??1,o=Math.max(1,n+Number(t.detail||0));if(o===n)return;const s=t=>{const{pages:e,...i}=t;return o>1?{...i,pages:o}:i},a=(e.layouts??[]).filter(t=>t.id!==i).map(t=>t.id),r=this._layers.map(t=>{if(t.folder||t.share)return t;if(i){const e=bn(t,i);return{...t,...fn(t,{y:Cn(e.y,n,o),height:Cn(e.height,n,o)},i)}}const e={...t.layouts??{}};for(const i of a){const n={...e[i]??{}};void 0===n.y&&void 0!==t.y&&(n.y=t.y),void 0===n.height&&void 0!==t.height&&(n.height=t.height),Object.keys(n).length&&(e[i]=n)}return ca({...t,y:Cn(t.y,n,o),height:Cn(t.height,n,o),layouts:Object.keys(e).length?e:void 0})});if(i){const t=(e.layouts??[]).map(t=>t.id===i?{...t,design:s(t.design&&t.design.width>0?t.design:e.design)}:t);this._patchCard({layouts:t})}else this._patchCard({design:s(e.design)});this._setLayers(r)},this._onBusRedo=()=>this.redo(),this._onKey=t=>{if("Escape"===t.key&&(this._modal||this._menu))return t.preventDefault(),t.stopPropagation(),this._menu=void 0,void this._openModal(void 0);if(this._modal)return;if(!("Delete"!==t.key&&"Backspace"!==t.key||t.ctrlKey||t.metaKey||t.altKey)){const e=t.composedPath()[0];if(e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.closest?.(".cm-editor")))return;if(this._selected<0&&!this._multi.length)return;return t.preventDefault(),t.stopPropagation(),void this._delete(this._selected)}if(!t.ctrlKey&&!t.metaKey||t.altKey)return;const e=t.key.toLowerCase();if(["g","[","]","{","}"].includes(e)||"BracketLeft"===t.code||"BracketRight"===t.code){const i=t.composedPath()[0];if(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor")))return;if(this._selected<0&&!this._multi.length)return;if(t.preventDefault(),t.stopPropagation(),"g"===e)return t.shiftKey?this._unwrap():this._folderSelection();const n="BracketRight"===t.code||"]"===e||"}"===e;return this._restack(n,t.shiftKey)}if(!["z","y","c","v","d","a"].includes(e))return;const i=t.composedPath()[0];if(!(i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor"))||("c"===e||"v"===e)&&""!==(window.getSelection()?.toString()??""))){if(t.stopPropagation(),"v"===e)return window.clearTimeout(this._pasteTimer),void(this._pasteTimer=window.setTimeout(()=>{this._pasteTimer=void 0,this._pasteLayers()},120));t.preventDefault(),"c"===e?this._copyLayers():"d"===e?this._duplicateSelection():"a"===e?this._selectAll():"y"===e||t.shiftKey?this.redo():this.undo()}},this._onBusContext=t=>{const e=t.detail;e.index>=0&&e.index!==this._selected&&!this._multi.includes(e.index)&&(this._selected=e.index),this._menu=e},this._onBusShare=t=>{const e=t.detail;this._select(e),this._openModal({kind:"share",index:e})},this._onModeReset=t=>{const e=t.detail,i=this._selected;if(!(i<0))if("transform"===e)this._patchLayer(i,{skew_x:void 0,skew_y:void 0,warp:void 0});else if("crop"===e)this._patchLayer(i,{crop:void 0});else if("anchor"===e){const t=this._layers[i];t&&this._setOrigin(i,this._view(t,i),50,50)}},this._onModeCancel=t=>{if(!this.workspace||"anchor"!==t.detail)return;const e=this._anchorStart;this._anchorStart=void 0,e&&this._layers[e.i]&&this._patchLayer(e.i,{origin:e.origin,x:e.x,y:e.y})},this._onSetLayer=t=>{if(!this.workspace||this._selected<0)return;const e=t.detail;this._patchLayer(this._selected,e.patch,!1!==e.commit)},this._onBusPatch=t=>{const e=t.detail;if(this._config&&-1===e.index)return this._live=!e.commit,void this._commit(ca({...this._config,...e.patch}),e.commit);if(!this._config||!this._layers[e.index])return;this._live=!e.commit;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._layers[t.index]);if(e.commit&&e.dup&&!Te().layout&&!Te().scene&&!Te().ruleEdit){const t=[...this._layers];for(const e of i)t[e.index]=ca({...t[e.index],...e.patch});const{layers:n,picked:o}=this._copiesOf(t,e.dup.select);for(const t of e.dup.back)n[t.index]&&(n[t.index]=ca({...n[t.index],...t.patch}));return this._setLayers(n),this._setMulti(o.length>1?o:[]),this._select(o[o.length-1]),void(this._note=`Copied ${e.dup.select.length} layer${e.dup.select.length>1?"s":""}`)}if(i.length){const t=[...this._layers];for(const e of i)t[e.index]=ca({...t[e.index],...e.patch});this._setLayers(t,e.commit)}else e.commit&&this._fireChanged(this._config)},this._onBusSelect=t=>{const e=t.detail;e!==this._selected&&(this._selected=e,"picker"===this._panel&&(this._panel="settings"))},this._onPaste=t=>{if(void 0===this._pasteTimer)return;window.clearTimeout(this._pasteTimer),this._pasteTimer=void 0;const e=an(t.clipboardData);t.preventDefault(),e.length?this.importDropped(e):this._pasteLayers()},this._onBusMulti=t=>{this._multi=t.detail??[]},this._gap=16,this._onBusMeasured=()=>{this._measured++},this._devicePick=new Map,this._fanOut=!1,this._fanCap={handleEvent:()=>this._markFanOut(),capture:!0},this._markFanOut=()=>{this._fanOut=!0,window.clearTimeout(this._fanTimer),this._fanTimer=window.setTimeout(()=>this._fanOut=!1,0)},this._onMenu=t=>{const e=t.detail,i=Te();switch(e){case"crop-trim":return void this._cropToContent(this._selected);case"gallery":return this._openGallery();case"ai":return this._openModal({kind:"ai",index:-1});case"new":return this._openModal({kind:"new",index:-1});case"import-layers":return this._pickLayeredFile();case"import-design":return this._pickDesignFile();case"import-yaml":return this._yamlText="",this._openModal({kind:"yaml",index:-1});case"import-picture":return this._importPicture();case"export":return this._openModal({kind:"export",index:-1});case"save-design":return this._openModal({kind:"save-design",index:-1});case"copy-yaml":{const t=`type: custom:layer-card\n${Vo(Object.fromEntries(Object.entries(this._config??{}).filter(([t])=>"type"!==t)))}\n`;return void navigator.clipboard?.writeText(t).then(()=>this._note="Card YAML copied",()=>this._note="The browser blocked the clipboard")}case"copy":return this._copyLayers();case"paste":return void this._pasteFromMenu();case"duplicate":return this._duplicateSelection();case"delete":return this._selected>=0||this._multi.length?this._delete(this._selected):void 0;case"select-all":return this._selectAll();case"repeat":return this._openRepeat();case"swap":return this._openSwap();case"missing":return this._setMulti([]),this._select(-1),this._openSwap();case"group":return this._folderSelection();case"ungroup":return this._unwrap();case"copy-style":return this._copyStyle();case"paste-style":return this._pasteStyle();case"history":return this._openModal({kind:"history",index:-1});case"deselect":return this._setMulti([]),this._select(-1);case"view-page":return this._openView("size");case"scenes":return this._openView("scenes");case"close-popups":return this._addMenu=!1,void(this._menu=void 0);case"forward":return this._selected>=0&&this._selected<this._layers.length-1?this._move(this._selected,this._selected+1):void 0;case"backward":return this._selected>0?this._move(this._selected,this._selected-1):void 0;case"add":return this._addAt={top:Math.max(60,.3*window.innerHeight),right:8},void(this._addMenu=!0);case"grid":return this._setView({grid:i.grid?0:Uo().grid||10});case"rulers":return this._setView({rulers:!i.rulers});case"config":return this._openView("editing");case"config-look":return this._openView("look");case"config-styles":return this._openView("styles");case"tips":return this._openModal({kind:"tips",index:-1});case"perf":return this._openModal({kind:"perf",index:-1})}},this._repeat={ents:[],dir:"x",gap:16,cols:3},this._addFind="",this._onEditText=t=>{this.workspace&&(this._inline=t.detail,Te().modal=!0,window.addEventListener("keydown",this._inlineKey,!0),this.updateComplete.then(()=>{const t=this.renderRoot.querySelector(".inline-text layer-card-rte");t?.shadowRoot?.querySelector("[contenteditable]")?.focus()}))},this._inlineKey=t=>{if("Escape"!==t.key)return;t.preventDefault(),t.stopPropagation();const e=this.renderRoot.querySelector(".inline-text layer-card-rte");if(e?.popupOpen)return e.closePopup?.();this._closeInline()},this._recent=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-recent")??"[]")}catch{return[]}})(),this._layerFind="",this._layersH=Number(localStorage.getItem("layer-card-layers-h"))||260,this._dragSplit=t=>{t.preventDefault();const e=t.currentTarget;e.setPointerCapture(t.pointerId);const i=t.clientY,n=this._layersH,o=t=>{this._layersH=Math.max(120,Math.min(window.innerHeight-260,n+t.clientY-i)),this.requestUpdate()},s=()=>{e.removeEventListener("pointermove",o),e.removeEventListener("pointerup",s);try{localStorage.setItem("layer-card-layers-h",String(this._layersH))}catch{}};e.addEventListener("pointermove",o),e.addEventListener("pointerup",s)},this._uploading="",this._missChecked=-1}set hass(t){const e=!this._hass;this._hass=t,e&&t&&async function(t){if(Ho||!t)return Uo();Ho=!0;const e=t.connection;try{const t=await(e?.sendMessagePromise?.({type:"frontend/get_user_data",key:Do}));if(t?.value&&"object"==typeof t.value){qo={...Uo(),...t.value};try{localStorage.setItem(Io,JSON.stringify(qo))}catch{}Wo.forEach(t=>t())}}catch{}return Uo()}(t).then(()=>this.requestUpdate()),!e&&this.workspace?this._hassTimer||(this._hassTimer=window.setTimeout(()=>{this._hassTimer=void 0,this.requestUpdate("hass")},1e3)):this.requestUpdate("hass")}_entityIds(){const t=this._hass?.states??{},e=Object.keys(t).length;return e!==this._idCache.n&&(this._idCache={n:e,ids:Object.keys(t).sort()}),this._idCache.ids}_entityList(){return this._entityIds(),this._idCache.list||(this._idCache.list=H`<datalist id="lc-entities">${this._idCache.ids.map(t=>H`<option value=${t}></option>`)}</datalist>`),this._idCache.list}get hass(){return this._hass}setConfig(t){this._config={...t,layers:[...t.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(t)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1);const e=JSON.stringify(this._config);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._publish()}shouldUpdate(){const t=performance.now();return this._live&&t-this._lastRender<150?(this._trail||(this._trail=window.setTimeout(()=>{this._trail=void 0,this.requestUpdate()},160)),!1):(this._lastRender=t,!0)}_draftKey(){const t=Te().origJson??this._origJson??"";let e=5381;for(let i=0;i<t.length;i++)e=(33*e^t.charCodeAt(i))>>>0;return`${e.toString(36)}-${t.length}`}_drafts(){try{return JSON.parse(localStorage.getItem(da.DRAFTS)??"{}")??{}}catch{return{}}}_saveDraft(t){if(!this.workspace)return;const e=this._drafts();e[this._draftKey()]={json:t,t:Date.now()};const i=Object.entries(e).filter(([,t])=>Date.now()-t.t<6048e5).sort((t,e)=>e[1].t-t[1].t).slice(0,5);try{localStorage.setItem(da.DRAFTS,JSON.stringify(Object.fromEntries(i)))}catch{}}_forgetDraft(){const t=this._drafts();delete t[this._draftKey()];try{localStorage.setItem(da.DRAFTS,JSON.stringify(t))}catch{}}_checkDraft(){if(void 0!==this._draftOffer||!this.workspace||!this._config)return;const t=this._drafts()[this._draftKey()],e=JSON.stringify(this._config);this._draftOffer=t&&t.json!==e&&t.json!==(Te().origJson??"")&&Date.now()-t.t<6048e5?t:null}_renderDraftOffer(){const t=this._draftOffer;if(!t)return J;let e=0;try{e=JSON.parse(t.json).layers?.length??0}catch{return J}const i=new Date(t.t),n=i.toDateString()===(new Date).toDateString()?i.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):i.toLocaleString([],{weekday:"short",hour:"numeric",minute:"2-digit"});return H`<div class="draft-offer">
      <div><b>Unsaved changes found</b> from ${n} (${e} layer${1===e?"":"s"}). The editor closed before they were saved.</div>
      <div class="row">
        <button class="primary-btn" @click=${()=>{this._draftOffer=null,this._commit(JSON.parse(t.json)),this._note="Restored your unsaved changes. Undo puts it back"}}>Restore</button>
        <button @click=${()=>{this._draftOffer=null,this._forgetDraft(),this.requestUpdate()}}>Discard</button>
      </div>
    </div>`}_pushUndo(t,e="Change"){this._undo.push(t),this._undoLabels.push(e),this._undo.length>100&&(this._undo.shift(),this._undoLabels.shift()),this._redo=[],this._redoLabels=[]}_fireChanged(t){const e=JSON.stringify(t);if(void 0!==this._savedJson&&e!==this._savedJson){let e="Change";try{e=function(t,e){const i=t.layers??[],n=e.layers??[];if(n.length>i.length){const t=n.length-i.length,e=(t,e)=>t.id&&t.id===e.id||!t.id&&!e.id&&t.name===e.name,o=n.filter(t=>!i.some(i=>e(i,t)));return 1===t?`Add ${Ns(o[0]??n[n.length-1])}`:`Add ${t} layers`}if(n.length<i.length){const t=i.length-n.length,e=(t,e)=>t.id&&t.id===e.id||!t.id&&!e.id&&t.name===e.name,o=i.filter(t=>!n.some(i=>e(i,t)));return 1===t?`Delete ${Ns(o[0])}`:`Delete ${t} layers`}const o=[];for(let t=0;t<n.length;t++)JSON.stringify(i[t])!==JSON.stringify(n[t])&&o.push(t);if(o.length>1){const t=new Set(i.map(t=>JSON.stringify(t)));if(n.every(e=>t.has(JSON.stringify(e))))return"Change layer order"}if(o.length){const t=new Set;for(const e of o){const o=i[e],s=n[e];for(const e of new Set([...Object.keys(o),...Object.keys(s)]))JSON.stringify(o[e])!==JSON.stringify(s[e])&&t.add(e)}const e=1===o.length?Ns(n[o[0]]):`${o.length} layers`,s=[...t];if(s.every(t=>As.has(t)))return`Move ${e}`;if(s.every(t=>Ts.has(t)))return`Resize ${e}`;if(1===s.length&&"rotation"===s[0])return`Rotate ${e}`;if(1===s.length&&"name"===s[0])return`Rename ${e}`;const a=[...new Set(s.map(t=>zs[t]??t.replace(/_/g," ")))].slice(0,3);return`${e}: ${a.join(", ")}`}const s=t,a=e,r=[...new Set([...Object.keys(s),...Object.keys(a)])].filter(t=>"layers"!==t&&JSON.stringify(s[t])!==JSON.stringify(a[t]));return r.length?`Card: ${r.slice(0,3).map(t=>t.replace(/_/g," ")).join(", ")}`:"Change"}(JSON.parse(this._savedJson),t)}catch{}this._pushUndo(this._savedJson,e)}this._savedJson=e,this._saveDraft(e),this._send(t),this.requestUpdate()}_send(t){this.workspace?Te().dispatchEvent(new CustomEvent("config",{detail:t})):oa(this,"config-changed",{config:t})}_watchCrop(){if(!this.workspace||!this._config)return;const t=Te().mode,e=this._selected;if(t!==this._lastMode||"crop"===t&&e!==this._cropAt||"anchor"===t&&e!==this._anchorStart?.i){if(this._lastMode=t,this._cropAt>=0&&("crop"!==t||e!==this._cropAt)){const t=this._cropAt;this._cropAt=-1,this._cropBox(t,"finish")}if("crop"===t&&e>=0&&this._cropAt!==e&&(this._cropAt=e,this._cropBox(e,"open")),"anchor"!==t)this._anchorStart=void 0;else if(e>=0&&this._anchorStart?.i!==e&&this._layers[e]){const t=this._view(this._layers[e],e);this._anchorStart={i:e,origin:t.origin,x:t.x,y:t.y}}}}_cropBox(t,e){const i=Te();if(i.scene||i.layout)return;const n=this._layers[t],o=i.rects[t];if(!n||!o?.width)return;const s=this._view(n,t),a="open"===e?cs(s,o,i.canvas.width,i.canvas.height):rs(s,o,i.canvas.width,i.canvas.height);a&&this._patchLayer(t,a)}_restore(t){const e=JSON.parse(t);this._config=e,this._savedJson=t,this._saveDraft(t),this._selected>=e.layers.length&&(this._selected=e.layers.length-1),this._publish(),this._send(e),this.requestUpdate()}undo(){if(!this._config||!this._undo.length)return;const t=this._undo.pop();this._redo.push(JSON.stringify(this._config)),this._redoLabels.push(this._undoLabels.pop()??"Change"),this._restore(t)}redo(){if(!this._config||!this._redo.length)return;const t=this._redo.pop();this._undo.push(JSON.stringify(this._config)),this._undoLabels.push(this._redoLabels.pop()??"Change"),this._restore(t)}_jumpTo(t){for(;this._undo.length>t&&this._undo.length;)this.undo();for(;this._undo.length<t&&this._redo.length;)this.redo()}_renderHistory(){const t=this._undoLabels,e=[...this._redoLabels].reverse(),i=(t,e,i)=>H`<button class="hist-row ${i}" @click=${()=>this._jumpTo(e)}>${t}</button>`;return H`<div class="history">
      <div class="muted">Click a step to go back to it. Steps after it stay listed (greyed) until you change something.</div>
      <div class="hist-list">
        ${i(this._undo.length>=100?"Oldest remembered":"Opened",0,0===t.length?"now":"")}
        ${t.map((e,n)=>i(e,n+1,n===t.length-1?"now":""))}
        ${e.map((e,n)=>i(e,t.length+n+1,"ahead"))}
      </div>
    </div>`}connectedCallback(){super.connectedCallback(),this._loadHaEditors(),oo()||(oo()?Promise.resolve(!0):(no??=(async()=>{try{const t=window;if(t.loadCardHelpers){(await t.loadCardHelpers()).createCardElement({type:"tile",entity:"sun.sun"}),await Promise.race([customElements.whenDefined("hui-tile-card"),new Promise(t=>setTimeout(t,3e3))]);const e=customElements.get("hui-tile-card");await(e?.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-selector"),new Promise(t=>setTimeout(t,5e3))])}catch{}return oo()})(),no)).then(t=>t&&this.requestUpdate());const t=Te();if(!this.workspace)return this._registered||(t.active++,this._registered=!0),t.widthMode=this._widthMode,t.customWidth=this._customWidth,t.addEventListener("config",this._onBusConfig),this._detectDashWidth(),this._timer=window.setInterval(()=>this._detectDashWidth(),2e3),void this._publish();t.selected=this._selected,t.addEventListener("patch",this._onBusPatch),t.addEventListener("set-layer",this._onSetLayer),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("measured",this._onBusMeasured),t.addEventListener("state",this._onBusState),t.addEventListener("undo",this._onBusUndo),t.addEventListener("pages",this._onBusPages),t.addEventListener("redo",this._onBusRedo),t.addEventListener("context",this._onBusContext),t.addEventListener("share",this._onBusShare),t.addEventListener("edit-text",this._onEditText),t.addEventListener("mode-reset",this._onModeReset),t.addEventListener("mode-cancel",this._onModeCancel),t.addEventListener("menu",this._onMenu),window.addEventListener("keydown",this._onKey,!0),window.addEventListener("paste",this._onPaste,!0)}disconnectedCallback(){super.disconnectedCallback();const t=Te();this._registered&&(t.active=Math.max(0,t.active-1),this._registered=!1),t.removeEventListener("config",this._onBusConfig),t.removeEventListener("state",this._onBusState),t.removeEventListener("undo",this._onBusUndo),t.removeEventListener("redo",this._onBusRedo),t.removeEventListener("pages",this._onBusPages),t.removeEventListener("patch",this._onBusPatch),t.removeEventListener("set-layer",this._onSetLayer),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("measured",this._onBusMeasured),t.removeEventListener("context",this._onBusContext),t.removeEventListener("share",this._onBusShare),t.removeEventListener("mode-reset",this._onModeReset),t.removeEventListener("mode-cancel",this._onModeCancel),t.removeEventListener("menu",this._onMenu),t.removeEventListener("edit-text",this._onEditText),this.workspace&&(t.gradEdit=void 0,t.layout="",t.scene="",t.ruleEdit=void 0),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey,!0),window.removeEventListener("paste",this._onPaste,!0),Ne("state")}_openModal(t){this._modal=t,this._menu=void 0,this._cp=void 0,Te().modal=!!t,!t||"add"!==t.kind&&"change"!==t.kind||(this._picked=[],this._previews.clear())}updated(){if(!this.workspace)return;this._watchCrop();const t=Te();!t.ruleEdit||t.ruleEdit.layer===this._selected&&this._layers[t.ruleEdit.layer]?.overrides?.[t.ruleEdit.rule]||(t.ruleEdit=void 0,Ne("state"));const e=this._selected,i=this._layers[e];let n;const o=i&&this._fxOpen?.startsWith(`${e}:`)?Number(this._fxOpen.split(":")[1]):-1,s=o>=0?pe(i)[o]:void 0;i||!this._config?.background_gradient||this._config.background_image?.url?"gradient_overlay"===s?.type&&!1!==s.enabled?n={index:e,key:`fx:${o}`}:i&&"shape"===this._panel&&i.shape?.gradient?n={index:e,key:"shape"}:i&&"shape"!==this._panel&&"card"!==this._panel&&i.background_gradient&&!i.background_image?.url&&(n={index:e,key:"background"}):n={index:-1,key:"card"},JSON.stringify(n)!==JSON.stringify(t.gradEdit)&&(t.gradEdit=n,Ne("state"))}_publish(){const t=Te();this._config&&(t.configJson=JSON.stringify(this._config)),this._origJson&&(t.origJson=this._origJson),Ne("state")}_selection(){return this._multi.length?this._multi:this._selected>=0?[this._selected]:[]}_copyLayers(){const t=this._selection().map(t=>this._layers[t]).filter(Boolean);if(!t.length)return;const e=JSON.stringify({layerCard:1,layers:t});try{localStorage.setItem("layer-card-clipboard",e)}catch{}navigator.clipboard?.writeText(e).catch(()=>{}),this._note=`Copied ${t.length} layer${t.length>1?"s":""}`}async _pasteFromMenu(){try{const t=navigator.clipboard;if(t?.read){const e=[];for(const i of await t.read()){const t=i.types.find(t=>t.startsWith("image/"));t&&e.push(new File([await i.getType(t)],`Pasted picture.${t.split("/")[1].replace("svg+xml","svg")}`,{type:t}))}if(e.length)return void await this.importDropped(e.map(t=>({kind:"file",file:t})))}}catch{}this._pasteLayers()}_pasteLayers(){let t;try{t=JSON.parse(localStorage.getItem("layer-card-clipboard")??"null")}catch{t=void 0}const e=(t?.layers??[]).filter(t=>t&&(t.card&&t.card.type||t.shape||t.text||t.picture||t.video||t.control||t.adjust||t.folder||t.share));if(!e.length)return void(this._note="Nothing to paste yet: copy a layer first");const i=new Set(this._layers.map(t=>t.name)),n=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),o=new Set(e.map(t=>t.id).filter(Boolean)),s=qs(e.map(t=>JSON.parse(JSON.stringify(t))),n).map((t,n)=>{const s=e[n],a=!s.parent||!o.has(s.parent);a&&s.parent&&!this._layers.some(t=>t.id===s.parent)&&delete t.parent;const r=!!s.name&&i.has(s.name);return r&&(t.name=`${t.name} copy`),a&&r?To(t):t}),a=[...this._layers,...s];this._setLayers(a);const r=this._layers.length-s.length;this._setMulti(s.length>1?s.map((t,e)=>r+e):[]),this._select(a.length-1),this._note=`Pasted ${s.length} layer${s.length>1?"s":""}`}_styleOf(t){const e={};for(const i of da.STYLE_KEYS)void 0!==t[i]&&(e[i]=JSON.parse(JSON.stringify(t[i])));return e}_applyStyle(t){const e=this._selection(),i=this._layers.map((i,n)=>{if(!e.includes(n))return i;const o={...i};for(const t of da.STYLE_KEYS)delete o[t];return ca({...o,...JSON.parse(JSON.stringify(t))})});this._setLayers(i)}_copyStyle(){const t=this._layers[this._selected];if(t){this._styleClip=this._styleOf(t);try{localStorage.setItem("layer-card-style-clip",JSON.stringify(this._styleClip))}catch{}this._note="Style copied"}}_pasteStyle(){if(!this._styleClip)try{this._styleClip=JSON.parse(localStorage.getItem("layer-card-style-clip")??"null")??void 0}catch{}this._styleClip?(this._applyStyle(this._styleClip),this._note="Style pasted"):this._note="Copy a layer's style first"}_savedStyles(){return Uo().styles??{}}_saveStyles(t){Jo(this._hass,{styles:t}),this.requestUpdate()}_renderStyles(t,e){const i=this._savedStyles(),n=Object.keys(i).sort();return H`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${()=>this._copyStyle()}>Copy style</button>
        <button title="Give the selected layers the copied look" @click=${()=>this._pasteStyle()}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${t=>{const n=t.target.parentElement?.querySelector(".style-name"),o=n?.value.trim();o&&(this._saveStyles({...i,[o]:this._styleOf(e)}),n&&(n.value=""),this._note=`Saved style "${o}"`)}}>Save style</button>
      </div>
      ${n.length?H`<div class="saved-styles">
            ${n.map(t=>H`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${()=>this._applyStyle(i[t])}>${t}</button>
                <button class="chip-x" title="Forget this style" @click=${()=>{const e={...i};delete e[t],this._saveStyles(e)}}>✕</button>
              </span>`)}
          </div>`:H`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`}_setView(t){const e=Te();void 0!==t.grid&&(e.grid=t.grid),void 0!==t.rulers&&(e.rulers=t.rulers);try{localStorage.setItem("layer-card-view",JSON.stringify({grid:e.grid,rulers:e.rulers,showAll:e.showAll}))}catch{}Ne("state"),this.requestUpdate()}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];this._multi=e,Te().multi=e,Ne("multi",e)}_arrange(t){const e=Te(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const n=i.map(t=>e.rects[t]),o="dist-x"===t?Fe(n,"x"):"dist-y"===t?Fe(n,"y"):function(t,e){if(!t.length)return t;const i=Math.min(...t.map(t=>t.left)),n=Math.max(...t.map(t=>t.left+t.width)),o=Math.min(...t.map(t=>t.top)),s=Math.max(...t.map(t=>t.top+t.height));return t.map(t=>{switch(e){case"left":return{...t,left:i};case"right":return{...t,left:n-t.width};case"hcenter":return{...t,left:(i+n)/2-t.width/2};case"top":return{...t,top:o};case"bottom":return{...t,top:s-t.height};case"vcenter":return{...t,top:(o+s)/2-t.height/2}}})}(n,t),s=[...this._layers];i.forEach((t,i)=>{const a=s[t],r={};o[i].left===n[i].left||Ge(a.x)||(r.x=Oe(o[i].left,e.canvas.width,a.x)),o[i].top===n[i].top||Ge(a.y)||(r.y=Oe(o[i].top,e.canvas.height,a.y)),s[t]={...a,...r}}),this._setLayers(s)}_lineUp(t){const e=Te(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const n="x"===t?"left":"top",o="x"===t?"width":"height";i.sort((t,i)=>e.rects[t][n]-e.rects[i][n]);const s=e.rects[i[0]];let a=s[n]+s[o]+this._gap;const r=[...this._layers];for(const n of i.slice(1)){const i=e.rects[n],l=r[n],c={};"x"===t?(Ge(l.x)||(c.x=Oe(a,e.canvas.width,l.x)),Ge(l.y)||(c.y=Oe(s.top,e.canvas.height,l.y))):(Ge(l.y)||(c.y=Oe(a,e.canvas.height,l.y)),Ge(l.x)||(c.x=Oe(s.left,e.canvas.width,l.x))),r[n]={...l,...c},a+=i[o]+this._gap}this._setLayers(r)}_wrap(t){const e=this._selection();if(!e.length)return;const i=this._layers,n=Nn("folder"===t?"folder":"space"),o=Math.max(...e),s=i[e[0]]?.parent,a=new Set(i.map(t=>t.name));let r=1;const l="folder"===t?"Folder":"Shared space";for(;a.has(`${l} ${r}`);)r++;const c="folder"===t?{name:`${l} ${r}`,id:n,folder:{}}:(()=>{const t=Te(),i=e.map(e=>t.rects[e]).filter(t=>t&&t.width),o=t.canvas.width||1,s=t.canvas.height||1,a=i.length?Math.min(...i.map(t=>t.left)):0,c=i.length?Math.min(...i.map(t=>t.top)):0,d=i.length?Math.max(...i.map(t=>t.left+t.width)):o,h=i.length?Math.max(...i.map(t=>t.top+t.height)):s,p=(t,e)=>Math.round(t/e*1e3)/10;return{name:`${l} ${r}`,id:n,share:{arrange:"row",gap:8},x:`${p(a,o)}%`,y:`${p(c,s)}%`,width:`${p(d-a,o)}%`,height:`${p(h-c,s)}%`}})();s&&"folder"===t&&(c.parent=s);const d=i.map((t,i)=>e.includes(i)?ca({...t,parent:n,group:void 0}):t);d.splice(o+1,0,c),this._setMulti([]),this._setLayers(d),this._select(o+1),"share"===t&&this._openModal({kind:"share",index:o+1})}_unwrap(){const t=this._selection(),e=this._layers,i=t.filter(t=>e[t]?.folder||e[t]?.share),n=new Set(i.map(t=>e[t].id)),o=e.map((o,s)=>{if(!i.includes(s)){if(o.parent&&n.has(o.parent))return ca({...o,parent:e[i.find(t=>e[t].id===o.parent)].parent});if(t.includes(s)&&o.parent){const t=En(e).get(o.parent);return ca({...o,parent:void 0!==t?e[t].parent:void 0})}return t.includes(s)&&o.group?ca({...o,group:void 0}):o}}).filter(t=>!!t);this._setMulti([]),this._setLayers(o),this._select(-1)}_setParent(t,e){this._patchLayer(t,{parent:e||void 0,group:void 0})}_renderArrange(){const t=this._multi,e=(t.length?t:[this._selected]).some(t=>this._layers[t]?.group||this._layers[t]?.parent);if(t.length<2&&!e)return H``;const i=(e,i,n,o=2)=>H`<button title=${n} ?disabled=${t.length<o} @click=${()=>this._arrange(e)}>${i}</button>`;return H`<div class="arrange">
      ${t.length>=2?H`<div class="muted">${t.length} layers selected</div>`:J}
      <div class="arrange-row">
        ${i("left","⇤","Align left edges")}${i("hcenter","↔","Align centres across")}${i("right","⇥","Align right edges")}
        ${i("top","⤒","Align top edges")}${i("vcenter","↕","Align middles")}${i("bottom","⤓","Align bottom edges")}
        ${i("dist-x","⋯","Spread out evenly across",3)}${i("dist-y","⋮","Spread out evenly down",3)}
      </div>
      ${t.length>=2?H`<div class="arrange-row gap-row">
            <span class="muted">Line up with a gap of</span>
            <input type="number" min="0" max="400" .value=${String(this._gap)} @change=${t=>this._gap=Math.max(0,Number(t.target.value)||0)} /> px
            <button title="One after another across, the same gap between each" @click=${()=>this._lineUp("x")}>▤ Row</button>
            <button title="One under another, the same gap between each" @click=${()=>this._lineUp("y")}>▥ Column</button>
          </div>`:J}
      <div class="arrange-row">
        ${t.length>=2?H`<button title="Put them in a folder" @click=${()=>this._wrap("folder")}>📁 Folder</button>`:J}
        ${t.length>=2?H`<button title="Make them share one space" @click=${()=>this._wrap("share")}>▦ Share space</button>`:J}
        ${e?H`<button @click=${()=>this._unwrap()}>Take out</button>`:J}
      </div>
    </div>`}_select(t){this._selected=t,Te().selected=t,Ne("select",t)}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const t=await window.loadCardHelpers();let e=t.createCardElement({type:"vertical-stack",cards:[]}).constructor;e.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),e=customElements.get("hui-vertical-stack-card")),await(e.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}_iconField(t,e){const i=()=>H`<layer-card-icon-picker .value=${t??""} @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}></layer-card-icon-picker>`;if(!this._hass||!oo())return i();const n=!!t&&!t.includes(":");return H`${so(this._hass,{icon:{}},n?void 0:t||void 0,t=>e("string"==typeof t?t:""),{label:"Icon",fallback:i})}
      <details class="emoji-pick" ?open=${n}><summary>Emoji or icon grid${n?H` · ${t}`:J}</summary>${i()}</details>`}_actionWhere(t,e,i){const n="layer-card"===e?.action;return H`<div class="seg-row" role="radiogroup" aria-label=${`${t}: what it does`}>
      <button class=${n?"":"on"} role="radio" aria-checked=${n?"false":"true"} title="Control a device or open something in Home Assistant" @click=${()=>n&&i(void 0)}>Control a device</button>
      <button class=${n?"on":""} role="radio" aria-checked=${n?"true":"false"} title="Show, hide or toggle layers of this card, or scroll it (popups)" @click=${()=>!n&&i({action:"layer-card"})}>Show or hide layers</button>
    </div>`}_localActionEditor(t,e){const i=t=>Array.isArray(t)?t.map(String):t?[String(t)]:[],n=i(t.show),o=i(t.hide),s=i(t.toggle),a=[...new Set(this._layers.map(t=>t.id||t.name).filter(t=>!!t))],r=this._config?kn(this._config,Te().layout):void 0,l=r?.pages??1,c=(i,n)=>{const o={...t,[i]:""===n?void 0:Number(n)};void 0===o[i]&&delete o[i],e(o)};return H`<div class="local-action">
      <div class="muted">Show, hide or toggle layers in this card, without a helper in Home Assistant. For a popup, put its layers in a hidden folder and show the folder from a button; a button inside it can hide it again. They reset when the page reloads.</div>
      ${a.length?H`<div class="local-list">${a.map(i=>H`<label class="inline">${i}
              <select @change=${a=>((i,a)=>{const r=(t,e)=>{const n=t.filter(t=>t!==i);return e&&n.push(i),n.length?1===n.length?n[0]:n:void 0},l={...t,show:r(n,"show"===a),hide:r(o,"hide"===a),toggle:r(s,"toggle"===a)};for(const t of Object.keys(l))void 0===l[t]&&delete l[t];e(l)})(i,a.target.value)}>
                ${[["","Leave"],["show","Show"],["hide","Hide"],["toggle","Toggle"]].map(([t,e])=>H`<option value=${t} ?selected=${(t=>n.includes(t)?"show":o.includes(t)?"hide":s.includes(t)?"toggle":"")(i)===t}>${e}</option>`)}
              </select></label>`)}</div>`:H`<div class="muted">Give layers names to show or hide them here.</div>`}
      ${l>1||void 0!==t.page?H`<label>Scroll to page <input type="number" min="1" max=${l} .value=${void 0===t.page?"":String(t.page)} placeholder="stay"
            @change=${t=>c("page",t.target.value)} /></label>`:J}
      ${this._config?.scenes?.length?H`<label>Switch scene <select @change=${i=>{const n=i.target.value,o={...t,scene:"-"===n?void 0:n};void 0===o.scene&&delete o.scene,e(o)}}>
            <option value="-" ?selected=${void 0===t.scene}>Stay</option>
            <option value="" ?selected=${""===t.scene}>Base</option>
            ${this._config.scenes.map(e=>H`<option value=${e.id} ?selected=${t.scene===e.id}>${e.name??e.id}</option>`)}
            <option value="next" ?selected=${"next"===t.scene}>Next scene (go round)</option>
          </select></label>`:J}
      <label>Put back after <input type="number" min="0" step="1" .value=${void 0===t.reset_after?"":String(t.reset_after)} placeholder="never"
        @change=${t=>c("reset_after",t.target.value)} /> seconds</label>
    </div>`}_haAction(t,e,i,n){return so(this._hass,{ui_action:{}},e,t=>{const e=t;i(e&&"object"==typeof e&&e.action?e:void 0)},{label:t,helper:n,fallback:()=>H``})}_deviceEntities(t){const e=this._devicePick.get(t);if(!e)return;const i=this._hass?.entities??{};return Object.keys(i).filter(t=>i[t]?.device_id===e)}_deviceField(t){const e=this._hass?.devices??{};if(!Object.keys(e).length)return H``;const i=this._devicePick.get(t)??"",n=e=>{this._devicePick.set(t,"string"==typeof e?e:""),this.requestUpdate()};return so(this._hass,{device:{}},i||void 0,n,{label:"Device (optional, narrows the list)",fallback:()=>H`<label>Device (optional, narrows the list) <select @change=${t=>n(t.target.value)}>
          <option value="">Any device</option>
          ${Object.entries(e).map(([t,e])=>[t,e.name_by_user||e.name||t]).sort((t,e)=>t[1].localeCompare(e[1])).map(([t,e])=>H`<option value=${t} ?selected=${t===i}>${e}</option>`)}</select></label>`})}_entityField(t,e,i,n,o="",s){const a=`lc-ents-${(n??["all"]).join("-")}${s?`-${s.length}`:""}`;return so(this._hass,ao(n,!1,s),e||void 0,t=>i("string"==typeof t?t:""),{label:t,placeholder:o,fallback:()=>H`<label>${t} <input type="text" list=${a} .value=${e??""} placeholder=${o}
          @change=${t=>i(t.target.value.trim())} /></label>
        <datalist id=${a}>${this._entityIds().filter(t=>(!n?.length||n.includes(t.split(".")[0]))&&(!s||s.includes(t))).map(t=>H`<option value=${t}>${this._hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}get _layers(){return this._config?.layers??[]}_commit(t,e=!0){this._config=t,this._publish(),e&&this._fireChanged(t)}_setLayers(t,e=!0){this._config&&this._commit({...this._config,layers:t},e)}_ruleOf(t){const e=Te().ruleEdit;return e&&e.layer===t&&this._layers[t]?.overrides?.[e.rule]?e.rule:void 0}_view(t,e){return $n(_n(bn(t,Te().layout||void 0),Te().scene||void 0),this._ruleOf(e))}_setRuleEdit(t,e){Te().ruleEdit=void 0===e?void 0:{layer:t,rule:e},Ne("state"),this.requestUpdate()}_patchLayer(t,e,i=!0){const n=[...this._layers],o=n[t],s=this._ruleOf(t);if(e=void 0!==s?wn(n[t],e,s):Te().scene?vn(n[t],e,Te().scene):fn(n[t],e,Te().layout||void 0),n[t]=ca({...n[t],...e}),void 0===s&&this._fanOut&&t===this._selected&&this._multi.length>1)for(const e of this._multi)e!==t&&n[e]&&!n[e].locked&&(n[e]=ca(jo(n[e],o,n[t])));this._setLayers(n,i)}_patchCard(t){this._config&&this._commit(ca({...this._config,...t}))}_detectDashWidth(){const t=[];for(const e of Te().cards){const i=e.isConnected?e.getBoundingClientRect().width:0;i>0&&t.push({json:e.configJson,w:i})}const e=t.find(t=>t.json===this._origJson)??(1===t.length?t[0]:void 0),i=Math.round(e?.w??0);i!==this._dashWidth&&(this._dashWidth=i,Te().dashWidth=i,Ne("state"))}_addLayer(){this._multi.length&&this._setMulti([]);const t=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._setLayers(t),this._select(t.length-1),this._panel="picker"}_addShape(t,e=!1){this._multi.length&&this._setMulti([]);const i=e?{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#03a9f4","rgba(3,169,244,0)"]}}:"line"===t?{type:t,stroke:"#ffffff",stroke_width:3}:{type:t,fill:"#03a9f4"},n=e||"rectangle"===t,o=[...this._layers,{name:e?"Gradient":Ke[t],shape:i,x:n?0:35,y:n?0:30,width:n?100:30,height:"line"===t?4:n?100:40,interactive:!1}];this._setLayers(o),this._select(o.length-1),this._panel="shape"}_gradientEditor(t,e,i=!0){const n=t.colors??[];return H`${i?H`<label>Gradient type <select @change=${i=>e({...t,type:i.target.value})}>
            ${[["linear","Linear"],["radial","Radial"],["conic","Angle"]].map(([e,i])=>H`<option value=${e} ?selected=${(t.type??"linear")===e}>${i}</option>`)}
          </select></label>`:J}
      ${"radial"!==t.type?this._range("Angle",Number(t.angle??180),0,360,1,"°",i=>e({...t,angle:i})):J}
      ${n.map((i,o)=>{const s="number"==typeof t.stops?.[o]?t.stops[o]:n.length>1?Math.round(o/(n.length-1)*100):0;return H`<div class="with-link">
          ${this._colorField(`Colour ${o+1}`,i,i=>e({...t,colors:n.map((t,e)=>e===o?i??"transparent":t)}))}
          <span class="pair stop-pos"><input type="number" class="small" min="0" max="100" .value=${String(s)} title="Where this colour sits (%)"
            @change=${i=>{const s=n.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:n.length>1?Math.round(i/(n.length-1)*100):0);s[o]=Math.max(0,Math.min(100,Number(i.target.value)||0)),e({...t,stops:s})}} /><span class="muted">%</span></span>
          ${n.length>2?H`<button class="link-btn" title="Remove this colour" @click=${()=>e({...t,colors:n.filter((t,e)=>e!==o),stops:t.stops?.filter((t,e)=>e!==o)})}>✕</button>`:J}
        </div>`})}
      <button @click=${()=>e({...t,colors:[...n,n[n.length-1]??"#ffffff"],stops:t.stops?[...t.stops,100]:void 0})}>+ Colour stop</button>
      <div class="muted">Tip: drag the gradient's ends and colours on the canvas. Click its line to add a colour.</div>`}_renderShapeEditor(t,e){const i=e.shape,n=e=>{const n={...i,...e};for(const t of Object.keys(n))void 0===n[t]&&delete n[t];this._patchLayer(t,{shape:n})},o=i.gradient,s=o?o.type??"linear":"solid",a=o?.colors??[];return H`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${t=>n({type:t.target.value})}>
            ${Object.keys(Ke).map(t=>H`<option value=${t} ?selected=${i.type===t}>${Ke[t]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${t=>{const e=t.target.value;n("solid"===e?{gradient:void 0,fill:i.fill??a[0]??"#03a9f4"}:{gradient:{type:e,angle:o?.angle??180,colors:a.length>=2?a:[i.fill??"#03a9f4","rgba(0,0,0,0)"]}})}}>
            ${[["solid","Solid colour"],["linear","Linear gradient"],["radial","Radial gradient"],["conic","Angle gradient"]].map(([t,e])=>H`<option value=${t} ?selected=${s===t}>${e}</option>`)}
          </select>
        </label>
      </div>
      ${o?this._gradientEditor(o,t=>n({gradient:t}),!1):"line"===i.type?J:this._colorField("Fill colour",i.fill,t=>n({fill:t}))}
      ${this._colorField("line"===i.type?"Line colour":"Outline colour",i.stroke,t=>n({stroke:t}))}
      ${this._range("line"===i.type?"Thickness":"Outline width",Number(i.stroke_width??("line"===i.type?2:0)),0,40,1,"px",t=>n({stroke_width:t||void 0}))}
      ${"rectangle"===i.type?this._range("Corner radius",Number(i.radius??0),0,200,1,"px",t=>n({radius:t||void 0})):J}
      ${"polygon"===i.type||"star"===i.type?this._range("star"===i.type?"Points":"Sides",Number(i.sides??("star"===i.type?5:6)),3,24,1,"",t=>n({sides:t})):J}
    </div>`}_toggleLockScale(t){const e=this._layers[t];if(!e)return;if(e.lock_scale)return void this._patchLayer(t,{lock_scale:void 0});const i=Te().rects[t];if(!i||!i.width||!i.height)return void(this._note="Show the layer first, so its size can be measured");const n={lock_scale:{width:Math.round(i.width),height:Math.round(i.height)}};void 0!==e.height&&"auto"!==e.height||(n.height=`${Math.round(i.height)}px`),this._patchLayer(t,n)}_duplicate(t){this._multi.length&&this._setMulti([]);const e=this._layers[t],i=JSON.parse(JSON.stringify(e));i.name=`${i.name??"Layer"} copy`;const n=[...this._layers],o=e.folder||e.share?An(this._layers,t):[],s=new Map,a=t=>{if(t.id){const e=Nn(t.folder?"folder":"space");s.set(t.id,e),t.id=e}};a(i);const r=o.map(t=>{const e=JSON.parse(JSON.stringify(this._layers[t]));return a(e),e});for(const t of r)t.parent&&s.has(t.parent)&&(t.parent=s.get(t.parent));n.splice(t+1,0,...r,i),this._setLayers(n),this._select(t+1+r.length)}_delete(t){const e=this._multi.length?[...new Set([...this._multi,t])]:[t],i=[...new Set(e.flatMap(t=>[t,...An(this._layers,t)]))].filter(t=>t>=0);this._multi.length&&this._setMulti([]);const n=this._layers.filter((t,e)=>!i.includes(e));this._setLayers(n),this._select(Math.min(t,n.length-1))}_move(t,e){this._multi.length&&this._setMulti([]),e<0||e>=this._layers.length||t===e||(this._setLayers(Be(this._layers,t,e)),this._select(e))}render(){if(!this._config)return J;if(!this.workspace){const t=this._config.design,e=this._config.layers.length;return H`<div class="launcher">
        <button class="edit-btn" @click=${()=>function(t,e,i){const n=Te();if(!n.configJson||Fn?.open)return;Fn=document.createElement("dialog"),Fn.className="lc-ws",Fn.innerHTML=`<style>\n.lc-ws {\n  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;\n  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;\n  font: 13px var(--ha-font-family-body, Roboto, sans-serif);\n}\n.lc-ws::backdrop { background: rgba(0,0,0,.6); }\n.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr var(--lc-side, 400px); grid-template-rows: 40px 1fr 30px; }\n.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;\n  background: #323232; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }\n.lc-ws .opts .spacer { flex: 1; }\n.lc-ws .pv { position: absolute; inset: 0; z-index: 50; background: rgba(20,20,20,.92); display: flex; flex-direction: column;\n  align-items: center; justify-content: center; gap: 14px; }\n.lc-ws .pv-bar { display: flex; align-items: center; gap: 14px; color: #ddd; }\n.lc-ws .pv-phone { position: relative; border: 10px solid #0b0b0b; border-radius: 34px; overflow: hidden; background: #000;\n  box-shadow: 0 0 0 2px #444, 0 20px 60px rgba(0,0,0,.6); box-sizing: content-box; }\n.lc-ws .pv-scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }\n.lc-ws .pv-scroll::-webkit-scrollbar { display: none; }\n.lc-ws .pv-scroll > layer-card { display: block; width: 100%; }\n.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;\n  padding: 4px 10px; cursor: pointer; }\n.lc-ws button:hover { background: #4a4a4a; }\n.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }\n.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }\n.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;\n  align-items: center; padding-top: 8px; gap: 4px; }\n.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }\n.lc-ws .tools button.on { background: #555; border-color: #666; }\n.lc-ws .view { position: relative; overflow: hidden; background: #262626; }\n.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }\n.lc-ws .drop-hint { position: absolute; inset: 8px; z-index: 50; display: none; align-items: center; justify-content: center; pointer-events: none;\n  border: 2px dashed #4aa3ff; border-radius: 10px; background: rgba(40,110,200,.18); }\n.lc-ws .drop-hint span { background: rgba(20,20,20,.85); color: #fff; padding: 10px 16px; border-radius: 8px; font-size: 15px; }\n.lc-ws .view.dropping .drop-hint { display: flex; }\n.lc-ws .drop-target { position: absolute; z-index: 51; display: none; pointer-events: none; box-sizing: border-box; border: 3px solid #2f9bff;\n  background: rgba(47,155,255,.18); border-radius: 4px; box-shadow: 0 0 0 1px rgba(0,0,0,.5); }\n.lc-ws .drop-target span { position: absolute; left: -3px; bottom: 100%; margin-bottom: 4px; white-space: nowrap; background: #2f9bff; color: #fff;\n  font-size: 12px; padding: 3px 8px; border-radius: 4px; }\n.lc-ws .view.dropping.on-layer .drop-target { display: block; }\n.lc-ws .view.dropping.on-layer .drop-hint { display: none; }\n.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }\n.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }\n.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }\n.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }\n.lc-ws .side { grid-row: 2; grid-column: 3; overflow: hidden; display: flex; flex-direction: column; min-height: 0;\n  background: #2b2b2b; color: #ddd; border-left: 1px solid #1a1a1a;\n  --card-background-color: #2b2b2b; --primary-text-color: #e0e0e0; --secondary-text-color: #9e9e9e; --divider-color: #3a3a3a;\n  --primary-background-color: #1f1f1f; --secondary-background-color: #252525; --input-fill-color: #1f1f1f;\n  --mdc-text-field-fill-color: #1f1f1f; --mdc-select-fill-color: #1f1f1f; --mdc-text-field-ink-color: #e0e0e0;\n  --mdc-text-field-label-ink-color: #9e9e9e; --mdc-select-ink-color: #e0e0e0; --mdc-select-label-ink-color: #9e9e9e;\n  --code-editor-background-color: #1f1f1f; --sidebar-background-color: #252525; --ha-card-background: #2b2b2b;\n  color-scheme: dark;\n  /* Home Assistant's own pickers and menus: dark surfaces to go with the light text, whatever the HA theme. */\n  --mdc-theme-surface: #2b2b2b; --mdc-theme-on-surface: #e0e0e0; --mdc-theme-text-primary-on-background: #e0e0e0;\n  --mdc-theme-text-secondary-on-background: #9e9e9e; --mdc-theme-text-hint-on-background: #8a8a8a; --mdc-theme-text-icon-on-background: #bdbdbd;\n  --mdc-theme-background: #1f1f1f; --mdc-ripple-color: #fff; --paper-item-icon-color: #bdbdbd; --state-icon-color: #bdbdbd;\n  --ha-color-surface-default: #2b2b2b; --ha-color-surface-low: #252525; --ha-color-surface-lower: #1f1f1f;\n  --ha-color-text-primary: #e0e0e0; --ha-color-text-secondary: #9e9e9e; --ha-color-text-disabled: #6e6e6e;\n  --ha-color-on-neutral-quiet: #e0e0e0; --ha-color-on-neutral-normal: #e0e0e0; --ha-color-on-neutral-loud: #fff;\n  --ha-color-fill-neutral-quiet-resting: #333; --ha-color-fill-neutral-quiet-hover: #3d3d3d; --ha-color-fill-neutral-quiet-active: #474747;\n  --ha-color-fill-neutral-normal-resting: #3a3a3a; --ha-color-fill-neutral-normal-hover: #444; --ha-color-fill-neutral-normal-active: #4e4e4e;\n  --ha-color-fill-neutral-loud-resting: #5a5a5a; --ha-color-fill-neutral-loud-hover: #646464; --ha-color-fill-neutral-loud-active: #6e6e6e;\n  --ha-color-border-neutral-quiet: #3a3a3a; --ha-color-border-neutral-normal: #4a4a4a; --ha-color-border-neutral-loud: #6a6a6a;\n  --wa-color-surface-default: #2b2b2b; --wa-color-surface-raised: #333; --wa-color-surface-lowered: #1f1f1f; --wa-color-surface-border: #4a4a4a;\n  --wa-color-text-normal: #e0e0e0; --wa-color-text-quiet: #9e9e9e;\n  --wa-color-neutral-fill-quiet: #333; --wa-color-neutral-fill-normal: #3a3a3a; --wa-color-neutral-on-quiet: #e0e0e0; --wa-color-neutral-on-normal: #e0e0e0;\n  --wa-color-neutral-border-quiet: #3a3a3a; --wa-color-neutral-border-normal: #4a4a4a;\n  /* Form fields: HA's picker fields (entity, icon, device…) and inputs read these for their filled background. */\n  --ha-color-form-background: #1f1f1f; --ha-color-form-background-hover: #262626; --ha-color-form-background-disabled: #2a2a2a;\n  --ha-dialog-surface-background: #2b2b2b; --input-ink-color: #e0e0e0; --input-label-ink-color: #9e9e9e;\n  --input-idle-line-color: #5a5a5a; --input-hover-line-color: #8a8a8a; --input-disabled-fill-color: #2a2a2a;\n  --wa-form-control-background-color: #1f1f1f; --wa-form-control-value-color: #e0e0e0; --wa-form-control-label-color: #9e9e9e;\n  --wa-form-control-placeholder-color: #8a8a8a; --wa-form-control-border-color: #4a4a4a; }\n.lc-ws select option, .lc-ws select optgroup { background: #2b2b2b; color: #e0e0e0; }\n.lc-ws .side-ed { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .side-ed > layer-card-editor { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .nav { border-bottom: 6px solid #1a1a1a; padding: 8px 12px 10px; flex: none; }\n.lc-ws .nav-head { display: flex; align-items: center; justify-content: space-between; font-weight: 600; color: #fff; font-size: 13px; }\n.lc-ws .nav-head button { background: transparent; border: none; padding: 2px 6px; color: #aaa; }\n.lc-ws .nav-box { position: relative; height: 120px; margin-top: 8px; background: #1f1f1f; border-radius: 6px; overflow: hidden; cursor: pointer; touch-action: none; }\n.lc-ws .nav-box canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n.lc-ws .nav-zoom { display: flex; align-items: center; gap: 8px; margin-top: 8px; color: #aaa; font-size: 12px; }\n.lc-ws .nav-zoom input { flex: 1; accent-color: #ddd; }\n.lc-ws .nav.folded .nav-box, .lc-ws .nav.folded .nav-zoom { display: none; }\n.lc-ws .menubar { display: flex; align-items: center; gap: 2px; }\n.lc-ws .menubar > .m { position: relative; }\n.lc-ws .menubar > .m > button { background: transparent; border-color: transparent; padding: 5px 10px; }\n.lc-ws .menubar > .m.open > button, .lc-ws .menubar > .m > button:hover { background: #4a4a4a; color: #fff; }\n.lc-ws .menu { position: absolute; left: 0; top: calc(100% + 4px); z-index: 60; min-width: 240px; display: none; flex-direction: column;\n  background: #383838; border: 1px solid #1a1a1a; border-radius: 6px; padding: 5px 0; box-shadow: 0 10px 30px rgba(0,0,0,.6); }\n.lc-ws .m.open .menu { display: flex; }\n.lc-ws .menu button { display: flex; justify-content: space-between; gap: 24px; background: transparent; border: none; border-radius: 0;\n  padding: 7px 16px; text-align: left; color: #ddd; }\n.lc-ws .menu button:hover { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .menu button .k { color: #999; }\n.lc-ws .menu button:hover .k { color: #fff; }\n.lc-ws .menu button.on::before { content: "✓ "; }\n.lc-ws .menu hr { border: none; border-top: 1px solid #4a4a4a; margin: 5px 0; width: 100%; }\n.lc-ws .opts .vsep { width: 1px; height: 22px; background: #555; margin: 0 6px; }\n.lc-ws .opts .ver { color: #888; margin-right: 6px; font-size: 12px; }\n.lc-ws .grip { grid-row: 2; grid-column: 3; justify-self: start; width: 8px; margin-left: -4px; z-index: 6;\n  cursor: col-resize; touch-action: none; }\n.lc-ws .grip:hover, .lc-ws .grip.on { background: var(--primary-color, #03a9f4); opacity: .6; }\n.lc-ws .tools .sep { width: 24px; border-top: 1px solid #555; margin: 4px 0; }\n.lc-ws .keys { position: absolute; inset: 0; z-index: 20; display: none; align-items: center; justify-content: center;\n  background: rgba(0,0,0,.55); }\n.lc-ws .keys.on { display: flex; }\n.lc-ws .keys .sheet { background: #2b2b2b; color: #ddd; border: 1px solid #444; border-radius: 8px; padding: 16px 20px;\n  max-width: 760px; max-height: 80vh; overflow: auto; box-shadow: 0 10px 40px rgba(0,0,0,.5); }\n.lc-ws .keys h3 { margin: 0 0 10px; color: #fff; font-weight: 500; }\n.lc-ws .keys .cols { columns: 2; column-gap: 28px; }\n.lc-ws .keys .k { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; break-inside: avoid; }\n.lc-ws .keys kbd { background: #444; border: 1px solid #555; border-bottom-width: 2px; border-radius: 4px; padding: 0 6px;\n  font: 12px ui-monospace, monospace; color: #fff; white-space: nowrap; }\n.lc-ws .mode-bar { position: absolute; left: 50%; top: 10px; translate: -50% 0; z-index: 5; display: none;\n  background: #323232; border: 1px solid #555; border-radius: 6px; padding: 4px 6px 4px 12px; gap: 8px; align-items: center; }\n.lc-ws .mode-bar.on { display: flex; }\n.lc-ws .cond-toggle { position: absolute; right: 12px; top: 10px; z-index: 5; display: flex; align-items: center; gap: 8px;\n  background: #323232; border: 1px solid #555; border-radius: 16px; padding: 4px 6px 4px 12px; cursor: pointer; user-select: none; }\n.lc-ws .cond-toggle .sw { width: 30px; height: 16px; border-radius: 8px; background: #666; position: relative; transition: background .15s; }\n.lc-ws .cond-toggle .sw::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%;\n  background: #fff; transition: left .15s; }\n.lc-ws .cond-toggle.on .sw { background: var(--primary-color, #03a9f4); }\n.lc-ws .cond-toggle.on .sw::after { left: 16px; }\n.lc-ws .status { grid-column: 1 / -1; background: #323232; border-top: 1px solid #1a1a1a; display: flex;\n  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }\n.lc-ws .status button { padding: 2px 10px; font-size: 12px; }\n.lc-ws .status .perf { border-radius: 4px; }\n.lc-ws .status .perf.light { background: #24391f; color: #9ccc65; border-color: #2f4a28; }\n.lc-ws .status .perf.medium { background: #3d3418; color: #ffca28; border-color: #5a4a1a; }\n.lc-ws .status .perf.heavy { background: #3d1f1f; color: #ef9a9a; border-color: #5a2828; }\n.lc-ws .status .st-hint { color: #888; }\n.lc-ws .status .spacer { flex: 1; }\n\n\n.lc-ws .pm-btn, .lc-ws .p-title, .lc-ws .p-prev, .lc-ws .pbar, .lc-ws .pmenu, .lc-ws .pm-back, .lc-ws .p-head, .lc-ws .p-hint { display: none; }\n.lc-ws.touch .view { touch-action: none; }\n.lc-ws.touch { --lc-touch: 1.25; --lc-touch-hit: 1; }\n/* A tablet (touch, wider than a phone): the desktop layout with finger-sized targets (v1.7). */\n.lc-ws.tablet { --lc-touch: 1.6; }\n.lc-ws.tablet .ws { grid-template-columns: 52px 1fr var(--lc-side, 400px); grid-template-rows: 48px 1fr 34px; }\n.lc-ws.tablet .opts { gap: 8px; }\n.lc-ws.tablet .opts button, .lc-ws.tablet .menubar > .m > button { min-height: 38px; min-width: 40px; padding: 4px 12px; }\n.lc-ws.tablet .opts .vsep { height: 28px; }\n.lc-ws.tablet .menu { min-width: 280px; }\n.lc-ws.tablet .menu button { padding: 11px 18px; font-size: 15px; }\n.lc-ws.tablet .menu button .k { display: none; }\n.lc-ws.tablet .tools button { width: 42px; height: 42px; font-size: 19px; }\n.lc-ws.tablet .grip { width: 22px; margin-left: -11px; background: linear-gradient(90deg, transparent 9px, #555 9px 13px, transparent 13px); }\n.lc-ws.tablet .nav-head button { min-width: 40px; min-height: 36px; font-size: 16px; }\n.lc-ws.tablet .status button { min-height: 28px; white-space: nowrap; }\n.lc-ws.tablet .status > span { white-space: nowrap; }\n.lc-ws.tablet .status .st-hint { flex: 1 1 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; }\n.lc-ws.tablet .status .spacer { flex: 0 0 8px; }\n.lc-ws.tablet .opts .title { white-space: nowrap; }\n@media (max-width: 900px) { .lc-ws.tablet .opts .ver, .lc-ws.tablet .opts .title, .lc-ws.tablet .status .st-size { display: none; } }\n.lc-ws.tablet .mode-bar button { min-height: 40px; padding: 6px 14px; font-size: 15px; }\n.lc-ws.tablet .cond-toggle { padding: 8px 14px; }\n/* The on-screen keyboard: the workspace fits the part of the screen above it (v1.7). */\n.lc-ws.touch.kb { height: var(--lc-vvh, 100dvh); translate: 0 var(--lc-vvtop, 0px); }\n/* Clear the iPhone's status bar and notch at the top, and use the height the browser really shows. */\n.lc-ws.phone { --lc-st: var(--lc-safe-top, max(60px, calc(env(safe-area-inset-top, 0px) + 12px))); height: 100vh; height: 100dvh; }\n.lc-ws.phone .ws { grid-template-columns: minmax(0, 1fr); grid-template-rows: 48px 1fr auto; position: relative;\n  box-sizing: border-box; padding-top: var(--lc-st); background: #323232; }\n.lc-ws.phone .tools, .lc-ws.phone .grip, .lc-ws.phone .status, .lc-ws.phone .menubar, .lc-ws.phone .opts .title,\n.lc-ws.phone .opts .vsep, .lc-ws.phone .opts [data-a="in"], .lc-ws.phone .opts [data-a="out"], .lc-ws.phone .opts [data-a="100"],\n.lc-ws.phone .opts [data-a="fit"], .lc-ws.phone .opts .zoom-val, .lc-ws.phone .opts .spacer,\n.lc-ws.phone .opts .ver, .lc-ws.phone .nav, .lc-ws.phone .cond-toggle { display: none !important; }\n.lc-ws.phone .opts { gap: 6px; padding: 0 8px; min-width: 0; }\n.lc-ws.phone .pbar, .lc-ws.phone .view { min-width: 0; }\n.lc-ws.phone .opts button { min-width: 38px; height: 36px; border-radius: 18px; padding: 0 10px; background: #3a3a3a; border: none; font-size: 16px; }\n.lc-ws.phone .opts button.primary { background: var(--primary-color, #03a9f4); font-weight: 600; font-size: 14px; padding: 0 14px; }\n.lc-ws.phone .pm-btn, .lc-ws.phone .p-prev { display: inline-block; }\n.lc-ws.phone .p-title { display: block; flex: 1; min-width: 0; text-align: center; font-weight: 600; font-size: 15px; color: #fff;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.lc-ws.phone .view { grid-row: 2; grid-column: 1; }\n/* Pages: the layers list, adding, every setting. They cover the canvas and the bottom bar. */\n.lc-ws.phone .side { position: absolute; left: 0; right: 0; top: 100%; bottom: auto; height: calc(100% - 48px - var(--lc-st)); z-index: 40;\n  border-left: none; transition: top .2s ease; }\n.lc-ws.phone.page-open .side { top: calc(48px + var(--lc-st)); }\n.lc-ws.phone .p-head { display: flex; align-items: center; gap: 8px; height: 48px; flex: none; padding: 0 8px; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .p-head button { height: 36px; border-radius: 18px; border: none; background: #3a3a3a; padding: 0 14px; font-size: 15px; }\n.lc-ws .p-head .p-ht { flex: 1; text-align: center; font-weight: 600; font-size: 16px; color: #fff; margin-right: 60px; }\n/* The bottom bar. */\n.lc-ws.phone .pbar { display: block; grid-row: 3; grid-column: 1; background: #1f1f1f; border-top: 1px solid #333; z-index: 31;\n  padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); }\n.lc-ws .p-tabs, .lc-ws .p-acts { display: flex; justify-content: space-around; }\n.lc-ws .p-tabs button, .lc-ws .p-acts button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: transparent;\n  border: none; border-radius: 10px; font-size: 11px; color: #aaa; padding: 6px 0; min-height: 50px; }\n.lc-ws .p-tabs .ic, .lc-ws .p-acts .ic { font-size: 21px; line-height: 22px; }\n.lc-ws .p-acts button.on { color: var(--primary-color, #03a9f4); }\n.lc-ws .p-acts button:disabled { opacity: .35; }\n.lc-ws .p-sel { display: none; }\n.lc-ws.has-sel .p-sel { display: block; }\n.lc-ws.has-sel .p-tabs { display: none; }\n.lc-ws .p-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 0 8px; }\n.lc-ws .p-chips::-webkit-scrollbar { display: none; }\n.lc-ws .p-chips button { flex: none; height: 34px; border-radius: 17px; padding: 0 14px; border: none; background: #333; font-size: 14px; color: #ddd; }\n.lc-ws .p-chips button.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip { background: #2a2a2a; border-radius: 16px; padding: 12px; margin-bottom: 6px; display: flex; flex-direction: column; gap: 10px; }\n.lc-ws .p-strip .lbl { font-size: 11px; color: #9a9a9a; text-transform: uppercase; letter-spacing: .05em; }\n.lc-ws .p-strip .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.lc-ws .p-strip .num { flex: 1; min-width: 70px; background: #383838; border-radius: 10px; height: 40px; display: flex; align-items: center;\n  justify-content: space-between; padding: 0 10px; font-variant-numeric: tabular-nums; }\n.lc-ws .p-strip .num small { color: #9a9a9a; }\n.lc-ws .p-strip .num b { font-weight: 600; color: #fff; }\n.lc-ws .p-strip .pb { min-width: 44px; height: 40px; border-radius: 10px; border: none; background: #444; font-size: 17px; padding: 0 10px; }\n.lc-ws .p-strip .pb.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip .pb.wide { flex: 1; font-size: 14px; }\n.lc-ws .p-strip input[type="range"] { width: 100%; height: 30px; accent-color: var(--primary-color, #03a9f4); }\n.lc-ws .p-strip .sw { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }\n.lc-ws .p-strip .sw button { width: 34px; height: 34px; border-radius: 17px; border: 2px solid #2a2a2a; padding: 0; box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw button.on { border-color: #fff; }\n.lc-ws .p-strip .sw label { width: 34px; height: 34px; border-radius: 17px; overflow: hidden; position: relative;\n  background: conic-gradient(red, yellow, lime, cyan, blue, magenta, red); box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw input[type="color"] { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; }\n.lc-ws .p-strip .ent { flex: 1; min-width: 0; }\n.lc-ws .p-strip select { flex: 1; height: 40px; border-radius: 10px; background: #383838; color: #eee; border: none; font-size: 15px; padding: 0 8px; }\n.lc-ws .p-strip .muted { color: #9a9a9a; font-size: 13px; }\n.lc-ws.phone .p-hint { display: block; position: absolute; left: 50%; top: calc(58px + var(--lc-st)); translate: -50% 0; z-index: 35; pointer-events: none;\n  background: rgba(0,0,0,.78); color: #fff; padding: 7px 14px; border-radius: 16px; font-size: 13px; white-space: nowrap;\n  opacity: 0; transition: opacity .3s; }\n.lc-ws.phone .p-hint.on { opacity: 1; }\n/* The ⋯ menu. */\n.lc-ws.phone .pm-back.on { display: block; position: absolute; inset: 0; z-index: 70; background: rgba(0,0,0,.5); }\n.lc-ws.phone .pmenu.on { display: flex; flex-direction: column; position: absolute; left: 0; top: 0; bottom: 0; width: min(300px, 84vw); z-index: 71; padding-top: calc(8px + var(--lc-st)) !important;\n  background: #2b2b2b; overflow-y: auto; box-shadow: 10px 0 30px rgba(0,0,0,.5); padding: 8px 0 20px; }\n.lc-ws .pmenu h4 { margin: 12px 16px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #888; font-weight: 600; }\n.lc-ws .pmenu button { background: transparent; border: none; border-radius: 0; text-align: left; padding: 12px 16px; font-size: 15px;\n  display: flex; justify-content: space-between; }\n.lc-ws .pmenu button .k { display: none; }\n.lc-ws .pmenu button.on::after { content: "✓"; color: var(--primary-color, #03a9f4); }\n.lc-ws.phone .mode-bar { top: 8px; }\n\n</style><div class="ws">\n    <div class="opts">\n      <button class="pm-btn" data-p="menu" title="Menu">⋯</button>\n      <span class="title">Layer Card</span>\n      <div class="menubar">\n        <div class="m" data-menu="file"><button>File</button><div class="menu">\n          <button data-a="new">New…</button>\n          <hr><button data-a="ai">✨ Describe it (AI builder)…</button>\n          <button data-a="gallery">Starter designs…</button>\n          <button data-a="import-design">Import design file…</button>\n          <button data-a="import-yaml">Paste YAML (card or view)…</button>\n          <button data-a="import-picture">Picture…</button>\n          <button data-a="import-layers">Photoshop or Figma (PSD, SVG)…</button>\n          <hr><button data-a="export">Export design…</button>\n          <button data-a="save-design">Save selection as my design…</button>\n          <hr><button data-a="copy-yaml">Copy card YAML</button>\n        </div></div>\n        <div class="m" data-menu="edit"><button>Edit</button><div class="menu">\n          <button data-a="undo">Undo <span class="k">Ctrl Z</span></button>\n          <button data-a="redo">Redo <span class="k">Ctrl Shift Z</span></button>\n          <hr><button data-a="copy">Copy <span class="k">Ctrl C</span></button>\n          <button data-a="paste">Paste <span class="k">Ctrl V</span></button>\n          <button data-a="duplicate">Duplicate <span class="k">Ctrl D</span></button>\n          <button data-a="delete">Delete <span class="k">Del</span></button>\n          <hr><button data-a="select-all">Select all <span class="k">Ctrl A</span></button>\n          <button data-a="deselect">Deselect <span class="k">Esc</span></button>\n          <hr><button data-a="repeat">Repeat for each entity…</button>\n          <button data-a="swap">Swap entities (another room)…</button>\n          <button data-a="missing">Fix missing entities…</button>\n          <hr><button data-a="group">Put in a folder <span class="k">Ctrl G</span></button>\n          <button data-a="ungroup">Take out of folder <span class="k">Ctrl Shift G</span></button>\n          <button data-a="forward">Bring forward <span class="k">Ctrl ]</span></button>\n          <button data-a="backward">Send backward <span class="k">Ctrl [</span></button>\n          <hr><button data-a="copy-style">Copy layer style</button>\n          <button data-a="paste-style">Paste layer style</button>\n          <hr><button data-a="history">History…</button>\n        </div></div>\n        <div class="m" data-menu="view"><button>View</button><div class="menu">\n          <button data-a="view-page">This card's view settings…</button>\n          <button data-a="scenes">Scenes (Magic Move)…</button>\n          <hr><button data-a="grid" class="tg">Grid</button>\n          <button data-a="rulers" class="tg">Rulers</button>\n          <button data-a="navigator" class="tg">Navigator</button>\n          <button data-a="conditions" class="tg">Show layers by their conditions</button>\n          <hr><button data-a="fit">Fit on screen <span class="k">Ctrl 0</span></button>\n          <button data-a="100">Actual pixels <span class="k">Ctrl 1</span></button>\n          <button data-a="preview">Preview <span class="k">P</span></button>\n        </div></div>\n        <div class="m" data-menu="config"><button>Config</button><div class="menu">\n          <button data-a="config">Preferences…</button>\n          <button data-a="config-look">Default look for new layers…</button>\n          <button data-a="config-styles">Saved styles and fonts…</button>\n        </div></div>\n        <div class="m" data-menu="help"><button>Help</button><div class="menu">\n          <button data-a="keys">Keyboard shortcuts <span class="k">?</span></button>\n          <button data-a="guide">Guide (opens GitHub)</button>\n          <button data-a="tips">Canvas tips</button>\n        </div></div>\n      </div>\n      <span class="vsep"></span>\n      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>\n      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>\n      <span style="width:8px"></span>\n      <button data-a="out" title="Zoom out (Ctrl -)">−</button>\n      <span class="zoom-val">100%</span>\n      <button data-a="in" title="Zoom in (Ctrl +)">+</button>\n      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>\n      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>\n      <span class="spacer"></span>\n      <span class="p-title">Layer Card</span><button class="p-prev" data-a="preview" title="Preview">▶</button>\n      <span class="ver"></span>\n      <button data-a="done" class="primary">Done</button>\n    </div>\n    <div class="tools">\n      <button data-t="move" class="on" title="Move (V)">✥</button>\n      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>\n      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>\n      <span class="sep"></span>\n      <button data-m="transform" title="Free Transform: slant and perspective (T or Ctrl+T)">⬚</button>\n      <button data-m="crop" title="Crop (C)">⛶</button>\n    </div>\n    <div class="view"><div class="cond-toggle" title="On: layers show or hide by their conditions, as on the dashboard. Off: every layer shows, so you can edit them all."><span class="cond-text"></span><span class="sw"></span></div><div class="mode-bar"><span class="mode-text"></span><button data-a="crop-trim" class="crop-only" title="Crop away a picture's see-through edges">✂ Crop to content</button><button data-a="mode-reset">Reset</button><button data-a="mode-cancel" class="anchor-only" title="Put the anchor back where it was (Esc)">✕ Cancel</button><button data-a="mode-done" class="primary">✓ Done (Enter)</button></div>\n      <div class="keys"><div class="sheet"><h3>Keyboard shortcuts</h3><div class="cols">${[["Move tool","V"],["Hand tool","H, or hold Space"],["Zoom tool","Z (Alt zooms out)"],["Free Transform","T or Ctrl+T"],["Crop","C"],["Finish transform or crop","Enter or Esc"],["Zoom in / out","Ctrl + / Ctrl −"],["Fit on screen","Ctrl 0"],["Actual pixels","Ctrl 1"],["Zoom at the pointer","Ctrl + wheel"],["Scroll","Wheel, Shift + wheel"],["Undo / redo","Ctrl Z / Ctrl Shift Z"],["Copy / paste layers","Ctrl C / Ctrl V"],["Duplicate layer","Ctrl D"],["Delete layer","Delete"],["Nudge 1 px (10 with Shift)","Arrow keys"],["Select several","Shift or Ctrl click"],["Pick one layer of a group","Alt click"],["Keep proportions","Shift + drag a corner"],["Resize from the centre","Alt + drag"],["Snap rotation to 15°","Shift + rotate"],["Turn snapping off","Hold Ctrl"],["Layer menu","Right-click"],["Gradient: add a colour","Click the gradient line"],["Gradient: remove a colour","Drag it off the line"],["This list","?"]].map(([t,e])=>`<div class="k"><span>${t}</span><kbd>${e}</kbd></div>`).join("")}</div></div></div>\n    </div>\n    <div class="side"><div class="p-head"><button data-p="back">‹ Canvas</button><span class="p-ht"></span></div>\n      <div class="nav"><div class="nav-head"><span>Navigator</span><button data-a="navigator" title="Fold or open the navigator">▾</button></div>\n        <div class="nav-box" title="Drag the red box to move around; click to jump there"><canvas></canvas></div>\n        <div class="nav-zoom"><span class="nav-pct">100%</span><span>▴</span><input type="range" min="-3" max="3" step="0.01" title="Zoom" /><span style="font-size:15px">▲</span></div>\n      </div>\n      <div class="side-ed"></div>\n    </div>\n    <div class="grip" title="Drag to make the side panel wider or narrower"></div>\n    \n  <div class="pbar">\n    <div class="p-tabs">\n      <button data-p="layers"><span class="ic">☰</span>Layers</button>\n      <button data-p="add"><span class="ic">＋</span>Add</button>\n      <button data-p="card"><span class="ic">⚙</span>Card</button>\n      <button data-p="scenes"><span class="ic">🎬</span>Scenes</button>\n    </div>\n    <div class="p-sel">\n      <div class="p-chips">\n        <button data-chip="move">Move</button><button data-chip="size">Size</button><button data-chip="style">Style</button>\n        <button data-chip="entity">Entity</button><button data-chip="tap">Tap</button><button data-p="settings">⋯ All settings</button>\n      </div>\n      <div class="p-strip"></div>\n      <div class="p-acts">\n        <button data-p="duplicate"><span class="ic">⧉</span>Copy</button>\n        <button data-p="forward"><span class="ic">⬆</span>Forward</button>\n        <button data-p="backward"><span class="ic">⬇</span>Back</button>\n        <button data-p="lock"><span class="ic">🔒</span>Lock</button>\n        <button data-p="delete"><span class="ic">🗑</span>Delete</button>\n        <button data-p="deselect"><span class="ic">✕</span>Done</button>\n      </div>\n    </div>\n  </div>\n  <div class="p-hint"></div>\n  <div class="pm-back"></div><div class="pmenu"></div>\n    <div class="status"><button class="perf light" data-a="perf" title="How hard a wall tablet works to show this card. Click for the heaviest layers">● Performance: Light</button>\n      <span class="st-size"></span><span class="st-layers"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span>\n      <span class="spacer"></span><span class="st-zoom"></span><button data-a="preview" title="Try it like on the device: scroll, tap, pinned layers">▶ Preview</button></div>\n  </div>`;const o=Fn.querySelector(".view"),s=Fn.querySelector(".keys"),a=Fn.querySelector(".cond-toggle"),r=()=>{a.classList.toggle("on",!n.showAll),a.querySelector(".cond-text").textContent=n.showAll?"Conditions off: showing every layer":"Conditions on"};r(),a.addEventListener("pointerdown",t=>t.stopPropagation(),!0),a.addEventListener("click",()=>{n.showAll=!n.showAll;try{const t=JSON.parse(localStorage.getItem("layer-card-view")??"{}");localStorage.setItem("layer-card-view",JSON.stringify({...t,showAll:n.showAll}))}catch{}r(),Ne("state")});const l=Fn.querySelector(".mode-bar");s.addEventListener("pointerdown",t=>{t.stopPropagation(),s.classList.remove("on")},!0);const c=t=>"transform"===t?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===t?"Crop: drag the edges in; Done shrinks the layer to what shows":"anchor"===t?"Anchor point: drag the target or click in the layer; ✓ to confirm":"",d=t=>{const e=Fn?.querySelector(".mode-bar .crop-only");e&&(e.style.display="crop"===t?"":"none");const i=Fn?.querySelector(".mode-bar .anchor-only");i&&(i.style.display="anchor"===t?"":"none")},h=()=>{const t=n.mode;Fn?.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t),d(t);const e=Fn?.querySelector(".mode-text");e&&(e.textContent=c(t))};n.addEventListener("state",h);const p=t=>{"move"!==t&&Te().selected<0&&(t="move"),n.mode=t,Fn.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t),d(t),Fn.querySelector(".mode-text").textContent=c(t),Ne("state")};Fn.querySelectorAll(".tools button[data-m]").forEach(t=>t.addEventListener("click",()=>p(n.mode===t.dataset.m?"move":t.dataset.m)));const u=()=>{"move"!==n.mode&&n.selected<0&&p("move")};n.addEventListener("select",u);const g=Fn.querySelector(".zoom-val"),m=Fn.querySelector(".st-zoom");Dn=document.createElement("layer-card"),Dn.expanded=!0,Dn.preview=!0,Dn.setConfig(JSON.parse(n.configJson)),t&&(Dn.hass=t),o.appendChild(Dn),Dn.addEventListener("lc-zoom",t=>{const e=`${Math.round(100*t.detail.scale)}%`;g.textContent=e,m.textContent=e}),In=document.createElement("layer-card-editor"),In.workspace=!0,i&&(In.lovelace=i),t&&(In.hass=t),In.setConfig(JSON.parse(n.configJson)),Fn.querySelector(".side-ed").appendChild(In);const f=Fn.querySelector(".ws"),b=Fn.querySelector(".grip"),y=t=>f.style.setProperty("--lc-side",`${Math.round(Math.min(Math.max(t,300),window.innerWidth-360))}px`),v=Number(localStorage.getItem("layer-card-side"));v?y(v):window.matchMedia("(pointer: coarse)").matches&&window.innerWidth>700&&window.innerWidth<900&&y(340),b.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),b.setPointerCapture(t.pointerId),b.classList.add("on");const e=t=>y(window.innerWidth-t.clientX),i=()=>{b.classList.remove("on"),b.removeEventListener("pointermove",e),b.removeEventListener("pointerup",i);try{localStorage.setItem("layer-card-side",String(parseFloat(f.style.getPropertyValue("--lc-side"))))}catch{}window.dispatchEvent(new Event("resize"))};b.addEventListener("pointermove",e),b.addEventListener("pointerup",i)});let _="move",x=!1,w=!1;const $=t=>{_=t,Fn.querySelectorAll(".tools button").forEach(e=>e.classList.toggle("on",e.dataset.t===t)),k()},k=()=>{const t=x?"hand":_;o.classList.toggle("hand","hand"===t),o.classList.toggle("zoom","zoom"===t),o.classList.toggle("out","zoom"===t&&w)};Fn.querySelectorAll(".tools button").forEach(t=>t.addEventListener("click",()=>$(t.dataset.t)));const S=t=>{const e=o.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]},M=document.createElement("div");M.className="drop-hint",M.innerHTML="<span>Drop to add as a picture layer</span>",o.appendChild(M);const C=document.createElement("div");C.className="drop-target",C.innerHTML="<span></span>",o.appendChild(C);let E=0;const L=t=>nn(t.dataTransfer)&&!(t.dataTransfer?.types??[]).includes("text/x-layer-card"),A=(t,e,i)=>t.width>0&&e>=t.left&&e<=t.right&&i>=t.top&&i<=t.bottom,T=(t,e)=>{const i=In,n=[...Dn?.shadowRoot?.querySelectorAll(".layer[data-layer]:not(.ghost)")??[]].reverse();for(const o of n){const n=o.getBoundingClientRect();if(!A(n,t,e))continue;const s=Number(o.dataset.layer);let a,r=n;const l=o.querySelector("layer-card-control");if(l?.shadowRoot){let i;for(const n of l.shadowRoot.querySelectorAll("[data-part]")){const o=n.getBoundingClientRect();A(o,t,e)&&(!i||o.width*o.height<i.r.width*i.r.height)&&(i={el:n,r:o})}i&&(a=i.el.getAttribute("data-part")??void 0,r=i.r)}const c=i?.dropInfo?.(s,a);if(c)return{i:s,part:c.part,label:c.label,box:r}}},N=t=>{if(o.classList.toggle("on-layer",!!t),!t)return;const e=o.getBoundingClientRect();Object.assign(C.style,{left:t.box.left-e.left+"px",top:t.box.top-e.top+"px",width:`${t.box.width}px`,height:`${t.box.height}px`}),C.querySelector("span").textContent=t.label},z=()=>{E=0,o.classList.remove("dropping"),N(void 0)};let P;Fn.addEventListener("dragenter",t=>{L(t)&&(E++,o.classList.add("dropping"))}),Fn.addEventListener("dragleave",()=>{--E<=0&&z()}),Fn.addEventListener("dragover",t=>{if(!L(t))return;const e=t.composedPath()[0];e&&/^(INPUT|TEXTAREA)$/.test(e.tagName)&&"file"!==e.getAttribute("type")||(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"),N(o.contains(t.composedPath()[0])||t.composedPath().includes(o)?T(t.clientX,t.clientY):void 0))}),Fn.addEventListener("drop",t=>{if(z(),t.defaultPrevented||!L(t))return;const e=t.composedPath().includes(o)?T(t.clientX,t.clientY):void 0,i=an(t.dataTransfer);t.preventDefault();const n=In;if(!i.length||!n?.importDropped)return;const s=Dn?.shadowRoot?.querySelector(".canvas"),a=s?.getBoundingClientRect(),r=a&&a.width&&a.height&&t.clientX>=a.left&&t.clientX<=a.right&&t.clientY>=a.top&&t.clientY<=a.bottom?{x:100*(t.clientX-a.left)/a.width,y:100*(t.clientY-a.top)/a.height}:void 0;if(e&&n.dropOnLayer)return n.dropOnLayer(i,e.i,e.part,t.clientX,t.clientY,r);n.importDropped(i,r)}),window.addEventListener("dragend",z),o.addEventListener("pointerdown",t=>{const e=x?"hand":_;if("move"!==e||1===t.button){if(t.stopPropagation(),t.preventDefault(),"zoom"===e&&0===t.button){const[e,i]=S(t);return void Dn.zoomBy(t.altKey?1/1.5:1.5,e,i)}P={x:t.clientX,y:t.clientY,id:t.pointerId},o.setPointerCapture(t.pointerId),o.classList.add("panning")}},!0),o.addEventListener("pointermove",t=>{P&&t.pointerId===P.id&&(Dn.panBy(t.clientX-P.x,t.clientY-P.y),P.x=t.clientX,P.y=t.clientY)});const O=t=>{P&&t.pointerId===P.id&&(P=void 0,o.classList.remove("panning"))};o.addEventListener("pointerup",O),o.addEventListener("pointercancel",O),o.addEventListener("wheel",t=>{if(t.preventDefault(),t.ctrlKey||t.metaKey){const[e,i]=S(t);Dn.zoomBy(Math.exp(.0025*-t.deltaY),e,i)}else t.shiftKey?Dn.panBy(-t.deltaY,0):Dn.panBy(-t.deltaX,-t.deltaY)},{passive:!1});const R=t=>{if("in"===t)Dn.zoomBy(1.25);else if("out"===t)Dn.zoomBy(.8);else if("fit"===t)Dn.zoomTo(0);else if("100"===t)Dn.zoomTo(1);else if("undo"===t)n.dispatchEvent(new CustomEvent("undo"));else if("redo"===t)n.dispatchEvent(new CustomEvent("redo"));else if("done"===t)Fn?.close();else if("keys"===t)s.classList.toggle("on");else if("preview"===t)st();else if("mode-done"===t)p("move");else if("mode-reset"===t)n.dispatchEvent(new CustomEvent("mode-reset",{detail:n.mode}));else if("mode-cancel"===t)n.dispatchEvent(new CustomEvent("mode-cancel",{detail:n.mode})),p("move");else if("navigator"===t){U=!U,D.classList.toggle("folded",!U);try{localStorage.setItem("layer-card-nav",U?"1":"0")}catch{}F(),G()}else"conditions"===t?a.click():"guide"===t?window.open("https://github.com/wayj84/layer-card#readme","_blank","noopener"):n.dispatchEvent(new CustomEvent("menu",{detail:t}));F()};Fn.querySelectorAll(".opts button[data-a], .mode-bar button, .status button, .nav-head button").forEach(t=>t.addEventListener("click",e=>{e.stopPropagation(),B(),R(t.dataset.a)}));const j=[...Fn.querySelectorAll(".menubar > .m")],B=()=>j.forEach(t=>t.classList.remove("open")),F=()=>{const t={grid:n.grid>0,rulers:n.rulers,navigator:U,conditions:!n.showAll};Fn?.querySelectorAll(".menu button.tg").forEach(e=>e.classList.toggle("on",!!t[e.dataset.a]))};j.forEach(t=>{const e=t.querySelector(":scope > button");e.addEventListener("click",e=>{e.stopPropagation();const i=t.classList.contains("open");B(),i||(F(),t.classList.add("open"))}),e.addEventListener("pointerenter",()=>{j.some(t=>t.classList.contains("open"))&&!t.classList.contains("open")&&(B(),F(),t.classList.add("open"))})}),Fn.addEventListener("pointerdown",t=>{t.composedPath().some(t=>t?.classList?.contains?.("m"))||B()},!0),Fn.querySelector(".ver").textContent=`v${window.__layerCardVersion??""}`;const D=Fn.querySelector(".nav"),I=D.querySelector(".nav-box"),q=D.querySelector("canvas"),H=D.querySelector(".nav-zoom input"),W=D.querySelector(".nav-pct");let U="0"!==localStorage.getItem("layer-card-nav");D.classList.toggle("folded",!U);const J=new Map,Y=t=>{let e=J.get(t);return e||(e=new Image,e.onload=()=>G(),e.src=t,J.set(t,e)),e.complete&&e.naturalWidth?e:void 0},V=()=>{const t=Dn?.viewInfo,e=I.clientWidth,i=I.clientHeight;if(!(t&&t.canvasW&&t.canvasH&&e&&i))return;const n=Math.min((e-12)/t.canvasW,(i-12)/t.canvasH);return{v:t,k:n,x0:(e-t.canvasW*n)/2,y0:(i-t.canvasH*n)/2,W:e,H:i}},G=()=>{if(!U||!Fn)return;const t=V(),e=window.devicePixelRatio||1;q.width=Math.round(I.clientWidth*e),q.height=Math.round(I.clientHeight*e);const i=q.getContext("2d");if(!i||!t)return;i.scale(e,e);const{v:o,k:s,x0:a,y0:r}=t;let l;try{l=JSON.parse(n.configJson??"null")}catch{l=void 0}const c=t=>"string"!=typeof t||/^(default|transparent|none)$/.test(t)?void 0:t;i.fillStyle=c(l?.background)??l?.background_gradient?.colors?.[0]??"#3a3a3a",i.fillRect(a,r,o.canvasW*s,o.canvasH*s);const d=l?.background_image?.url?Y(l.background_image.url):void 0;d&&i.drawImage(d,a,r,o.canvasW*s,o.canvasH*s),(l?.layers??[]).forEach((t,e)=>{const o=n.rects[e];if(!o||!o.width||!o.height||t.hidden||t.folder||t.adjust)return;const l=a+o.left*s,d=r+o.top*s,h=o.width*s,p=o.height*s,u=t.picture?.url&&!/\{\{/.test(t.picture.url)?Y(t.picture.url):void 0;if(u)return void i.drawImage(u,l,d,h,p);const g=c(t.shape?.fill)??t.shape?.gradient?.colors?.[0]??c(t.background);t.text?(i.fillStyle=c(t.text.color)??c(t.color)??"rgba(255,255,255,.8)",i.fillRect(l,d+.3*p,.8*h,Math.max(1.5,.4*p))):(i.fillStyle=g??"rgba(255,255,255,.16)",i.fillRect(l,d,h,p))});const h=Math.max(0,-o.offsetX/o.scale),p=Math.max(0,-o.offsetY/o.scale),u=Math.min(o.canvasW,-o.offsetX/o.scale+o.viewW/o.scale)-h,g=Math.min(o.canvasH,-o.offsetY/o.scale+o.viewH/o.scale)-p;i.strokeStyle="#e53935",i.lineWidth=2,u>0&&g>0&&i.strokeRect(a+h*s+1,r+p*s+1,Math.max(2,u*s-2),Math.max(2,g*s-2)),H.value=String(Math.log2(o.scale)),W.textContent=`${Math.round(100*o.scale)}%`},X=t=>{const e=V();if(!e||!Dn)return;const i=I.getBoundingClientRect(),n=(t.clientX-i.left-e.x0)/e.k,o=(t.clientY-i.top-e.y0)/e.k,{v:s}=e;Dn.panBy(s.viewW/2-n*s.scale-s.offsetX,s.viewH/2-o*s.scale-s.offsetY)};I.addEventListener("pointerdown",t=>{t.preventDefault(),I.setPointerCapture(t.pointerId),X(t);const e=t=>X(t),i=()=>{I.removeEventListener("pointermove",e),I.removeEventListener("pointerup",i)};I.addEventListener("pointermove",e),I.addEventListener("pointerup",i)}),H.addEventListener("input",()=>Dn?.zoomTo(2**Number(H.value)));const K=Fn.querySelector(".st-size"),Z=Fn.querySelector(".st-layers"),Q=Fn.querySelector(".perf"),tt=()=>{if(!Fn)return;let t;try{t=JSON.parse(n.configJson??"null")}catch{t=void 0}const e=t?kn(t,n.layout||void 0):void 0,i=n.layout?(t?.layouts??[]).find(t=>t.id===n.layout)?.name??n.layout:"",o=e?(e.pages??1)*(e.pages_across??1):1,s="map"===t?.movement?"map":(e?.pages_across??1)>1?"across":"down";K.textContent=e?`${Sn(e)} × ${Mn(e)} px${o>1?" · "+("map"===s?`${e.pages_across??1}×${e.pages??1} screens`:`${o} pages ${s}`):""}${i?` · ${i}`:""}`:`Fluid · ${Math.round(n.canvas.width)} × ${Math.round(n.canvas.height)} px`;const a=t?.layers?.length??0,r=n.multi.length||(n.selected>=0?1:0);Z.textContent=`${a} layer${1===a?"":"s"}${r?` · ${r} selected`:""}`;const l=t?Rn(t):void 0;l&&(Q.className=`perf ${l.level}`,Q.textContent="● Performance: "+("light"===l.level?"Light":"medium"===l.level?"Medium":"Heavy")),G()},et=()=>tt();["select","multi","measured","state","config-json"].forEach(t=>n.addEventListener(t,et)),Dn.addEventListener("lc-view",()=>G());const it=new ResizeObserver(()=>G());let nt;it.observe(I),requestAnimationFrame(()=>tt());const ot=()=>{nt?.remove(),nt=void 0},st=()=>{ot();const t=JSON.parse(n.configJson??"{}"),e=n.layout||"",i=kn(t,e||void 0),s=i?.width||390,a=i?Mn(i):700,r=o.getBoundingClientRect(),l=Math.min((r.width-80)/s,(r.height-110)/a,1.2);nt=document.createElement("div"),nt.className="pv",nt.innerHTML=`<div class="pv-bar"><span>Preview${e?`: ${(t.layouts??[]).find(t=>t.id===e)?.name??e}`:""} · scroll and tap like on the device</span><button class="primary">Done (Esc)</button></div>\n      <div class="pv-phone" style="width:${Math.round(s*l)}px;height:${Math.round(a*l)}px"><div class="pv-scroll"></div></div>`;const c=document.createElement("layer-card");c.forceLayout=e,c.setConfig({...t,fit:"width"});const d=Dn?._hass;d&&(c.hass=d),nt.querySelector(".pv-scroll").appendChild(c),nt.querySelector("button").addEventListener("click",ot),nt.addEventListener("pointerdown",t=>t.stopPropagation()),nt.addEventListener("wheel",t=>t.stopPropagation()),o.appendChild(nt)},at=Bn({dialog:Fn,view:o,card:()=>Dn,editor:()=>In,hass:()=>Dn?.hass,act:t=>R(t),flags:()=>({grid:n.grid>0,rulers:n.rulers,navigator:U,conditions:!n.showAll}),tool:()=>_}),rt=t=>{if(w=t.altKey,nt)return void("Escape"===t.key&&(t.preventDefault(),t.stopPropagation(),ot()));if("Escape"===t.key&&j.some(t=>t.classList.contains("open")))return t.preventDefault(),t.stopPropagation(),void B();if((t=>{const e=t.composedPath()[0];return!!e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||!!e.closest?.(".cm-editor"))})(t))return;const e=t.key.toLowerCase();if("?"===t.key)return s.classList.toggle("on"),void t.preventDefault();if(("Enter"===t.key||"Escape"===t.key)&&("move"!==n.mode||s.classList.contains("on")))return t.preventDefault(),t.stopPropagation(),s.classList.remove("on"),"Escape"===t.key&&"anchor"===n.mode&&n.dispatchEvent(new CustomEvent("mode-cancel",{detail:n.mode})),void p("move");if((t.ctrlKey||t.metaKey)&&"t"===e)return t.preventDefault(),void p("transform"===n.mode?"move":"transform");if(t.ctrlKey||t.metaKey){const i={"=":"in","+":"in","-":"out",0:"fit",1:"100"};return i[e]&&(t.preventDefault(),t.stopPropagation(),R(i[e])),void k()}if(" "===t.key)return x||(x=!0,k()),void t.preventDefault();"v"===e?$("move"):"h"===e?$("hand"):"z"===e?$("zoom"):"t"!==e||t.altKey?"c"!==e||t.altKey||p("crop"===n.mode?"move":"crop"):p("transform"===n.mode?"move":"transform"),k()},lt=t=>{w=t.altKey," "===t.key&&(x=!1),k()};window.addEventListener("keydown",rt,!0),window.addEventListener("keyup",lt,!0),qn=()=>{window.removeEventListener("dragend",z),window.removeEventListener("keydown",rt,!0),window.removeEventListener("keyup",lt,!0),n.removeEventListener("select",u),n.removeEventListener("state",h),["select","multi","measured","state","config-json"].forEach(t=>n.removeEventListener(t,et)),it.disconnect(),at(),n.mode="move"},Fn.addEventListener("cancel",t=>{(nt||P||"move"!==n.mode||s.classList.contains("on")||n.modal||j.some(t=>t.classList.contains("open")))&&t.preventDefault()}),Fn.addEventListener("close",()=>{const t=Fn;qn?.(),qn=void 0,Fn=void 0,Dn=void 0,In=void 0,t?.remove(),n.dispatchEvent(new CustomEvent("state"))}),Fn.addEventListener("config-changed",t=>t.stopPropagation()),Fn.addEventListener("keydown",t=>t.stopPropagation()),Fn.addEventListener("keyup",t=>t.stopPropagation()),(e??document.body).appendChild(Fn),Fn.showModal()}(this.hass,this.renderRoot,this.lovelace)}>Edit</button>
        <div class="muted">${e} layer${1===e?"":"s"}${t?H` · canvas ${t.width} × ${t.height} px`:" · fluid canvas"}</div>
      </div>`}return this._galleryOffered||0!==this._config.layers.length?this._galleryOffered=!0:(this._galleryOffered=!0,queueMicrotask(()=>this._openGallery())),this._checkDraft(),H`
      <div class="editor">
        <div class="panels">
          ${this._renderDraftOffer()}
          ${this._popped("layers")?J:this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
        ${this._renderFloats()}
        ${this._menu?this._renderMenu():J}
        ${this._dropMenu?this._renderDropMenu():J}
        ${this._modal?this._renderModal():J}
        ${this._inline?this._renderInlineText():J}
      </div>
    `}_renderInlineText(){const t=this._inline,e=this._layers[t.index];if(!e?.text)return queueMicrotask(()=>this._closeInline()),H``;const i=e.text,n=t.scale,o=t.w*n,s=t.h*n,a=t.cx-o/2,r=t.cy-s/2,l=`left:${(o-t.w)/2}px;top:${(s-t.h)/2}px;width:${t.w}px;height:${t.h}px;transform:scale(${n}) rotate(${t.rotation}deg);transform-origin:center`;return H`<div class="inline-back" @pointerdown=${()=>this._closeInline()}></div>
      <div class="inline-text" style="left:${a}px;top:${r}px;width:${o}px;height:${s}px"
        @keydown=${t=>{"Escape"!==t.key&&t.stopPropagation()}}>
        <layer-card-rte inline .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
          .baseFont=${i.font} .baseColor=${i.color} .textCss=${t.css} .boxStyle=${l} .selectAll=${t.selectAll}
          @content-changed=${e=>{const i=this._layers[t.index]?.text;i&&i.content!==e.detail&&this._patchLayer(t.index,{text:{...i,content:e.detail}})}}></layer-card-rte>
      </div>`}_renderCanvasUnit(){return H`
        ${this._renderCardSettings()}
        ${this._renderLayouts()}
        ${this._config.design?J:this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${t=>this._setView({grid:Number(t.target.value)})}>
              ${[0,5,10,20,25,50].map(t=>H`<option value=${t} ?selected=${Te().grid===t}>${t?`${t} px`:"Off"}</option>`)}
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
        </div>`}_renderWidthControl(){const t="auto"===this._widthMode?this._dashWidth?`Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`:"Card not found on the dashboard, so the preview's own width is used":"fit"===this._widthMode?"Laid out at the preview's own width":`Laid out at ${this._customWidth}px and scaled to fit`,e=t=>{this._widthMode=t,Te().widthMode=t,this._detectDashWidth(),Ne("state")};return H`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${t=>e(t.target.value)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?H`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${t=>{this._customWidth=Number(t.target.value)||1200,Te().customWidth=this._customWidth,Ne("state")}} /><span class="muted">px</span>`:J}
      <span class="muted">${t}</span>
    </div>`}_renderCanvasSettings(){const t=this._config,e=t.design,i=e?e.preset&&Ie.some(t=>t.id===e.preset)?e.preset:"custom":"fluid",n=e?.orientation??(e&&e.width>=e.height?"landscape":"portrait"),o=t=>{if("fluid"===t)return this._patchCard({design:void 0,fit:void 0});if("custom"===t)return this._patchCard({design:{preset:"custom",width:e?.width??1280,height:e?.height??800}});const i=Ie.find(e=>e.id===t);this._patchCard({design:{preset:i.id,orientation:i.orientation,...qe(i,i.orientation)},aspect_ratio:void 0,height:void 0})},s=t=>{if(!e)return;const i=Ie.find(t=>t.id===e.preset),n=i?qe(i,t):{width:"portrait"===t?Math.min(e.width,e.height):Math.max(e.width,e.height),height:"portrait"===t?Math.max(e.width,e.height):Math.min(e.width,e.height)};this._patchCard({design:{...e,orientation:t,...n}})};return H`
      <label>Canvas
        <select @change=${t=>o(t.target.value)}>
          <option value="fluid" ?selected=${"fluid"===i}>Fluid (fills the width)</option>
          ${Ie.map(t=>H`<option value=${t.id} ?selected=${i===t.id}>${t.label}</option>`)}
          <option value="custom" ?selected=${"custom"===i}>Custom size</option>
        </select>
      </label>
      ${e?H`${"custom"===i?H`<label>Width (px)
                    <input type="number" min="100" .value=${String(e.width)}
                      @change=${t=>this._patchCard({design:{...e,width:Number(t.target.value)||e.width}})} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(e.height)}
                      @change=${t=>this._patchCard({design:{...e,height:Number(t.target.value)||e.height}})} />
                  </label>`:J}
            <label>Orientation
              <select @change=${t=>s(t.target.value)}>
                <option value="landscape" ?selected=${"landscape"===n}>Landscape</option>
                <option value="portrait" ?selected=${"portrait"===n}>Portrait</option>
              </select>
            </label>
            <label>Fit
              <select @change=${t=>this._patchCard({fit:"screen"===t.target.value?"screen":void 0})}>
                <option value="width" ?selected=${"screen"!==t.fit}>Fill the card's width</option>
                <option value="screen" ?selected=${"screen"===t.fit}>Fit the screen (no scrolling)</option>
              </select>
            </label>
            <div class="muted design-size">Designed at ${e.width} × ${e.height} px, scaled as one piece.</div>`:H`<label>Shape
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
    `}_selectAll(){const t=this._layers.map((t,e)=>e).filter(t=>!this._layers[t].locked);t.length&&(this._setMulti(t.length>1?t:[]),this._select(t[t.length-1]))}_importPicture(){const t=document.createElement("input");t.type="file",t.accept="image/*",t.multiple=!0,t.onchange=()=>{const e=Array.from(t.files??[]);e.length&&this.importDropped(e.map(t=>({kind:"file",file:t})))},t.click()}async importDropped(t,e){if(!t.length||!this._config)return;const i=t=>"file"===t.kind?t.file:void 0,n=t.map(i).find(t=>t&&/\.psd$/i.test(t.name));if(n)return this._openLayered(n);const o=t.map(i).find(t=>t&&(/\.json$/i.test(t.name)||"application/json"===t.type));if(o){try{this._openDesign(Vs(await o.text(),this._hass))}catch(t){this._note=t.message}return}const s={width:Te().canvas.width||1e3,height:Te().canvas.height||600},a=[],r=[];let l=0;for(const[i,n]of t.entries()){this._note=t.length>1?`Adding picture ${i+1} of ${t.length}…`:"Adding the picture…",this.requestUpdate();try{const{url:t,size:o,name:r,linked:c}=await this._resolvePicture(n);c&&l++;const d={x:(e?.x??50)+3*i,y:(e?.y??50)+3*i};a.push({name:r,picture:{url:t,fit:"contain"},...gn(o,s,d)})}catch(t){r.push(`${"file"===n.kind?n.file.name:sn(n.url)} (${t.message})`)}}a.length&&this._insertLayers(a);const c=a.length;this._note=[c?`Added ${c} picture${c>1?"s":""}`:"",l?(1===c?"it's":`${l} ${1===l?"is":"are"}`)+" linked to the web address, because that site doesn't allow copying":"",r.length?`couldn't add ${r.join(", ")}`:""].filter(Boolean).join("; "),this.requestUpdate()}async _resolvePicture(t){const e="file"===t.kind?sn(t.file.name):t.name??sn(t.url);let i="file"===t.kind?t.file:void 0;if("url"===t.kind){if(function(t){if(t.startsWith("/")&&!t.startsWith("//"))return!0;try{return new URL(t).origin===location.origin}catch{return!1}}(t.url))return{url:un(t.url),size:await pn(t.url),name:e,linked:!1};try{i=await async function(t,e="picture"){const i=await fetch(t,t.startsWith("http")?{mode:"cors",credentials:"omit"}:void 0);if(!i.ok)throw new Error(`${i.status}`);const n=await i.blob(),o=n.type||(/\.svg(\?|$)/i.test(t)?"image/svg+xml":"");if(!o.startsWith("image/"))throw new Error("not a picture");const s=o.split("/")[1]?.replace("svg+xml","svg").replace("jpeg","jpg")??"png";return new File([n],`${e.replace(/[^\w -]+/g,"").trim()||"picture"}.${s}`,{type:o})}(t.url,e)}catch{const i=await pn(t.url);if(!i)throw new Error("not a picture");return{url:t.url,size:i,name:e,linked:!0}}}const n=await hn(i,{trim:!1!==Uo().trim_import});return{url:await this._keepPicture(n.file),size:{width:n.width,height:n.height},name:e,linked:!1}}async _keepPicture(t){const e=this._hass;return e?.fetchWithAuth?this._upload(t):new Promise((e,i)=>{const n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>i(n.error),n.readAsDataURL(t)})}_insertLayers(t){if(1===t.length)return this._insertLayer(t[0]);this._multi.length&&this._setMulti([]);const e=this._layers,i=e[this._selected],n=i?.folder?i.id:i?.parent&&e[En(e).get(i.parent)??-1]?.folder?i.parent:void 0,o=[...e,...t.map(t=>this._withLook(n?{...t,parent:n}:t))];this._setLayers(o),this._setMulti(t.map((t,i)=>e.length+i)),this._select(o.length-1),this._panel="shape"}_insertLayer(t,e="shape"){this._multi.length&&this._setMulti([]);const i=this._layers,n=i[this._selected],o=n?.folder?n.id:n?.parent&&i[En(i).get(n.parent)??-1]?.folder?n.parent:void 0;o&&!t.folder&&(t.parent=o);let s=t;for(let t=0;t<12&&!s.folder&&i.some(t=>t.parent===s.parent&&!t.folder&&String(t.x)===String(s.x)&&String(t.y)===String(s.y));t++)s=To(s);const a=[...i,this._withLook(s)];this._setLayers(a),this._select(a.length-1),this._panel=e}_withLook(t){const e=Uo().look;if(!e)return t;const i={...t};return i.text&&(i.text={...i.text},e.font&&!i.text.font&&(i.text.font=e.font),e.text_color&&!i.text.color&&(i.text.color=e.text_color)),i.control&&(e.accent&&void 0===i.control.color&&(i.control={...i.control,color:e.accent}),e.background&&void 0===i.background&&(i.background=e.background),e.text_color&&void 0===i.color&&(i.color=e.text_color),e.font&&void 0===i.font&&(i.font=e.font)),i.shape&&e.accent&&i.shape.fill&&!i.shape.gradient&&(i.shape={...i.shape,fill:e.accent}),i.card&&(e.background&&void 0===i.background&&(i.background=e.background),e.text_color&&void 0===i.color&&(i.color=e.text_color),e.font&&void 0===i.font&&(i.font=e.font)),void 0!==e.radius&&void 0===i.radius&&(i.card||i.picture||i.video)&&(i.radius=e.radius),!e.shadow||i.adjust||i.folder||i.effects&&i.effects.length||(i.effects=[{type:"drop_shadow",x:0,y:4,blur:14,color:"rgba(0,0,0,0.35)"}]),i}_fontField(t,e,i){const n=Uo().fonts??[],o="lc-font-list";return H`<label>${t} <input type="text" list=${o} placeholder="Theme font" .value=${e??""}
        style=${e?`font-family:'${e}'`:""}
        @change=${t=>{const e=t.target.value.trim();e&&Ti([e]),i(e||void 0)}} /></label>
      <datalist id=${o}>${[...n,...Ci.filter(t=>!n.includes(t))].map(t=>H`<option value=${t}></option>`)}</datalist>`}_renderYamlImport(){const t=this._yamlText,e="string"==typeof t?(()=>{try{return t.trim()?JSON.parse(t):void 0}catch{return}})():t,i=!!e&&"object"==typeof e;return H`<div class="yaml-import">
      <div class="muted">Paste the YAML of a card (a grid, a stack, anything), a list of cards, or a whole view from a dashboard's raw configuration editor.</div>
      ${customElements.get("ha-yaml-editor")?H`<ha-yaml-editor .hass=${this._hass} @value-changed=${t=>{t.stopPropagation(),this._yamlText=!1===t.detail.isValid?"":t.detail.value}}></ha-yaml-editor>`:H`<textarea rows="12" placeholder='{"type": "grid", "cards": [...]}' @input=${t=>this._yamlText=t.target.value}></textarea>
            <div class="muted">Home Assistant's YAML editor isn't here, so paste JSON.</div>`}
      <div class="actions">
        <button class="primary-btn" ?disabled=${!i||!!this._yamlBusy} title="One layer for each card, laid out like on the dashboard, in a new folder"
          @click=${()=>this._runDeconstruct(e)}>${this._yamlBusy||"⧉ Deconstruct into layers"}</button>
        <button ?disabled=${!i||!!this._yamlBusy||Array.isArray(e)||!e?.type} title="Keep it as one card in one layer"
          @click=${()=>{this._insertLayer({name:String(e.type).replace(/^custom:/,""),card:e,x:5,y:5,width:90,height:"auto"},"card"),this._openModal(void 0)}}>Add as one card</button>
      </div>
    </div>`}async _runDeconstruct(t){const e=Te(),i=this._config?.design,n=i?.width||e.canvas.width||1e3,o=i?.height||e.canvas.height||600;this._yamlBusy="Measuring each card…";try{const{layers:e,height:i}=await Qo(t,n,this._hass);if(!e.length)return this._yamlBusy="",void(this._note="No cards found in that YAML");const s=Math.min(1,o/Math.max(1,i)),a=(t,e)=>No(parseFloat(t)*s*100/e),r={name:"Deconstructed",id:Nn("folder"),folder:{}},l=e.map(t=>({...t,parent:r.id,x:a(String(t.x),n),y:a(String(t.y),o),width:a(String(t.width),n),height:a(String(t.height),o)}));this._setMulti([]);const c=[...this._layers,r,...l];this._setLayers(c),this._select(this._layers.length-l.length-1),this._note=`${l.length} cards, each in its own layer${s<1?` (shrunk to ${Math.round(100*s)}% to fit)`:""}`,this._openModal(void 0)}catch(t){this._note=`Couldn't take it apart: ${t.message}`}this._yamlBusy=""}async _loadMyDesigns(){const t=this._hass?.connection;try{const e=await(t?.sendMessagePromise?.({type:"frontend/get_user_data",key:"layer_card_designs"}));Array.isArray(e?.value)&&(this._myDesigns=e.value)}catch{try{this._myDesigns=JSON.parse(localStorage.getItem("layer-card-designs")??"[]")}catch{}}}_storeMyDesigns(t){this._myDesigns=t;try{localStorage.setItem("layer-card-designs",JSON.stringify(t))}catch{}const e=this._hass?.connection;e?.sendMessagePromise?.({type:"frontend/set_user_data",key:"layer_card_designs",value:t})?.catch(()=>{})}_renderSaveDesign(){const t=this._selection(),e=!t.length,i=e?this._layers.map((t,e)=>e):[...new Set(t.flatMap(t=>[t,...An(this._layers,t)]))].sort((t,e)=>t-e),n=this._hass?.states??{},o=Object.keys(n).length>0,s=Ds(t.length?i.map(t=>this._layers[t]):this._config).sort((t,e)=>Number(o&&!!n[t])-Number(o&&!!n[e]));return H`<div class="save-design">
      <div class="muted">${e?"The whole card":`${i.length} selected layer${1===i.length?"":"s"}`} will be saved to your designs, in your Home Assistant account.
        When you use it again you pick the entities for it${s.length?H` (it uses ${s.length}: ${s.slice(0,4).join(", ")}${s.length>4?"…":""})`:""}.</div>
      <label>Name <input type="text" class="dname" placeholder="e.g. Room status pills" /></label>
      <label>Description <input type="text" class="ddesc" placeholder="optional" /></label>
      <div class="actions"><button class="primary-btn" @click=${t=>{const n=t.target.closest(".save-design"),o=n.querySelector(".dname").value.trim()||"My design",s=n.querySelector(".ddesc").value.trim(),a=JSON.parse(JSON.stringify(i.map(t=>this._layers[t]))),r=new Set(a.map(t=>t.id).filter(Boolean));for(const t of a)t.parent&&!r.has(t.parent)&&delete t.parent;const l=e?{...this._config,layers:a}:{type:"custom:layer-card",design:this._config.design,layers:a},{type:c,...d}=l,h={layer_card_design:1,id:`my-${Date.now().toString(36)}`,name:o,description:s||void 0,config:d,slots:Gs(d,this._hass),assets:{}};this._storeMyDesigns([h,...this._myDesigns.filter(t=>t.name!==o)]),this._note=`Saved “${o}” to your designs`,this._openModal(void 0)}}>Save</button></div>
    </div>`}_openRepeat(){this._selected<0?this._note="Select the layer to repeat first: a slider, button or card that uses one entity.":(this._repeat={...this._repeat,ents:[]},this._openModal({kind:"repeat",index:this._selected}))}_renderRepeat(){const t=this._modal?.index??-1,e=this._layers[t];if(!e)return H`<div class="muted">Select a layer first.</div>`;const i=Ds([e,...An(this._layers,t).map(t=>this._layers[t])]),n=i[0];if(!n)return H`<div class="muted">This layer doesn't use an entity, so there is nothing to repeat it for.</div>`;const o=n.split(".")[0],s=this._repeat,a=t=>this._repeat={...s,...t},r=Object.values(this._hass?.areas??{}),l=this._entityIds().filter(t=>t.startsWith(`${o}.`)&&t!==n);return H`<div class="swap">
      <div class="muted">Makes a copy of “${e.name??"this layer"}” for each entity you pick, pointed at it, lined up after the original. ${i.length>1?`Only ${n} changes; its other entities stay.`:""}</div>
      ${r.length?H`<label>Every ${o.replace(/_/g," ")} in a room <select @change=${t=>{const e=t.target.value;e&&a({ents:l.filter(t=>Us(t,this._hass)===e)})}}><option value="">Pick a room…</option>${r.map(t=>H`<option value=${t.area_id}>${t.name}</option>`)}</select></label>`:J}
      ${so(this._hass,ao([o],!0),s.ents,t=>a({ents:Array.isArray(t)?t:[]}),{label:"Entities",fallback:()=>H`<div class="rep-list">${l.map(t=>H`<label class="check"><input type="checkbox" .checked=${s.ents.includes(t)}
            @change=${e=>a({ents:e.target.checked?[...s.ents,t]:s.ents.filter(e=>e!==t)})} />
            ${this._hass?.states?.[t]?.attributes?.friendly_name??t}</label>`)}</div>`})}
      <div class="grid2">
        <label>Lay them out <select @change=${t=>a({dir:t.target.value})}>
          <option value="x" ?selected=${"x"===s.dir}>In a row</option><option value="y" ?selected=${"y"===s.dir}>In a column</option><option value="grid" ?selected=${"grid"===s.dir}>In a grid</option></select></label>
        <label>Gap (px) <input type="number" min="0" .value=${String(s.gap)} @change=${t=>a({gap:Math.max(0,Number(t.target.value)||0)})} /></label>
        ${"grid"===s.dir?H`<label>Columns <input type="number" min="1" max="12" .value=${String(s.cols)} @change=${t=>a({cols:Math.max(1,Number(t.target.value)||1)})} /></label>`:J}
      </div>
      <div class="row-btns"><button class="primary-btn" ?disabled=${!s.ents.length} @click=${()=>this._runRepeat(t,n)}>Make ${s.ents.length||""} ${1===s.ents.length?"copy":"copies"}</button></div>
    </div>`}_runRepeat(t,e){const i=this._repeat,n=Te(),o=this._layers,s=n.rects[t],a=n.canvas.width||1,r=n.canvas.height||1,l=[t,...An(o,t)],c=[],d=new Set(o.map(t=>t.name)),h=new Set(o.flatMap(t=>t.id?[t.id]:[]));i.ents.forEach((t,n)=>{const p=n+1,u="grid"===i.dir?p%i.cols:0,g="grid"===i.dir?Math.floor(p/i.cols):0,m=s?("x"===i.dir?p:"grid"===i.dir?u:0)*(s.width+i.gap):0,f=s?("y"===i.dir?p:"grid"===i.dir?g:0)*(s.height+i.gap):0;qs(l.map(i=>Is(JSON.parse(JSON.stringify(o[i])),{[e]:t})),h).forEach((e,i)=>{if(0===i){const i=this._hass?.states?.[t]?.attributes?.friendly_name??t;let n=i;for(let t=2;d.has(n);t++)n=`${i} ${t}`;d.add(n),e.name=n,s&&!Ge(e.x)&&(e.x=Oe(s.left+m,a,e.x)),s&&!Ge(e.y)&&(e.y=Oe(s.top+f,r,e.y))}c.push(e)})});const p=Math.max(...l)+1,u=[...o.slice(0,p),...c,...o.slice(p)];this._setLayers(u),this._openModal(void 0),this._note=`Made ${i.ents.length} ${1===i.ents.length?"copy":"copies"}. Tip: line them up again with Row or Column when they're selected.`}_openSwap(){this._swapEnts={map:{},area:""},this._openModal({kind:"swap",index:-1})}_renderSwap(){const t=this._selection(),e=t.length?[...new Set(t.flatMap(t=>[t,...An(this._layers,t)]))]:this._layers.map((t,e)=>e),i=this._hass?.states??{},n=Object.keys(i).length>0,o=Ds(t.length?e.map(t=>this._layers[t]):this._config).sort((t,e)=>Number(n&&!!i[t])-Number(n&&!!i[e])),s=Object.values(this._hass?.areas??{}),a=this._swapEnts.map,r=t=>{const i=Gs({layers:e.map(t=>this._layers[t])},this._hass),n=Ws(i.map(t=>({...t,id:t.id})),this._hass,t,!0);this._swapEnts={area:t,map:Object.fromEntries(o.map(t=>[t,n[t]&&n[t]!==t?n[t]:""]))}};return H`<div class="swap">
      <div class="muted">${t.length?"The selected layers":"The whole card"} use these entities. Pick a room to match them all at once, or choose each one.</div>
      ${s.length?H`<label>Match in room <select @change=${t=>r(t.target.value)}>
            <option value="">Choose a room…</option>${s.map(t=>H`<option value=${t.area_id} ?selected=${this._swapEnts.area===t.area_id}>${t.name}</option>`)}</select></label>`:J}
      ${n&&o.some(t=>!i[t])?H`<div class="muted warn-text">⚠ marks entities Home Assistant doesn't have any more (renamed or removed). Pick what replaces them.</div>`:J}
      <div class="swap-list">${o.map(t=>H`<div class="swap-row"><span class="ent-id ${n&&!i[t]?"missing":""}" title=${t}>${n&&!i[t]?"⚠ ":""}${String(i[t]?.attributes?.friendly_name??t)}</span><span>→</span>
        ${this._entityField("",a[t]||void 0,e=>this._swapEnts={...this._swapEnts,map:{...a,[t]:e}},[t.split(".")[0]],t)}</div>`)}</div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!Object.values(a).some(Boolean)} @click=${()=>{const i=Object.fromEntries(Object.entries(a).filter(([,t])=>t)),n=new Set(e);!t.length&&this._config?this._commit(Is(this._config,i)):this._setLayers(this._layers.map((t,e)=>n.has(e)?Is(t,i):t)),this._note=`Swapped ${Object.keys(i).length} entit${1===Object.keys(i).length?"y":"ies"}`,this._openModal(void 0)}}>Swap</button>
        <button title="Duplicate the selected layers first, then swap the copy" ?disabled=${!t.length||!Object.values(a).some(Boolean)} @click=${()=>{const t=Object.fromEntries(Object.entries(a).filter(([,t])=>t)),i=this._layers.length;this._duplicateSelection();const n=new Set(this._layers.map((t,e)=>e).filter(t=>t>=e.reduce((t,e)=>Math.max(t,e),0)+1&&t<e.reduce((t,e)=>Math.max(t,e),0)+1+(this._layers.length-i)));this._setLayers(this._layers.map((e,i)=>n.has(i)?Is(e,t):e)),this._openModal(void 0)}}>Copy for that room</button>
      </div>
    </div>`}_renderLowPower(){const t=this._config?.low_power??{},e=e=>{const i={...t,...e};for(const t of Object.keys(i))i[t]||delete i[t];this._patchCard({low_power:Object.keys(i).length?i:void 0})};return H`<div class="vsub">Low-power mode</div>
      <div class="muted">For wall tablets. The card rests by pausing its animations, videos and background blurs; a touch wakes it at once. The editor never rests.</div>
      <label class="check"><input type="checkbox" class="lp-idle" .checked=${Number(t.idle)>0} @change=${t=>e({idle:t.target.checked?5:void 0})} />
        Rest when nobody has touched the screen for</label>
      ${Number(t.idle)>0?H`<label>Minutes <input type="number" min="1" max="240" .value=${String(t.idle)} @change=${t=>e({idle:Math.max(1,Number(t.target.value)||5)})} /></label>`:J}
      <label class="check"><input type="checkbox" .checked=${Number(t.battery)>0} @change=${t=>e({battery:t.target.checked?20:void 0})} />
        Rest when the battery is low and not charging</label>
      ${Number(t.battery)>0?H`<label>At or below (%) <input type="number" min="5" max="100" .value=${String(t.battery)} @change=${t=>e({battery:Math.max(5,Math.min(100,Number(t.target.value)||20))})} /></label>
            <div class="muted">Only Chrome, Edge and other Chromium browsers (including the Home Assistant app on Android) tell web pages the battery level; elsewhere this does nothing.</div>`:J}`}_renderViewWindow(){const t=this._viewSec,e=(e,i)=>H`<button class="vnav ${t===e?"on":""}" @click=${()=>this._viewSec=e}>${i}</button>`;let i,n="";switch(t){case"size":n="Size and devices",i=H`<div class="vsec">${this._renderCanvasSettings()}</div>
          ${this._config.design?J:H`<div class="vsec">${this._renderWidthControl()}</div>`}
          <div class="vsec"><div class="vsub">Device layouts</div>${this._renderLayouts()}</div>`;break;case"scenes":n="Scenes: Magic Move",i=this._renderScenes();break;case"background":n="Background",i=H`<div class="vsec">${this._renderCardSettings()}</div>`;break;case"movement":n="Movement",i=this._renderMovement();break;case"weight":n="Performance",i=H`${this._renderPerf()}<div class="vsec">${this._renderLowPower()}</div>`;break;case"editing":n="Editing",i=this._renderPrefsEditing();break;case"look":n="Default look for new layers",i=this._renderPrefsLook();break;default:n="Saved styles and fonts",i=this._renderPrefsStyles()}return H`<div class="vwin">
      <div class="vside">
        <div class="vgroup">View <span class="muted">this card</span></div>
        ${e("size","Size and devices")}${e("background","Background")}${e("movement","Movement")}${e("scenes","Scenes (Magic Move)")}${e("weight","Performance")}
        <div class="vgroup">Config <span class="muted">you, every card</span></div>
        ${e("editing","Editing")}${e("look","New layer look")}${e("styles","Styles and fonts")}
      </div>
      <div class="vmain"><h3>${n}</h3>${i}</div>
    </div>`}_renderMovement(){const t=this._config,e=t.design,i=t.movement??(e?.pages&&e.pages>1?"vertical":"static"),n=(t,i)=>{if(!e)return;const n=Math.max(1,e.pages??1),o=Math.max(1,e.pages_across??1);this._rescaleLayers(o/i,n/t,{...e,pages:t>1?t:void 0,pages_across:i>1?i:void 0})},o=i=>{if(!e&&"static"!==i)return this._note="Pick a canvas size first (Size and devices): scrolling and map style need a fixed size.",void(this._viewSec="size");const o=Math.max(1,e?.pages??1),s=Math.max(1,e?.pages_across??1);"static"===i?n(1,1):"vertical"===i?n(Math.max(2,o),1):"horizontal"===i?n(1,Math.max(2,s)):"map"===i&&o*s<2&&n(2,2),this._patchCard({movement:"static"===i||"vertical"===i&&!t.movement?"static"===i?void 0:"vertical":i})},s=Math.max(1,e?.pages??1),a=Math.max(1,e?.pages_across??1),r=t.map??{},l=t=>{const e={...r,...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];this._patchCard({map:Object.keys(e).length?e:void 0})},c=(t,e,i,n,o)=>H`<label>${t} <input type="number" min=${i} max=${n} .value=${String(e)} @change=${t=>o(Math.max(i,Math.min(n,Math.round(Number(t.target.value)||i))))} /></label>`;return H`<div class="vsec"><div class="vsub">How the card moves</div>
        <div class="move-opts">${[["static","▣","Static","Fits the screen, no movement"],["vertical","⇕","Vertical scroll","Pages stack downward"],["horizontal","⇔","Horizontal scroll","Pages side by side, swipe"],["map","✥","Map style","Pinch, zoom and drag anywhere"]].map(([t,e,n,s])=>H`<button class="move-opt ${i===t?"on":""}" @click=${()=>o(t)}>
          <span class="mi">${e}</span><b>${n}</b><span class="muted">${s}</span></button>`)}</div>
        ${e?J:H`<div class="muted">Scrolling and map style need a fixed canvas size: choose one under Size and devices.</div>`}
      </div>
      ${"vertical"===i&&e?H`<div class="vsec"><div class="vsub">Vertical scroll</div><div class="grid2">
            ${c("Pages down",s,2,20,t=>n(t,1))}
            <label>Settle on whole pages <select @change=${t=>this._patchCard({pages_snap:"on"===t.target.value||void 0})}>
              <option value="off" ?selected=${!t.pages_snap}>Off: scroll freely</option><option value="on" ?selected=${!!t.pages_snap}>On, like phone home screens</option></select></label>
            ${this._dotsField(t)}</div>
            <div class="muted">Each page is one screen: ${e.width} × ${e.height} px. Pinned layers stay put while it scrolls.</div></div>`:J}
      ${"horizontal"===i&&e?H`<div class="vsec"><div class="vsub">Horizontal scroll</div><div class="grid2">
            ${c("Pages across",a,2,20,t=>n(s,t))}
            ${c("Rows of pages",s,1,10,t=>n(t,a))}
            <label>Settle on whole pages <select @change=${t=>this._patchCard({pages_snap:"off"!==t.target.value&&void 0})}>
              <option value="on" ?selected=${!1!==t.pages_snap}>On, like phone home screens</option><option value="off" ?selected=${!1===t.pages_snap}>Off: scroll freely</option></select></label>
            ${this._dotsField(t)}</div>
            ${this._pageGrid(s,a)}</div>`:J}
      ${"map"===i&&e?H`<div class="vsec"><div class="vsub">Map style</div><div class="grid2">
            ${c("Screens across",a,1,20,t=>n(s,t))}
            ${c("Screens down",s,1,20,t=>n(t,a))}
            ${c("Smallest zoom (%)",r.min_zoom??100,10,100,t=>l({min_zoom:100===t?void 0:t}))}
            ${c("Biggest zoom (%)",r.max_zoom??400,100,1e3,t=>l({max_zoom:400===t?void 0:t}))}
            <label>Start at <select @change=${t=>l({start:"center"===t.target.value?"center":void 0})}>
              <option value="fit" ?selected=${"center"!==r.start}>The whole canvas</option><option value="center" ?selected=${"center"===r.start}>The middle, one screen</option></select></label>
            <label>Double-tap <select @change=${t=>l({double_tap:t.target.value})}>
              ${[["zoom","Zoom in"],["reset","Back to the start"],["none","Nothing"]].map(([t,e])=>H`<option value=${t} ?selected=${(r.double_tap??"zoom")===t}>${e}</option>`)}</select></label>
            <label>Spring back after <select @change=${t=>l({spring_back:Number(t.target.value)||void 0})}>
              ${[0,10,30,60,300].map(t=>H`<option value=${t} ?selected=${(r.spring_back??0)===t}>${t?t<60?`${t} s`:t/60+" min":"Never"}</option>`)}</select></label>
            <label>Mini map <select @change=${t=>l({minimap:t.target.value})}>
              ${[["none","None"],["bottom-right","Bottom right"],["bottom-left","Bottom left"],["top-right","Top right"],["top-left","Top left"]].map(([t,e])=>H`<option value=${t} ?selected=${(r.minimap??"none")===t}>${e}</option>`)}</select></label>
          </div>
          <div class="muted">Taps on controls still work. Pinned layers stay where they are on screen while the rest moves.</div></div>`:J}`}_dotsField(t){return H`<label>Page dots <select @change=${t=>this._patchCard({page_dots:t.target.value||void 0})}>
      ${[["","None"],["bottom","Bottom"],["top","Top"],["right","Right side"]].map(([e,i])=>H`<option value=${e} ?selected=${(t.page_dots??"")===e}>${i}</option>`)}</select></label>`}_pageGrid(t,e){return H`<div class="page-grid" style="grid-template-columns:repeat(${e},44px)">
      ${Array.from({length:t*e},(t,e)=>H`<span class=${0===e?"first":""}>${e+1}</span>`)}</div>`}_resizeCanvas(t,e,i){const n=this._config?.design;n&&this._rescaleLayers(n.width/t,n.height/e,{...n,...i,width:t,height:e})}_rescaleLayers(t,e,i){const n=this._config,o=(t,e)=>"number"==typeof t?Math.round(t*e*100)/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(parseFloat(t)*e*100)/100+"%":t,s=n.layers.map(i=>{if(i.parent||i.folder||i.share)return i;const n={...i};return 1!==t&&void 0!==n.x&&(n.x=o(n.x,t)),1!==t&&void 0!==n.width&&(n.width=o(n.width,t)),1!==e&&void 0!==n.y&&(n.y=o(n.y,e)),1!==e&&void 0!==n.height&&"auto"!==n.height&&(n.height=o(n.height,e)),n}),a={...i};for(const t of Object.keys(a))void 0===a[t]&&delete a[t];this._commit(ca({...n,design:a,layers:s}))}_renderPerf(){const t=Rn(this._config),e=Math.min(100,t.score/120*100),i="light"===t.level?"Light":"medium"===t.level?"Medium":"Heavy";return H`<div class="vsec">
      <div class="perf-bar"><span class=${t.level} style="width:${e}%"></span></div>
      <p><b>${i}.</b> ${"light"===t.level?"A wall tablet shows this card easily.":"medium"===t.level?"Fine on most tablets. Older ones may stutter while it changes.":"Older or cheaper tablets will struggle. Start with the layers at the top of the list."}</p>
      ${t.items.length?H`<div class="perf-list">${t.items.slice(0,8).map(t=>H`<div class="perf-item">
            <button class="link" @click=${()=>{this._setMulti([]),this._select(t.index),this._openModal(void 0)}}>${t.name}</button>
            <span class="muted">${t.why.join(" · ")}</span>
            ${t.tip?H`<div class="perf-tip">${t.tip}</div>`:J}
          </div>`)}</div>`:H`<div class="muted">Nothing heavy in this card.</div>`}
      <div class="muted">Picture sizes count once the browser has loaded them.</div>
    </div>`}_renderPrefsEditing(){const t=Uo(),e=Te();return H`<div class="vsec grid2">
        <label>Grid <select @change=${t=>{const e=Number(t.target.value);this._setView({grid:e}),e&&Jo(this._hass,{grid:e})}}>${[0,5,10,20,25,50].map(t=>H`<option value=${t} ?selected=${e.grid===t}>${t?`${t} px`:"Off"}</option>`)}</select></label>
        <label class="check"><input type="checkbox" .checked=${e.rulers} @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
        <label>New positions and sizes in <select @change=${t=>Jo(this._hass,{units:"px"===t.target.value?"px":void 0})}>
          <option value="%" ?selected=${"px"!==t.units}>% (follow the card's size)</option><option value="px" ?selected=${"px"===t.units}>px (fixed)</option></select></label>
        <label class="check" title="Pictures you add lose their empty see-through edges, so the layer hugs what shows"><input type="checkbox" .checked=${!1!==t.trim_import}
          @change=${t=>{Jo(this._hass,{trim_import:!!t.target.checked&&void 0}),this.requestUpdate()}} /> Trim see-through edges on import</label>
      </div>
      <div class="muted">Layers snap to the grid while it shows; hold Ctrl to drag without snapping. These settings are saved in your Home Assistant account, so they follow you to every device.</div>`}_renderPrefsLook(){const t=Uo().look??{},e=e=>{const i={...t,...e};for(const t of Object.keys(i))void 0!==i[t]&&""!==i[t]||delete i[t];Jo(this._hass,{look:i}),this.requestUpdate()},i=Yo(),n=(t,e)=>{Jo(this._hass,{text_styles:{...Uo().text_styles??{},[t]:{...i[t],...e}}}),this.requestUpdate()};return H`<div class="vsec">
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
          ${Object.entries(i).map(([e,i])=>H`<b>${e}</b>
            <input type="number" min="6" max="400" .value=${String(i.size)} @change=${t=>n(e,{size:Number(t.target.value)||i.size})} />
            <select @change=${t=>n(e,{weight:Number(t.target.value)})}>${[300,400,500,600,700,800].map(t=>H`<option value=${t} ?selected=${i.weight===t}>${t}</option>`)}</select>
            <span class="muted">${i.font??t.font??"theme"}</span>`)}
        </div>
      </div>`}_renderPrefsStyles(){const t=this._savedStyles(),e=Uo().fonts??[];return H`<div class="vsec"><div class="vsub">Saved styles</div>
        ${Object.keys(t).length?H`<div class="saved-styles">${Object.keys(t).sort().map(e=>H`<span class="chip"><span class="chip-apply">${e}</span>
              <button class="chip-x" title="Forget this style" @click=${()=>{const i={...t};delete i[e],this._saveStyles(i),this.requestUpdate()}}>✕</button></span>`)}</div>`:H`<div class="muted">None yet. Select a layer, open its Effects tab, and use Styles › Save style.</div>`}
      </div>
      <div class="vsec"><div class="vsub">Favourite fonts <span class="muted">shown first in every font list</span></div>
        <div class="saved-styles">${e.map(t=>H`<span class="chip"><span class="chip-apply" style="font-family:${t}">${t}</span>
          <button class="chip-x" @click=${()=>Jo(this._hass,{fonts:e.filter(e=>e!==t)})}>✕</button></span>`)}</div>
        ${this._fontField("Add a font",void 0,t=>t&&!e.includes(t)&&Jo(this._hass,{fonts:[...e,t]}))}
      </div>`}_renderTips(){return H`<div class="tips">
      <p><b>Move</b>: drag a layer. <b>Resize</b>: drag a corner (Shift keeps the shape, Alt resizes from the centre). <b>Rotate</b>: the round handle (Shift snaps to 15°).</p>
      <p>Hold <b>Ctrl</b> to drag without snapping. <b>Arrow keys</b> nudge 1 px, with Shift 10 px. <b>Delete</b> removes.</p>
      <p><b>Right-click</b> a layer for its menu. <b>Alt+click</b> picks the layer underneath; locked layers let clicks through.</p>
      <p><b>T</b> Free Transform (slant and perspective), <b>C</b> crop, <b>Space</b>+drag pans, <b>Ctrl</b>+wheel zooms.</p>
      <p>In the layers list: drag ⋮⋮ to reorder or drop onto a folder, double-click a name to rename it, Shift or Ctrl click to select several.</p>
      <p>Drag pictures in from anywhere (files, another app, a web page) or paste one with Ctrl+V: each becomes a picture layer.</p>
      <p><b>Touch screens (iPad)</b>: pinch to zoom, drag the empty canvas or use two fingers to pan. Hold a layer, or its row in the
        list, for its menu (rename, order, lock, Free Transform, crop). Double-tap text to type. Edit › Paste pastes a copied picture.</p>
    </div>`}_renderCardSettings(){const t=this._config,e=t.background??"default",i=t.background_video?"video":t.background_image?"picture":t.background_gradient?"gradient":"default"===e||"transparent"===e?e:"custom",n=t.background_image;return H`
      <div class="row card-settings">
        <label>Card background
          <select @change=${t=>{const e=t.target.value,i={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===e?this._patchCard({...i,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===e?this._patchCard({...i,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===e?this._patchCard({...i,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchCard({...i,background:"custom"===e?"#00000080":"default"===e?void 0:e})}}>
            ${[["default","Default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>H`<option value=${t} ?selected=${i===t}>${e}</option>`)}
          </select>
        </label>
        ${"custom"===i?H`<label>Colour <span class="pair"><input type="color" .value=${/^#[0-9a-f]{6}$/i.test(e)?e:"#000000"}
                @input=${t=>this._patchCard({background:t.target.value})} />
              <input type="text" .value=${e} @change=${t=>this._patchCard({background:t.target.value})} /></span></label>`:J}
        ${"transparent"!==i?H`<div class="card-bg-opacity">${this._range("Background opacity",Number(t.background_opacity??1),0,1,.01,"",t=>this._patchCard({background_opacity:t>=1?void 0:t}))}</div>`:J}
      </div>
      ${"video"===i&&t.background_video?H`<div class="card-bg-extra">${this._videoFields(t.background_video,t=>this._patchCard({background_video:t}),"cardbg")}</div>`:J}
      ${"gradient"===i&&t.background_gradient?H`<div class="card-bg-extra">${this._gradientEditor(t.background_gradient,t=>this._patchCard({background_gradient:t}))}
            <div class="muted">The card's gradient handles show on the canvas while no layer is selected (click the empty area around the canvas).</div></div>`:J}
      ${"picture"===i&&n?H`<div class="card-bg-extra">
            ${this._pictureField("Picture",n.url,"/local/wallpaper.jpg or https://…",t=>this._patchCard({background_image:{...n,url:t}}))}
            <div class="grid2">
              <label>Fit <select @change=${t=>this._patchCard({background_image:{...n,fit:t.target.value}})}>
                ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,e])=>H`<option value=${t} ?selected=${(n.fit??"cover")===t}>${e}</option>`)}
              </select></label>
              <label>Position <select @change=${t=>this._patchCard({background_image:{...n,position:t.target.value}})}>
                ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>H`<option value=${t} ?selected=${(n.position??"center")===t}>${t}</option>`)}
              </select></label>
            </div>
            ${this._refreshField(n,t=>this._patchCard({background_image:t}))}
          </div>`:J}
    `}_kindIcon(t){return t.folder?"📁":t.share?"▦":t.adjust?"◐":t.text?"T":t.shape?"◆":t.picture?"🖼":t.video?"🎬":t.control?"🎚":""}_rowClick(t,e){const i=this._layers[e],n=this._selected;if(t.shiftKey||t.ctrlKey||t.metaKey){const t=this._multi.length?this._multi:n>=0?[n]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];this._setMulti(i),this._select(i.includes(e)?e:i[i.length-1]??-1)}else{const n=i.folder&&!t.altKey?An(this._layers,e):[];this._setMulti(n.length?[e,...n]:i.group&&!t.altKey?this._layers.flatMap((t,e)=>t.group===i.group?[e]:[]):[]),this._select(e)}"picker"===this._panel&&(this._panel="settings")}_rowPress(t,e){if("touch"!==t.pointerType||t.composedPath()[0]?.closest?.("button, input"))return;const i=t.clientX,n=t.clientY,o=t.pointerId,s=()=>{clearTimeout(r),window.removeEventListener("pointermove",a,!0),window.removeEventListener("pointerup",s,!0),window.removeEventListener("pointercancel",s,!0)},a=t=>{t.pointerId===o&&Math.hypot(t.clientX-i,t.clientY-n)>10&&s()},r=window.setTimeout(()=>{if(s(),this._renaming===e)return;const t=t=>{t.stopPropagation(),t.preventDefault()};window.addEventListener("click",t,{capture:!0,once:!0}),setTimeout(()=>window.removeEventListener("click",t,{capture:!0}),900),this._multi.includes(e)||this._rowClick(new MouseEvent("click"),e),this._menu={index:e,x:i,y:n}},550);window.addEventListener("pointermove",a,!0),window.addEventListener("pointerup",s,!0),window.addEventListener("pointercancel",s,!0)}_startRename(t){this._renaming=t,this.updateComplete.then(()=>{const t=this.renderRoot.querySelector("input.rename");t?.focus(),t?.select()})}_renderRow(t,e,i){const n=this._layers[t],o=this._selected,s=!(!n.folder&&!n.share),a=i.kids.get(t)??[],r=!!n.folder?.collapsed||!!n.share&&!!n.share.collapsed;return H`<div
        class="layer-row ${t===o?"selected":""} ${this._multi.includes(t)&&t!==o?"multi":""} ${s?"container":""}"
        style="padding-left:${4+16*e+(n.clip_to_below?18:0)}px"
        @dragover=${t=>t.preventDefault()}
        @drop=${e=>{if(void 0===this._dragRow)return;e.preventDefault();const i=this._dragRow;if(this._dragRow=void 0,void 0===i||i===t)return;const o=this._layers[i],a=!s||o.share&&n.share||An(this._layers,i).includes(t)?n.parent:n.id;let r=Be(this._layers,i,t);const l=r.indexOf(o);r=r.map((t,e)=>e===l?ca({...t,parent:a,group:void 0}):t),this._setMulti([]),this._setLayers(r),this._select(l)}}
        @click=${e=>{if(e.altKey&&!s)return e.preventDefault(),void this._toggleClip(t);this._rowClick(e,t)}}
        @contextmenu=${e=>{e.preventDefault(),this._multi.includes(t)||this._rowClick(new MouseEvent("click"),t),this._menu={index:t,x:e.clientX,y:e.clientY}}}
        @pointerdown=${e=>this._rowPress(e,t)}
      >
        ${s?H`<button class="twisty" title=${r?"Open":"Close"} @click=${e=>{e.stopPropagation(),n.folder?this._patchLayer(t,{folder:{...n.folder,collapsed:!r||void 0}}):this._patchLayer(t,{share:{...n.share,collapsed:!r||void 0}})}}>${r?"▸":"▾"}</button>`:J}
        <span class="grip" title="Drag to reorder, or onto a folder" draggable="true" @dragstart=${e=>{this._dragRow=t,e.dataTransfer?.setData("text/x-layer-card","row")}}>⋮⋮</span>
        ${s||n.adjust||n.text?H`<span class="kind">${this._kindIcon(n)}</span>`:this._thumb(t,n)}
        ${n.clip_to_below?H`<span class="clip-mark" title="Clipped to the layer below. Alt+click to release">↳</span>`:J}
        ${this._renaming===t?H`<input class="rename" .value=${n.name??""} @click=${t=>t.stopPropagation()}
              @keydown=${t=>{t.stopPropagation(),"Enter"===t.key?t.target.blur():"Escape"===t.key&&(this._renaming=-1)}}
              @blur=${e=>{if(this._renaming!==t)return;const i=e.target.value.trim();this._renaming=-1,i!==(n.name??"")&&this._patchLayer(t,{name:i||void 0})}} />`:J}
        <span class="name ${n.hidden?"dim":""} ${this._renaming===t?"gone":""}" @dblclick=${e=>{e.stopPropagation(),this._startRename(t)}} ${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===n.parent?"clip-base":""}"
          title=${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===n.parent?"Clipping mask: the layers above with ↳ show only inside this one":""}>${n.name??n.card?.type??n.shape?.type??(n.picture?"Picture":n.text?n.text.content.slice(0,24):n.adjust?Ui[n.adjust.type]?.label:"Layer")}</span>
        ${n.share?H`<button class="icon" title="Shared space options" @click=${e=>{e.stopPropagation(),this._select(t),this._openModal({kind:"share",index:t})}}>⚙</button>`:J}
        ${n.group?H`<span class="group-tag" title="Group">${n.group}</span>`:J}
        ${(()=>{const e=s?[]:this._missing(n);return e.length?H`<button class="icon warn" title=${`Home Assistant has no ${e.join(", ")}. Click to pick a replacement`} @click=${e=>{e.stopPropagation(),this._rowClick(new MouseEvent("click"),t),this._openSwap()}}>⚠</button>`:J})()}
        ${s||n.adjust?H`<span class="icon"></span>`:H`<button class="icon clip-btn ${n.clip_to_below?"on":""}" ?disabled=${!n.clip_to_below&&this._clipBase(t)<0}
              title=${n.clip_to_below?"Release clipping mask (Alt+click the row)":this._clipBase(t)>=0?`Clip to ${this._layers[this._clipBase(t)].name??"the layer below"} (Alt+click the row)`:"Nothing below to clip to"}
              @click=${e=>{e.stopPropagation(),this._toggleClip(t)}}>⬎</button>`}
        <button class="icon ${n.hidden?"off":""}" title=${n.hidden?"Show":"Hide"}
          @click=${e=>{e.stopPropagation(),this._patchLayer(t,{hidden:!n.hidden||void 0})}}>
          ${n.hidden?"◌":"◉"}
        </button>
        <button class="icon ${n.locked?"on":""}" title=${n.locked?"Unlock":"Lock"}
          @click=${e=>{e.stopPropagation(),this._patchLayer(t,{locked:!n.locked||void 0})}}>
          ${n.locked?"🔒":"🔓"}
        </button>
        ${s||n.adjust?H`<span class="icon"></span>`:H`<button class="icon ${n.lock_scale?"on":""}" title=${n.lock_scale?"Lock scale is on: resizing zooms the card. Click to turn off":"Lock scale: resizing zooms the card like a picture"}
              @click=${e=>{e.stopPropagation(),this._toggleLockScale(t)}}>
              ${n.lock_scale?"⤡":"↔"}
            </button>`}
      </div>
      ${s&&!r?[...a].reverse().map(t=>this._renderRow(t,e+1,i)):J}`}_closeInline(){this.renderRoot.querySelector(".inline-text layer-card-rte")?.flush?.(),this._inline=void 0,Ne("edit-text-end"),window.removeEventListener("keydown",this._inlineKey,!0),Te().modal=!!this._modal}_addEntries(){const t=t=>()=>this._addSpecial("control",void 0,t);return[{group:"Controls",key:"control:slider",icon:"🎚",label:"Slider",tip:"Brightness, volume, position…",run:t("slider")},{group:"Controls",key:"control:knob",icon:"◔",label:"Knob",tip:"A round arc that changes a level",run:t("knob")},{group:"Controls",key:"control:toggle",icon:"⏻",label:"Toggle",tip:"On and off",run:t("toggle")},{group:"Controls",key:"control:button",icon:"🔘",label:"Button",tip:"Toggles, runs a scene or script, any action",run:t("button")},{group:"Controls",key:"control:stepper",icon:"±",label:"Stepper",tip:"− value + for thermostats and numbers",run:t("stepper")},{group:"Controls",key:"control:select",icon:"☰",label:"Choice",tip:"Modes, presets, sources",run:t("select")},{group:"Controls",key:"control:gauge",icon:"◕",label:"Gauge",tip:"Shows a value: temperature, battery, power",run:t("gauge")},{group:"Cards",key:"card",icon:"🃏",label:"Card…",tip:"Any Home Assistant card",run:()=>this._openModal({kind:"add",index:-1})},{group:"Cards",key:"design",icon:"✨",label:"Starter design…",tip:"Ready-made designs for your own entities",run:()=>this._openGallery()},{group:"Cards",key:"yaml",icon:"⧉",label:"Paste YAML…",tip:"Add a card, or take a grid or view apart into layers",run:()=>this._openModal({kind:"yaml",index:-1})},{group:"Text and pictures",key:"text",icon:"T",label:"Text",run:()=>this._addSpecial("text")},{group:"Text and pictures",key:"picture",icon:"🖼",label:"Picture",run:()=>this._addSpecial("picture")},{group:"Text and pictures",key:"lighton",icon:"💡",label:"Light-on photo",tip:"Fades in as a light turns on",run:()=>this._addSpecial("lighton")},{group:"Text and pictures",key:"video",icon:"🎬",label:"Video",tip:"File, YouTube, camera or WebRTC",run:()=>this._addSpecial("video")},...Object.keys(Ke).map(t=>({group:"Shapes",key:`shape:${t}`,icon:"◆",label:Ke[t],run:()=>this._addShape(t)})),{group:"Shapes",key:"shape:gradient",icon:"◆",label:"Gradient",run:()=>this._addShape("rectangle",!0)},...Object.entries(Ui).map(([t,e])=>({group:"Adjustments",key:`adjust:${t}`,icon:"◐",label:e.label,run:()=>this._addSpecial("adjust",t)})),{group:"Organise",key:"folder",icon:"📁",label:"Folder",run:()=>this._addSpecial("folder")}]}_addMenuItems(){const t=()=>{this._addMenu=!1,this._addFind=""},e=this._addEntries(),i=this._addFind.trim().toLowerCase(),n=i?e.filter(t=>`${t.label} ${t.tip??""} ${t.group}`.toLowerCase().includes(i)):e,o=e=>{t(),this._remember(e.key),e.run()},s=t=>H`<button title=${t.tip??""} @click=${()=>o(t)}><span class="am-ic">${t.icon}</span>${t.label}</button>`,a=i?[]:this._recent.map(t=>e.find(e=>e.key===t)).filter(t=>!!t),r=[...new Set(n.map(t=>t.group))],l=this.workspace&&this._addAt?`top:${this._addAt.top}px;right:${this._addAt.right}px`:"";return H`${this.workspace?H`<div class="am-back" @pointerdown=${t}></div>`:J}<div class="fx-menu add-menu" style=${l}>
      <input class="am-find" type="search" placeholder="Find: slider, text, blur…" .value=${this._addFind}
        @input=${t=>this._addFind=t.target.value}
        @keydown=${e=>{e.stopPropagation(),"Enter"===e.key&&n[0]&&o(n[0]),"Escape"===e.key&&(e.preventDefault(),t())}} />
      ${a.length?H`<div class="am-group">Recent</div><div class="am-row">${a.map(s)}</div>`:J}
      ${r.map(t=>H`<div class="am-group">${t}</div><div class="am-row">${n.filter(e=>e.group===t).map(s)}</div>`)}
      ${n.length?J:H`<div class="muted" style="padding:6px">Nothing called that.</div>`}
    </div>`}_addSpecial(t,e,i){this._multi.length&&this._setMulti([]);const n=this._layers;let o;if("text"===t)o={name:"Text",text:{content:"Hello",size:32,weight:500},x:10,y:10,width:40,height:15};else if("folder"===t)o={name:`Folder ${n.filter(t=>t.folder).length+1}`,id:Nn("folder"),folder:{}};else if("picture"===t)o={name:"Picture",picture:{url:"",fit:"contain"},x:30,y:25,width:40,height:50};else if("control"===t){const t=i??"slider",e=this._rankedEntities(),n=t=>e.find(e=>t.test(e)),s="gauge"===t?n(/^sensor\./)??"":"select"===t?n(/^(input_select|select)\./)??n(/^(climate|media_player)\./)??"":"stepper"===t?n(/^(climate|input_number|number|media_player)\./)??n(/^light\./)??"":"button"===t?n(/^(scene|script|light|switch)\./)??"":n(/^light\./)??n(/^(fan|cover|media_player|input_number|switch)\./)??"",a={knob:[18,"30%"],toggle:[10,"9%"],button:[16,"14%"],stepper:[24,"10%"],select:[44,"10%"],gauge:[30,"10%"],slider:[40,"8%"]};o={name:{knob:"Knob",toggle:"Toggle",button:"Button",stepper:"Stepper",select:"Choice",gauge:"Gauge",slider:"Slider"}[t],control:{type:t,entity:s},x:30,y:40,width:a[t][0],height:a[t][1]}}else o="video"===t?{name:"Video",video:{source:"url",url:"",fit:"cover"},x:25,y:20,width:50,height:50}:"lighton"===t?{name:"Light on",picture:{url:"",fit:"cover",fade_with:this._entityIds().find(t=>t.startsWith("light."))??""},x:0,y:0,width:100,height:100,interactive:!1}:{name:Ui[e].label,adjust:{type:e,amount:Ui[e].amount,..."colorize"===e?{color:"#ff9800"}:{}},x:0,y:0,width:100,height:100};if(this._insertLayer(o,"folder"===t?"settings":"shape"),"text"===t&&this.workspace){const t=this._layers.length-1;window.setTimeout(()=>Te().dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:t,selectAll:!0}})),250)}}_cardArea(){const t=new Map;for(const e of this._layers){const i=e.entity??e.control?.entity??e.card?.entity,n=i?Us(i,this._hass):void 0;n&&t.set(n,(t.get(n)??0)+1)}let e;for(const[i,n]of t)(!e||n>(t.get(e)??0))&&(e=i);return e}_rankedEntities(){const t=this._cardArea(),e=new Set(this._layers.map(t=>t.entity??t.control?.entity).filter(Boolean)),i=i=>(t&&Us(i,this._hass)===t?0:2)+(e.has(i)?1:0);return this._entityIds().map((t,e)=>[t,i(t),e]).sort((t,e)=>t[1]-e[1]||t[2]-e[2]).map(([t])=>t)}_remember(t){if("control"!==t&&"adjust"!==t){this._recent=[t,...this._recent.filter(e=>e!==t)].slice(0,4);try{localStorage.setItem("layer-card-recent",JSON.stringify(this._recent))}catch{}}}_renderLayersPanel(){const t=this._layers.length,e=this._selected,i=Ln(this._layers),n=e>=0||this._multi.length>0;return H`
      <div class="panel layers" style=${this.workspace?`height:${this._layersH}px`:""}>
        <div class="panel-title">
          <span>Layers</span>
          <span class="head-actions">
            <button class="add-btn" title="Add a layer" @click=${t=>{const e=t.currentTarget.getBoundingClientRect();this._addAt={top:e.bottom+4,right:window.innerWidth-e.right},this._addMenu=!this._addMenu,this._addMenu&&this.updateComplete.then(()=>this.renderRoot.querySelector(".am-find")?.focus())}}>+ Add ▾</button>
            <button class="icon-btn" ?disabled=${!n} title="Duplicate (Ctrl+D)" @click=${()=>this._duplicateSelection()}>⧉</button>
            <button class="icon-btn" ?disabled=${!n} title="Put the selected layers in a folder" @click=${()=>this._folderSelection()}>📁</button>
            <button class="icon-btn danger" ?disabled=${!n} title="Delete (Del)" @click=${()=>this._delete(e)}>🗑</button>
            ${this._popped("layers")?J:this._popBtn("layers")}
          </span>
        </div>
        ${this._addMenu?this._addMenuItems():J}
        ${t>3||this._layerFind?H`<div class="layer-find"><input type="search" placeholder="Find layers: name, type or entity" .value=${this._layerFind}
              @input=${t=>{this._layerFind=t.target.value,this.requestUpdate()}}
              @keydown=${t=>{if(t.stopPropagation(),"Escape"===t.key)this._layerFind="",this.requestUpdate();else if("Enter"===t.key){const t=this._findLayers();t.length&&(this._setMulti(t.length>1?t:[]),this._select(t[t.length-1]))}}} />${this._layerFind?H`<span class="muted">${this._findLayers().length} found · Enter selects them</span>`:J}</div>`:J}
        <div class="list">
          ${this._layerFind?this._findLayers().reverse().map(t=>this._renderRow(t,0,{...i,kids:new Map})):[...i.top].reverse().map(t=>this._renderRow(t,0,i))}
          ${0===t?H`<div class="muted empty">No layers yet. <button class="link" @click=${()=>this._openGallery()}>✨ Start from a design</button></div>`:J}
        </div>
        ${this._note?H`<div class="muted note">${this._note}</div>`:J}
        ${this._renderArrange()}
      </div>
      ${this.workspace&&!this._popped("layers")?H`<div class="split" title="Drag to give the layers more or less room" @pointerdown=${this._dragSplit}></div>`:J}
    `}_findLayers(){const t=this._layerFind.trim().toLowerCase();return t?this._layers.flatMap((e,i)=>{const n=e.folder?"folder":e.share?"shared space":e.text?"text":e.picture?"picture":e.shape?`shape ${e.shape.type}`:e.control?`control ${e.control.type}`:e.video?"video":e.adjust?"adjustment":e.card?`card ${e.card.type}`:"",o=Ds(e).map(t=>`${t} ${String(this._hass?.states?.[t]?.attributes?.friendly_name??"")}`).join(" "),s=`${e.name??""} ${n} ${o} ${JSON.stringify(e).replace(/data:[^"]+/g,"")}`.toLowerCase();return t.split(/\s+/).every(t=>s.includes(t))?[i]:[]}):[]}_missing(t){const e=this._hass?.states;return e&&Object.keys(e).length?Ds(t).filter(t=>!e[t]):[]}_duplicateSelection(){const t=this._selection();if(!t.length)return;const{layers:e,picked:i}=this._copiesOf(this._layers,t);this._setLayers(e),this._setMulti(i.length>1?i:[]),this._select(i[i.length-1])}_copiesOf(t,e){const i=[...new Set(e.flatMap(e=>[e,...An(t,e)]))].sort((t,e)=>t-e),n=new Set(i.map(e=>t[e].id).filter(Boolean)),o=new Set(t.map(t=>t.id).filter(t=>!!t)),s=qs(i.map(e=>JSON.parse(JSON.stringify(t[e]))),o).map((e,o)=>{const s=t[i[o]];return(!s.parent||!n.has(s.parent))&&(e.name=`${e.name??"Layer"} copy`),e}),a=i[i.length-1]+1,r=[...t.slice(0,a),...s,...t.slice(a)],l=s.flatMap((t,n)=>e.includes(i[n])?[a+n]:[]);return{layers:r,picked:l}}_restack(t,e){const i=this._selected;if(i<0)return;const n=this._layers,o=n.flatMap((t,e)=>t.parent===n[i].parent?[e]:[]),s=o.indexOf(i),a=e?t?o[o.length-1]:o[0]:o[s+(t?1:-1)];return void 0!==a&&a!==i?n[i].folder||n[a].folder?this._move(i,t?Math.min(n.length-1,i+1):Math.max(0,i-1)):void this._move(i,a):void 0}_folderSelection(){this._multi.length>=2?this._wrap("folder"):this._selected>=0&&(this._setMulti([this._selected]),this._wrap("folder"))}_thumb(t,e){const i=Te(),n=i.rects[t],o=i.canvas.width,s=i.canvas.height;if(!n||!o||!s)return H`<span class="thumb"></span>`;const a=Math.max(14,Math.min(30,Math.round(40*s/o))),r="string"==typeof e.background&&"default"!==e.background?"transparent"===e.background||"none"===e.background?"transparent":e.background:"var(--card-background-color, #fff)",l="number"==typeof e.rotation?e.rotation:0,c="number"==typeof e.opacity?Math.max(.25,e.opacity):1,d=`left:${n.left/o*100}%;top:${n.top/s*100}%;width:${Math.max(4,n.width/o*100)}%;height:${Math.max(6,n.height/s*100)}%;background:${r};transform:rotate(${l}deg);opacity:${c}`;return H`<span class="thumb" style="width:${40}px;height:${a}px"><span class="thumb-layer" style=${d}></span></span>`}_layerTabs(){const t=this._selected,e=this._layers[t];if(!e)return[];const i=this._view(e,t);if(i.folder)return[{key:"settings",label:"Folder",body:()=>this._renderFolderSettings(t,i)}];if(i.share)return[{key:"settings",label:"Shared space",body:()=>H`<div class="section"><button class="primary-btn" @click=${()=>this._openModal({kind:"share",index:t})}>⚙ Shared space options…</button>
          <div class="muted">${(Ln(this._layers).kids.get(t)??[]).length} layers share this space.</div></div>
          ${this._renderSettings(t,i)}`}];const n={key:"settings",label:"Layer",body:()=>this._renderSettings(t,i)},o=i.control?{label:"Control",body:()=>this._renderControlEditor(t,i)}:i.video?{label:"Video",body:()=>H`<div class="section">${this._videoFields(i.video,e=>this._patchLayer(t,{video:e}),`v${t}`)}</div>`}:i.picture?{label:"Picture",body:()=>this._renderPictureEditor(t,i)}:i.text?{label:"Text",body:()=>this._renderTextEditor(t,i)}:i.adjust?{label:"Adjustment",body:()=>this._renderAdjustEditor(t,i)}:i.shape?{label:"Shape",body:()=>this._renderShapeEditor(t,i)}:{label:"Card",body:()=>this._renderCardTab(t,i)},s={key:"content",...o};return i.shape||!(i.picture||i.text||i.adjust||i.video||i.control)?[n,s]:[s,n]}_renderLayerPanel(){const t=this._layerTabs();if(!t.length)return this._popped("settings")?H`${J}`:this._renderCardSummary();const e=t.filter(t=>!this._popped(t.key));if(!e.length)return H`${J}`;const i=this._selected,n=this._layers[i],o="shape"===this._panel||"card"===this._panel,s=e.find(t=>"content"===t.key),a=e.find(t=>"settings"===t.key),r=!(!n?.folder&&!n?.share),l=[],c=t=>()=>{this._panel="settings",this._sub=t},d=t=>t?H` <span class="tab-badge">${t}</span>`:J;if(s&&l.push({id:"content",label:s.label,pop:"content",on:o||!a,go:()=>this._panel=n?.card&&!n.shape?"card":"shape",body:s.body}),a)if(r)l.push({id:"layer",label:a.label,pop:"settings",on:!o||!s,go:c("layer"),body:a.body});else{const t=Array.isArray(n?.effects)?n.effects.length:0,e=(n?.visibility?.length??0)+(n?.overrides?.length??0),a=["tap_action","hold_action","double_tap_action"].filter(t=>n?.[t]).length,r=[["layer","Layer"],["effects",H`Effects${d(t)}`]];n?.adjust||r.push(["actions",H`Actions${d(a)}`]),r.push(["when",H`When${d(e)}`]);for(const[t,e]of r)l.push({id:t,label:e,pop:"settings",on:!(o&&s||this._sub!==t),go:c(t),body:()=>this._renderSettings(i,this._view(n,i),t)})}const h=l.find(t=>t.on)??l[0];return H`<div class="panel settings">
      <div class="tabs">
        ${l.map(t=>H`<button class=${t===h?"active":""} @click=${t.go}>${t.label}</button>`)}
        ${this.workspace?H`<span class="tab-gap"></span>${this._popBtn(h.pop)}`:J}
      </div>
      ${this._multi.length>1?H`<div class="multi-note">Editing ${this._multi.length} layers: changes here go to all of them (names, places and entities stay their own).</div>`:J}
      <div class="tab-body" @change=${this._fanCap} @input=${this._fanCap} @value-changed=${this._fanCap} @click=${this._fanCap}
        @pointerdown=${this._fanCap} @keydown=${this._fanCap}>${h.body()}</div>
    </div>`}_renderCardSummary(){const t=this._config,e=t.design,i=t.layers.length,n=t.movement??(e?.pages&&e.pages>1?"vertical":"static");return H`<div class="panel settings card-summary">
      <div class="sum-title">Card</div>
      <div class="sum-grid">
        <span class="muted">Canvas</span><span>${e?`${e.width} × ${e.height} px`:"Fluid (fills the width)"}</span>
        <span class="muted">Layers</span><span>${i}</span>
        <span class="muted">Movement</span><span>${{static:"Static",vertical:"Vertical scroll",horizontal:"Horizontal scroll",map:"Map style"}[n]??n}</span>
        <span class="muted">Layouts</span><span>${(t.layouts??[]).length?(t.layouts??[]).map(t=>t.name).join(", "):"One for every device"}</span>
      </div>
      <div class="actions">
        <button class="primary-btn" @click=${()=>this._openView("size")}>View settings…</button>
        <button @click=${()=>this._openView("background")}>Background…</button>
      </div>
      <div class="muted small-hint">Select a layer on the canvas or in the list to change it.</div>
    </div>`}_openView(t){this._viewSec=t,this._openModal({kind:"view",index:-1})}_secBody(t,e,i){switch(t){case"position":return H`<div class="section grid2">
          ${this._lengthField(e,i,"x","X")}
          ${this._lengthField(e,i,"y","Y")}
          ${this._lengthField(e,i,"width","Width")}
          ${this._lengthField(e,i,"height","Height")}
        </div>`;case"transform":return i.folder?this._renderTransform(e,i,!0):this._renderTransform(e,i);case"motion":return this._renderMotion(e,i);case"effects":return this._renderEffects(e,i);case"visibility":return H`<details class="section" ?open=${!!i.visibility?.length||this._popped("sec:visibility")||"when"===this._sub}>
          <summary>Visibility conditions ${i.visibility?.length?H`<span class="badge">${i.visibility.length}</span>`:J}</summary>
          <div class="muted">The layer shows only when all of these pass.</div>
          ${this._conditionsEditor(i.visibility??[],t=>this._patchLayer(e,{visibility:t.length?t:void 0}))}
        </details>`;case"overrides":return H`<details class="section" ?open=${!!i.overrides?.length||this._popped("sec:overrides")||"when"===this._sub}>
          <summary>States ${i.overrides?.length?H`<span class="badge">${i.overrides.length}</span>`:J}</summary>
          <div class="muted">A state is how the layer looks while its conditions pass: door open, light on, alarm armed. Press ✎ Edit on canvas,
            then move, resize, turn, recolour or fade the layer; when the state changes on the dashboard the layer animates between them.
            For each setting the first matching state wins.</div>
          ${(i.overrides??[]).map((t,n)=>this._renderOverride(e,this._layers[e]??i,t,n))}
          <button @click=${()=>{const t=this._layers[e]??i,n=t.entity??t.card?.entity??t.control?.entity,o=(t.overrides??[]).length,s=n?[{condition:"state",entity:n,state:(a=n,{media_player:"playing",cover:"open",lock:"unlocked",person:"home",device_tracker:"home",alarm_control_panel:"armed_away",vacuum:"cleaning",climate:"heat",water_heater:"on",sun:"above_horizon",lawn_mower:"mowing",valve:"open",timer:"active",update:"on"}[a.split(".")[0]]??"on")}]:[];var a;const r=[...this._layers];r[e]={...t,overrides:[...t.overrides??[],{name:`State ${o+1}`,conditions:s,set:{}}]},this._setLayers(r),this._setRuleEdit(e,o)}}>+ Add state</button>
        </details>`}return H``}_sec(t,e,i){const n=`sec:${t}`;return this.workspace?this._popped(n)?H`<div class="sec-out">↗ ${da.SECTIONS[t]} is in its own window
        <button @click=${()=>this._dock(n)}>⤡ Pop in</button></div>`:H`<div class="popable">${this._popBtn(n)}${this._secBody(t,e,i)}</div>`:this._secBody(t,e,i)}_popped(t){return this.workspace&&!!this._pops[t]}_savePops(){try{localStorage.setItem("layer-card-pops",JSON.stringify(this._pops))}catch{}}_popBtn(t){return H`<button class="pop-btn" title="Pop out into its own window" @click=${()=>{const e=Object.keys(this._pops).length;this._pops={...this._pops,[t]:{x:Math.max(60,window.innerWidth-900-30*e),y:80+30*e,w:420,h:Math.min(640,window.innerHeight-140)}},this._savePops()}}>⤢</button>`}_dock(t){const e={...this._pops};delete e[t],this._pops=e,this._savePops()}_float(t,e,i){const n=this._pops[t];return H`<div class="float" data-pop=${t} style="left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px;z-index:${this._popTop===t?51:50}"
      @pointerdown=${()=>this._popTop!==t&&(this._popTop=t)}
      @pointerup=${t=>{const e=t.currentTarget;e.offsetWidth===n.w&&e.offsetHeight===n.h||(n.w=e.offsetWidth,n.h=e.offsetHeight,this._savePops())}}>
      <div class="float-bar" @pointerdown=${t=>{if(t.target.closest("button"))return;t.preventDefault();const e=t.currentTarget.parentElement,i=t.clientX-n.x,o=t.clientY-n.y,s=t=>{n.x=Math.min(window.innerWidth-80,Math.max(80-n.w,t.clientX-i)),n.y=Math.min(window.innerHeight-30,Math.max(0,t.clientY-o)),e.style.left=`${n.x}px`,e.style.top=`${n.y}px`},a=()=>{window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",a),this._savePops()};window.addEventListener("pointermove",s),window.addEventListener("pointerup",a)}}>
        <span class="float-title">${e}</span>
        <button title="Put it back in the side panel" @click=${()=>this._dock(t)}>⤡ Pop in</button>
      </div>
      <div class="float-body">${i}</div>
    </div>`}_renderFloats(){if(!this.workspace)return[];const t=[];this._pops.layers&&t.push(this._float("layers","Layers",this._renderLayersPanel()));const e=this._layers[this._selected];for(const i of Object.keys(da.SECTIONS)){const n=`sec:${i}`;if(!this._pops[n])continue;const o=`${da.SECTIONS[i]}${e?.name?`: ${e.name}`:""}`;t.push(this._float(n,o,e?this._secBody(i,this._selected,this._view(e,this._selected)):H`<div class="muted">Select a layer on the canvas or in the list.</div>`))}const i=this._layerTabs();for(const e of["content","settings"]){if(!this._pops[e])continue;const n=i.find(t=>t.key===e),o=this._layers[this._selected]?.name;t.push(this._float(e,n?`${n.label}${o?`: ${o}`:""}`:"content"===e?"Layer content":"Layer settings",n?n.body():H`<div class="muted">${i.length?"This layer has nothing here.":"Select a layer on the canvas or in the list."}</div>`))}return t}async _upload(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("file",t);const n=await e.fetchWithAuth("/api/image/upload",{method:"POST",body:i});if(!n.ok)throw new Error(413===n.status?"That picture is too big":`Upload failed (${n.status})`);const{id:o}=await n.json();return`/api/image/serve/${o}/original`}_pictureField(t,e,i,n){const o=t+i;return H`<div class="pic-field" title="Drop a picture here to use it"
      @dragover=${t=>nn(t.dataTransfer)&&(t.preventDefault(),t.stopPropagation())} @drop=${t=>{const e=an(t.dataTransfer);e.length&&(t.preventDefault(),t.stopPropagation(),this._uploading=o,this._uploadError=void 0,this.requestUpdate(),this._resolvePicture(e[0]).then(t=>n(t.url)).catch(t=>this._uploadError={key:o,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}}>
      <label>${t} <input type="text" .value=${e} placeholder=${i}
        @change=${t=>n(t.target.value.trim())} /></label>
      <label class="upload-btn" title="Upload a picture from this device to Home Assistant">
        ${this._uploading===o?"Uploading…":"⤒ Upload"}
        <input type="file" accept="image/*" hidden @change=${t=>{const e=t.target,i=e.files?.[0];e.value="",i&&(this._uploading=o,this._uploadError=void 0,this.requestUpdate(),this._resolvePicture({kind:"file",file:i}).then(t=>n(t.url)).catch(t=>this._uploadError={key:o,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} />
      </label>
      <button class="upload-btn" title="Use a picture from an entity, like album art" @click=${()=>{this._picEntity=this._picEntity?.key===o?void 0:{key:o,entity:/\{\{\s*([\w]+\.[\w]+)/.exec(e)?.[1]??""}}}>◉ From entity</button>
    </div>${this._uploadError?.key===o?H`<div class="upload-error">${this._uploadError.text}</div>`:J}
    ${this._picEntity?.key===o?this._picEntityPicker(e,n):J}
    ${e.includes("{{")?H`<div class="muted">Now: ${ui(e,this._hass)||"(no picture right now)"}</div>`:J}`}_picEntityPicker(t,e){const i=this._picEntity,n=/\{\{\s*[\w]+\.[\w]+\.(\w+)/.exec(t)?.[1]??"",o=ro(this._hass,i.entity);return H`<div class="pic-entity">
      ${this._entityField("Entity",i.entity,t=>{this._picEntity={...i,entity:t};const n=this._hass?.states?.[t];n&&"entity_picture"in(n.attributes??{})?e(`{{ ${t}.entity_picture }}`):this.requestUpdate()},void 0,"media_player.living_room")}
      <label>Value <select ?disabled=${!i.entity} @change=${t=>{const n=t.target.value;e(`{{ ${i.entity}${n?`.${n}`:""} }}`)}}>
        <option value="" disabled ?selected=${!t.includes("{{")}>Pick the value that holds the picture…</option>
        ${o.map(([e,i])=>H`<option value=${e} ?selected=${t.includes("{{")&&n===e&&""!==e}>${i}</option>`)}
      </select></label>
      <div class="muted">Album art is usually <b>entity_picture</b>. The picture changes when the value does.</div>
    </div>`}_renderControlEditor(t,e){const i=e.control,n=e=>{const n={...i,...e};for(const t of Object.keys(n))void 0!==n[t]&&""!==n[t]||delete n[t];this._patchLayer(t,{control:n})},o=this._hass?.states?.[i.entity],s=wo(i,o,()=>{}),a=i.type,r="toggle"===a?["light","switch","fan","input_boolean","lock","automation","siren","humidifier","media_player","cover","valve","remote","climate","water_heater","vacuum"]:"slider"===a||"knob"===a||"stepper"===a?["light","fan","cover","media_player","climate","water_heater","input_number","number","humidifier","valve"]:"button"===a?["light","switch","fan","cover","media_player","input_boolean","lock","automation","script","scene","button","input_button","siren","humidifier","climate","vacuum"]:"select"===a?["input_select","select","climate","fan","media_player","light","humidifier","water_heater"]:"gauge"===a?["sensor","counter","input_number","number","light","fan","cover","media_player","climate","water_heater"]:["light","fan","cover","media_player","climate","water_heater","input_number","number","switch","input_boolean","lock","automation","script","siren","humidifier"],l=ko[a]??[],c="slider"===a||"knob"===a||"stepper"===a||"gauge"===a,d="select"===a?So(i,o,()=>{}):void 0,h=i.action,p=t=>{if(!t)return n({action:void 0});const e={...h??{},...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];n({action:e})};return H`<div class="section">
      <div class="grid2">
        <label>Kind <select @change=${t=>n({type:t.target.value,style:void 0})}>
          ${[["slider","Slider"],["knob","Knob (arc)"],["toggle","Toggle"],["button","Button"],["stepper","Stepper (− +)"],["select","Choice"],["gauge","Gauge (shows a value)"]].map(([t,e])=>H`<option value=${t} ?selected=${a===t}>${e}</option>`)}
        </select></label>
        <label>Style <select @change=${t=>{const e=t.target.value;n({style:e===l[0]?.[0]?void 0:e})}}>
          ${l.map(([t,e])=>H`<option value=${t} ?selected=${(i.style??l[0]?.[0])===t}>${e}</option>`)}
        </select></label>
      </div>
      ${this._deviceField(t)}
      ${this._entityField("button"===a?"Entity (optional with an action)":"Entity",i.entity,t=>n({entity:t}),r,"gauge"===a?"sensor.lounge_temperature":"select"===a?"input_select.mode":"light.lounge",this._deviceEntities(t))}
      <div class="muted">${{toggle:"Shows things that switch on and off.",slider:"Shows things with a level: brightness, volume, position, temperature.",knob:"Shows things with a level: brightness, volume, position, temperature.",stepper:"Shows things with a level you step up and down.",button:"Shows things you can press, switch or run.",select:"Shows things with a list of choices.",gauge:"Shows things with a reading or level."}[a]??""}</div>
      ${s&&c?H`<div class="muted">${"gauge"===a?"Shows":"Changes"} ${{light:"brightness",fan:"speed",cover:"position",media_player:"volume",climate:"target temperature",water_heater:"temperature",input_number:"the number",number:"the number",sensor:"the reading",counter:"the count"}[i.entity.split(".")[0]]??"on and off"} · now ${Math.round(10*s.value)/10}${s.unit} (${s.min} to ${s.max})</div>`:J}
      ${"select"!==a?H`${this._iconField(i.icon,t=>n({icon:t||void 0}))}
            <label class="check"><input type="checkbox" .checked=${!!i.icon_only}
              @change=${t=>n({icon_only:t.target.checked||void 0})} />
              Icon only (no words or numbers)</label>
            ${i.icon_only&&!i.icon?H`<div class="muted">Pick an icon above to show in their place.</div>`:J}`:J}
      ${"button"===a?H`<div class="grid2">
            <label>Text <input type="text" .value=${i.text??""} placeholder=${o?String(o.attributes?.friendly_name??""):"Goodnight"}
              @change=${t=>n({text:t.target.value})} /></label>
          </div>
          ${this._actionWhere("When tapped",h,t=>n({action:t}))}
          ${"layer-card"===h?.action?this._localActionEditor(h,t=>n({action:t})):oo()&&this._hass?this._haAction("When tapped",h,t=>n({action:t}),"Leave empty for the default: toggle, run the scene or script, or press."):H`<label>When tapped <select @change=${t=>{const e=t.target.value;p("default"===e?void 0:{action:e})}}>
            ${[["default","Default: toggle, run the scene or script, or press"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]].map(([t,e])=>H`<option value=${t} ?selected=${(h?.action??"default")===t}>${e}</option>`)}
          </select></label>
          ${"navigate"===h?.action?H`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${h.navigation_path??""} @change=${t=>p({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===h?.action?H`<label>Web address <input type="text" placeholder="https://…" .value=${h.url_path??""} @change=${t=>p({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===h?.action||"call-service"===h?.action?this._actionPicker(h,p,i.entity):J}`}`:J}
      ${"select"===a&&d?H`<div class="muted">Options: ${d.options.length?d.options.join(", "):"none (this kind of entity has nothing to pick)"}</div>
            <label>Only show <input type="text" .value=${(i.options??[]).join(", ")} placeholder="all of them, or a list like heat, cool, off"
              @change=${t=>{const e=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);n({options:e.length?e:void 0})}} /></label>`:J}
      ${"slider"===a||"gauge"===a&&"bar"===(i.style??"bar")?H`<label class="check"><input type="checkbox" .checked=${!!i.vertical} @change=${t=>n({vertical:t.target.checked||void 0})} /> Up and down</label>`:J}
      ${"knob"!==a||["ring","dial"].includes(i.style??"")?J:H`${this._range("Arc starts at",Number(i.start_angle??225),0,360,1,"°",t=>n({start_angle:225===t?void 0:t}))}
            ${this._range("Arc length",Number(i.sweep??270),30,360,1,"°",t=>n({sweep:270===t?void 0:t}))}`}
      ${"slider"===a||"knob"===a||"gauge"===a&&["ring","speedometer"].includes(i.style??"")?this._range("Thickness",Number(i.thickness??("knob"===a?10:"pill"===i.style?40:8)),2,60,1,"px",t=>n({thickness:t})):J}
      ${"slider"===a||"knob"===a||"gauge"===a?H`<label class="check"><input type="checkbox" .checked=${"slider"===a?!!i.label:!1!==i.label}
            @change=${t=>n({label:"slider"===a?t.target.checked||void 0:!!t.target.checked&&void 0})} /> Show the value</label>`:J}
      ${this._colorField("toggle"===a||"button"===a?"On colour":"select"===a?"Picked colour":"Fill colour",i.color,t=>n({color:t}))}
      ${this._colorField("toggle"===a||"button"===a?"Off colour":"select"===a||"stepper"===a?"Background":"Track colour",i.track,t=>n({track:t}))}
      ${"slider"===a||"knob"===a||"toggle"===a?this._colorField("knob"===a&&"dial"===i.style?"Face colour":"Handle colour",i.thumb,t=>n({thumb:t})):J}
      ${c&&o&&("gauge"===a||/^(input_number|number|climate|water_heater)\./.test(i.entity))?H`<div class="grid2">
            <label>Lowest <input type="number" .value=${void 0===i.min?"":String(i.min)} placeholder=${String(s?.min??"")}
              @change=${t=>n({min:""===t.target.value?void 0:Number(t.target.value)})} /></label>
            <label>Highest <input type="number" .value=${void 0===i.max?"":String(i.max)} placeholder=${String(s?.max??"")}
              @change=${t=>n({max:""===t.target.value?void 0:Number(t.target.value)})} /></label>
          </div>`:J}
      ${"stepper"===a?H`<label>Step <input type="number" .value=${void 0===i.step?"":String(i.step)} placeholder=${String(s?.step??1)}
            @change=${t=>n({step:""===t.target.value?void 0:Number(t.target.value)})} /></label>`:J}
      ${this._controlPictures(i,n)}
      <div class="muted">Drawn by the card, so it matches your design: give it effects, rotate it, or clip a picture to it. It works on the dashboard; while editing, dragging moves the layer.</div>
    </div>`}static controlParts(t){const e=$o[t.type]??[],i=t.style??ko[t.type]?.[0]?.[0];return e.filter(([e])=>"gauge"===t.type?"face"===e||("needle"===e?"ring"===i||"speedometer"===i:"bar"===i||"battery"===i):("select"!==t.type||"dropdown"!==i)&&("slider"===t.type&&"thumb"===e?"flat"!==i&&"pill"!==i:"knob"!==t.type||"thumb"!==e||"ring"!==i&&"segments"!==i))}_controlPictures(t,e){const i=da.controlParts(t);if(!i.length)return H``;const n=t.images??{},o=i.filter(([t])=>n[t]).length,s=(t,i)=>{const o={...n,[t]:i||void 0};for(const t of Object.keys(o))o[t]||delete o[t];e({images:Object.keys(o).length?o:void 0})},a=("slider"===t.type||"knob"===t.type)&&n.thumb;return H`<details class="section" ?open=${o>0}>
      <summary>Pictures ${o?H`<span class="badge">${o}</span>`:J}</summary>
      <div class="muted">Use your own pictures for the parts of this control. Drop a picture on a field below, or drag it onto the part on the canvas.
        Pictures that turn (knob, needle) should point straight up.</div>
      ${i.map(([t,e])=>H`<div class="part-pic">
        ${this._pictureField(e,n[t]??"","No picture: drawn by the card",e=>s(t,e))}
        ${n[t]?H`<button class="upload-btn" title="Go back to the drawn ${e.toLowerCase()}" @click=${()=>s(t,"")}>✕ Remove</button>`:J}
      </div>`)}
      ${a?this._range("Handle picture size",Math.round(100*(t.image_size??0)),0,100,1,"%",t=>e({image_size:t?t/100:void 0})):J}
    </details>`}async _uploadVideo(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("media_content_id","media-source://media_source/local/."),i.append("file",t);const n=await e.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body:i});if(!n.ok)throw new Error(401===n.status||403===n.status?"Only admins can upload media":413===n.status?"That video is too big":`Upload failed (${n.status})`);const{media_content_id:o}=await n.json();return o}_videoFields(t,e,i){const n=fo(t),o=i=>{const n={...t,...i};for(const t of Object.keys(n))void 0!==n[t]&&""!==n[t]||delete n[t];e(n)},s=this._entityIds().filter(t=>t.startsWith("camera."));return H`
      <label>Video from <select @change=${t=>o({source:t.target.value,url:void 0,entity:void 0})}>
        ${[["url","A file or link (mp4, webm)"],["youtube","YouTube"],["camera","A camera in Home Assistant (RTSP too)"],["webrtc","A WebRTC / go2rtc stream"]].map(([t,e])=>H`<option value=${t} ?selected=${n===t}>${e}</option>`)}
      </select></label>
      ${"camera"===n?H`${so(this._hass,ao(["camera"]),t.entity||void 0,t=>o({entity:"string"==typeof t?t:void 0}),{label:"Camera",fallback:()=>H`<label>Camera <select @change=${t=>o({entity:t.target.value})}>
              <option value="" ?selected=${!t.entity}>Pick a camera…</option>
              ${s.map(e=>H`<option value=${e} ?selected=${t.entity===e}>${this._hass?.states?.[e]?.attributes?.friendly_name??e}</option>`)}
            </select></label>`})}
            <div class="muted">Uses Home Assistant's own live stream for the camera. RTSP cameras work this way: add them to Home Assistant (or go2rtc) first, since browsers can't play rtsp:// links.</div>`:H`<div class="pic-field">
            <label>${"youtube"===n?"YouTube link":"webrtc"===n?"Stream name or page address":"Video address"}
              <input type="text" .value=${t.url??""} placeholder=${"youtube"===n?"https://youtu.be/…":"webrtc"===n?"driveway, or http://go2rtc:1984/stream.html?src=front":"/local/clip.mp4, https://… or {{ sensor.x.url }}"}
                @change=${t=>o({url:t.target.value.trim()})} /></label>
            ${"url"===n?H`<label class="upload-btn" title="Upload a video into Home Assistant's media (Media → My media)">
                  ${this._uploading===i?"Uploading…":"⤒ Upload"}<input type="file" accept="video/*" hidden @change=${t=>{const e=t.target,n=e.files?.[0];e.value="",n&&(this._uploading=i,this._uploadError=void 0,this.requestUpdate(),this._uploadVideo(n).then(t=>o({source:"url",url:t})).catch(t=>this._uploadError={key:i,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} /></label>`:J}
          </div>
          ${this._uploadError?.key===i?H`<div class="upload-error">${this._uploadError.text}</div>`:J}
          ${"url"===n?H`<div class="muted">Transparent webm videos keep their see-through parts. {{ }} values work, like a picture's address.</div>`:J}
          ${"webrtc"===n?H`<div class="muted">A go2rtc stream name (like driveway) plays through the WebRTC Camera card (HACS), straight into the page: the fastest way. A page address plays in a frame.</div>
                ${go(t.url??"")?H`<label>Connect with <select @change=${t=>o({mode:t.target.value||void 0})}>
                      ${[["","Best available (WebRTC, then MSE…)"],["webrtc","WebRTC (lowest delay)"],["mse","MSE (steady, light)"],["hls","HLS (works everywhere, slower)"],["mjpeg","MJPEG (pictures)"]].map(([e,i])=>H`<option value=${e} ?selected=${(t.mode??"")===e}>${i}</option>`)}
                    </select></label>`:J}`:J}
          ${"youtube"===n?H`<div class="muted">Plays muted unless Sound is on (browsers only autoplay muted video). YouTube plays in a frame, so effects that need the video's own pixels (green screen) don't apply.</div>`:J}`}
      <div class="grid2">
        ${"url"===n||"youtube"===n?H`<label class="check"><input type="checkbox" .checked=${!1!==t.loop} @change=${t=>o({loop:!!t.target.checked&&void 0})} /> Loop</label>`:J}
        ${"webrtc"!==n||go(t.url??"")?H`<label class="check"><input type="checkbox" .checked=${!!t.sound} @change=${t=>o({sound:t.target.checked||void 0})} /> Sound</label>`:J}
        <label class="check"><input type="checkbox" .checked=${!!t.controls} @change=${t=>o({controls:t.target.checked||void 0})} /> Show controls</label>
        ${"camera"===n||"webrtc"===n?H`<label class="check" title="Off: the stream stops 5 seconds after the layer hides and starts again when it shows"><input type="checkbox" .checked=${!!t.keep_streaming}
              @change=${t=>o({keep_streaming:t.target.checked||void 0})} /> Keep streaming while hidden</label>`:J}
        ${"url"===n?H`<label class="check"><input type="checkbox" .checked=${"toggle"===t.tap} @change=${t=>o({tap:t.target.checked?"toggle":void 0})} /> Tap to play or pause</label>`:J}
      </div>
      <div class="grid2">
        <label>Fit <select @change=${t=>o({fit:t.target.value})}>
          ${[["cover","Fill (crop)"],["contain","Whole video"],["stretch","Stretch"]].map(([e,i])=>H`<option value=${e} ?selected=${(t.fit??"cover")===e}>${i}</option>`)}
        </select></label>
        ${"url"===n?H`<label>Speed <select @change=${t=>o({speed:1===Number(t.target.value)?void 0:Number(t.target.value)})}>
              ${[.25,.5,.75,1,1.25,1.5,2].map(e=>H`<option value=${e} ?selected=${(t.speed??1)===e}>${e}×</option>`)}
            </select></label>`:J}
      </div>
      ${"url"===n||"youtube"===n?H`<div class="grid2">
            <label>Start at (s) <input type="number" min="0" step="0.1" .value=${t.start?String(t.start):""} placeholder="0"
              @change=${t=>o({start:Number(t.target.value)||void 0})} /></label>
            <label>Stop at (s) <input type="number" min="0" step="0.1" .value=${t.end?String(t.end):""} placeholder="the end"
              @change=${t=>o({end:Number(t.target.value)||void 0})} /></label>
          </div>`:J}
      ${"url"===n?this._pictureField("Poster (shows before it plays)",t.poster??"","optional",t=>o({poster:t||void 0})):J}
      ${"url"===n||"camera"===n?H`<div class="grid2">
            <label>Green screen <select @change=${e=>{const i=e.target.value;o({chroma:"none"===i?void 0:{...t.chroma??{},color:i}})}}>
              ${[["none","Off"],["green","Remove green"],["blue","Remove blue"],["red","Remove red"]].map(([e,i])=>H`<option value=${e} ?selected=${(t.chroma?.color??"none")===e}>${i}</option>`)}
            </select></label>
            ${t.chroma?.color?this._range("Strength",Number(t.chroma.strength??4),1,12,.5,"",e=>o({chroma:{...t.chroma,strength:e}})):H`<span></span>`}
          </div>`:J}
      <details class="sub" ?open=${!!t.play_when?.length}>
        <summary>Play only when ${t.play_when?.length?H`<span class="badge">${t.play_when.length}</span>`:J}</summary>
        <div class="muted">For example only while the TV is on, or when motion is seen. Otherwise it pauses. Videos also pause while off screen.</div>
        ${this._conditionsEditor(t.play_when??[],t=>o({play_when:t.length?t:void 0}))}
      </details>`}_renderPictureEditor(t,e){const i=e.picture??{url:""},n=e=>this._patchLayer(t,{picture:{...i,...e}});return H`<div class="section">
      ${this._pictureField("Picture",i.url,"/local/logo.png or https://…",t=>n({url:t}))}
      ${i.url&&!i.url.includes("{{")?H`<button class="upload-btn bg-remove-btn" title="Cut the picture out of its background" @click=${()=>this._openBgRemove(t)}>✂ Remove background</button>`:J}
      <div class="muted">Transparent PNGs, SVGs and GIFs keep their see-through parts, so shadows, glows and strokes follow the picture's outline.</div>
      ${this._entityField("Fade in with",i.fade_with,t=>n({fade_with:t||void 0}),["light","switch","fan","cover","media_player","input_boolean","binary_sensor"],"always shown (or pick a light)")}
      ${i.fade_with?H`<div class="muted">Light-on photo: take one photo of the room with this light on and one with it off (same spot, same zoom). Use the off photo as the background and this one here. It fades in with the light's brightness.</div>`:J}
      <div class="grid2">
        <label>Fit <select @change=${t=>n({fit:t.target.value})}>
          ${[["contain","Whole picture"],["cover","Fill (crop)"],["stretch","Stretch"]].map(([t,e])=>H`<option value=${t} ?selected=${(i.fit??"contain")===t}>${e}</option>`)}
        </select></label>
        <label>Position <select @change=${t=>n({position:t.target.value})}>
          ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>H`<option value=${t} ?selected=${(i.position??"center")===t}>${t}</option>`)}
        </select></label>
      </div>
    </div>
    <details class="section recolor" ?open=${!!(i.hue||i.saturation||i.lightness||i.tint)}>
      <summary>Recolour</summary>
      ${this._range("Hue",Number(i.hue??0),-180,180,1,"°",t=>n({hue:t||void 0}))}
      ${this._range("Saturation",Number(i.saturation??0),-100,100,1,"%",t=>n({saturation:t||void 0}))}
      ${this._range("Lightness",Number(i.lightness??0),-100,100,1,"%",t=>n({lightness:t||void 0}))}
      <div class="row">
        <label class="check"><input type="checkbox" .checked=${"theme"===i.tint}
          @change=${t=>n({tint:t.target.checked?"theme":void 0})} /> Match theme colour</label>
      </div>
      ${"theme"!==i.tint?this._colorField("Tint",i.tint,t=>n({tint:t||void 0})):J}
      ${i.tint?this._range("Tint strength",Number(i.tint_amount??1),0,1,.01,"",t=>n({tint_amount:1===t?void 0:t})):J}
      ${i.hue||i.saturation||i.lightness||i.tint?H`<button class="link" @click=${()=>n({hue:void 0,saturation:void 0,lightness:void 0,tint:void 0,tint_amount:void 0})}>Reset colours</button>`:J}
    </details>`}_childOf(t){return Hn()?.childCard?.(t)}_analyze(t){const e=this._childOf(t);if(!e)return void(this._note="Open the workspace canvas to analyze a card");let i=[];try{i=function(t,e=40){const i=[],n=new Set;let o=!1;const s=(t,a,r)=>{if(r>12||i.length>=e)return;const l=[...t.children];for(const t of l){if(i.length>=e)return;const l=t.tagName.toLowerCase();if(Gn.has(l))continue;const c=(e,n)=>{Qn(t)&&i.push({path:[...a,Kn(t,to(t))],kind:e,label:n,el:t})};if("ha-card"!==l||o){if(Wn.has(l)){c("icon","Icon"+(t.getAttribute("icon")?` (${t.getAttribute("icon")})`:""));continue}if(Un.has(l)){c("toggle","Toggle");continue}if(Jn.has(l)){c("slider","Slider");continue}if("img"===l){c("picture","Picture");continue}if(Yn.has(l)&&"button"!==l){c("button",t.getAttribute("label")||t.getAttribute("title")||"Button");continue}{const e=Zn(t);e&&e.length<80&&!n.has(a.join("|")+e)&&(n.add(a.join("|")+e),c("text",e.length>28?`${e.slice(0,27)}…`:e))}}else o=!0,c("background","Card background");Vn.has(l)||(t.shadowRoot&&s(t.shadowRoot,[...a,Kn(t,to(t))],r+1),s(t,a,r+1))}},a=t.shadowRoot??t;return s(a,[],0),i}(e)}catch{i=[]}const n=Hn()?.tweaksMissing?.(t)??[];this._analysis={index:t,parts:i,missing:n},this.requestUpdate()}_setTweaks(t,e,i){const n=this._layers[t],o=e.filter(t=>t.hide||t.color||t.scale||t.size||t.font||t.dx||t.dy||"number"==typeof t.opacity&&1!==t.opacity);this._patchLayer(t,{analyze:o.length||i?{...o.length?{parts:o}:{},...i?{off:!0}:{}}:void 0}),n&&this.updateComplete.then(()=>setTimeout(()=>this._refreshMissing(t),400))}_refreshMissing(t){this._analysis?.index===t&&(this._analysis={...this._analysis,missing:Hn()?.tweaksMissing?.(t)??[]}),this.requestUpdate()}_tweak(t,e,i){const n=[...this._layers[t]?.analyze?.parts??[]],o=JSON.stringify(e.path),s=n.findIndex(t=>JSON.stringify(t.path)===o),a={...s>=0?n[s]:{path:e.path,kind:e.kind,label:e.label},...i};for(const t of Object.keys(a))void 0!==a[t]&&""!==a[t]||delete a[t];s>=0?n[s]=a:n.push(a),this._setTweaks(t,n,this._layers[t]?.analyze?.off)}_highlight(t){const e=t?.getBoundingClientRect();this._hl=e&&e.width?{left:e.left,top:e.top,width:e.width,height:e.height}:void 0,this.requestUpdate()}_cardEntity(t){const e=t.card;return"string"==typeof e?.entity&&e.entity||("string"==typeof t.entity?t.entity:void 0)||Ds(t.card??{})[0]}_pullOut(t,e){const i=this._layers[t],n=Hn(),o=n?.shadowRoot?.querySelector(`.layer[data-layer="${t}"]:not(.ghost)`),s=Te().rects[t],{width:a,height:r}=Te().canvas;if(!(i&&o&&s?.width&&a&&r))return void(this._note="Can't measure the card right now");const l=o.getBoundingClientRect(),c=s.width/(l.width||1),d=this._cardEntity(i),h=(t,e)=>Math.round(t/e*1e3)/10,p=[],u=[],g=i.name??"Card";for(const t of e){const e=t.el.getBoundingClientRect();if(!e.width||!e.height)continue;const n={x:h(s.left+(e.left-l.left)*c,a),y:h(s.top+(e.top-l.top)*c,r),width:h(e.width*c,a),height:h(e.height*c,r),...i.parent?{parent:i.parent}:{}},o=getComputedStyle(t.el);let m;if("icon"===t.kind){const e=t.el.getAttribute("icon")??t.el.icon??(d?String(this._hass?.states?.[d]?.attributes?.icon??""):"");m={name:`${g} icon`,control:{type:"button",...d?{entity:d}:{},...e?{icon:e}:{},icon_only:!0},...n}}else if("toggle"===t.kind&&d)m={name:`${g} toggle`,control:{type:"toggle",entity:d},...n};else if("slider"===t.kind&&d)m={name:`${g} slider`,control:{type:"slider",entity:d},...n};else if("button"===t.kind)m={name:`${g} button`,control:{type:"button",...d?{entity:d}:{},text:t.label},...n};else if("picture"===t.kind){const e=t.el.currentSrc||t.el.src;e&&(m={name:`${g} picture`,picture:{url:e,fit:"contain"},...n})}else if("background"===t.kind){m={name:`${g} background`,shape:{type:"rectangle",fill:o.backgroundColor&&"rgba(0, 0, 0, 0)"!==o.backgroundColor?o.backgroundColor:"var(--ha-card-background, var(--card-background-color))",radius:parseFloat(o.borderTopLeftRadius)||12},...n}}else if("text"===t.kind){const i=(t.el.textContent??"").replace(/\s+/g," ").trim(),s=d?this._hass?.states?.[d]:void 0,r=String(s?.attributes?.friendly_name??""),l=`${t.el.tagName} ${t.el.className}`.toLowerCase(),p=d&&r&&i===r?`{{ ${d}.friendly_name }}`:d&&s&&(i.includes(String(s.state))||/state|secondary|value/.test(l))?`{{ ${d} | unit }}`:i;m={name:`${g} ${i.slice(0,16)||"text"}`,text:{content:p,size:Math.round(parseFloat(o.fontSize)||14),weight:Number(o.fontWeight)||void 0,color:o.color,font:o.fontFamily.split(",")[0].replace(/["']/g,"")||void 0},...n,width:h(Math.max(e.width*c*1.15,e.width*c+8),a)}}m&&(p.push(ca(m)),u.push(t))}if(!p.length)return void(this._note="Nothing here can become a layer of its own");const m=[...i.analyze?.parts??[]];for(const t of u.filter(t=>"background"!==t.kind)){const e=JSON.stringify(t.path),i=m.findIndex(t=>JSON.stringify(t.path)===e);i>=0?m[i]={...m[i],hide:!0}:m.push({path:t.path,kind:t.kind,label:t.label,hide:!0})}const f=[...this._layers];f[t]=ca({...i,analyze:{parts:m}}),f.splice(t+1,0,...p),this._setLayers(f);const b=p.map((e,i)=>t+1+i);this._setMulti(b.length>1?b:[]),this._select(b[b.length-1]),this._note=`Pulled out ${p.length} part${p.length>1?"s":""} as layers`,this._analysis=void 0}_renderAnalyze(t,e){const i=this._analysis?.index===t?this._analysis:void 0,n=e.analyze,o=n?.parts??[],s=i?.missing??[],a={background:"▭",icon:"◉",text:"T",toggle:"⏻",slider:"━",button:"▢",picture:"🖼"},r=!n?.off&&s.length>0;return H`<details class="section analyze" ?open=${!!i||!!o.length}>
      <summary>🔍 Analyze card <span class="muted">tweak or split its parts</span></summary>
      ${n?.off?H`<div class="an-note">Tweaks are off: the card shows as normal.
            <button @click=${()=>this._setTweaks(t,o,!1)}>Turn tweaks back on</button></div>`:J}
      ${r?H`<div class="an-note warn">
            <div>⚠ ${s.length} tweak${s.length>1?"s":""} no longer match${s.length>1?"":"es"} this card (Home Assistant may have changed it). The dashboard shows the card normally with the rest.</div>
            <div class="row wrap">
              <button title="Turn all tweaks off" @click=${()=>this._setTweaks(t,o,!0)}>Show as normal</button>
              <button title="Look for the parts again" @click=${()=>this._analyze(t)}>Try again</button>
              <button title="Forget the tweaks that no longer match" @click=${()=>this._setTweaks(t,o.filter((t,e)=>!s.includes(e)))}>Keep matching tweaks</button>
              <button title="Make native layers from what the card shows now" @click=${()=>{this._analyze(t);const e=this._analysis?.parts??[];e.length&&this._pullOut(t,e.filter(t=>"background"!==t.kind))}}>Pull out as layers</button>
            </div>
          </div>`:J}
      <div class="row wrap">
        <button @click=${()=>this._analyze(t)}>${i?"↻ Analyze again":"🔍 Analyze"}</button>
        ${i?.parts.length?H`<button title="Turn every part into a layer of its own, in the same place; the card stays behind as the background" @click=${()=>this._pullOut(t,i.parts.filter(t=>"background"!==t.kind))}>✂ Split whole card</button>`:J}
      </div>
      ${i&&!i.parts.length?H`<div class="muted">No parts found. Some cards draw on a canvas or load slowly: try again in a moment.</div>`:J}
      ${i?.parts.length?H`<div class="an-list" @pointerleave=${()=>this._highlight(void 0)}>
            ${i.parts.map(e=>{const i=(n=e.path,o.find(t=>JSON.stringify(t.path)===JSON.stringify(n))??{});var n;const s=i=>this._tweak(t,e,i);return H`<div class="an-part ${i.hide?"hidden":""}" @pointerenter=${()=>this._highlight(eo(this._childOf(t),e.path)??e.el)}>
                <div class="an-head">
                  <span class="an-kind" title=${e.kind}>${a[e.kind]}</span>
                  <span class="an-label" title=${e.path.join(" ⟩ ")}>${e.label}</span>
                  <label class="check" title="Hide this part"><input type="checkbox" .checked=${!!i.hide} @change=${t=>s({hide:t.target.checked||void 0})} /> Hide</label>
                  ${"background"!==e.kind?H`<button class="link" title="Make this a layer of its own, on the same entity" @click=${()=>this._pullOut(t,[e])}>Pull out</button>`:J}
                </div>
                ${i.hide?J:H`<div class="an-grid">
                      ${this._colorField("background"===e.kind?"Fill":"Colour",i.color,t=>s({color:t||void 0}))}
                      <label>Size % <input type="number" min="10" max="500" .value=${String(i.scale??100)} @change=${t=>s({scale:100===Number(t.target.value)?void 0:Number(t.target.value)||void 0})} /></label>
                      <label>Opacity <input type="number" min="0" max="1" step="0.05" .value=${String(i.opacity??1)} @change=${t=>s({opacity:1===Number(t.target.value)?void 0:Number(t.target.value)})} /></label>
                      ${"text"===e.kind||"icon"===e.kind?H`<label>${"icon"===e.kind?"Icon size":"Font size"} px <input type="number" min="4" max="300" .value=${i.size?String(i.size):""} placeholder="as is" @change=${t=>s({size:Number(t.target.value)||void 0})} /></label>`:J}
                      ${"text"===e.kind?H`<label>Font <input type="text" .value=${i.font??""} placeholder="as is" @change=${t=>s({font:t.target.value.trim()||void 0})} /></label>`:J}
                      <label>Nudge x <input type="number" .value=${String(i.dx??0)} @change=${t=>s({dx:Number(t.target.value)||void 0})} /></label>
                      <label>Nudge y <input type="number" .value=${String(i.dy??0)} @change=${t=>s({dy:Number(t.target.value)||void 0})} /></label>
                    </div>`}
              </div>`})}
          </div>`:J}
      ${o.length&&!i?H`<div class="muted">${o.length} part${o.length>1?"s":""} tweaked. Analyze to change them.</div>`:J}
    </details>
    ${this._hl?H`<div class="an-hl" style="left:${this._hl.left}px;top:${this._hl.top}px;width:${this._hl.width}px;height:${this._hl.height}px"></div>`:J}`}_renderCardTab(t,e){return this._analysis&&this._analysis.index!==t&&(this._analysis=void 0),void 0===this._analysis&&e.analyze?.parts?.length&&!e.analyze.off&&this._missChecked!==t&&(this._missChecked=t,setTimeout(()=>{(Hn()?.tweaksMissing?.(t)??[]).length&&!this._analysis&&this._analyze(t)},800)),H`${this._renderAnalyze(t,e)}<div class="section">
        <div class="card-type"><b>${e.card?.type}</b></div>
        ${uo(e)?H`<label class="check"><input type="checkbox" .checked=${!!e.live_in_editor}
                @change=${e=>this._patchLayer(t,{live_in_editor:e.target.checked||void 0})} />
                Keep live video while editing</label>
              <div class="muted">Camera layers show a still snapshot while you edit and pause when off screen, so editing stays smooth.</div>`:J}
        <div class="row">
          <button @click=${()=>this._openModal({kind:"change",index:t})}>⇄ Change card…</button>
          <button title="Edit beside a preview at the layer's size" @click=${()=>this._openModal({kind:"card",index:t})}>✎ Big editor with preview…</button>
        </div>
        ${this._popped("content")?J:H`<div class="muted">Short on room? ⤢ pops this out into its own window.</div>`}
      </div>
      ${this._haReady?H`<div class="section card-inline">${this._renderCardEditor(t,e)}</div>
            <details class="section"><summary>Card YAML</summary>
              ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}
            </details>`:H`<div class="section">${this._renderCardEditor(t,e)}</div>`}`}_renderFolderSettings(t,e){const i=Jt;return H`<div class="section">
        <label>Folder name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        <div class="muted">Everything in the folder gets these settings. An adjustment layer in a folder only changes the folder.</div>
      </div>
      <div class="section">
        ${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>${i.map(t=>H`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}</select>
        </label>
      </div>
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${this._sec("effects",t,e)}
      <details class="section" ?open=${!!e.visibility?.length}>
        <summary>Visibility conditions ${e.visibility?.length?H`<span class="badge">${e.visibility.length}</span>`:J}</summary>
        <div class="muted">The whole folder shows only when all of these pass.</div>
        ${this._conditionsEditor(e.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
      </details>`}_renderTextEditor(t,e){const i=e.text,n=e=>{const n={...i,...e};for(const t of Object.keys(n))void 0!==n[t]&&""!==n[t]||delete n[t];this._patchLayer(t,{text:n})},o=Yo(),s=t=>{const e=t.trim();if(this._styleName=void 0,!e)return;const n={size:Number(i.size??24),weight:Number(i.weight??400),font:i.font,line_height:i.line_height,letter_spacing:i.letter_spacing};Jo(this._hass,{text_styles:{...Uo().text_styles??{},[e]:n}}),this._note=`Saved the text style “${e}”: it's on every text layer now.`,this.requestUpdate()},a=(t,e,i)=>H`<span class="seg">${e.map(([e,n,o])=>H`<button class=${t===e?"on":""} title=${o} @click=${()=>i(e)}>${n}</button>`)}</span>`;return H`<div class="section text-tab">
      <div class="style-chips">
        ${Object.entries(o).map(([t,e])=>H`<button class="chip ${(t=>Number(i.size??24)===t.size&&Number(i.weight??400)===t.weight&&(i.font??"")===(t.font??""))(e)?"on":""}" title="${e.size}px, weight ${e.weight}${e.font?`, ${e.font}`:""}"
          @click=${()=>n({size:e.size,weight:e.weight,font:e.font,line_height:e.line_height,letter_spacing:e.letter_spacing})}>${t}</button>`)}
        ${void 0===this._styleName?H`<button class="chip add" title="Save this layer's size, weight and font as a style for every text layer" @click=${()=>this._styleName=""}>＋ Save</button>`:H`<input class="chip-name" placeholder="Style name, Enter saves" .value=${this._styleName}
              @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&s(t.target.value),"Escape"===t.key&&(t.preventDefault(),this._styleName=void 0)}} @blur=${t=>s(t.target.value)} />`}
      </div>
      <layer-card-rte .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
        .baseFont=${i.font} .baseColor=${i.color}
        @content-changed=${t=>n({content:t.detail})}></layer-card-rte>
      <div class="muted">Select words to format just those. ＋ Value inserts a live value from an entity. The settings below are for the whole layer.</div>
      <div class="typo-grid">
        ${this._fontField("Font",i.font,t=>n({font:t}))}
        <label>Weight <select @change=${t=>n({weight:Number(t.target.value)})}>
          ${[[100,"Thin"],[300,"Light"],[400,"Regular"],[500,"Medium"],[600,"Semibold"],[700,"Bold"],[900,"Black"]].map(([t,e])=>H`<option value=${t} ?selected=${Number(i.weight??400)===t}>${e}</option>`)}</select></label>
        <label>Size (px) <input type="number" min="4" max="600" .value=${String(i.size??24)} @change=${t=>n({size:Math.max(4,Number(t.target.value)||24)})} /></label>
        <label>Line height <input type="number" min="0.6" max="3" step="0.05" .value=${String(i.line_height??1.2)} @change=${t=>n({line_height:Number(t.target.value)||void 0})} /></label>
        <label>Letter spacing (px) <input type="number" min="-5" max="40" step="0.5" .value=${String(i.letter_spacing??0)} @change=${t=>n({letter_spacing:Number(t.target.value)||void 0})} /></label>
        <label>Capitals <select @change=${t=>n({transform:t.target.value||void 0})}>
          ${[["","As typed"],["uppercase","UPPER"],["lowercase","lower"],["capitalize","Each Word"]].map(([t,e])=>H`<option value=${t} ?selected=${(i.transform??"")===t}>${e}</option>`)}</select></label>
      </div>
      ${this._colorField("Colour",i.color,t=>n({color:t}))}
      <div class="align-row">
        <span class="muted">Align</span>
        ${a("justify"===i.align?`j-${i.align_last??"left"}`:i.align??"left",[["left","⯇","Left"],["center","≡","Centre"],["right","⯈","Right"],["j-left","⇤▤","Justify, last line left"],["j-center","▤","Justify, last line centred"],["j-right","▤⇥","Justify, last line right"],["j-justify","▦","Justify all lines"]],t=>t.startsWith("j-")?n({align:"justify",align_last:"j-left"===t?void 0:t.slice(2),content:Bo(i.content)}):n({align:"left"===t?void 0:t,align_last:void 0,content:Bo(i.content)}))}
        <span class="muted">In the box</span>
        ${a(i.valign??"top",[["top","⤒","Top"],["middle","↕","Middle"],["bottom","⤓","Bottom"]],o=>{if((void 0===e.height||"auto"===e.height)&&"top"!==o){const e=Te().rects[t],n=Te().canvas,s=e&&n?.height?Math.max(1.5*e.height,e.height+40):void 0;return void this._patchLayer(t,{height:s&&n?Math.round(s/n.height*1e3)/10+"%":"20%",text:{...i,valign:o}})}n({valign:"top"===o?void 0:o})})}
      </div>
      <details class="para" ?open=${!!(i.indent_left||i.indent_right||i.indent_first||i.space_before||i.space_after||i.hyphenate||(i.columns??1)>1||i.scroll)}>
        <summary>Paragraphs, columns and scrolling</summary>
        <div class="grid3">
          <label title="Space on the left of every line, px">Indent left <input type="number" min="0" max="500" .value=${i.indent_left?String(i.indent_left):""} placeholder="0"
            @change=${t=>n({indent_left:Number(t.target.value)||void 0})} /></label>
          <label title="Space on the right of every line, px">Indent right <input type="number" min="0" max="500" .value=${i.indent_right?String(i.indent_right):""} placeholder="0"
            @change=${t=>n({indent_right:Number(t.target.value)||void 0})} /></label>
          <label title="Extra indent for the first line of each paragraph, px (negative hangs it out)">First line <input type="number" min="-200" max="500" .value=${i.indent_first?String(i.indent_first):""} placeholder="0"
            @change=${t=>n({indent_first:Number(t.target.value)||void 0})} /></label>
          <label title="Space above each paragraph, px">Space before <input type="number" min="0" max="300" .value=${i.space_before?String(i.space_before):""} placeholder="0"
            @change=${t=>n({space_before:Number(t.target.value)||void 0})} /></label>
          <label title="Space below each paragraph, px">Space after <input type="number" min="0" max="300" .value=${i.space_after?String(i.space_after):""} placeholder="0"
            @change=${t=>n({space_after:Number(t.target.value)||void 0})} /></label>
          <label class="check" title="Break long words at the end of a line with a hyphen"><input type="checkbox" .checked=${!!i.hyphenate}
            @change=${t=>n({hyphenate:t.target.checked||void 0})} /> Hyphenate</label>
          <label title="Flow the text in columns">Columns <input type="number" min="1" max="8" .value=${String(i.columns??1)}
            @change=${t=>{const e=Math.round(Number(t.target.value)||1);n({columns:e>1?Math.min(8,e):void 0})}} /></label>
          ${(i.columns??1)>1?H`<label title="Space between columns, px">Gap <input type="number" min="0" max="200" .value=${String(i.column_gap??24)}
                  @change=${t=>{const e=Number(t.target.value);n({column_gap:Number.isFinite(e)&&24!==e?e:void 0})}} /></label>
                <label class="check" title="A thin line between columns"><input type="checkbox" .checked=${!!i.column_rule}
                  @change=${t=>n({column_rule:t.target.checked||void 0})} /> Divider</label>`:J}
        </div>
        ${i.fit&&(i.columns??1)>1?H`<div class="muted">Columns are off while Fit is on.</div>`:J}
        <div class="grid3">
          <label title="Text longer than its box scrolls">Scrolling <select @change=${t=>{const e=t.target.value;n({scroll:e||void 0,scroll_auto:e?i.scroll_auto:void 0,...e?{fit:void 0}:{}})}}>
            ${[["","Off"],["vertical","Up and down"],["horizontal","Sideways"]].map(([t,e])=>H`<option value=${t} ?selected=${(i.scroll??"")===t}>${e}</option>`)}
          </select></label>
          ${i.scroll?H`<label class="check" title="Scrolls by itself, round and round like a news ticker"><input type="checkbox" .checked=${!!i.scroll_auto}
                  @change=${t=>n({scroll_auto:t.target.checked?20:void 0})} /> Auto-scroll</label>
                ${i.scroll_auto?H`<label title="Seconds for one pass: lower is faster">Seconds <input type="number" min="2" max="600" .value=${String(i.scroll_auto)}
                      @change=${t=>n({scroll_auto:Math.max(2,Number(t.target.value)||20)})} /></label>`:J}`:J}
        </div>
        ${i.scroll&&!i.scroll_auto?H`<div class="muted">On the dashboard it scrolls with a finger, the mouse wheel or the scroll bar.${"horizontal"===i.scroll&&(i.columns??1)>1?" Columns run side by side past the edge of the box.":""}</div>`:J}
      </details>
      <div class="grid2">
        <label class="check" title="The text grows or shrinks (size, line and letter spacing together) to fill the box"><input type="checkbox" .checked=${!!i.fit}
          @change=${t=>n({fit:t.target.checked?"fit":void 0,...t.target.checked?{scroll:void 0,scroll_auto:void 0}:{}})} /> Fit</label>
        <label>Padding (px) <input type="number" min="0" max="200" .value=${String(i.padding??0)} @change=${t=>n({padding:Number(t.target.value)||void 0})} /></label>
      </div>
      ${i.fit?H`<div class="grid3">
            <label class="check" title="On: lines re-flow to fill the box. Off: your lines stay as typed and only scale."><input type="checkbox" .checked=${!1!==i.fit_wrap}
              @change=${t=>n({fit_wrap:!!t.target.checked&&void 0})} /> Wrap</label>
            <label>Smallest (px) <input type="number" min="1" max="600" .value=${void 0===i.fit_min?"":String(i.fit_min)} placeholder="any"
              @change=${t=>n({fit_min:Number(t.target.value)||void 0})} /></label>
            <label>Largest (px) <input type="number" min="1" max="2000" .value=${void 0===i.fit_max&&"shrink"!==i.fit?"":String(i.fit_max??i.size??24)} placeholder="any"
              @change=${t=>n({fit:"fit",fit_max:Number(t.target.value)||void 0})} /></label>
          </div>`:J}
    </div>`}_renderAdjustEditor(t,e){const i=e.adjust,n=Ui[i.type],o=e=>this._patchLayer(t,{adjust:{...i,...e}});return H`<div class="section">
      <label>Adjustment <select @change=${t=>{const e=t.target.value;o({type:e,amount:Ui[e].amount,color:"colorize"===e?i.color??"#ff9800":void 0})}}>
        ${Object.entries(Ui).map(([t,e])=>H`<option value=${t} ?selected=${i.type===t}>${e.label}</option>`)}
      </select></label>
      ${n?this._range("colorize"===i.type?"Strength":"Amount",Number(i.amount??n.amount),n.min,n.max,1,n.unit,t=>o({amount:t})):J}
      ${"colorize"===i.type?this._colorField("Colour",i.color,t=>o({color:t??"#ff9800"})):J}
      <div class="muted">Changes everything under this layer, inside its box. Put it in a folder to change only that folder.</div>
    </div>`}_lengthField(t,e,i,n){const o=e[i];if(Ge(o))return this._bindingEditor(t,i,n,o);const s=o,a="height"===i,r=ze(s,"height"===i?"auto":"%"),l=Te(),c="x"===i||"width"===i?l.canvas.width:l.canvas.height,d=l.rects[t],h=d?"x"===i?d.left:"y"===i?d.top:"width"===i?d.width:d.height:0,p="auto"===r?"":void 0===s?"width"===i?"100":"0":String(parseFloat(String(s)));return H`<label class="len">${n}
      <span class="pair">
        <input type="number" step="0.1" .value=${p} ?disabled=${"auto"===r}
          @change=${e=>{const n=e.target.value;if(""===n)return;const o="px"===r?`${n}px`:"string"==typeof s?`${n}%`:Number(n);this._patchLayer(t,{[i]:o})}} />
        <select .value=${r} @change=${e=>{const n=e.target.value;this._patchLayer(t,{[i]:Re(s,n,c,h)})}}>
          <option value="%" ?selected=${"%"===r}>%</option>
          <option value="px" ?selected=${"px"===r}>px</option>
          ${a?H`<option value="auto" ?selected=${"auto"===r}>auto</option>`:J}
        </select>
      </span>
      ${this._linkBtn(t,i)}
    </label>`}_renderMotion(t,e){const i=e.animation;return H`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{animation:"none"===i?void 0:{type:i}})}}>
            <option value="none" ?selected=${!i}>None</option>
            ${Object.entries(Gi).map(([t,e])=>H`<option value=${t} ?selected=${i?.type===t}>${e.label}</option>`)}
          </select>
        </label>
      </div>
      <div class="muted">Smooth changes: how the layer animates when its position, size, rotation, opacity or colour change (states, entity values)</div>
      ${this._transitionFields(e.transition,e=>this._patchLayer(t,{transition:e}))}
      ${i&&Gi[i.type]?this._renderAnimTuning(t,i):J}
      ${i&&Gi[i.type]?H`<details class="sub" ?open=${!!i.when?.length}>
            <summary>Play only when ${i.when?.length?H`<span class="badge">${i.when.length}</span>`:J}</summary>
            <div class="muted">For alerts: shake on motion, ring when the doorbell is pressed, glow while the alarm is armed. Empty means always.</div>
            ${this._conditionsEditor(i.when??[],e=>this._patchLayer(t,{animation:{...i,when:e.length?e:void 0}}))}
          </details>`:J}
    </div>`}_renderAnimTuning(t,e){const i=Gi[e.type],n=i.params??{},o=i=>this._patchLayer(t,{animation:{...e,...i}}),s=t=>Number(e[t]??n[t]),a=t=>t in n,r=["x","y","scale","angle","fade","brightness","glow_size","glow_color","delay","easing","direction","repeat"].some(t=>void 0!==e[t])||void 0!==e.duration,l=Number(e.duration??i.duration);return H`
      ${this._range("Loop length (lower is faster)",l,.1,20,.1,"s",t=>o({duration:t}))}
      ${a("x")?this._range("Sideways distance",s("x"),-100,100,1,"%",t=>o({x:t})):J}
      ${a("y")?this._range("Up/down distance (minus is up)",s("y"),-100,100,1,"%",t=>o({y:t})):J}
      ${a("scale")?this._range("Size at the peak",Math.round(100*s("scale")),10,300,1,"%",t=>o({scale:t/100})):J}
      ${a("angle")?this._range("move"===e.type?"Tilt":"Swing",s("angle"),"move"===e.type?-360:0,"move"===e.type?360:90,1,"°",t=>o({angle:t})):J}
      ${a("fade")?this._range("Faintest opacity",Math.round(100*s("fade")),0,100,1,"%",t=>o({fade:t/100})):J}
      ${a("brightness")?this._range("Brightness at the peak",Math.round(100*s("brightness")),100,400,5,"%",t=>o({brightness:t/100})):J}
      ${a("glow_size")?this._range("Glow size",s("glow_size"),0,60,1,"px",t=>o({glow_size:t})):J}
      ${a("glow_color")?H`<label>Glow colour
            <input type="text" .value=${String(e.glow_color??n.glow_color)} @change=${t=>o({glow_color:t.target.value||void 0})} />
          </label>`:J}
      <div class="grid2">
        <label>Movement feel
          <select @change=${t=>{const e=t.target.value;o({easing:"auto"===e?void 0:e})}}>
            ${Object.entries(Xi).map(([t,i])=>H`<option value=${t} ?selected=${(e.easing??"auto")===t}>${i}</option>`)}
          </select>
        </label>
        <label>Direction
          <select @change=${t=>{const e=t.target.value;o({direction:"normal"===e?void 0:e})}}>
            <option value="normal" ?selected=${!e.direction||"normal"===e.direction}>Forwards</option>
            <option value="reverse" ?selected=${"reverse"===e.direction}>Backwards</option>
            <option value="alternate" ?selected=${"alternate"===e.direction}>Back and forth</option>
          </select>
        </label>
        <label>Start delay
          <span class="pair"><input type="number" min="0" step="0.1" .value=${e.delay?String(e.delay):""} placeholder="0"
            @change=${t=>{const e=Number(t.target.value);o({delay:e>0?e:void 0})}} /><span class="muted">s</span></span>
        </label>
        <label>Repeat
          <span class="pair"><input type="number" min="0" step="1" .value=${e.repeat?String(e.repeat):""} placeholder="forever"
            @change=${t=>{const e=Math.round(Number(t.target.value));o({repeat:e>0?e:void 0})}} /><span class="muted">times</span></span>
        </label>
      </div>
      ${r?H`<button @click=${()=>this._patchLayer(t,{animation:{type:e.type,...e.when?{when:e.when}:{}}})}>↺ Reset to default</button>`:J}`}_maskFields(t,e){const i=t.type,n="radial"===i||"circle"===i||"ellipse"===i||"image"===i,o=(t,e)=>null!=t&&Number.isFinite(Number(t))?Number(t):e;return H`
      ${"linear"===i?this._range("Direction",o(t.angle,180),0,360,1,"°",t=>e({angle:t})):J}
      ${"linear"===i||"radial"===i?H`${this._range("Fade starts",o(t.start,50),0,100,1,"%",t=>e({start:t}))}
            ${this._range("Fade ends",o(t.end,100),0,100,1,"%",t=>e({end:t}))}`:J}
      ${n?H`<div class="grid2">
              ${this._range("Centre across",o(t.x,50),0,100,.5,"%",t=>e({x:t}))}
              ${this._range("Centre down",o(t.y,50),0,100,.5,"%",t=>e({y:t}))}
            </div>
            ${"circle"===i?this._range("Size",o(t.width,100),1,300,1,"%",t=>e({width:t})):H`<div class="grid2">
                  ${this._range("Width",o(t.width,100),1,300,1,"%",i=>e({width:i,height:t.height??o(t.width,100)}))}
                  ${this._range("Height",o(t.height,o(t.width,100)),1,300,1,"%",t=>e({height:t}))}
                </div>`}`:J}
      ${"circle"===i||"ellipse"===i?this._range("Soft edge",o(t.feather,0),0,200,1,"px",t=>e({feather:t||void 0})):J}
      ${this._range("Density",o(t.density,100),0,100,1,"%",t=>e({density:t>=100?void 0:t}))}
      ${"image"===i?H`${this._pictureField("Mask picture",t.url??"","/local/mask.png",t=>e({url:t||void 0}))}
            <label>Fit <select @change=${t=>{const i=t.target.value;e({fit:"stretch"===i?void 0:i})}}>
              ${[["stretch","Stretch to the layer"],["contain","Whole picture"],["cover","Fill (crop)"]].map(([e,i])=>H`<option value=${e} ?selected=${(t.fit??"stretch")===e}>${i}</option>`)}
            </select></label>`:H`<label class="check"><input type="checkbox" .checked=${!!t.invert} @change=${t=>e({invert:t.target.checked||void 0})} /> Invert</label>`}
      <div class="row">
        <span class="muted">${n?"Drag the pink diamond on the canvas to move it, and the round handles to resize.":"linear"===i?"On the canvas, drag the squares along the line and the round knob to turn it.":""} Density below 100% lets the hidden part show through faintly.</span>
        <button @click=${()=>e({x:void 0,y:void 0,width:void 0,height:void 0,feather:void 0,density:void 0})}>↺ Reset</button>
      </div>`}_renderShape(t,e){const i=e.mask,n=e=>this._patchLayer(t,{mask:void 0===e?void 0:{...i??{type:"linear"},...e}});return H`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${void 0===e.radius?"":String(parseFloat(String(e.radius)))} placeholder="card default"
            @change=${e=>{const i=e.target.value;this._patchLayer(t,{radius:""===i?void 0:Number(i)})}} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>
            ${["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"].map(t=>H`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${e=>{const o=e.target.value;"none"===o?n(void 0):this._patchLayer(t,{mask:{...i??{},type:o}})}}>
          ${[["none","None"],["linear","Fade in a direction"],["radial","Fade from the centre"],["circle","Circle"],["ellipse","Ellipse"],["image","Picture (uses its transparency)"]].map(([t,e])=>H`<option value=${t} ?selected=${(i?.type??"none")===t}>${e}</option>`)}
        </select>
      </label>
      ${i?this._maskFields(i,n):J}
    </div>`}_linkBtn(t,e){return H`<button class="link-btn" title="Follow an entity" @click=${i=>{i.preventDefault(),this._patchLayer(t,{[e]:this._defaultBinding(e)})}}>🔗</button>`}_defaultBinding(t){const e=Object.keys(this._hass?.states??{}),i=e.find(t=>t.startsWith("sensor."))??e[0]??"";if("color"===t||"background"===t){const n=e.find(t=>t.startsWith("light.")||t.startsWith("switch."))??i;return{entity:n,map:{on:"#ffc107",off:"color"===t?"#9e9e9e":"rgba(0,0,0,0.3)"}}}return"rotation"===t?{entity:i,min:0,max:100,from:0,to:360}:"opacity"===t?{entity:i,min:0,max:100,from:.2,to:1}:{entity:i,min:0,max:100,from:0,to:100}}_bindingEditor(t,e,i,n){const o=i=>{const o={...n,...i};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];this._patchLayer(t,{[e]:o})},s=n.map?"map":void 0!==n.min&&void 0!==n.max?"range":"raw",a=t=>""===t?void 0:Number(t),r="x"===e||"y"===e||"width"===e||"height"===e,l=this._entityValue(n);return H`<div class="binding">
      <div class="binding-head">
        <b>${i}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${()=>this._patchLayer(t,{[e]:void 0})}>Unlink</button>
      </div>
      ${this._deviceField(`bind:${t}:${e}`)}
      ${this._entityField("Entity",n.entity,t=>o({entity:t}),void 0,"",this._deviceEntities(`bind:${t}:${e}`))}
      ${so(this._hass,{attribute:{entity_id:n.entity}},n.attribute||void 0,t=>o({attribute:"string"==typeof t&&t||void 0}),{label:"Attribute (optional, empty uses the state)",fallback:()=>H`<label>Attribute (optional) <input type="text" .value=${n.attribute??""} placeholder="state"
        @change=${t=>o({attribute:t.target.value.trim()||void 0})} /></label>`})}
      ${void 0!==l?H`<div class="muted">Now: ${l}</div>`:J}
      <label>How
        <select .value=${s} @change=${t=>{const i=t.target.value,n=this._defaultBinding(e);o("range"===i?{map:void 0,min:n.min??0,max:n.max??100,from:n.from??0,to:n.to??100}:"map"===i?{min:void 0,max:void 0,from:void 0,to:void 0,map:n.map??{on:100,off:0}}:{min:void 0,max:void 0,from:void 0,to:void 0,map:void 0})}}>
          <option value="range" ?selected=${"range"===s}>Map a number range</option>
          <option value="map" ?selected=${"map"===s}>Match states</option>
          <option value="raw" ?selected=${"raw"===s}>Use the value as is</option>
        </select>
      </label>
      ${"range"===s?H`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(n.min??"")} @change=${t=>o({min:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(n.max??"")} @change=${t=>o({max:a(t.target.value)})} /></label>
            <label>${i} from <input type="number" step="any" .value=${String(n.from??"")} @change=${t=>o({from:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(n.to??"")} @change=${t=>o({to:a(t.target.value)})} /></label>
          </div>`:J}
      ${"map"===s?H`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(n.map??{}).map(([t,e])=>`${t}: ${e}`).join("\n")}
              @change=${t=>{const e={};for(const i of t.target.value.split("\n")){const t=i.indexOf(":");if(t<1)continue;const n=i.slice(0,t).trim(),o=i.slice(t+1).trim();e[n]=""!==o&&isFinite(Number(o))&&!r?Number(o):o}o({map:e})}}></textarea></label>`:J}
      ${r&&"map"!==s?H`<label>Unit <select @change=${t=>o({unit:"px"===t.target.value?"px":void 0})}>
            <option value="%" ?selected=${"px"!==n.unit}>%</option><option value="px" ?selected=${"px"===n.unit}>px</option>
          </select></label>`:J}
      <label>While unavailable <input type="text" .value=${String(n.default??"")} placeholder="leave the setting off"
        @change=${t=>{const e=t.target.value.trim();o({default:""===e?void 0:isFinite(Number(e))?Number(e):e})}} /></label>
    </div>`}_entityValue(t){const e=this._hass?.states?.[t.entity];if(!e)return;const i=t.attribute?e.attributes?.[t.attribute]:e.state;return void 0===i?void 0:String(i)}_setEffects(t,e){this._patchLayer(t,{effects:e,shadow:void 0,blur:void 0,backdrop_blur:void 0,tint:void 0})}_renderEffects(t,e){const i=pe(e),n=e=>this._setEffects(t,e),o=(t,e)=>n(i.map((i,n)=>{if(n!==t)return i;let o=jt(i);if("bevel_emboss"===o.type&&!o.style&&e.style){const t=Bt("bevel_emboss");o={...t,size:o.size??t.size,highlight:o.highlight??t.highlight,highlight_opacity:o.opacity??t.highlight_opacity,global_light:!1,angle:(360-Number(o.angle??225))%360,altitude:o.altitude??t.altitude,enabled:o.enabled}}const s={...o,...e};for(const t of Object.keys(s))void 0===s[t]&&delete s[t];return s})),s={..._t,...this._config?.light??{}},a=Object.keys(Ot);return H`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${()=>this._fxMenu=!this._fxMenu}>+ Add effect</button>
      </div>
      ${this._fxMenu?H`<div class="fx-menu">
            ${a.map(e=>H`<button @click=${()=>{this._fxMenu=!1,this._fxOpen=`${t}:${i.length}`,n([...i,{...Bt(e),...Uo().fx_defaults?.[e]??{},type:e}])}}>${Ot[e].label}</button>`)}
          </div>`:J}
      ${0===i.length?H`<div class="muted">No effects yet.</div>`:J}
      ${i.map((a,r)=>{const l=Ot[a.type],c=this._fxOpen===`${t}:${r}`;return H`<div
          class="fx ${!1===a.enabled?"off":""}"
          @dragover=${t=>t.preventDefault()}
          @drop=${t=>{t.preventDefault(),t.stopPropagation(),void 0!==this._dragFx&&this._dragFx!==r&&n(Be(i,this._dragFx,r)),this._dragFx=void 0}}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${t=>{t.stopPropagation(),this._dragFx=r,t.dataTransfer?.setData("text/x-layer-card","effect")}}>⋮⋮</span>
            <button class="icon" title=${!1===a.enabled?"Show effect":"Hide effect"}
              @click=${()=>o(r,{enabled:!1===a.enabled&&void 0})}>${!1===a.enabled?"◌":"◉"}</button>
            <span class="name fx-name" @click=${()=>this._fxOpen=c?void 0:`${t}:${r}`}>${c?"▾":"▸"} ${l?.label??a.type}</span>
            <button class="icon" title="Move up" ?disabled=${0===r} @click=${()=>n(Be(i,r,r-1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${r===i.length-1} @click=${()=>n(Be(i,r,r+1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${()=>n(i.filter((t,e)=>e!==r))}>✕</button>
          </div>
          ${c&&l?H`<div class="fx-params">${"gradient_overlay"===a.type?this._gradientEditor(Ft(a),t=>o(r,{gradient:t})):J}
                ${"dominant_color"===a.type?H`<div class="muted">Fills the layer with the strongest colour of the picture it shows (album art, a picture, a camera still), like a music player tinted by the album cover. It follows the picture as it changes.</div>`:J}
                ${(()=>{const t=jt(a),e=!!a.global_light&&Rt.has(a.type);return l.params.filter(e=>!e.show||e.show(t)).map(i=>{if(i.light&&e){const t="altitude"===i.key?s.altitude:s.angle;return this._range(`${i.label} (global)`,t,i.min??0,i.max??360,1,"°",t=>this._patchCard({light:{...s,["altitude"===i.key?"altitude":"angle"]:t}}))}return this._fxParam(t,i,t=>o(r,{[i.key]:t}))})})()}
                ${Rt.has(a.type)?H`<label class="check" title="One light for the whole card: every effect with this ticked turns together"><input type="checkbox" .checked=${!!a.global_light}
                      @change=${t=>{const e=t.target.checked;o(r,e?{global_light:!0}:{global_light:void 0,angle:s.angle,..."bevel_emboss"===a.type?{altitude:s.altitude}:{}})}} /> Use global light</label>`:J}
                ${qt.has(a.type)||Ht.has(a.type)&&(e.shape||e.text||e.picture||e.control)?H`<label>Blend mode <select @change=${t=>{const e=t.target.value;o(r,{blend:"normal"===e?void 0:e})}}>${Jt.map(t=>H`<option value=${t} ?selected=${(a.blend??("satin"===a.type?"multiply":"normal"))===t}>${t.replace("-"," ")}</option>`)}</select></label>`:J}
                <div class="fx-defaults">
                  <button title="New ${l.label.toLowerCase()} effects start like this one" @click=${()=>{const{type:t,enabled:e,...i}=jt(a);Jo(this._hass,{fx_defaults:{...Uo().fx_defaults??{},[a.type]:i}}),this._note=`New ${l.label.toLowerCase()} effects will start like this one`}}>Make default</button>
                  <button title="Back to your default (or the built-in one)" @click=${()=>n(i.map((t,e)=>e===r?{...Bt(a.type),...Uo().fx_defaults?.[a.type]??{},type:a.type,enabled:a.enabled}:t))}>Reset to default</button>
                </div></div>`:J}
        </div>`})}
    </div>`}_fxParam(t,e,i){const n=Dt(t,e.key);if("color"===e.kind)return this._colorField(e.label,String(n),t=>i(t??e.default));if("select"===e.kind||"blend"===e.kind){const t="blend"===e.kind?Jt.map(t=>[t,t.replace("-"," ")]):e.options??[];return H`<label>${e.label} <select @change=${t=>i(t.target.value)}>
        ${t.map(([t,e])=>H`<option value=${t} ?selected=${String(n)===t}>${e}</option>`)}</select></label>`}if("bool"===e.kind)return H`<label class="check"><input type="checkbox" .checked=${It(t,e.key)} @change=${t=>i(t.target.checked)} /> ${e.label}</label>`;if("contour"===e.kind){const t=String(n),o=(xt[t]??xt.linear)[1],s=o.map((t,e)=>`${e?"L":"M"}${e/(o.length-1)*28+1},${29-28*t}`).join("");return H`<label>${e.label} <span class="pair contour-pick">
        <svg viewBox="0 0 30 30" class="contour-ic"><rect x="0.5" y="0.5" width="29" height="29" fill="none" stroke="currentColor" stroke-opacity="0.3" /><path d=${s} fill="none" stroke="currentColor" stroke-width="1.6" /></svg>
        <select @change=${t=>i(t.target.value)}>
          ${Object.entries(xt).map(([e,[i]])=>H`<option value=${e} ?selected=${t===e}>${i}</option>`)}</select></span></label>`}if("url"===e.kind)return this._pictureField(e.label,String(t[e.key]??""),"Drop or upload a picture",t=>i(t||void 0));if("gradient"===e.kind){const e=t.gradient??{type:"linear",angle:90,colors:["#fffbbe","#ffb000"]};return this._gradientEditor(e,t=>i(t),!1)}const o="px"===e.kind?"px":"percent"===e.kind?"%":"angle"===e.kind?"°":"";return this._range(e.label,Number(n),e.min??0,e.max??100,e.step??1,o,t=>i(t))}_colorField(t,e,i){const n=e&&/^#[0-9a-f]{6}$/i.test(e)?e:"#000000",o=window.EyeDropper;return H`<label>${t}
      <span class="pair">
        <input type="color" .value=${n} @input=${t=>i(t.target.value)} />
        ${o?H`<button title="Pick a colour from the screen" @click=${async t=>{t.preventDefault();try{const t=await(new o).open();i(t.sRGBHex)}catch{}}}>Dropper</button>`:J}
        <input type="text" placeholder="none" .value=${e??""}
          @change=${t=>i(t.target.value||void 0)} />
        <button ?disabled=${!e} @click=${t=>{t.preventDefault(),i(void 0)}}>Clear</button>
      </span>
    </label>`}_range(t,e,i,n,o,s,a){return H`<label class="range">${t}
      <span class="pair">
        <input type="range" min=${i} max=${n} step=${o} .value=${String(e)}
          @input=${t=>a(Number(t.target.value))} />
        <input type="number" class="small" min=${i} max=${n} step=${o} .value=${String(e)}
          @change=${t=>a(Number(t.target.value))} />
        <span class="muted">${s}</span>
      </span>
    </label>`}_renderSettings(t,e,i="all"){if("effects"===i)return H`${this._sec("effects",t,e)}${this._renderStyles(t,e)}`;if("actions"===i)return e.adjust?H``:this._renderActions(t,e,!0);if("when"===i)return H`${this._sec("visibility",t,e)}${this._sec("overrides",t,e)}`;const n="string"==typeof e.background?e.background:"default",o=e.background_video?"video":e.background_image?"picture":e.background_gradient?"gradient":"default"===n||"transparent"===n?n:"custom";return H`
      <div class="section">
        <label>Name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        ${this._parentSelect(t,e)}
        ${this._clipField(t,e)}
        ${e.group?H`<label>Group <input type="text" .value=${e.group} @change=${t=>{const i=t.target.value.trim(),n=e.group;this._setLayers(this._layers.map(t=>t.group===n?ca({...t,group:i||void 0}):t))}} /></label>`:J}
      </div>
      ${Te().scene?H`<div class="layout-note">Editing the <b>${this._config?.scenes?.find(t=>t.id===Te().scene)?.name??Te().scene}</b> scene: position, size, rotation, opacity, colour and hiding apply to it only.
            <button class="link" @click=${()=>this._setScene("")}>Back to base</button></div>`:J}
      ${void 0!==this._ruleOf(t)?H`<div class="layout-note state-note">Editing the <b>${this._layers[t]?.overrides?.[this._ruleOf(t)]?.name||`State ${this._ruleOf(t)+1}`}</b> state:
            move, resize, turn, recolour or fade the layer and it goes into this state; the layer animates between them on the dashboard.
            <button class="link" @click=${()=>this._setRuleEdit(t,void 0)}>Done</button></div>`:J}
      ${Te().layout?H`<div class="layout-note">Editing the <b>${this._config?.layouts?.find(t=>t.id===Te().layout)?.name??Te().layout}</b> layout: position, size, rotation and hiding apply to it only.</div>`:J}
      ${this._sec("position",t,e)}
      <div class="section">
        ${Ge(e.rotation)?this._bindingEditor(t,"rotation","Rotation",e.rotation):H`<div class="with-link">${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}${this._linkBtn(t,"rotation")}</div>`}
        ${this._originField(t,e)}
        ${Ge(e.opacity)?this._bindingEditor(t,"opacity","Opacity",e.opacity):H`<div class="with-link">${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}${this._linkBtn(t,"opacity")}</div>`}
      </div>
      <div class="section">
        ${Ge(e.background)?this._bindingEditor(t,"background","Background",e.background):H`
        <div class="with-link"><div><label>Background
          <select @change=${e=>{const i=e.target.value,n={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===i?this._patchLayer(t,{...n,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===i?this._patchLayer(t,{...n,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===i?this._patchLayer(t,{...n,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchLayer(t,{...n,background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            ${[["default","Card default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>H`<option value=${t} ?selected=${o===t}>${e}</option>`)}
          </select>
        </label>
        ${"video"===o&&e.background_video?this._videoFields(e.background_video,e=>this._patchLayer(t,{background_video:e}),`bg${t}`):J}
        ${"gradient"===o&&e.background_gradient?this._gradientEditor(e.background_gradient,e=>this._patchLayer(t,{background_gradient:e})):J}
        ${"picture"===o&&e.background_image?H`${this._pictureField("Picture",e.background_image.url,"/local/photo.jpg or https://…",i=>this._patchLayer(t,{background_image:{...e.background_image,url:i}}))}
              <div class="grid2">
                <label>Fit <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,fit:i.target.value}})}>
                  ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,i])=>H`<option value=${t} ?selected=${(e.background_image.fit??"cover")===t}>${i}</option>`)}
                </select></label>
                <label>Position <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,position:i.target.value}})}>
                  ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>H`<option value=${t} ?selected=${(e.background_image.position??"center")===t}>${t}</option>`)}
                </select></label>
              </div>
              ${this._refreshField(e.background_image,e=>this._patchLayer(t,{background_image:e}))}`:J}
        ${"transparent"!==o?this._range("Background opacity",Number(e.background_opacity??1),0,1,.01,"",e=>this._patchLayer(t,{background_opacity:e>=1?void 0:e})):J}
        ${"custom"===o?H`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(n)?n:"#000000"}
                @input=${e=>this._patchLayer(t,{background:e.target.value})} />
              <input type="text" .value=${n} @change=${e=>this._patchLayer(t,{background:e.target.value})} />
            </span></label>`:J}</div>
        ${this._linkBtn(t,"background")}</div>`}
      </div>
      ${e.shape||e.picture||e.video||e.control||e.adjust?J:H`<div class="section">
        ${Ge(e.color)?this._bindingEditor(t,"color","Text and icon colour",e.color):H`<div class="with-link">${this._colorField("Text and icon colour",e.color,e=>this._patchLayer(t,{color:e}))}${this._linkBtn(t,"color")}</div>`}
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
        ${!0===e.auto_color?H`<div class="muted">Uses the colours, gradients and pictures of the layers under this one (pictures only when their server allows it).</div>`:J}
        ${"difference"===e.auto_color?H`<div class="muted">Makes the whole layer invert against the layers under it. Best for text layers.</div>`:J}
      </div>`}
      ${e.card||e.control?H`<div class="section grid2">
            ${this._fontField("Font",e.font,e=>this._patchLayer(t,{font:e}))}
            ${e.card?H`<label>Text size <select @change=${e=>{const i=Number(e.target.value);this._patchLayer(t,{font_scale:1===i?void 0:i})}}>
                  ${[.75,.85,1,1.15,1.3,1.5,2].map(t=>H`<option value=${t} ?selected=${(e.font_scale??1)===t}>${Math.round(100*t)}%</option>`)}</select></label>`:J}
          </div>`:J}
      ${this._entityList()}
      ${this._renderShape(t,e)}
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${(t=>"all"===i||i===t)("effects")&&"all"===i?H`${this._sec("effects",t,e)}${this._renderStyles(t,e)}`:J}
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!1!==e.interactive}
          @change=${e=>this._patchLayer(t,{interactive:!!e.target.checked&&void 0})} />
          Taps reach this layer (untick to let taps pass through)</label>
        ${e.folder?J:H`<label class="check" title="On a scrolling page (＋ Add page under the canvas), this layer stays put on screen while the rest scrolls"><input type="checkbox" .checked=${!!e.pinned}
              @change=${e=>this._patchLayer(t,{pinned:e.target.checked||void 0})} />
              📌 Pin to screen (stays put while the page scrolls)</label>`}
        ${e.card?H`<label>When the card is bigger than the layer
              <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{overflow:"visible"===i?void 0:i})}}>
                ${[["visible","Let it spill out"],["scroll","Scroll inside the layer"],["clip","Cut it off"]].map(([t,i])=>H`<option value=${t} ?selected=${(e.overflow??"visible")===t}>${i}</option>`)}
              </select></label>`:J}
      </div>
      ${e.adjust||"all"!==i?J:this._renderActions(t,e)}
      ${"all"===i?H`${this._sec("visibility",t,e)}${this._sec("overrides",t,e)}`:J}
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${e.css??""}
          @change=${e=>this._patchLayer(t,{css:e.target.value||void 0})} /></label>
      </details>
    `}_clipBase(t){const e=this._layers[t];if(!e||e.folder||e.share||e.adjust)return-1;for(let i=t-1;i>=0;i--){const t=this._layers[i];if(t?.parent===e.parent&&!t.clip_to_below)return t.folder||t.share||t.adjust?-1:i}return-1}_toggleClip(t){const e=this._layers[t];e&&(e.clip_to_below?this._patchLayer(t,{clip_to_below:void 0}):this._clipBase(t)>=0&&this._patchLayer(t,{clip_to_below:!0}))}_clipField(t,e){const i=this._clipBase(t),n=this._layers[i];if(!n&&!e.clip_to_below)return H``;const o=!(!n||!(n.shape||n.text||n.picture));return H`<label class="check" title="Like Photoshop's clipping mask: a picture, video or gradient only inside a shape, text or picture">
        <input type="checkbox" .checked=${!!e.clip_to_below} @change=${e=>this._patchLayer(t,{clip_to_below:e.target.checked||void 0})} />
        Clip to the layer below${n?H` (<b>${n.name??"layer"}</b>)`:J}</label>
      ${e.clip_to_below&&!o?H`<div class="muted">Clipping works when the layer below is a shape, text or picture.</div>`:J}`}_parentSelect(t,e){const i=this._layers,n=new Set(An(i,t)),o=i.map((t,e)=>({x:t,j:e})).filter(({x:i,j:o})=>o!==t&&i.id&&(i.folder||i.share&&!e.share)&&!n.has(o));return o.length||e.parent?H`<label>In folder or shared space
      <select @change=${e=>this._setParent(t,e.target.value)}>
        <option value="" ?selected=${!e.parent}>None (top level)</option>
        ${o.map(({x:t})=>H`<option value=${t.id} ?selected=${e.parent===t.id}>${t.folder?"📁":"▦"} ${t.name??t.id}</option>`)}
      </select>
    </label>`:H``}_refreshField(t,e){return H`<label>Load a new picture every
      <span class="pair"><input type="number" min="0" step="1" class="small" placeholder="off" .value=${t.refresh?String(t.refresh):""}
        @change=${i=>{const n=Number(i.target.value);e({...t,refresh:n>0?n:void 0})}} /><span class="muted">minutes (for changing or random pictures; fades to the new one)</span></span>
    </label>`}async _cropToContent(t){const e=this._layers[t],i=Te().rects[t],n=e?.picture?.url?ui(e.picture.url,this._hass):"";if(e&&n){if(i?.width&&i.height)try{const o=await async function(t,e=1024){const i=new Image;i.crossOrigin="anonymous",i.decoding="async",await new Promise((e,n)=>{i.onload=()=>e(),i.onerror=()=>n(new Error("The picture couldn't be loaded")),i.src=t});const n=i.naturalWidth||i.width,o=i.naturalHeight||i.height;if(!n||!o)return null;const s=Math.min(1,e/Math.max(n,o)),a=Math.max(1,Math.round(n*s)),r=Math.max(1,Math.round(o*s)),l=document.createElement("canvas");l.width=a,l.height=r;const c=l.getContext("2d",{willReadFrequently:!0});if(!c)return null;let d;c.drawImage(i,0,0,a,r);try{d=c.getImageData(0,0,a,r).data}catch{throw new Error("This picture is on another site that doesn't let pages read it; upload it to Home Assistant first")}const h=Zi(d,a,r);return h?{iw:n,ih:o,x0:h.x0/s,y0:h.y0/s,x1:Math.min(n,h.x1/s),y1:Math.min(o,h.y1/s)}:null}(n);if(!o)return void(this._note="The picture is see-through all over: nothing to crop to");const s=this._view(e,t),a=ls(s,i),r=function(t,e,i,n="contain",o){let s,a;if("stretch"===n)s=e/t.iw,a=i/t.ih;else{const o="cover"===n?Math.max(e/t.iw,i/t.ih):Math.min(e/t.iw,i/t.ih);s=o,a=o}const r=Fi(o),l=(e-t.iw*s)*(r.x/100),c=(i-t.ih*a)*(r.y/100),d=(t,e)=>Math.round(10*Math.max(0,Math.min(99,t/(e||1)*100)))/10,h={left:d(l+t.x0*s,e),top:d(c+t.y0*a,i),right:d(e-(l+t.x1*s),e),bottom:d(i-(c+t.y1*a),i)};for(const t of Object.keys(h))h[t]||delete h[t];return h}(o,a.width,a.height,e.picture.fit,e.picture.position),l=Object.keys(r).length?r:void 0,c=Te().canvas;if("crop"===Te().mode||!ns(s)||Te().scene||Te().layout)this._patchLayer(t,{crop:l});else{const e=s.bleed?cs(s,i,c.width,c.height)??{}:{},n={...s,...e,crop:l,bleed:void 0};this._patchLayer(t,rs(n,a,c.width,c.height)??{...e,crop:void 0,bleed:void 0})}this._note=Object.keys(r).length?"Cropped to the picture's visible part":"No see-through edges to crop"}catch(t){this._note=t.message}}else this._note="Crop to content works on picture layers"}_renderTransform(t,e,i=!1){const n=e.crop??{},o=!!e.warp?.some(t=>Number(t)),s=(e,i)=>{const o={...n,[e]:i||void 0};for(const t of Object.keys(o))o[t]||delete o[t];this._patchLayer(t,{crop:Object.keys(o).length?o:void 0})},a=t=>{const e=Te();e.mode=e.mode===t?"move":t,Ne("state"),this.requestUpdate()};return i?H`<details class="section" ?open=${!!(e.rotation||e.skew_x||e.skew_y||o)}>
        <summary>Transform</summary>
        <div class="muted">Turns, slants and adds perspective to everything in the folder as one, around the area its layers fill.</div>
        <div class="row">
          <button class=${"transform"===Te().mode?"active-btn":""} @click=${()=>a("transform")}>⬚ Free Transform on canvas (T)</button>
        </div>
        ${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}
        ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
        ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
        <div class="row">
          <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
          ${o?H`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
        </div>
      </details>`:H`<details class="section" ?open=${!!(e.skew_x||e.skew_y||o||e.crop)}>
      <summary>Transform and crop</summary>
      <div class="row">
        <button class=${"transform"===Te().mode?"active-btn":""} @click=${()=>a("transform")}>⬚ Free Transform on canvas (T)</button>
        <button class=${"crop"===Te().mode?"active-btn":""} @click=${()=>a("crop")}>⛶ Crop on canvas (C)</button>
        ${e.picture?.url?H`<button title="Crops away the see-through edges of the picture" @click=${()=>this._cropToContent(t)}>✂ Crop to content</button>`:J}
      </div>
      ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
      ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
      <div class="row">
        <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
        ${o?H`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
      </div>
      <div class="muted">Crop (% hidden from each edge)</div>
      <div class="grid2 crop-grid">
        ${["top","right","bottom","left"].map(t=>H`<label>${t[0].toUpperCase()+t.slice(1)} <span class="pair"><input type="number" min="0" max="99" step="0.5" .value=${String(n[t]??0)}
            @change=${e=>s(t,Number(e.target.value))} /><span class="muted">%</span></span></label>`)}
      </div>
    </details>`}_actionOptions(){const t=this._hass?.services??{},e=[],i=this._hass?.states??{};for(const t of Object.keys(i).filter(t=>t.startsWith("script.")).sort())e.push({id:t,name:`Script: ${String(i[t].attributes?.friendly_name??t)}`});for(const[n,o]of Object.entries(t).sort(([t],[e])=>t.localeCompare(e)))for(const[t,s]of Object.entries(o).sort(([t],[e])=>t.localeCompare(e))){const o=`${n}.${t}`;"script"===n&&i[o]||e.push({id:o,name:s?.name||t.replace(/_/g," ")})}return e}_actionPicker(t,e,i){const n=String(t.perform_action??t.service??""),o=this._actionOptions(),s=this._hass?.services??{},[a,r]=n.split("."),l=Object.entries(a&&r&&s[a]?.[r]?.fields||{}).filter(([t])=>!t.startsWith("advanced")),c=t.target?.entity_id,d=Array.isArray(c)?c.join(", "):c??"",h=a&&r?s[a]?.[r]:void 0,p=!!a&&(h?"target"in h:"script"!==a&&"scene"!==a),u=i?.includes(".")?i.split(".")[0]:"",g=u?Object.entries(s[u]??{}).sort(([t],[e])=>t.localeCompare(e)):[],m=i?String(this._hass?.states?.[i]?.attributes?.friendly_name??i):"",f=d===i||!d&&n.startsWith(`${u}.`);return H`${g.length?H`<label>Actions for ${m}
            <select @change=${t=>{const n=t.target.value;n&&e({action:"perform-action",perform_action:n,service:void 0,target:n===i?void 0:{entity_id:i}})}}>
              <option value="" ?selected=${!f||!n.startsWith(`${u}.`)}>Pick one…</option>
              ${g.map(([t,e])=>H`<option value=${`${u}.${t}`} ?selected=${f&&n===`${u}.${t}`}>${e?.name||t.replace(/_/g," ")}</option>`)}
            </select>
          </label>
          <div class="muted">Or pick any action below.</div>`:J}
      <label>Action
        <select @change=${t=>{const i=t.target.value;e({action:"perform-action",perform_action:i||void 0,service:void 0,...i.startsWith("script.")||i.startsWith("scene.")?{target:void 0}:{}})}}>
          <option value="" ?selected=${!n}>Pick an action…</option>
          ${n&&!o.some(t=>t.id===n)?H`<option value=${n} selected>${n}</option>`:J}
          ${o.map(t=>H`<option value=${t.id} ?selected=${t.id===n}>${t.name} (${t.id})</option>`)}
        </select>
      </label>
      <label>Or type it <input type="text" list="lc-actions" placeholder="script.goodnight or light.turn_on" .value=${n}
        @change=${t=>e({action:"perform-action",perform_action:t.target.value.trim()||void 0,service:void 0})} /></label>
      <datalist id="lc-actions">${o.map(t=>H`<option value=${t.id}>${t.name}</option>`)}</datalist>
      ${p?H`<label>On <input type="text" list="lc-entities" placeholder=${`e.g. ${a}.kitchen (comma for several)`} .value=${d}
            @change=${t=>{const i=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);e({target:i.length?{entity_id:1===i.length?i[0]:i}:void 0})}} /></label>`:J}
      ${l.length?H`<div class="muted">It takes: ${l.map(([t,e],i)=>H`${i?", ":""}<b>${t}</b>${e?.required?" (needed)":""}`)}</div>`:J}
      <div class="muted">Data (YAML), optional</div>
      ${this._yaml(t.data??{},t=>e({data:t&&"object"==typeof t&&Object.keys(t).length?t:void 0}))}`}_actionHasTarget(t){const e=t.target,i=t.data;return!!(e&&Object.values(e).some(t=>Array.isArray(t)?t.length:t)||i?.entity_id)}_renderActions(t,e,i=!1){const n=[["tap_action","Tap"],["hold_action","Hold"],["double_tap_action","Double tap"]],o=[["none","Nothing (the card's own)"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]],s=n.some(([t])=>e[t]&&"none"!==e[t].action),a=e.entity??e.card?.entity??"";return H`<details class="section" ?open=${s||i}>
      <summary>Tap actions ${s?H`<span class="badge">on</span>`:J}</summary>
      <div class="muted">Make this layer a button. When set, these take over from the card's own taps.</div>
      ${this._entityField("Controls",a,e=>this._patchLayer(t,{entity:e||void 0}),void 0,"e.g. light.kitchen")}
      ${n.map(([i,n])=>{const s=e[i],r=e=>this._patchLayer(t,{[i]:e}),l=this._actionWhere(n,s,r);if("layer-card"===s?.action)return H`<div class="action-row">${l}${this._localActionEditor(s,r)}</div>`;const c=!a||"perform-action"!==s?.action&&"call-service"!==s?.action||this._actionHasTarget(s)?J:H`<div class="muted aim-note">Works on <b>${String(this._hass?.states?.[a]?.attributes?.friendly_name??a)}</b> (the entity above). Add a target only to control something else.</div>`;if(oo()&&this._hass)return H`<div class="action-row">${l}${this._haAction(n,s,r)}${c}</div>`;const d=e=>{if(!e)return this._patchLayer(t,{[i]:void 0});const n={...s??{action:"none"},...e};for(const t of Object.keys(n))void 0!==n[t]&&""!==n[t]||delete n[t];this._patchLayer(t,{[i]:n})};return H`<div class="action-row">${l}
          <label>${n}
            <select @change=${t=>{const e=t.target.value;d("none"===e?void 0:{action:e})}}>${o.map(([t,e])=>H`<option value=${t} ?selected=${(s?.action??"none")===t}>${e}</option>`)}</select>
          </label>
          ${"navigate"===s?.action?H`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${s.navigation_path??""}
                @change=${t=>d({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===s?.action?H`<label>Web address <input type="text" placeholder="https://…" .value=${s.url_path??""}
                @change=${t=>d({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===s?.action||"call-service"===s?.action?this._actionPicker(s,d,a||void 0):J}
          ${c}
        </div>`})}
    </details>`}_setScene(t){Te().scene=t,Ne("state"),this.requestUpdate()}_renderScenes(){const t=this._config,e=t.scenes??[],i=Te().scene,n=t.magic_move??{},o=t=>this._patchCard({scenes:t.length?t:void 0}),s=e.find(t=>t.id===i),a=t=>{let i=e.length+1,n=`scene${i}`;for(;e.some(t=>t.id===n);)n="scene"+ ++i;o([...e,{id:n,name:t}]),this._setScene(n)};return H`<div class="vsec scenes">
      <div class="muted">A scene is another arrangement of the same layers: day and night, movie mode, someone arriving. Pick a scene and move, resize,
        recolour, fade or hide layers; when the scene changes on the dashboard, every layer glides to its new place.</div>
      <div class="scene-list">
        <button class="choice ${i?"":"on"}" @click=${()=>this._setScene("")}>Base</button>
        ${e.map(t=>H`<button class="choice ${i===t.id?"on":""}" @click=${()=>this._setScene(t.id)}>${t.name??t.id}</button>`)}
        <button @click=${()=>a(e.length?`Scene ${e.length+1}`:"Night")}>＋ Add scene</button>
      </div>
      ${e.length?H`<div class="muted">Click between scenes to watch the move on the canvas.</div>`:J}
      ${s?H`<label>Name <input type="text" .value=${s.name??""} @change=${t=>o(e.map(e=>e.id===s.id?{...e,name:t.target.value||void 0}:e))} /></label>
            <div class="vsub">Shows by itself when</div>
            <div class="muted">Leave empty to show it only from a tap: give a layer the action “Show or hide layers › Switch scene”.</div>
            ${this._conditionsEditor(s.when??[],t=>o(e.map(e=>e.id===s.id?ca({...e,when:t.length?t:void 0}):e)))}
            <div class="actions">
              <button @click=${()=>{this._setLayers(this._layers.map(t=>{if(!t.scenes?.[s.id])return t;const e={...t.scenes};return delete e[s.id],ca({...t,scenes:Object.keys(e).length?e:void 0})}))}}>Reset to base</button>
              <button class="danger" @click=${()=>{o(e.filter(t=>t.id!==s.id)),this._setLayers(this._layers.map(t=>{if(!t.scenes?.[s.id])return t;const e={...t.scenes};return delete e[s.id],ca({...t,scenes:Object.keys(e).length?e:void 0})})),this._setScene("")}}>Remove scene</button>
            </div>`:J}
      ${e.length?H`<div class="vsub">The move</div>
            <div class="scene-move">
              <label>Time <input type="number" min="0" max="5000" step="50" .value=${String(n.duration??700)}
                @change=${t=>this._patchCard({magic_move:ca({...n,duration:Number(t.target.value)})})} /> ms</label>
              <label>Feel <select @change=${t=>this._patchCard({magic_move:ca({...n,easing:t.target.value||void 0})})}>
                ${[["","Smooth (default)"],["ease-in-out","Ease in and out"],["linear","Steady"],["cubic-bezier(.34,1.56,.64,1)","Spring"],["cubic-bezier(.7,0,.3,1)","Snappy"]].map(([t,e])=>H`<option value=${t} ?selected=${(n.easing??"")===t}>${e}</option>`)}</select></label>
              <label>One after another <input type="number" min="0" max="500" step="10" .value=${String(n.stagger??0)}
                @change=${t=>this._patchCard({magic_move:ca({...n,stagger:Number(t.target.value)||void 0})})} /> ms apart</label>
            </div>`:J}
    </div>`}_renderLayouts(){const t=this._config,e=t.layouts??[],i=Te().layout,n=t=>{Te().layout=t,Ne("state"),this.requestUpdate()},o=t=>this._patchCard({layouts:t.length?t:void 0}),s=[["phone","Phone","(max-width: 600px)"],["tablet","Tablet","(min-width: 601px) and (max-width: 1100px)"],["portrait","Portrait screens","(orientation: portrait)"],["wide","Wide screens","(min-width: 1101px)"]],a=e.find(t=>t.id===i);return H`<div class="row layouts-row">
        <label class="inline">Device layout
          <select @change=${t=>{const i=t.target.value;if(i.startsWith("+")){const t=s.find(t=>t[0]===i.slice(1));let a=t[0],r=2;for(;e.some(t=>t.id===a);)a=`${t[0]}${r++}`;o([...e,{id:a,name:t[1],media:t[2]}]),n(a)}else n(i)}}>
            <option value="" ?selected=${!i}>Default</option>
            ${e.map(t=>H`<option value=${t.id} ?selected=${i===t.id}>${t.name??t.id}</option>`)}
            <optgroup label="Add a layout">
              ${s.map(([t,e])=>H`<option value=${`+${t}`}>+ ${e}</option>`)}
            </optgroup>
          </select>
        </label>
        ${a?H`<label class="inline">Used when <input type="text" .value=${a.media??""} title="A CSS media query"
                @change=${t=>o(e.map(e=>e.id===a.id?{...e,media:t.target.value.trim()||void 0}:e))} /></label>
              ${t.design?H`<label class="inline">Canvas <input type="number" class="small" min="100" .value=${String(a.design?.width??t.design.width)}
                      @change=${i=>o(e.map(e=>e.id===a.id?{...e,design:{...e.design??t.design,width:Number(i.target.value)||t.design.width}}:e))} />
                    × <input type="number" class="small" min="100" .value=${String(a.design?.height??t.design.height)}
                      @change=${i=>o(e.map(e=>e.id===a.id?{...e,design:{...e.design??t.design,height:Number(i.target.value)||t.design.height}}:e))} /> px</label>`:J}
              <button class="danger" @click=${()=>{o(e.filter(t=>t.id!==a.id)),this._setLayers(this._layers.map(t=>{if(!t.layouts?.[a.id])return t;const e={...t.layouts};return delete e[a.id],ca({...t,layouts:Object.keys(e).length?e:void 0})})),n("")}}>Remove layout</button>`:H`<span class="muted">${e.length?"Pick a layout to move and resize layers for it.":"Add phone or tablet layouts: one card, laid out per device."}</span>`}
      </div>`}dropInfo(t,e){const i=this._layers[t];if(!i||i.locked||i.hidden||i.folder||i.share)return;const n=i.name??i.card?.type??"Layer";if(i.picture)return{label:`Replace picture: ${n}`};if(i.card&&("string"==typeof i.card.image||/^picture/.test(String(i.card.type))))return{label:`Card picture: ${n}`};if(i.control){const t=da.controlParts(i.control);if(!t.length)return;const o=t.find(([t])=>t===e)??t[0];return{label:`${n}: ${o[1]}`,part:o[0]}}}dropOnLayer(t,e,i,n,o,s){t.length&&(this._dropMenu={items:t,index:e,part:this.dropInfo(e,i)?.part,x:n,y:o,at:s})}async _replaceWith(t,e,i){if(this._layers[e]){this._note="Adding the picture…",this.requestUpdate();try{const{url:n,linked:o}=await this._resolvePicture(t),s=this._layers[e];s.picture?this._patchLayer(e,{picture:{...s.picture,url:n}}):s.card?this._patchLayer(e,{card:{...s.card,image:n}}):s.control&&i&&this._patchLayer(e,{control:{...s.control,images:{...s.control.images??{},[i]:n}}}),this._select(e),this._note="Picture replaced"+(o?"; it's linked to the web address, because that site doesn't allow copying":"")}catch(t){this._note=`Couldn't use that picture (${t.message})`}this.requestUpdate()}}_renderDropMenu(){const t=this._dropMenu,e=this._layers[t.index],i=()=>this._dropMenu=void 0;if(!e)return H``;const n=t=>()=>{i(),t()},o=Math.min(t.x,window.innerWidth-240),s=t.y>window.innerHeight/2?`bottom:${Math.max(4,window.innerHeight-t.y)}px`:`top:${Math.max(4,t.y)}px`,a=e.name??e.card?.type??"Layer",r=e.control?da.controlParts(e.control):[],l=t.items[0];return H`<div class="menu-back" @pointerdown=${i} @contextmenu=${t=>{t.preventDefault(),i()}}></div>
      <div class="ctx-menu drop-menu" style="left:${o}px;${s}" @keydown=${t=>"Escape"===t.key&&i()}>
        <div class="ctx-title">${a}</div>
        ${e.control?H`${r.map(([e,i])=>H`<button class=${e===t.part?"on":""} @click=${n(()=>this._replaceWith(l,t.index,e))}>
              ${e===t.part?"● ":""}Use for ${i.toLowerCase()}</button>`)}`:H`<button class="on" @click=${n(()=>this._replaceWith(l,t.index))}>Replace picture</button>`}
        <hr />
        <button @click=${n(()=>this.importDropped(t.items,t.at))}>Add as a new layer</button>
        <button @click=${i}>Cancel</button>
      </div>`}_renderMenu(){const t=this._menu,e=t.index,i=this._layers[e],n=this._selection(),o=()=>this._menu=void 0,s=(t,e,i=!1)=>H`<button ?disabled=${i} @click=${()=>{o(),e()}}>${t}</button>`,a=t=>{Te().mode=t,Ne("state")},r=this._layers.length,l=Math.max(4,Math.min(t.x,window.innerWidth-(this.hasAttribute("touch")?270:230))),c=window.innerHeight,d=t.y>c/2,h=this.hasAttribute("sheet")?"":`;max-height:${Math.max(160,(d?t.y:c-t.y)-8)}px`,p=(d?`bottom:${Math.max(4,c-t.y)}px`:`top:${Math.max(4,t.y)}px`)+h;return H`<div class="menu-back" @pointerdown=${o} @contextmenu=${t=>{t.preventDefault(),o()}}></div>
      <div class="ctx-menu" style="left:${l}px;${p}">
        ${(t.under?.length??0)>1?H`<div class="ctx-title">Layers here</div>
              ${t.under.map(t=>H`<button class=${t===this._selected?"on":""} @click=${()=>{o(),this._setMulti([]),this._select(t)}}>
                ${t===this._selected?"● ":""}${this._layers[t]?.name??this._layers[t]?.card?.type??"Layer"}</button>`)}
              <hr />`:J}
        ${i?H`<div class="ctx-title">${i.name??i.card?.type??"Layer"}${n.length>1?" + "+(n.length-1):""}</div>
              ${i.card?s("Edit card…",()=>this._openModal({kind:"card",index:e})):J}
              ${i.card?s("Change card…",()=>this._openModal({kind:"change",index:e})):J}
              ${i.share?s("Shared space options…",()=>this._openModal({kind:"share",index:e})):J}
              ${s("Rename",()=>this._startRename(e))}
              ${s("Duplicate",()=>this._duplicate(e))}
              ${s("Delete",()=>this._delete(e))}
              ${i.clip_to_below?s("Release clipping mask",()=>this._toggleClip(e)):i.folder||i.share||i.adjust?J:s("Create clipping mask",()=>this._toggleClip(e),this._clipBase(e)<0)}
              <hr />
              ${s("Bring to front",()=>this._move(e,r-1),e>=r-1)}
              ${s("Bring forward",()=>this._move(e,e+1),e>=r-1)}
              ${s("Send backward",()=>this._move(e,e-1),e<=0)}
              ${s("Send to back",()=>this._move(e,0),e<=0)}
              <hr />
              ${n.length>1?s("Share space",()=>this._wrap("share")):J}
              ${s(n.length>1?"Put in a new folder":"Put in a folder",()=>this._wrap("folder"))}
              ${i.parent||i.folder||i.share?s(i.folder||i.share?"Remove folder, keep layers":"Take out of folder",()=>this._unwrap()):J}
              ${i.folder||i.share||i.adjust?J:s(i.lock_scale?"Turn lock scale off":"Lock scale",()=>this._toggleLockScale(e))}
              ${s(i.locked?"Unlock":"Lock",()=>this._patchLayer(e,{locked:!i.locked||void 0}))}
              ${s(i.hidden?"Show":"Hide",()=>this._patchLayer(e,{hidden:!i.hidden||void 0}))}
              ${s("Free Transform (T)",()=>a("transform"))}
              ${i.folder?J:s("Crop (C)",()=>a("crop"))}
              <hr />
              ${s("Copy layers",()=>this._copyLayers())}
              ${s("Paste layers",()=>this._pasteLayers())}
              ${s("Copy layer style",()=>this._copyStyle())}
              ${s("Paste layer style",()=>this._pasteStyle())}`:H`${s("Paste layers",()=>this._pasteLayers())}
              ${s("Add a card…",()=>this._openModal({kind:"add",index:-1}))}
              ${s("Add text",()=>this._addSpecial("text"))}
              ${s("New folder",()=>this._addSpecial("folder"))}`}
      </div>`}_renderModal(){const t=this._modal,e=()=>this._openModal(void 0),i=this._layers[t.index];let n="",o=J;if("card"===t.kind&&i?.card){n=`Edit card: ${i.name??i.card.type}`;const e=Te().rects[t.index],s=Math.round(e?.width||400),a=void 0!==i.height&&"auto"!==i.height&&e?.height?Math.round(e.height):0;o=H`<div class="card-edit">
        <div class="card-edit-form">${this._renderCardEditor(t.index,i)}</div>
        <div class="card-edit-preview">
          <div class="muted">Preview at the layer's size (${s}${a?` × ${a}`:""} px)</div>
          <div class="cp-stage"><div class="cp-box" style="width:${s}px;${a?`height:${a}px;`:""}">${this._cardPreview(i.card)}</div></div>
        </div>
      </div>`}else"add"===t.kind||"change"===t.kind?(n="add"===t.kind?"Add a card":`Change card: ${i?.name??""}`,o=this._renderAddDialog("change"===t.kind?t.index:-1)):"share"===t.kind&&i?.share?(n=`Shared space: ${i.name??""}`,o=this._renderShareDialog(t.index,i)):"import-layers"===t.kind&&this._imp?(n=`Import layers: ${this._imp.file.name}`,o=this._renderImportLayers()):"new"===t.kind?(n="New card",o=this._renderNew()):"ai"===t.kind?(n="✨ Describe it: AI builder",o=this._renderAi()):"designs"===t.kind?(n="Starter designs",o=this._renderGallery()):"design"===t.kind&&this._design?(n=this._design.file.name,o=this._renderDesignForm()):"export"===t.kind?(n="Design file",o=this._renderExport()):"view"===t.kind?(n="View and Config",o=this._renderViewWindow()):"perf"===t.kind?(n="Performance",o=this._renderPerf()):"tips"===t.kind?(n="Canvas tips",o=this._renderTips()):"yaml"===t.kind?(n="Paste YAML: a card or a whole view",o=this._renderYamlImport()):"repeat"===t.kind?(n="Repeat for each entity",o=this._renderRepeat()):"history"===t.kind?(n="History",o=this._renderHistory()):"swap"===t.kind?(n="Swap entities",o=this._renderSwap()):"bg-remove"===t.kind&&this._bgr&&i?.picture?(n=`Remove background: ${i.name??"Picture"}`,o=this._renderBgRemove()):"save-design"===t.kind?(n="Save as my design",o=this._renderSaveDesign()):queueMicrotask(e);return H`<div class="modal-back" @pointerdown=${t=>t.target===t.currentTarget&&e()}>
      <div class="modal ${"export"===t.kind?"share":t.kind}">
        <div class="modal-head"><b>${n}</b><span class="spacer"></span><button class="primary-btn" @click=${e}>Done</button></div>
        <div class="modal-body">${o}</div>
      </div>
    </div>`}_openGallery(){this._openModal({kind:"designs",index:-1}),this._loadMyDesigns(),(na??=(async()=>{for(const t of Qs)try{const e=await fetch(t+"index.json");if(!e.ok)continue;const i=await e.json(),n=await Promise.all((i.templates??[]).map(e=>fetch(t+e).then(t=>t.ok?t.json():void 0).catch(()=>{}))),o=n.filter(Ys).map(t=>({...t,slots:t.slots??[],assets:t.assets??{}}));if(o.length)return o}catch{}return[]})(),na).then(t=>{t.length&&(this._templates=function(t){const e=new Map(ia.map(t=>[t.id??t.name,t]));for(const i of t)e.set(i.id??i.name,i);return[...e.values()]}(t),this.requestUpdate())})}_openDesign(t){this._design={file:t,map:Ws(t.slots,this._hass),pics:{}},this._openModal({kind:"design",index:-1})}_pickDesignFile(){const t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const e=t.files?.[0];if(e)try{this._openDesign(Vs(await e.text(),this._hass))}catch(t){this._note=t.message,this.requestUpdate()}},t.click()}_designThumb(t,e){let i=this._thumbs.get(t);i||(i=document.createElement("layer-card"),i.preview=!0,this._thumbs.set(t,i));const n=JSON.stringify(e);if(i._lcJson!==n){i._lcJson=n;try{i.setConfig?.(JSON.parse(n))}catch{}}return i.hass=this._hass,i}_previewConfig(t,e,i={}){const n={};for(const[t,e]of Object.entries(i))this._picUrls.has(e)||this._picUrls.set(e,URL.createObjectURL(e)),n[t]=this._picUrls.get(e);return Js(t,e,n)}_renderGallery(){const t=(t,e,i)=>H`<div class="design-tile-wrap">
        <button class="design-tile" @click=${()=>this._openDesign(t)}>
          <div class="design-thumb">${this._designThumb(e,this._previewConfig(t,Ws(t.slots,this._hass)))}</div>
          <b>${t.name}</b>
          ${t.description?H`<span class="muted">${t.description}</span>`:J}
        </button>
        ${H`<button class="tile-del" title="Remove from my designs" @click=${()=>this._storeMyDesigns(this._myDesigns.filter(e=>e!==t))}>✕</button>`}
      </div>`;return H`<div class="gallery">
      <button class="ai-start" @click=${()=>this._openModal({kind:"ai",index:-1})}>✨ <b>Describe it</b> <span class="muted">and the AI builds it with your entities</span></button>
      ${this._myDesigns.length?H`<div class="section-title">My designs</div>
            <div class="gallery-grid">${this._myDesigns.map(e=>t(e,`m:${e.id??e.name}`))}</div>
            <div class="section-title">Starter designs</div>`:J}
      <div class="muted">Pick a design, then choose which of your entities it uses. Previews use your own entities.</div>
      ${function(t){const e=new Map([["",[]]]);for(const i of t){const t=i.pack??"";e.has(t)||e.set(t,[]),e.get(t).push(i)}return[...e].filter(([,t])=>t.length)}(this._templates).map(([t,e])=>H`
        ${t?H`<div class="section-title">${t}</div>`:J}
        <div class="gallery-grid">
          ${e.map(t=>{const e=`g:${t.id??t.name}`;return H`<button class="design-tile" @click=${()=>this._openDesign(t)}>
              <div class="design-thumb">${this._designThumb(e,this._previewConfig(t,Ws(t.slots,this._hass)))}</div>
              <b>${t.name}</b>
              ${t.description?H`<span class="muted">${t.description}</span>`:J}
            </button>`})}
        </div>`)}
      <div class="actions">
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
        <span class="muted">${this._note||"Made something nice? File › Export shares it as a file, File › Save as my design keeps it here."}</span>
      </div>
    </div>`}_renderDesignForm(){const t=this._design,e=t.file,i=e=>{this._design={...t,...e}},n=Object.entries(e.assets??{}).filter(([,t])=>t.prompt),o=Object.values(e.assets??{}).filter(t=>t.data).length,s=0===this._layers.length;return H`<div class="design-form">
      <div class="design-fields">
        ${e.description?H`<div class="muted">${e.description}</div>`:J}
        ${e.slots.length&&Object.keys(this._hass?.areas??{}).length?H`<label>For the room <select @change=${t=>{const n=t.target.value;i({map:Ws(e.slots,this._hass,n||void 0)})}}><option value="">Any room</option>
              ${Object.values(this._hass.areas).map(t=>H`<option value=${t.area_id}>${t.name}</option>`)}</select></label>`:J}
        ${e.slots.length?H`<div class="section-title">Your entities</div>
              ${e.slots.map(e=>this._entityField(`${e.label??e.id}${e.optional?" (optional, leave empty to leave it out)":""}`,t.map[e.id],n=>i({map:{...t.map,[e.id]:n}}),[e.domain],e.id))}`:J}
        ${n.length?H`<div class="section-title">Your pictures</div>
              ${n.map(([e,n])=>H`<label>${n.prompt}
                <span class="row"><label class="upload-btn">${t.pics[e]?`✓ ${t.pics[e].name}`:"⤒ Choose…"}<input type="file" accept="image/*,video/*" hidden
                  @change=${n=>{const o=n.target.files?.[0];o&&i({pics:{...t.pics,[e]:o}})}} /></label></span></label>`)}
              <div class="muted">You can also add or change pictures later in each layer.</div>`:J}
        ${o?H`<div class="muted">${o} picture${1===o?"":"s"} or video${1===o?"":"s"} inside the file will be uploaded to Home Assistant.</div>`:J}
        ${t.error?H`<div class="upload-error">${t.error}</div>`:J}
        <div class="actions">
          ${s?H`<button class="primary-btn" ?disabled=${!!t.busy} @click=${()=>this._applyDesign("replace")}>${t.busy??"Use this design"}</button>`:H`<button class="primary-btn" ?disabled=${!!t.busy} title="Adds the design's layers in a new folder" @click=${()=>this._applyDesign("add")}>${t.busy??"Add on top"}</button>
                <button ?disabled=${!!t.busy} title="Replaces this card's layers and settings" @click=${()=>this._applyDesign("replace")}>Replace this card</button>`}
          <button ?disabled=${!!t.busy} @click=${()=>this._openGallery()}>Back</button>
        </div>
      </div>
      <div class="design-preview">${this._designThumb("design",this._previewConfig(e,t.map,t.pics))}</div>
    </div>`}_renderNew(){const t=this._new,e=e=>this._new={...t,...e},i=aa.find(e=>e.id===t.cat)??aa[0],n=i=>{const n=Math.min(t.width,t.height),o=Math.max(t.width,t.height);e({orientation:i,width:"portrait"===i?n:o,height:"portrait"===i?o:n})},o=e=>{const i=Ie.find(e=>e.id===t.preset),n=Math.max(1,Math.round(t.pages)||1),o=ca({preset:i?i.id:void 0,orientation:i?t.orientation:void 0,width:Math.max(100,Math.round(t.width)||800),height:Math.max(100,Math.round(t.height)||600),pages:("vertical"===t.movement||"map"===t.movement)&&n>1?n:void 0,pages_across:("horizontal"===t.movement||"map"===t.movement)&&t.across>1?t.across:void 0}),s="custom"===t.background?t.color:t.background,a=la.find(t=>t[0]===s),r=ca({type:this._config?.type??"custom:layer-card",design:o,fit:"screen"===t.fit?"screen":void 0,movement:"static"===t.movement?void 0:t.movement,pages_snap:!(!t.snap||"static"===t.movement||"map"===t.movement)||void 0,page_dots:t.dots&&"static"!==t.movement&&"map"!==t.movement?"horizontal"===t.movement?"bottom":"right":void 0,background:a?void 0:s||void 0,background_gradient:a?{angle:160,colors:a[2]}:void 0,layers:[]});this._commit(r),Te().layout="",Te().scene="",t.grid!==Te().grid&&this._setView({grid:t.grid}),this._setMulti([]),this._select(-1),this._note=this._layers.length?"":"New card. Undo (Ctrl+Z) brings the old one back.",this._openModal(void 0),Ne("state");const l=t.start;"gallery"===l?this._openGallery():"ai"===l?this._openModal({kind:"ai",index:-1}):"yaml"===l?(this._yamlText="",this._openModal({kind:"yaml",index:-1})):"psd"===l?this._pickLayeredFile():"picture"===l&&this._importPicture()};return H`<div class="new-doc">
      <div class="nd-cats">
        ${aa.map(t=>H`<button class="vnav ${t.id===i.id?"on":""}" @click=${()=>e({cat:t.id})}>${t.icon} ${t.label}</button>`)}
      </div>
      <div class="nd-presets">
        <div class="vsub">${i.label}</div>
        <div class="np-grid">
          ${i.presets.map(i=>H`<button class="np ${t.preset===i.id?"on":""}" @click=${()=>(i=>{const n=i.w>=i.h?"landscape":"portrait",o=i.rotate&&t.orientation!==n;e({preset:i.id,width:o?i.h:i.w,height:o?i.w:i.h,orientation:o?t.orientation:n})})(i)}>
            <span class="np-art">${((t,e)=>{const i=34/Math.max(t,e);return H`<span class="np-box" style="width:${Math.round(t*i)}px;height:${Math.round(e*i)}px"></span>`})(i.w,i.h)}</span><b>${i.label}</b><span class="muted">${i.w} × ${i.h} px</span></button>`)}
        </div>
      </div>
      <div class="nd-side">
        <div class="vsub">Size</div>
        <div class="nd-row">
          <label>Width <input type="number" min="100" .value=${String(t.width)} @change=${t=>e({preset:"",width:Number(t.target.value)})} /></label>
          <label>Height <input type="number" min="100" .value=${String(t.height)} @change=${t=>e({preset:"",height:Number(t.target.value)})} /></label>
        </div>
        <div class="nd-row seg">
          <button class="choice ${t.width<t.height?"on":""}" title="Portrait" @click=${()=>n("portrait")}>▯ Portrait</button>
          <button class="choice ${t.width>=t.height?"on":""}" title="Landscape" @click=${()=>n("landscape")}>▭ Landscape</button>
        </div>
        <label>On the dashboard <select @change=${t=>e({fit:t.target.value})}>
          <option value="width" ?selected=${"width"===t.fit}>Fill the card's width</option>
          <option value="screen" ?selected=${"screen"===t.fit}>Fit the whole screen (no scrolling)</option></select></label>

        <div class="vsub">Movement</div>
        <div class="nd-moves">
          ${[["static","Static","One screen, fits"],["vertical","Scroll down","Pages one under another"],["horizontal","Swipe across","Pages side by side"],["map","Map","Pinch, zoom and drag"]].map(([i,n,o])=>H`<button class="choice ${t.movement===i?"on":""}" title=${o} @click=${()=>e({movement:i})}><b>${n}</b><span class="muted">${o}</span></button>`)}
        </div>
        ${"static"!==t.movement?H`<div class="nd-row">
              ${"vertical"===t.movement||"map"===t.movement?H`<label>Pages down <input type="number" min="1" max="20" .value=${String(t.pages)} @change=${t=>e({pages:Number(t.target.value)})} /></label>`:J}
              ${"horizontal"===t.movement||"map"===t.movement?H`<label>Pages across <input type="number" min="1" max="20" .value=${String(t.across)} @change=${t=>e({across:Number(t.target.value)})} /></label>`:J}
            </div>
            ${"map"!==t.movement?H`<label class="check"><input type="checkbox" .checked=${t.snap} @change=${t=>e({snap:t.target.checked})} /> Snap to each page</label>
                  <label class="check"><input type="checkbox" .checked=${t.dots} @change=${t=>e({dots:t.target.checked})} /> Page dots</label>`:J}`:J}

        <div class="vsub">Background</div>
        <div class="nd-bgs">
          ${ra.map(([i,n,o])=>H`<button class="nd-bg ${t.background===i?"on":""}" title=${n} @click=${()=>e({background:i})}>
            <span class="sw" style="background:${o}"></span>${n}</button>`)}
          ${la.map(([i,n,o])=>H`<button class="nd-bg ${t.background===i?"on":""}" title=${n} @click=${()=>e({background:i})}>
            <span class="sw" style="background:linear-gradient(160deg, ${o.join(", ")})"></span>${n}</button>`)}
          <label class="nd-bg ${"custom"===t.background?"on":""}"><input type="color" .value=${t.color} @input=${t=>e({background:"custom",color:t.target.value})} /> Colour…</label>
        </div>

        <div class="vsub">Editing</div>
        <label>Grid <select @change=${t=>e({grid:Number(t.target.value)})}>
          ${[0,5,10,20,25,50].map(e=>H`<option value=${e} ?selected=${t.grid===e}>${e?`${e} px`:"Off"}</option>`)}</select></label>

        <div class="vsub">Start with</div>
        <div class="nd-starts">
          ${[["blank","Blank"],["gallery","Starter design"],["ai","✨ Describe it (AI)"],["psd","Photoshop or Figma file"],["picture","A picture"],["yaml","Paste YAML"]].map(([i,n])=>H`<button class="choice ${t.start===i?"on":""}" @click=${()=>e({start:i})}>${n}</button>`)}
        </div>
        ${this._layers.length?H`<div class="muted">This card's ${this._layers.length} layers go. Undo brings them back.</div>`:J}
        <div class="actions"><button class="primary-btn" @click=${()=>o()}>Create</button></div>
      </div>
    </div>`}_openBgRemove(t){const e=this._layers[t]?.picture?.url;if(!e)return;let i="best";try{i=localStorage.getItem("layer-card-bg-method")||"best"}catch{}this._bgr={index:t,method:i in vs||"colour"===i?i:"best",tolerance:12,edgesOnly:!0,busy:"Opening the picture…"},this._openModal({kind:"bg-remove",index:t}),Ks(e,this._hass).then(e=>{this._bgr?.index===t&&(this._setBgr({src:e,srcUrl:URL.createObjectURL(e),busy:void 0}),"colour"===this._bgr?.method&&this._runBgRemove())}).catch(()=>{this._bgr?.index===t&&this._setBgr({busy:void 0,error:"Couldn't open this picture: its site doesn't let other pages edit it. Upload a copy (drag it in, or ⤒ Upload) and try again."})})}_setBgr(t){this._bgr&&(this._bgr={...this._bgr,...t},this.requestUpdate())}async _runBgRemove(){const t=this._bgr;if(t?.src){try{localStorage.setItem("layer-card-bg-method",t.method)}catch{}this._setBgr({busy:"colour"===t.method?"Working…":"Starting…",percent:void 0,error:void 0});try{const e="colour"===t.method?await async function(t,e){const i=await xs(t),n=i.getContext("2d"),o=n.getImageData(0,0,i.width,i.height);return _s(o.data,i.width,i.height,e),n.putImageData(o,0,0),ws(i)}(t.src,{tolerance:t.tolerance,edgesOnly:t.edgesOnly}):await ks(t.src,t.method,e=>this._bgr?.index===t.index&&this._setBgr({busy:e.text,percent:e.percent}));if(this._bgr?.index!==t.index)return;this._bgr.outUrl&&URL.revokeObjectURL(this._bgr.outUrl),this._setBgr({out:e,outUrl:URL.createObjectURL(e),busy:void 0,percent:void 0})}catch(t){this._setBgr({busy:void 0,percent:void 0,error:t.message})}}}async _applyBgRemove(){const t=this._bgr,e=t&&this._layers[t.index];if(t?.out&&e?.picture){this._setBgr({busy:"Saving…"});try{const i=await async function(t,e=10485760){let i=t,n=4096;for(;i.size>e&&n>256;)n=Math.round(.7*n),i=await ws(await xs(t,n));return i}(t.out),n=(e.name??"picture").replace(/[^\w -]+/g,"").trim()||"picture",o=await this._keepPicture(new File([i],`${n} cut out.png`,{type:"image/png"}));this._patchLayer(t.index,{picture:{...e.picture,url:o}});const s=t.index;this._closeBgRemove(),this._note="Background removed. Undo (Ctrl+Z) brings it back.",!1!==Uo().trim_import&&setTimeout(()=>{this._cropToContent(s)},300)}catch(t){this._setBgr({busy:void 0,error:t.message})}}}_closeBgRemove(){this._bgr?.srcUrl&&URL.revokeObjectURL(this._bgr.srcUrl),this._bgr?.outUrl&&URL.revokeObjectURL(this._bgr.outUrl),this._bgr=void 0,this._openModal(void 0)}_renderBgRemove(){const t=this._bgr,e=[["best",vs.best.label,vs.best.note],["people",vs.people.label,vs.people.note],["colour","Solid colour","Takes out the colour around the edge, for plain backgrounds. Instant, works offline."]],i=t=>{this._setBgr({method:t,out:void 0,error:void 0}),"colour"===t&&this._runBgRemove()},n=t=>{this._setBgr(t),this._runBgRemove()};return H`<div class="bgr">
      <div class="bgr-methods">
        ${e.map(([e,n,o])=>H`<button class="choice ${t.method===e?"on":""}" ?disabled=${!!t.busy&&!!t.src} @click=${()=>i(e)}>
          <b>${n}</b><span class="muted">${o}</span></button>`)}
      </div>
      ${"colour"===t.method?H`<div class="bgr-opts">
            <label>Tolerance <input type="range" min="0" max="60" .value=${String(t.tolerance)}
              @change=${t=>n({tolerance:Number(t.target.value)})} /> ${t.tolerance}</label>
            <label class="check"><input type="checkbox" .checked=${t.edgesOnly} @change=${t=>n({edgesOnly:t.target.checked})} />
              Only background touching the edges (keeps the same colour inside the subject)</label>
          </div>`:J}
      <div class="bgr-view">
        <figure><figcaption>Before</figcaption><div class="bgr-img">${t.srcUrl?H`<img src=${t.srcUrl} alt="" />`:J}</div></figure>
        <figure><figcaption>After</figcaption><div class="bgr-img checker">
          ${t.outUrl&&t.out?H`<img src=${t.outUrl} alt="" />`:J}
          ${t.busy?H`<div class="bgr-busy">${t.busy}${void 0!==t.percent?H`<progress max="100" .value=${t.percent}></progress>`:J}</div>`:J}
        </div></figure>
      </div>
      ${t.error?H`<div class="upload-error">${t.error}</div>`:J}
      ${"colour"!==t.method?H`<div class="muted">Runs on this device: the picture never leaves your browser. The tool comes from cdn.jsdelivr.net and the model from huggingface.co; your browser keeps them after the first time.</div>`:J}
      <div class="actions">
        ${"colour"!==t.method?H`<button class="primary-btn" ?disabled=${!t.src||!!t.busy} @click=${()=>this._runBgRemove()}>${t.out?"Run again":"✂ Cut out"}</button>`:J}
        <button class="primary-btn" ?disabled=${!t.out||!!t.busy} @click=${()=>this._applyBgRemove()}>Use this</button>
        <button @click=${()=>this._closeBgRemove()}>Cancel</button>
      </div>
    </div>`}_pickLayeredFile(){const t=document.createElement("input");t.type="file",t.accept=".psd,.svg,image/svg+xml,image/vnd.adobe.photoshop",t.onchange=()=>{const e=t.files?.[0];e&&this._openLayered(e)},t.click()}_openLayered(t){const e=!this._layers.length;this._imp={file:t,busy:"Reading the file…",canvas:e||!this._config?.design,folder:!e,text:!0},this._openModal({kind:"import-layers",index:-1}),this._readLayered()}async _readLayered(){const t=this._imp;if(t)try{const e=/\.svg$/i.test(t.file.name)||"image/svg+xml"===t.file.type?await async function(t){const e=(new DOMParser).parseFromString(t,"image/svg+xml"),i=e.documentElement;if("svg"!==i.nodeName||e.querySelector("parsererror"))throw new Error("This isn't an SVG file Layer Card can read.");const n=(i.getAttribute("viewBox")??"").split(/[\s,]+/).map(Number),o=4===n.length&&n[2]>0?n[2]:parseFloat(i.getAttribute("width")??"")||1e3,s=4===n.length&&n[3]>0?n[3]:parseFloat(i.getAttribute("height")??"")||1e3,a=4===n.length?n[0]:0,r=4===n.length?n[1]:0,l=document.createElementNS(bs,"svg");l.setAttribute("viewBox",`${a} ${r} ${o} ${s}`),l.setAttribute("width",String(o)),l.setAttribute("height",String(s)),l.setAttribute("style","position:fixed;left:-99999px;top:0;visibility:hidden");for(const t of[...i.childNodes])l.appendChild(document.importNode(t,!0));document.body.appendChild(l);try{const t=[...l.querySelectorAll(":scope > defs, :scope > style")].map(t=>t.outerHTML).join(""),e=t=>[...t.children].filter(t=>!/^(defs|style|title|desc|metadata|clipPath|mask|linearGradient|radialGradient|filter|pattern|symbol)$/i.test(t.localName));let i=e(l);const n={};for(let t=0;t<4;t++){const t=i.filter(t=>"g"===t.localName);if(!(1===t.length&&i.length<=2&&e(t[0]).length>1))break;{const o=t[0];o.getAttribute("clip-path")&&(n.clip=o.getAttribute("clip-path"));const s=i.filter(t=>t!==o);if(i=[...s,...e(o)],o.getAttribute("transform"))break}}const c=l.getBoundingClientRect(),d=o/(c.width||o),h=s/(c.height||s),p=[];let u=0;for(const e of i){const i=e.getBoundingClientRect?.();if(!i||i.width<=0||i.height<=0)continue;const n={left:(i.left-c.left)*d,top:(i.top-c.top)*h,width:i.width*d,height:i.height*h},o=e.getAttribute("id")?.replace(/_\d+$/,"").replace(/_/g," ")||e.getAttribute("data-name")||`${"g"===e.localName?"Group":e.localName} ${++u}`;if("text"===e.localName&&e.textContent?.trim()){const t=getComputedStyle(e);p.push({kind:"text",name:e.textContent.trim().slice(0,30),rect:n,text:e.textContent.trim(),size:Math.round(parseFloat(t.fontSize)||16),color:e.getAttribute("fill")??void 0,font:t.fontFamily.split(",")[0].replace(/["']/g,"").trim()||void 0,weight:Number(t.fontWeight)||void 0});continue}const s=1,l=a+n.left-s,g=r+n.top-s,m=n.width+2*s,f=n.height+2*s,b=`<svg xmlns="${bs}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${l} ${g} ${m} ${f}" width="${m}" height="${f}">${t}${e.outerHTML}</svg>`;p.push({kind:"picture",name:o,rect:{left:n.left-s,top:n.top-s,width:m,height:f},blob:await ys(b,m,f),ext:"png"})}return{width:o,height:s,items:p}}finally{l.remove()}}(await t.file.text()):await fs(await t.file.arrayBuffer(),void 0,t.text);if(!e.items.length)throw new Error("No layers found in this file.");this._imp={...t,result:e,busy:void 0,error:void 0}}catch(e){this._imp={...t,busy:void 0,error:e.message}}}_renderImportLayers(){const t=this._imp,e=e=>this._imp={...t,...e},i=t.result,n=t=>i?.items.filter(e=>e.kind===t).length??0,o=!/\.svg$/i.test(t.file.name);return H`<div class="design-fields ai-form">
      <div class="muted">Each layer of the file becomes a layer here, in the same place. Pictures are uploaded to Home Assistant.
        ${o?"":"From Figma: select the frame, Export › SVG. Untick “Outline text” to keep text editable."}</div>
      ${t.busy?H`<div>${t.busy}</div>`:J}
      ${t.error?H`<div class="warn">${t.error}</div>`:J}
      ${i?H`<div><b>${i.width} × ${i.height} px</b> · ${n("picture")} pictures, ${n("text")} text, ${n("folder")} groups</div>
            <label class="check"><input type="checkbox" .checked=${t.canvas} @change=${t=>e({canvas:t.target.checked})} />
              Make the canvas ${i.width} × ${i.height} px, the file's size</label>
            <label class="check"><input type="checkbox" .checked=${t.folder} @change=${t=>e({folder:t.target.checked})} />
              Put everything in a folder</label>
            ${o?H`<label class="check"><input type="checkbox" .checked=${t.text} @change=${e=>{this._imp={...t,text:e.target.checked,result:void 0,busy:"Reading the file…"},this._readLayered()}} /> Keep text as text (editable, can show live values)</label>`:J}
            <div class="actions"><button class="primary-btn" ?disabled=${!!t.busy} @click=${()=>this._importLayered()}>${t.busy?"Working…":"Import layers"}</button></div>`:J}
    </div>`}async _importLayered(){const t=this._imp,e=t?.result;if(!t||!e||!this._config)return;const i=e.items.filter(t=>"picture"===t.kind);try{const n=kn(this._config,Te().layout||void 0),o=t.canvas?e.width:n?.width??(Te().canvas.width||e.width),s=t.canvas?e.height:n?.height??(Te().canvas.height||e.height),a=Math.min(o/e.width,s/e.height),r=(o-e.width*a)/2,l=(s-e.height*a)/2,c=t=>({x:No(100*(r+t.left*a)/o),y:No(100*(l+t.top*a)/s),width:No(t.width*a*100/o),height:No(t.height*a*100/s)}),d=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),h=new Map,p=t=>t?h.get(t):void 0,u=[];let g;t.folder&&(g=Nn("folder"),u.push({name:t.file.name.replace(/\.[^.]+$/,""),id:g,folder:{}}));let m=0;for(const n of e.items){const e=p(n.parent)??g,o={name:n.name,...e?{parent:e}:{},...n.hidden?{hidden:!0}:{},...void 0!==n.opacity?{opacity:n.opacity}:{}};if("folder"===n.kind){let t=Nn("folder");for(;d.has(t);)t=Nn("folder");h.set(n.id,t),u.push({...o,id:t,folder:{}})}else if("picture"===n.kind){this._imp={...t,busy:`Uploading ${++m} of ${i.length}…`};const e=await this._upload(new File([n.blob],`${n.name.replace(/[^\w-]+/g,"_").slice(0,40)||"layer"}.${n.ext}`,{type:n.blob.type||"image/png"}));u.push({...o,...c(n.rect),picture:{url:e,fit:"stretch"},...n.blend?{blend_mode:n.blend}:{}})}else u.push({...o,...c(n.rect),text:ca({content:n.text,size:n.size?Math.max(6,Math.round(n.size*a)):void 0,color:n.color,font:n.font,weight:n.weight,align:n.align,valign:"top"})})}let f={...this._config,layers:[...this._layers,...u]};t.canvas&&(f={...f,design:{...this._config.design??{},width:e.width,height:e.height,preset:void 0,orientation:void 0}}),this._commit(ca(f)),this._imp=void 0,this._openModal(void 0),this._note=`Imported ${u.length} layers. Undo (Ctrl+Z) takes them out again.`}catch(e){this._imp={...t,busy:void 0,error:e.message}}}_renderAi(){const t=this._ai,e=e=>this._ai={...t,...e},i=(n=this._hass,Object.keys(n?.states??{}).filter(t=>t.startsWith("ai_task.")));var n;const o=Object.values(this._hass?.areas??{}),s=["A living room remote: big title, the lights as toggles, a brightness slider, temperature and humidity, dark glass panels","Wall tablet home screen: time-style heading, weather, who is home, and a row of scene buttons","Minimal bedroom card: lamp toggles, blinds slider, climate knob, soft warm colours"];return H`<div class="design-fields ai-form">
      <div class="muted">Say what you want and Home Assistant's AI Task builds it with your real entities. You can change everything afterwards, and Undo puts the card back.</div>
      ${i.length?J:H`<div class="warn">No AI Task is set up in Home Assistant yet. Add an AI integration (OpenAI, Google Gemini, Anthropic, Ollama…) and pick it under Settings › System › General › AI suggestions, then come back.</div>`}
      <label>What should it look like?
        <textarea rows="5" .value=${t.text} placeholder="e.g. ${s[0]}" @input=${t=>this._ai={...this._ai,text:t.target.value}}></textarea>
      </label>
      <div class="ai-ideas">${s.map(t=>H`<button class="chip" @click=${()=>e({text:t})}>${t.split(":")[0]}</button>`)}</div>
      ${o.length?H`<label>Use the entities in <select .value=${t.area} @change=${t=>e({area:t.target.value})}>
            <option value="">The whole home</option>${o.map(e=>H`<option value=${e.area_id} ?selected=${t.area===e.area_id}>${e.name}</option>`)}</select></label>`:J}
      ${i.length>1?so(this._hass,ao(["ai_task"]),t.entity,t=>e({entity:String(t??"")}),{label:"AI Task (empty = Home Assistant's default)",fallback:()=>H`<label>AI Task <select @change=${t=>e({entity:t.target.value})}>
              <option value="">Default</option>${i.map(e=>H`<option value=${e} ?selected=${t.entity===e}>${e}</option>`)}</select></label>`}):J}
      <div class="ai-mode">
        <label class="check"><input type="radio" name="ai-mode" .checked=${"replace"===t.mode} @change=${()=>e({mode:"replace"})} /> Replace this card's layers</label>
        <label class="check"><input type="radio" name="ai-mode" .checked=${"add"===t.mode} @change=${()=>e({mode:"add"})} /> Add on top, in a folder</label>
      </div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!t.busy||!t.text.trim()||!i.length} @click=${()=>this._runAi()}>${t.busy?"Designing… (can take a minute)":"✨ Build it"}</button>
      </div>
      ${t.error?H`<div class="warn">${t.error}</div>`:J}
      ${t.notes?.length?H`<div class="muted">${t.notes.map(t=>H`<div>${t}</div>`)}</div>`:J}
    </div>`}async _runAi(){const t=this._ai;if(this._config){this._ai={...t,busy:!0,error:void 0,notes:void 0};try{const e=kn(this._config,Te().layout||void 0),i={width:e?.width??Math.round(Te().canvas.width||800),height:e?.height??Math.round(Te().canvas.height||600)},n=function(t,e,i){const n=e.map(t=>`${t.id} | ${t.name} | ${t.state}${t.unit?` ${t.unit}`:""}${t.area?` | ${t.area}`:""}`).join("\n");return`You design a Home Assistant dashboard card for "Layer Card", a canvas of layers placed in percent.\nCanvas: ${i.width} x ${i.height} px. Return ONLY one JSON object, no prose, no code fences:\n{"name": string, "background": css colour or gradient, "layers": [layer, ...]}\nLayers are listed bottom first. Every layer has "name", and "x", "y", "width", "height" as numbers in percent of the canvas\n(0-100, x/y = top-left corner). Optional on any layer: "radius" (px), "opacity" (0-1), "background" (css colour),\n"backdrop_blur" (px), "shadow" ("0 4px 12px rgba(0,0,0,.3)"), "color" (text colour), "tap_action" ({"action":"toggle"|"more-info","entity":id}).\nEach layer is exactly ONE of:\n- text: {"text": {"content": string, "size": px, "weight": 300-800, "color": css, "align": "left"|"center"|"right", "valign": "top"|"middle"|"bottom"}}\n  Live values in content: {{ sensor.x | round(1) | unit }}, {{ light.x }} for the state, {{ climate.x.temperature }} for an attribute.\n- shape: {"shape": {"type": "rectangle"|"ellipse"|"line", "fill": css, "radius": px, "gradient": {"angle": deg, "colors": [css, css]}}}\n- control: {"control": {"type": "toggle"|"slider"|"knob"|"button"|"stepper"|"gauge", "entity": id, "text": label, "icon": "mdi:name", "color": css}}\n  toggle/button: on/off things (light, switch, fan, input_boolean, scene, script). slider/knob: light brightness, cover position, fan speed,\n  climate temperature, media volume, number. gauge: numeric sensors.\n- card: {"card": {"type": "tile"|"thermostat"|"media-control"|"weather-forecast"|"entity"|"picture-entity", "entity": id}} for richer cards.\nRules: use ONLY entity ids from the list below, never invent one. Keep text readable against what is behind it.\nLeave margins (about 4%), align things on a clear grid, group related items on panels (a rounded rectangle under them).\nA good card has a heading, a few clear groups and no clutter. Pick a coherent palette.\nEntities (id | name | state | room):\n${n||"(none)"}\n\nRequest: ${t}`}(t.text.trim(),function(t,e,i=150){if(!t)return[];const n=t,o=t=>{const e=n.entities?.[t];return e?.area_id??(e?.device_id?n.devices?.[e.device_id]?.area_id??void 0:void 0)??void 0},s=[];for(const[i,a]of Object.entries(t.states)){const t=i.split(".")[0],r=Ss.indexOf(t);if(r<0)continue;const l=n.entities?.[i];if(l?.hidden||l?.entity_category)continue;const c=o(i);if(e&&c!==e)continue;const d=a.attributes.unit_of_measurement;s.push({id:i,name:String(a.attributes.friendly_name??i),state:String(a.state).slice(0,30),unit:d,area:c?n.areas?.[c]?.name??c:void 0,rank:r})}return s.sort((t,e)=>t.rank-e.rank||t.id.localeCompare(e.id)),s.slice(0,i).map(({rank:t,...e})=>e)}(this._hass,t.area||void 0),i),o=await async function(t,e,i){const n=t?.connection;if(!n?.sendMessagePromise)throw new Error("Not connected to Home Assistant.");const o=await n.sendMessagePromise({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"Layer Card design",instructions:e,...i?{entity_id:i}:{}},return_response:!0}),s=o?.response?.data;if(void 0===s)throw new Error("The AI Task gave no answer.");return s}(this._hass,n,t.entity||void 0),{name:s,config:a,notes:r}=Ls(o,this._hass);if("replace"===t.mode)this._commit(ca({...this._config,...a.background?{background:a.background}:{},layers:a.layers})),this._select(-1);else{const t={name:s,id:Nn("folder"),folder:{}};this._setLayers([...this._layers,t,...a.layers.map(e=>({...e,parent:t.id}))])}this._ai={...this._ai,busy:!1,notes:[`Built “${s}” with ${a.layers.length} layers.`,...r]},r.length||this._openModal(void 0),this._note=`✨ Built “${s}”. Undo (Ctrl+Z) puts the card back.`}catch(t){this._ai={...this._ai,busy:!1,error:t.message}}}}async _applyDesign(t){const e=this._design;if(e&&this._config){this._design={...e,busy:"Uploading…",error:void 0};try{const i={};for(const[t,n]of Object.entries(e.file.assets??{})){const o=e.pics[t]??(n.data?Zs(n,t):void 0);o&&(i[t]=o.type.startsWith("video/")?await this._uploadVideo(o):await this._upload(o))}const n=Js(e.file,e.map,i);if("replace"===t)this._commit(ca({...n,type:this._config.type})),this._select(-1);else{const t=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),i={name:e.file.name,id:Nn("folder"),folder:{}},o=qs(n.layers,t).map(t=>t.parent?t:{...t,parent:i.id});this._setLayers([...this._layers,i,...o]),this._select(this._layers.length-o.length-1)}this._design=void 0,this._openModal(void 0)}catch(t){this._design={...e,busy:void 0,error:t.message}}}}_renderExport(){const t=this._export??={name:"My design"};return H`<div class="design-fields">
      <div class="muted">Saves the whole card in one file: layers, settings, and the pictures and videos uploaded to Home Assistant. Opening it on another home asks which entities to use.</div>
      <label>Name <input type="text" .value=${t.name} @input=${e=>this._export={...t,name:e.target.value}} /></label>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!t.busy} @click=${async()=>{this._export={...t,busy:!0,note:void 0};try{const{file:e,skipped:i}=await async function(t,e,i){const{type:n,...o}=t,s=new Map;Bs(o,t=>(!Os.test(t)||t.includes("{{")||s.has(t)||s.set(t,`${s.size+1}`),t));const a={},r=[],l={};for(const[t,i]of s)try{const n=await Ks(t,e??{});if(n.size>31457280)throw new Error("too big");a[i]={name:t.split(/[/?#]/).filter(Boolean).pop(),type:n.type,data:await Xs(n)},l[t]=`lc-asset:${i}`}catch{r.push(t)}const c=Bs(o,t=>l[t]??t);return{file:{layer_card_design:1,name:i,config:c,slots:Gs(o,e),assets:a},skipped:r}}(this._config,this._hass,t.name),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,1)],{type:"application/json"})),n.download=`${t.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"design"}.layercard.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3);const o=Object.keys(e.assets).length;this._export={name:t.name,note:`Saved ${n.download} with ${o} file${1===o?"":"s"} inside and ${e.slots.length} entit${1===e.slots.length?"y":"ies"} to choose on import.`+(i.length?` Couldn't pack: ${i.join(", ")} (kept as links).`:"")}}catch(e){this._export={name:t.name,note:e.message}}}}>${t.busy?"Packing…":"⤓ Download design file"}</button>
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
      </div>
      ${t.note?H`<div class="muted">${t.note}</div>`:J}
    </div>`}_renderShareDialog(t,e){const i=e.share,n=e=>this._patchLayer(t,{share:{...i,...e}}),o=Ln(this._layers).kids.get(t)??[],s=this._layers.map((t,e)=>({x:t,j:e})).filter(({x:e,j:i})=>!(i===t||o.includes(i)||e.folder||e.share||e.adjust||An(this._layers,t).includes(i))),a=i.arrange??"row",r=t=>{const e=this._layers[t].visibility;if(!e?.length)return{mode:"always",entity:"",state:"on"};const i=e[0];return 1===e.length&&"state"===i.condition&&(i.entity||i.entity_id)?{mode:"entity",entity:String(i.entity??i.entity_id),state:String(i.state??"on")}:{mode:"custom",entity:"",state:""}},l=(t,e,i)=>this._patchLayer(t,{visibility:e?[{condition:"state",entity:e,state:i||"on"}]:void 0});return H`<div class="share-dialog">
      <div class="share-arrange">
        ${[["row","▥ Side by side"],["column","☰ Stacked"],["grid","▦ Grid"],["turns","⟳ Take turns"]].map(([t,e])=>H`<button class="choice ${a===t?"on":""}" @click=${()=>n({arrange:t})}>${e}</button>`)}
      </div>
      <div class="grid2">
        ${"turns"===a?this._range("Each shows for",Number(i.interval??5),1,60,1,"s",t=>n({interval:t})):this._range("Gap",Number(i.gap??8),0,64,1,"px",t=>n({gap:t}))}
        ${"row"===a||"column"===a?H`<label>Line up <select @change=${t=>n({align:t.target.value})}>
              ${[["stretch","Fill"],["start","Start"],["center","Centre"],["end","End"]].map(([t,e])=>H`<option value=${t} ?selected=${(i.align??"stretch")===t}>${e}</option>`)}
            </select></label>`:J}
      </div>
      <div class="muted">Members that are hidden give their space to the others. ${"turns"===a?"Members that are showing take turns.":""}</div>
      <div class="member-list">
        <div class="member head"><span>Member</span><span>Show</span><span>Order</span><span></span></div>
        ${o.map((t,e)=>{const i=this._layers[t],n=r(t);return H`<div class="member">
            <span class="name">${this._kindIcon(i)} ${i.name??i.card?.type??"Layer"}</span>
            <span class="show">
              ${"custom"===n.mode?H`<span class="muted">custom conditions</span> <button @click=${()=>l(t,"","")}>Always</button>`:H`<select @change=${e=>{if("always"===e.target.value)l(t,"","");else{const e=Object.keys(this._hass?.states??{}).find(t=>/^(switch|binary_sensor|light|input_boolean|fan)\./.test(t))??"";l(t,n.entity||e||"binary_sensor.example","on")}}}>
                    <option value="always" ?selected=${"always"===n.mode}>Always</option>
                    <option value="entity" ?selected=${"entity"===n.mode}>When an entity is…</option>
                  </select>
                  ${"entity"===n.mode?H`${this._entityField("",n.entity,e=>l(t,e,n.state))}
                        <input type="text" class="small" .value=${n.state} title="State, e.g. on" @change=${e=>l(t,n.entity,e.target.value.trim())} />
                        <span class="muted">${this._hass?.states?.[n.entity]?`now ${this._hass.states[n.entity].state}`:""}</span>`:J}`}
            </span>
            <span>
              <button class="icon" ?disabled=${0===e} title="Earlier" @click=${()=>this._swap(t,o[e-1])}>↑</button>
              <button class="icon" ?disabled=${e===o.length-1} title="Later" @click=${()=>this._swap(t,o[e+1])}>↓</button>
            </span>
            <button class="icon" title="Take out of the shared space" @click=${()=>this._setParent(t,"")}>✕</button>
          </div>`})}
        ${0===o.length?H`<div class="muted">No members yet.</div>`:J}
      </div>
      ${s.length?H`<label>Add a member <select @change=${t=>{const i=Number(t.target.value);i>=0&&this._setParent(i,e.id)}}>
            <option value="-1">Pick a layer…</option>
            ${s.map(({x:t,j:e})=>H`<option value=${e}>${t.name??t.card?.type??`Layer ${e+1}`}</option>`)}
          </select></label>`:J}
      ${this._entityList()}
    </div>`}_useCards(t,e){if(!t.length)return;if(e>=0)return this._patchLayer(e,{card:t[0]}),void this._openModal({kind:"card",index:e});this._multi.length&&this._setMulti([]);const i=this._layers,n=i[this._selected],o=n?.folder?n.id:void 0,s=t.map((t,e)=>{const i=t.entity,n={name:String(i?this._hass?.states?.[i]?.attributes?.friendly_name??i:t.type),card:t,x:10+4*e,y:10+6*e,width:40,height:"auto"};return o&&(n.parent=o),n}),a=[...i,...s];this._setLayers(a),s.length>1&&this._setMulti(s.map((t,e)=>i.length+e)),this._select(a.length-1),this._panel="settings",1===s.length?this._openModal({kind:"card",index:a.length-1}):this._openModal(void 0)}_cardPreview(t){const e=JSON.stringify(t),i=this._cp;if(i&&i.type===t.type){if(i.json!==e){i.json=e;try{i.el.setConfig?.(JSON.parse(e))}catch{}}return i.el.hass=this._hass,i.el}const n=document.createElement("div");return n.className="preview-wait",n.textContent="Loading preview…",this._cp={el:n,type:String(t.type),json:e},(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(JSON.parse(e));i.hass=this._hass,i.preview=!0,i.addEventListener("ll-rebuild",t=>{t.stopPropagation(),this._cp=void 0,this.requestUpdate()}),this._cp?.el===n&&(this._cp={el:i,type:String(t.type),json:e})}catch{n.textContent="No preview for this card"}this.requestUpdate()})(),n}_preview(t){const e=JSON.stringify(t);let i=this._previews.get(e);return i?(i.hass=this._hass,i):(i=document.createElement("div"),i.className="preview-wait",i.textContent="Loading preview…",this._previews.set(e,i),(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(t);i.hass=this._hass,i.preview=!0,this._previews.set(e,i)}catch{i.textContent="No preview"}this.requestUpdate()})(),i)}_suggestions(t){if(!t.length)return[];const e=this._hass?.states??{},i=t=>e[t]&&isFinite(parseFloat(e[t].state))&&!!e[t].attributes?.unit_of_measurement,n=[];if(1===t.length){const e=t[0],o=e.split(".")[0];n.push({label:"Tile",cards:[{type:"tile",entity:e}]});const s={light:{type:"light",entity:e},climate:{type:"thermostat",entity:e},water_heater:{type:"thermostat",entity:e},humidifier:{type:"humidifier",entity:e},media_player:{type:"media-control",entity:e},camera:{type:"picture-entity",entity:e},weather:{type:"weather-forecast",entity:e,forecast_type:"daily"},alarm_control_panel:{type:"alarm-panel",entity:e},plant:{type:"plant-status",entity:e},todo:{type:"todo-list",entity:e},calendar:{type:"calendar",entities:[e]},person:{type:"entity",entity:e},image:{type:"picture-entity",entity:e}};return s[o]&&n.push({label:String(s[o].type).replace(/-/g," "),cards:[s[o]]}),i(e)&&(n.push({label:"Gauge",cards:[{type:"gauge",entity:e}]}),n.push({label:"Sensor",cards:[{type:"sensor",entity:e,graph:"line"}]}),n.push({label:"History graph",cards:[{type:"history-graph",entities:[e]}]})),["light","switch","input_boolean","fan","script","scene","lock","cover","button","input_button"].includes(o)&&n.push({label:"Button",cards:[{type:"button",entity:e}]}),n.push({label:"Entity",cards:[{type:"entity",entity:e}]}),n}n.push({label:"Entities list",cards:[{type:"entities",entities:t}]}),n.push({label:"Glance",cards:[{type:"glance",entities:t}]}),n.push({label:`A tile for each (${t.length} layers)`,cards:t.map(t=>({type:"tile",entity:t}))});const o=t.filter(i);return o.length&&n.push({label:"History graph",cards:[{type:"history-graph",entities:o}]}),n.push({label:"Tiles in a grid",cards:[{type:"grid",columns:Math.min(4,t.length),square:!1,cards:t.map(t=>({type:"tile",entity:t}))}]}),n}_entityTree(){const t=this._hass,e=`${this._entityIds().length}|${this._areaQuery}`;if(this._treeCache?.key===e&&this._treeCache.regs===t?.entities)return this._treeCache.tree;const i=this._buildTree();return this._treeCache={key:e,tree:i,regs:t?.entities},i}_buildTree(){const t=this._hass??{},e=this._areaQuery.trim().toLowerCase(),i=t.areas??{},n=t.devices??{},o=t.entities??{},s=/^(input_\w+|counter|timer|schedule|template|group|utility_meter|threshold|derivative|min_max)$/,a=new Map,r=(t,e,i,n,o)=>{let s=a.get(t);s||a.set(t,s={id:t,name:e,devices:new Map});let r=s.devices.get(i);r||s.devices.set(i,r={id:i,name:n,ents:[]}),r.ents.push(o)};for(const a of Object.keys(t.states??{}).sort()){const l=o[a];if(l&&(l.hidden||l.hidden_by||l.entity_category))continue;const c=l?.device_id?n[l.device_id]:void 0,d=l?.area_id??c?.area_id,h=d?i[d]:void 0,p=String(t.states[a].attributes?.friendly_name??a),u=c?c.name_by_user||c.name||"Device":"";e&&![a,p,u,h?.name??""].some(t=>t.toLowerCase().includes(e))||(h?r(`area:${d}`,h.name,c?`dev:${l.device_id}`:"dev:-",u||"Other",a):c?r("service"===c.entry_type?"un:services":"un:devices","service"===c.entry_type?"Unassigned: services":"Unassigned: devices",`dev:${l.device_id}`,u,a):s.test(a.split(".")[0])?r("un:helpers","Unassigned: helpers","dev:-","",a):r("un:entities","Unassigned: entities","dev:-","",a))}const l=[...a.values()].map(t=>({id:t.id,name:t.name,devices:[...t.devices.values()].sort((t,e)=>t.name.localeCompare(e.name))}));return l.sort((t,e)=>(t.id.startsWith("un:")?1:0)-(e.id.startsWith("un:")?1:0)||t.name.localeCompare(e.name))}_renderAddDialog(t){const e=this._addTab;return H`<div class="tabs add-tabs">
        <button class=${"entity"===e?"active":""} @click=${()=>this._addTab="entity"}>By entity</button>
        <button class=${"card"===e?"active":""} @click=${()=>this._addTab="card"}>By card</button>
      </div>
      ${"entity"===e?this._renderByEntity(t):this._renderByCard(t)}`}_renderByCard(t){const e=e=>{const i=e.trim();if(!i)return;const n=Object.keys(this._hass?.states??{}),o={type:i};if("custom:layer-card"===i)o.layers=[];else if("markdown"===i)o.content="New layer";else if(["vertical-stack","horizontal-stack","grid"].includes(i))o.cards=[];else if(["tile","entity","button","gauge","sensor","light","thermostat","media-control","picture-entity","weather-forecast"].includes(i)&&n.length){const t={light:"light.",thermostat:"climate.","media-control":"media_player.","weather-forecast":"weather.",gauge:"sensor.",sensor:"sensor.","picture-entity":"camera."};o.entity=n.find(e=>e.startsWith(t[i]??""))??n[0]}else["entities","glance","history-graph"].includes(i)&&n.length&&(o.entities=n.slice(0,3));this._useCards([o],t)};return H`<div class="by-card">
      <div class="quick-grid">${[["tile","Tile"],["entity","Entity"],["entities","Entities"],["button","Button"],["glance","Glance"],["gauge","Gauge"],["sensor","Sensor"],["history-graph","History graph"],["picture","Picture"],["picture-entity","Picture entity"],["markdown","Markdown"],["clock","Clock"],["weather-forecast","Weather"],["thermostat","Thermostat"],["light","Light"],["media-control","Media"],["map","Map"],["iframe","Web page"],["vertical-stack","Vertical stack"],["horizontal-stack","Horizontal stack"],["grid","Grid"],["custom:layer-card","Layer Card"]].map(([t,i])=>H`<button @click=${()=>e(t)}>${i}</button>`)}</div>
      <div class="pair">
        <input type="text" list="lc-custom-types" placeholder="Any card type, e.g. custom:mushroom-template-card" class="type-input"
          @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
        <datalist id="lc-custom-types">
          ${(window.customCards??[]).map(t=>H`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
        </datalist>
        <button @click=${t=>e(t.target.parentElement?.querySelector(".type-input")?.value??"")}>Use</button>
      </div>
      ${this._pickerReady&&this.lovelace?H`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
          ></hui-card-picker>`:H`<div class="muted">Home Assistant's card gallery isn't available here; pick a type above.</div>`}
    </div>`}_renderByEntity(t){return customElements.get("hui-suggestion-picker")?H`<hui-suggestion-picker
        class="ha-suggest"
        .hass=${this._hass}
        @suggestion-picked=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
        @browse-cards=${t=>{t.stopPropagation(),this._addTab="card"}}
      ></hui-suggestion-picker>`:this._renderOwnByEntity(t)}_renderOwnByEntity(t){const e=this._entityTree(),i=this._hass?.states??{},n=this._picked[0],o=t=>{const e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e},s=!!this._areaQuery.trim(),a=n?this._suggestions([n]):[],r=t=>customElements.get("state-badge")?H`<state-badge .hass=${this._hass} .stateObj=${i[t]}></state-badge>`:H`<span class="dot"></span>`,l=t=>String(i[t]?.attributes?.friendly_name??t);return H`<div class="by-entity">
      <div class="ent-side">
        <input type="search" class="ent-search" placeholder="Search entities" .value=${this._areaQuery}
          @input=${t=>this._areaQuery=t.target.value} />
        <div class="ent-tree">
          ${0===e.length?H`<div class="muted pad">No entities found.</div>`:J}
          ${e.map(t=>{const e=s||this._open.has(t.id),i=t.devices.reduce((t,e)=>t+e.ents.length,0);return H`<div class="area">
              <button class="tree-row area-head" @click=${()=>o(t.id)}>
                <span class="chev ${e?"open":""}">›</span><span class="tname">${t.name}</span><span class="count">${i}</span>
              </button>
              ${e?t.devices.map(e=>{const i="dev:-"===e.id,a=s||i||this._open.has(`${t.id}|${e.id}`);return H`${i?J:H`<button class="tree-row dev-head" @click=${()=>o(`${t.id}|${e.id}`)}>
                            <span class="chev ${a?"open":""}">›</span><span class="tname">${e.name}</span><span class="count">${e.ents.length}</span>
                          </button>`}
                      ${a?e.ents.map(t=>H`<button class="tree-row ent ${i?"flat":""} ${n===t?"sel":""}" @click=${()=>this._picked=[t]}>
                              ${r(t)}<span class="ent-text"><span class="tname">${l(t)}</span><span class="ent-id">${t}</span></span>
                            </button>`):J}`}):J}
            </div>`})}
        </div>
      </div>
      <div class="suggest">
        ${n?H`<div class="picked">${r(n)}<div class="ent-text"><b>${l(n)}</b><span class="ent-id">${n}</span></div>
                <button class="link" @click=${()=>this._picked=[]}>✕</button></div>
              <div class="sec-title">Suggested cards</div>
              <div class="sugg-grid">
                ${a.map(e=>H`<button class="sugg" @click=${()=>this._useCards(e.cards,t)}>
                    <div class="sugg-preview">${this._preview(e.cards[0])}</div>
                    <div class="sugg-label">${e.label}</div>
                  </button>`)}
              </div>
              <div class="browse">Didn't find the card you want? <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button></div>`:H`<div class="empty-sugg">
              <h3>Pick an entity</h3>
              <div class="muted">Choose an entity on the left to see cards that suit it.</div>
              <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button>
            </div>`}
      </div>
    </div>`}_swap(t,e){const i=[...this._layers];[i[t],i[e]]=[i[e],i[t]],this._setLayers(i)}_renderOverride(t,e,i,n){const o=o=>{const s=[...e.overrides??[]];null===o?s.splice(n,1):s[n]={...i,...o};const a=[...this._layers];a[t]=ca({...a[t],overrides:s.length?s:void 0}),this._setLayers(a)},s=t=>{const e={...i.set??{},...t};for(const t of Object.keys(e))void 0===e[t]&&delete e[t];o({set:e})},a=this._ruleOf(t)===n,r=i.set?.animation;return H`<div class="override ${a?"editing":""}">
      <div class="override-head">
        <input class="state-name" type="text" .value=${i.name??""} placeholder=${`State ${n+1}`}
          @change=${t=>o({name:t.target.value.trim()||void 0})} />
        <button class=${a?"active-btn":""} title="Show this state on the canvas: moving, resizing, turning, colours and fading then go into it"
          @click=${()=>this._setRuleEdit(t,a?void 0:n)}>${a?"✓ Done":"✎ Edit on canvas"}</button>
        <button class="danger" @click=${()=>{void 0!==this._ruleOf(t)&&this._setRuleEdit(t,void 0),o(null)}}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],t=>o({conditions:t}))}
      <div class="muted">Animate into this state${void 0===e.transition?" (and back out of it)":""}</div>
      ${this._transitionFields(i.set?.transition,t=>s({transition:t}),"Instant")}
      <div class="grid2">
        <label>Animation in this state
          <select @change=${t=>{const e=t.target.value;s({animation:"none"===e?void 0:{...r??{},type:e,repeat:r?r.repeat:1}})}}>
            <option value="none" ?selected=${!r}>None</option>
            ${Object.entries(Gi).map(([t,e])=>H`<option value=${t} ?selected=${r?.type===t}>${e.label}</option>`)}
          </select>
        </label>
        ${r?H`<label>Plays
              <select @change=${t=>{const e=Number(t.target.value);s({animation:{...r,repeat:e>0?e:void 0}})}}>
                ${[[1,"Once, as it starts"],[2,"Twice"],[3,"3 times"],[0,"On a loop"]].map(([t,e])=>H`<option value=${t} ?selected=${(Number(r.repeat)||0)===t}>${e}</option>`)}
              </select>
            </label>`:J}
      </div>
      <details class="sub">
        <summary>All this state's settings (YAML)</summary>
        <div class="muted">e.g. opacity, blur, rotation, x, background, origin</div>
        ${this._yaml(i.set??{},t=>o({set:t??{}}))}
      </details>
    </div>`}_transitionFields(t,e,i="Off"){const n="object"==typeof t&&t?t:t?{duration:Number(t)}:{},o=t=>{const i={...n,...t};for(const t of Object.keys(i))void 0!==i[t]&&""!==i[t]&&0!==i[t]||delete i[t];if(!Number(i.duration))return e(void 0);e(1===Object.keys(i).length?Number(i.duration):i)},s=t=>{const e=Number(t.target.value);return e>0?e:void 0};return H`<div class="grid3 tr-fields">
      <label>Time <span class="pair"><input type="number" min="0" step="50" .value=${n.duration?String(n.duration):""} placeholder=${i}
        @change=${t=>o({duration:s(t)})} /><span class="muted">ms</span></span></label>
      <label>Feel <select ?disabled=${!n.duration} @change=${t=>{const e=t.target.value;o({easing:"ease"===e?void 0:e})}}>
        ${Object.entries(Ri).map(([t,e])=>H`<option value=${t} ?selected=${(n.easing??"ease")===t}>${e}</option>`)}
        ${n.easing&&!Ri[n.easing]?H`<option value=${n.easing} selected>${n.easing}</option>`:J}
      </select></label>
      <label>Delay <span class="pair"><input type="number" min="0" step="50" .value=${n.delay?String(n.delay):""} placeholder="0" ?disabled=${!n.duration}
        @change=${t=>o({delay:s(t)})} /><span class="muted">ms</span></span></label>
    </div>`}_originField(t,e){const i=Fi(e.origin),n=(i,n)=>this._setOrigin(t,e,i,n),o="anchor"===Te().mode,s={"0,0":"Top left","50,0":"Top","100,0":"Top right","0,50":"Left","50,50":"Middle","100,50":"Right","0,100":"Bottom left","50,100":"Bottom","100,100":"Bottom right"};return H`<div class="origin-row">
      <span class="origin-label">Anchor point</span>
      <button class=${o?"active-btn":""} title=${o?"Confirm the anchor point (Enter)":"Move the anchor point on the canvas, then press ✓"}
        @click=${()=>{Te().mode=o?"move":"anchor",Ne("state"),this.requestUpdate()}}>${o?"✓ Done":"⊕ Adjust"}</button>
      <div class="origin-grid" role="group" aria-label="Anchor point">
        ${[0,50,100].flatMap(t=>[0,50,100].map(e=>H`<button class=${i.x===e&&i.y===t?"on":""} title=${s[`${e},${t}`]}
          aria-label=${s[`${e},${t}`]} aria-pressed=${i.x===e&&i.y===t?"true":"false"} @click=${()=>n(e,t)}></button>`))}
      </div>
      <label>X <span class="pair"><input type="number" step="1" .value=${String(i.x)} @change=${t=>n(Number(t.target.value),i.y)} /><span class="muted">%</span></span></label>
      <label>Y <span class="pair"><input type="number" step="1" .value=${String(i.y)} @change=${t=>n(i.x,Number(t.target.value))} /><span class="muted">%</span></span></label>
    </div>
    <div class="muted">Rotation, slant and animations (spin, pulse, wobble) turn and scale around this point. ⊕ Adjust shows it on the canvas: drag it or click where it should go, then ✓.</div>`}_setOrigin(t,e,i,n){if(!Number.isFinite(i)||!Number.isFinite(n))return;const o=Fi(e.origin),s={origin:Di(i,n)},a=Te().rects[t],r=Te().canvas;if(!e.folder&&a?.width&&!Ge(e.rotation)&&!Ge(e.x)&&!Ge(e.y)){const{dx:t,dy:l}=De(a,Number(e.rotation)||0,o,{x:i,y:n});(t||l)&&(s.x=Oe(a.left+t,r.width,e.x),s.y=Oe(a.top+l,r.height,e.y))}this._patchLayer(t,s)}_conditionsEditor(t,e){return customElements.get("ha-card-conditions-editor")?H`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${t}
        @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}
      ></ha-card-conditions-editor>`:this._yaml(t,t=>e(Array.isArray(t)?t:[]))}_yaml(t,e){return customElements.get("ha-yaml-editor")?H`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${t}
        @value-changed=${t=>{t.stopPropagation(),!1!==t.detail.isValid&&e(t.detail.value)}}
      ></ha-yaml-editor>`:H`<textarea
      .value=${JSON.stringify(t,null,2)}
      @change=${t=>{try{e(JSON.parse(t.target.value))}catch{}}}
    ></textarea>`}_renderCardEditor(t,e){return this._haReady?H`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${e.card}
        @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._patchLayer(t,{card:e.detail.config})}}
        @GUImode-changed=${sa}
      ></hui-card-element-editor>`:H`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}`}_renderPicker(t){const e=e=>{const i=e.trim();if(!i)return;const n="custom:layer-card"===i?{type:i,layers:[]}:{type:i};this._patchLayer(t,{card:n}),this._panel="card"};return H`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${["tile","entity","button","picture","picture-entity","markdown","clock","weather-forecast","gauge","sensor"].map(t=>H`<button @click=${()=>e(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards??[]).map(t=>H`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
          </datalist>
          <button @click=${t=>e(t.target.previousElementSibling?.previousElementSibling?.value??"")}>Use</button>
        </div>
      </div>
      ${this._pickerReady&&this.lovelace?H`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&(this._patchLayer(t,{card:e.detail.config}),this._panel="card")}}
          ></hui-card-picker>`:J}
    `}}da.properties={hass:{attribute:!1},lovelace:{attribute:!1},workspace:{type:Boolean,reflect:!0},sheet:{type:String,reflect:!0},_picEntity:{state:!0},_config:{state:!0},_selected:{state:!0},_multi:{state:!0},_note:{state:!0},_addMenu:{state:!0},_addFind:{state:!0},_inline:{state:!0},_styleName:{state:!0},_panel:{state:!0},_sub:{state:!0},_yamlText:{state:!0},_yamlBusy:{state:!0},_swapEnts:{state:!0},_myDesigns:{state:!0},_renaming:{state:!0},_viewSec:{state:!0},_pops:{state:!0},_popTop:{state:!0},_haReady:{state:!0},_pickerReady:{state:!0},_dashWidth:{state:!0},_widthMode:{state:!0},_customWidth:{state:!0},_measured:{state:!0},_fxMenu:{state:!0},_fxOpen:{state:!0},_menu:{state:!0},_dropMenu:{state:!0},_ai:{state:!0},_imp:{state:!0},_new:{state:!0},_modal:{state:!0},_addTab:{state:!0},_areaQuery:{state:!0},_picked:{state:!0},_open:{state:!0}},da.DRAFTS="layer-card-drafts",da.STYLE_KEYS=["opacity","background","background_gradient","background_image","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","transition","animation"],da.SECTIONS={position:"Position and size",transform:"Transform",motion:"Motion",effects:"Effects",visibility:"Visibility conditions",overrides:"States (conditional)"},da.styles=s`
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
    .aim-note {
      margin-top: 4px;
    }
    .an-note {
      padding: 6px 8px;
      border-radius: 6px;
      background: rgba(127, 127, 127, 0.12);
      margin: 4px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .an-note.warn {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
    }
    .row.wrap {
      flex-wrap: wrap;
    }
    .an-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 6px;
    }
    .an-part {
      border: 1px solid rgba(127, 127, 127, 0.25);
      border-radius: 6px;
      padding: 4px 6px;
    }
    .an-part:hover {
      border-color: #ff4081;
    }
    .an-part.hidden .an-label {
      opacity: 0.5;
      text-decoration: line-through;
    }
    .an-head {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .an-label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .an-kind {
      width: 18px;
      text-align: center;
      opacity: 0.7;
    }
    .an-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 8px;
      margin-top: 4px;
    }
    .an-hl {
      position: fixed;
      pointer-events: none;
      outline: 2px solid #ff4081;
      background: rgba(255, 64, 129, 0.15);
      z-index: 10;
      border-radius: 3px;
    }
    .draft-offer {
      margin: 6px;
      padding: 8px 10px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
      border: 1px solid var(--warning-color, #ffa600);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .hist-list {
      display: flex;
      flex-direction: column;
      max-height: 60vh;
      overflow: auto;
      margin-top: 8px;
    }
    .hist-row {
      text-align: left;
      background: none;
      border: 0;
      border-left: 3px solid transparent;
      padding: 5px 8px;
      cursor: pointer;
      color: inherit;
      font: inherit;
    }
    .hist-row:hover {
      background: rgba(127, 127, 127, 0.15);
    }
    .hist-row.now {
      border-left-color: var(--primary-color, #03a9f4);
      font-weight: 600;
    }
    .hist-row.ahead {
      opacity: 0.45;
    }
    .icon.warn {
      color: var(--warning-color, #ffa600);
    }
    .ent-id.missing,
    .warn-text {
      color: var(--warning-color, #ffa600);
    }
    .layer-find {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 4px 6px;
    }
    .layer-find input {
      width: 100%;
      box-sizing: border-box;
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
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",da);const ha=["nw","n","ne","e","se","s","sw","w"];class pa extends ct{constructor(){super(...arguments),this.layers=[],this.rects=[],this.W=0,this.H=0,this.scale=1,this.selected=-1,this.multi=[],this.grid=0,this.rulers=!1,this.mode="move",this._removing=-1,this._guides={x:[],y:[]},this._marks=[],this._press=0,this._move=t=>{if(this._op&&t.pointerId===this._op.id)return void this._op.move(t);const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=this.scale||1;if(!e.moved){if(Math.hypot(t.clientX-e.startX,t.clientY-e.startY)<("touch"===t.pointerType?8:1))return;e.moved=!0,clearTimeout(this._press)}const n=(t.clientX-e.startX)*(e.factor??1)/i,o=(t.clientY-e.startY)*(e.factor??1)/i,s=e.rect,a=e.layer,{W:r,H:l}=this,c={},d=12;if("move"===e.mode){let d=s.left+n,h=s.top+o;const p=t.ctrlKey||t.metaKey;if(this.grid>0&&!p){const t=this.grid;d=Math.round(d/t)*t,h=Math.round(h/t)*t,this._guides={x:[],y:[]}}else if(p)this._guides={x:[],y:[]};else{const t=[0,r/2,r],n=[0,l/2,l],o=new Set([e.index,...e.others.map(t=>t.index)]);this.rects.forEach((e,i)=>{!o.has(i)&&e.width&&(t.push(e.left,e.left+e.width/2,e.left+e.width),n.push(e.top,e.top+e.height/2,e.top+e.height))});const a=function(t,e,i,n){const o=(t,e)=>{let i,o=0,s=n+1;for(const n of t)for(const t of e){const e=Math.abs(t-n);e<s&&(s=e,o=t-n,i=t)}return s<=n?{delta:o,guide:i}:{delta:0,guide:void 0}},s=o([t.left,t.left+t.width/2,t.left+t.width],e),a=o([t.top,t.top+t.height/2,t.top+t.height],i);return{left:t.left+s.delta,top:t.top+a.delta,guidesX:void 0===s.guide?[]:[s.guide],guidesY:void 0===a.guide?[]:[a.guide]}}({left:d,top:h,width:s.width,height:s.height},t,n,6/i),c=this.rects.filter((t,e)=>!o.has(e)&&t.width&&!this.layers[e]?.folder&&!this.layers[e]?.hidden),p=function(t,e,i,n=!1,o=!1){const s=e.filter(t=>t.width>0&&t.height>0),a=(e,n)=>{const o=t=>e?t.left:t.top,a=t=>e?t.width:t.height,r=t=>e?t.top:t.left,l=t=>e?t.height:t.width,c=a(t),d=r(t),h=d+l(t),p=s.filter(t=>r(t)<h&&r(t)+l(t)>d),u=[...p].sort((t,e)=>o(t)-o(e)),g=[];for(let t=1;t<u.length;t++){const e=o(u[t])-(o(u[t-1])+a(u[t-1]));e>.5&&g.push(e)}let m,f=n,b=i+1;const y=(t=>p.filter(e=>o(e)+a(e)<=t+.5).sort((t,e)=>o(e)+a(e)-(o(t)+a(t)))[0])(n),v=(t=>p.filter(e=>o(e)>=t+c-.5).sort((t,e)=>o(t)-o(e))[0])(n),_=(t,e)=>{const i=Math.abs(t-n);i<b&&(b=i,f=t,m=e)};if(y&&v){const t=(o(v)-(o(y)+a(y))-c)/2;t>0&&_(o(y)+a(y)+t,t)}for(const t of g)y&&_(o(y)+a(y)+t,t),v&&_(o(v)-t-c,t);return b<=i?{pos:f,equal:m}:{pos:n,equal:void 0}},r=n?{pos:t.left,equal:void 0}:a(!0,t.left),l=o?{pos:t.top,equal:void 0}:a(!1,t.top),c={...t,left:r.pos,top:l.pos},d=[],h=t=>{const e=t?c.top:c.left,i=e+(t?c.height:c.width),n=s.filter(n=>(t?n.top:n.left)<i&&(t?n.top+n.height:n.left+n.width)>e),o=t?c.left:c.top,a=o+(t?c.width:c.height),r=n.filter(e=>(t?e.left+e.width:e.top+e.height)<=o+.5).sort((e,i)=>t?i.left+i.width-e.left-e.width:i.top+i.height-e.top-e.height)[0],l=n.filter(e=>(t?e.left:e.top)>=a-.5).sort((e,i)=>t?e.left-i.left:e.top-i.top)[0],h=n=>(Math.max(e,t?n.top:n.left)+Math.min(i,t?n.top+n.height:n.left+n.width))/2;if(r){const e=t?r.left+r.width:r.top+r.height,i=h(r);o-e>=1&&d.push(t?{x1:e,y1:i,x2:o,y2:i,text:`${Math.round(o-e)}`}:{x1:i,y1:e,x2:i,y2:o,text:`${Math.round(o-e)}`})}if(l){const e=t?l.left:l.top,i=h(l);e-a>=1&&d.push(t?{x1:a,y1:i,x2:e,y2:i,text:`${Math.round(e-a)}`}:{x1:i,y1:a,x2:i,y2:e,text:`${Math.round(e-a)}`})}};return h(!0),h(!1),{left:r.pos,top:l.pos,marks:d,equalX:r.equal,equalY:l.equal}}({left:a.left,top:a.top,width:s.width,height:s.height},c,6/i,!!a.guidesX.length,!!a.guidesY.length);d=p.left,h=p.top,this._guides={x:a.guidesX,y:a.guidesY},this._marks=p.marks.map(t=>({...t,eq:void 0!==(t.x1===t.x2?p.equalY:p.equalX)&&Math.abs(Number(t.text)-Number(t.x1===t.x2?p.equalY:p.equalX))<1}))}(p||this.grid>0)&&(this._marks=[]),a.folder||(c.x=Oe(d,r,a.x),c.y=Oe(h,l,a.y)),this._readout={left:d,top:h+s.height,text:`x ${Math.round(d)}  y ${Math.round(h)} px`};const u=d-s.left,g=h-s.top,m=e.others.map(t=>({index:t.index,patch:this._strip(t.index,{x:Oe(t.rect.left+u,r,t.layer.x),y:Oe(t.rect.top+g,l,t.layer.y)})}));return void this._emit("lc-patch",{index:e.index,patch:c,commit:!1,more:m})}if("rotate"===e.mode){const[i,n]=this._anchorOnScreen(e.index,s);let o=(Number(a.rotation)||0)+je(i,n,t.clientX,t.clientY)-(e.angle0??0);o=((o+180)%360+360)%360-180,t.shiftKey&&(o=15*Math.round(o/15)),c.rotation=Math.round(o),this._readout={left:s.left,top:s.top+s.height,text:`${Math.round(Number(c.rotation))}°`}}else{let{left:i,top:h,width:p,height:u}=s;const g=Number(a.rotation??0)*Math.PI/180,m=Math.cos(g),f=Math.sin(g),b=g?n*m+o*f:n,y=g?-n*f+o*m:o;if(e.mode.includes("e")&&(p=Math.max(d,s.width+b)),e.mode.includes("s")&&(u=Math.max(d,s.height+y)),e.mode.includes("w")&&(p=Math.max(d,s.width-b),i=s.left+s.width-p),e.mode.includes("n")&&(u=Math.max(d,s.height-y),h=s.top+s.height-u),t.altKey&&(e.mode.includes("e")&&(p=Math.max(d,s.width+2*b)),e.mode.includes("w")&&(p=Math.max(d,s.width-2*b)),e.mode.includes("s")&&(u=Math.max(d,s.height+2*y)),e.mode.includes("n")&&(u=Math.max(d,s.height-2*y))),this.grid>0&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey&&!g){const t=this.grid,n=e=>Math.round(e/t)*t;if(e.mode.includes("e")&&(p=Math.max(d,n(i+p)-i)),e.mode.includes("s")&&(u=Math.max(d,n(h+u)-h)),e.mode.includes("w")){const t=s.left+s.width;i=n(i),p=Math.max(d,t-i)}if(e.mode.includes("n")){const t=s.top+s.height;h=n(h),u=Math.max(d,t-h)}}if(t.shiftKey&&2===e.mode.length&&s.height>0){const t=s.width/s.height;p/u>t?p=u*t:u=p/t,e.mode.includes("w")&&(i=s.left+s.width-p),e.mode.includes("n")&&(h=s.top+s.height-u)}if(t.altKey&&(i=s.left+(s.width-p)/2,h=s.top+(s.height-u)/2),g){const n=this._origin(a),o=n.x/100,r=n.y/100,l=t.altKey?.5:e.mode.includes("w")?1:e.mode.includes("e")?0:.5,c=t.altKey?.5:e.mode.includes("n")?1:e.mode.includes("s")?0:.5,d=(t,e)=>[t*m-e*f,t*f+e*m],[g,b]=d((l-o)*s.width,(c-r)*s.height),[y,v]=d((l-o)*p,(c-r)*u);i=s.left+o*s.width+g-o*p-y,h=s.top+r*s.height+b-r*u-v}if(this._readout={left:i,top:h+u,text:`${Math.round(p)} × ${Math.round(u)} px`},a.folder){const t=p/(s.width||1),n=u/(s.height||1),o=Math.sqrt(t*n),a=e.others.map(e=>{const a={x:Oe(i+(e.rect.left-s.left)*t,r,e.layer.x),y:Oe(h+(e.rect.top-s.top)*n,l,e.layer.y),width:Oe(e.rect.width*t,r,e.layer.width??"100%")};"auto"!==ze(e.layer.height,"auto")&&(a.height=Oe(e.rect.height*n,l,e.layer.height));const c=e.layer.text;return c&&Number(c.size)>0&&(a.text={...c,size:Math.max(1,Math.round(Number(c.size)*o*10)/10)}),{index:e.index,patch:this._strip(e.index,a)}});return void this._emit("lc-patch",{index:e.index,patch:{},commit:!1,more:a})}if(i!==s.left&&(c.x=Oe(i,r,a.x)),h!==s.top&&(c.y=Oe(h,l,a.y)),p!==s.width&&(c.width=Oe(p,r,a.width??"100%")),u!==s.height){const t=ze(a.height,"auto");c.height=Oe(u,l,a.height,"auto"===t?"px":t)}}this._emit("lc-patch",{index:e.index,patch:c,commit:!1})},this._up=t=>{if(this._op&&t.pointerId===this._op.id){const t=this._op;return this._op=void 0,this._readout=void 0,void t.end()}const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;if(clearTimeout(this._press),this._drag=void 0,this._guides={x:[],y:[]},this._marks=[],this._readout=void 0,e.alt&&!e.moved){const i=this._under(t.clientX,t.clientY);if(i.length>1){const t=i.indexOf(e.prev??-1);this._setMulti([]),this._select(i[t<0?0:(t+1)%i.length])}return}if(e.layer.folder&&!e.moved&&"move"===e.mode){const i=new Set(An(this.layers,e.index)),n=this._under(t.clientX,t.clientY).find(t=>t!==e.index&&i.has(t)&&!this.layers[t]?.folder&&!this._locked(t)),o=void 0===n?void 0:this._pickTarget(n);if(void 0!==o&&o!==e.index)return this._setMulti([]),void this._select(o)}const i=e.alt&&e.moved&&"move"===e.mode?{select:e.layer.folder?[e.index]:[e.index,...e.others.map(t=>t.index)],back:[...e.layer.folder?[]:[{index:e.index,layer:e.layer}],...e.others.map(t=>({index:t.index,layer:t.layer}))].map(t=>({index:t.index,patch:this._strip(t.index,{x:t.layer.x,y:t.layer.y})}))}:void 0;this._emit("lc-patch",{index:e.index,patch:{},commit:!0,more:e.others.map(t=>({index:t.index,patch:{}})),dup:i})},this._key=t=>{const e=this.selected,i=this.layers[e];if(!i||this._locked(e))return;const n=t.shiftKey?10:1,o=(t,e)=>{if("px"===ze(t))return`${Math.round(parseFloat(String(t))+e)}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,n=Number((i+e).toFixed(1));return"string"==typeof t?`${n}%`:n},s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!s)return;t.preventDefault(),t.stopPropagation();const a=t=>s[0]?{x:o(t.x,s[0]*n)}:{y:o(t.y,s[1]*n)},r=i.folder?this._folderMembers(e).map(t=>t.index):this.multi.filter(t=>t!==e&&this.layers[t]&&!this._locked(t)),l=r.map(t=>({index:t,patch:this._strip(t,a(this.layers[t]))}));this._emit("lc-patch",{index:e,patch:i.folder?{}:a(i),commit:!0,more:l})}}_emit(t,e){if("lc-patch"===t){const t=e,i=this.layers[t.index]?._bound;if(i?.length){const n={...t.patch};for(const t of i)delete n[t];e={...t,patch:n}}}this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_select(t){t!==this.selected&&(this.selected=t,this._emit("lc-select",t))}_locked(t){let e=this.layers[t];for(let t=0;e&&t<50;t++){if(e.locked)return!0;if(void 0===e.parent)return!1;e=this.layers.find(t=>t.id===e.parent)}return!1}_pickTarget(t){let e=t,i=this.layers[t];for(let t=0;void 0!==i?.parent&&t<50;t++){const t=this.layers.findIndex(t=>t.id===i.parent);if(t<0)break;const n=this.layers[t];(!!n.folder?.collapsed||!!n.share?.collapsed)&&n.folder&&!this._locked(t)&&(e=t),i=n}return e}_origin(t){return Fi(t?.origin)}_folderMembers(t){return An(this.layers,t).filter(t=>this.layers[t]&&!this.layers[t].folder&&!this._locked(t)&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}}))}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];JSON.stringify(e)!==JSON.stringify(this.multi)&&(this.multi=e,this._emit("lc-multi",e))}_under(t,e){const i=this.renderRoot,n=i.elementsFromPoint?.(t,e)??[],o=[];for(const t of n){const e=t.classList?.contains("box")?Number(t.dataset.i):NaN;Number.isInteger(e)&&!o.includes(e)&&o.push(e)}return o.sort((t,e)=>e-t)}_start(t,e,i){if(t.stopPropagation(),t.preventDefault(),"anchor"===this.mode)return void(e!==this.selected||this._locked(e)?(this._setMulti([]),this._select(e)):this._anchorDrag(t,e,!0));const n="move"===i&&t.altKey&&!t.shiftKey&&!t.ctrlKey&&!t.metaKey;"move"!==i||n||this.layers[e]?.folder||(e=this._pickTarget(e));const o=this.selected;if(n&&this.multi.length<2){this._under(t.clientX,t.clientY).includes(this.selected)&&(e=this.selected)}if("move"===i&&(t.shiftKey||t.ctrlKey||t.metaKey)){const t=this.multi.length?this.multi:this.selected>=0?[this.selected]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];return this._setMulti(i),void this._select(i.includes(e)?e:i[i.length-1]??-1)}if("move"===i&&!this.multi.includes(e)){const i=this.layers[e]?.group;this._setMulti(i&&!t.altKey?this.layers.flatMap((t,e)=>t.group===i?[e]:[]):[])}this._select(e),this.renderRoot.querySelector(".overlay")?.focus();const s=this.layers[e];if(!s||this._locked(e))return;this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId);const a=s.folder&&"rotate"!==i?this._folderMembers(e):"move"===i?this.multi.filter(t=>t!==e&&this.layers[t]&&!this._locked(t)&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}})):[];if(this._drag={index:e,mode:i,startX:t.clientX,startY:t.clientY,rect:{...this.rects[e]},layer:{...s},pointerId:t.pointerId,others:a,alt:n,prev:o},"rotate"===i){const[i,n]=this._anchorOnScreen(e);this._drag.angle0=je(i,n,t.clientX,t.clientY)}if(clearTimeout(this._press),"touch"===t.pointerType&&"move"===i){const i=t.clientX,n=t.clientY,o=t.pointerId;this._press=window.setTimeout(()=>{const t=this._drag;if(!t||t.index!==e||t.moved)return;this.cancelDrag();const s=t=>{t.stopPropagation(),t.preventDefault()};window.addEventListener("click",s,{capture:!0,once:!0});const a=t=>{t.pointerId===o&&(window.removeEventListener("pointerup",a,!0),window.removeEventListener("pointercancel",a,!0),setTimeout(()=>window.removeEventListener("click",s,{capture:!0}),250))};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),this._emit("lc-context",{index:e,x:i,y:n,under:this._under(i,n)})},550)}}_anchorOnScreen(t,e=this.rects[t]){const i=this.scale||1,n=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),o=this._origin(this.layers[t]);return[n.left+(e.left+e.width*o.x/100)*i,n.top+(e.top+e.height*o.y/100)*i]}_anchorPatch(t,e,i,n=this.rects[t],o){const s=this.layers[t],a={origin:Di(e,i)};if(!s||s.folder||!n?.width)return a;const{dx:r,dy:l}=De(n,Number(s.rotation)||0,o??this._origin(s),{x:e,y:i});return(r||l)&&(a.x=Oe(n.left+r,this.W,s.x),a.y=Oe(n.top+l,this.H,s.y)),a}_anchorDrag(t,e,i=!1){const n=this.layers[e],o={...this.rects[e]},s=this._origin(n),a=(Number(n?.rotation)||0)*Math.PI/180,r=Math.cos(a),l=Math.sin(a),c=this.scale||1,d=this.renderRoot.querySelector(".overlay"),h=d.getBoundingClientRect();t.stopPropagation(),t.preventDefault(),d.setPointerCapture(t.pointerId);let p={};const u=t=>{const i=o.left+o.width*s.x/100,n=o.top+o.height*s.y/100,a=(t.clientX-h.left)/c-i,d=(t.clientY-h.top)/c-n,p=o.width*s.x/100+a*r+d*l,u=o.height*s.y/100-a*l+d*r;let g=p/(o.width||1)*100,m=u/(o.height||1)*100;if(!t.ctrlKey&&!t.metaKey){const t=(t,e)=>[0,50,100].find(i=>Math.abs((t-i)/100*e)<8/c);g=t(g,o.width)??g,m=t(m,o.height)??m}return g=Math.round(10*g)/10,m=Math.round(10*m)/10,this._readout={left:o.left,top:o.top+o.height,text:`Anchor ${g}% × ${m}%`},this._anchorPatch(e,g,m,o,s)};i&&(p=u(t),this._emit("lc-patch",{index:e,patch:p,commit:!1})),this._op={id:t.pointerId,move:t=>{p=u(t),this._emit("lc-patch",{index:e,patch:p,commit:!1})},end:()=>{this._emit("lc-patch",{index:e,patch:{},commit:!0})}}}cancelDrag(){clearTimeout(this._press);const t=this._drag;if(!t)return;this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0;const e=t=>({x:t.x,y:t.y,width:t.width,height:t.height,rotation:t.rotation,...t.text?{text:t.text}:{}});t.moved&&(this._emit("lc-patch",{index:t.index,patch:e(t.layer),commit:!1}),t.others.forEach(t=>this._emit("lc-patch",{index:t.index,patch:e(t.layer),commit:!1})))}_strip(t,e){const i=this.layers[t]?._bound;if(!i?.length)return e;const n={...e};for(const t of i)delete n[t];return n}remoteDrag(t,e=.5){const i=this.selected,n=this.layers[i],o=this.rects[i];if(!n||this._locked(i)||!o?.width)return!1;this.renderRoot.querySelector(".overlay")?.setPointerCapture(t.pointerId);const s=n.folder?this._folderMembers(i):this.multi.filter(t=>t!==i&&this.layers[t]&&!this._locked(t)&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}}));return this._drag={index:i,mode:"move",startX:t.clientX,startY:t.clientY,rect:{...o},layer:{...n},pointerId:t.pointerId,others:s,factor:e},!0}get dragging(){return!!this._drag?.moved}nudge(t,e=!1){this._key({key:t,shiftKey:e,preventDefault(){},stopPropagation(){}})}_local(t,e){const i=this.scale||1,n=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),o=-1===e?{left:0,top:0,width:this.W,height:this.H}:this.rects[e],s=Number(this.layers[e]?.rotation??0)*Math.PI/180,a=Math.cos(s),r=Math.sin(s),l=-1===e?{x:50,y:50}:this._origin(this.layers[e]),c=o.left+o.width*l.x/100,d=o.top+o.height*l.y/100,h=o.width*(.5-l.x/100),p=o.height*(.5-l.y/100),u=(t.clientX-n.left)/i-(c+h*a-p*r),g=(t.clientY-n.top)/i-(d+h*r+p*a);return[u*a+g*r,-u*r+g*a]}_beginOp(t,e,i,n){t.stopPropagation(),t.preventDefault();this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId),this._op={id:t.pointerId,move:t=>{const n=i(this._local(t,e),t);n&&this._emit("lc-patch",{index:e,patch:n,commit:!1})},end:()=>{const t=n?.()??{};this._emit("lc-patch",{index:e,patch:t,commit:!0})}}}_skewTan(t){const e=t=>Math.tan((Number(t)||0)*Math.PI/180);return[e(t.skew_x),e(t.skew_y)]}_renderTransform(t,e,i){const n=i.width,o=i.height,s=(e.warp??[]).map(t=>Number(t)||0),[a,r]=this._skewTan(e),l=(t,e)=>[t+a*e+n/2,r*t+e+o/2],c=[[-n/2,-o/2],[n/2,-o/2],[n/2,o/2],[-n/2,o/2]].map(([t,e],i)=>l(t+(s[2*i]??0)/100*n,e+(s[2*i+1]??0)/100*o)),d=[["n",0,-o/2],["e",n/2,0],["s",0,o/2],["w",-n/2,0]],h=(e,l)=>{const c=this._local(e,t),d=[...Array(8)].map((t,e)=>s[e]??0),h=1-a*r||1;this._beginOp(e,t,([t,e])=>{const s=t-c[0],p=e-c[1],u=(s-a*p)/h,g=(p-r*s)/h,m=[...d];return m[2*l]=Math.round(10*(d[2*l]+u/n*100))/10,m[2*l+1]=Math.round(10*(d[2*l+1]+g/o*100))/10,this._readout={left:i.left,top:i.top+i.height,text:"Perspective: drag corners · Enter to finish"},{warp:m}})},p=(s,l)=>{const c=this._local(s,t);this._beginOp(s,t,([t,s],d)=>{const h=t-c[0],p=s-c[1],u=t=>{let e=180*Math.atan(t)/Math.PI;return d.shiftKey&&(e=15*Math.round(e/15)),Math.max(-70,Math.min(70,Math.round(10*e)/10))};let g;return g="n"===l?{skew_x:u(a-h/(o/2))}:"s"===l?{skew_x:u(a+h/(o/2))}:"e"===l?{skew_y:u(r+p/(n/2))}:{skew_y:u(r-p/(n/2))},this._readout={left:i.left,top:i.top+i.height,text:`Slant ${g.skew_x??e.skew_x??0}° × ${g.skew_y??e.skew_y??0}°`},g})};return H`<svg class="tx-outline" width=${n} height=${o}><polygon points=${c.map(t=>t.join(",")).join(" ")}></polygon></svg>
      ${c.map(([t,e],i)=>H`<span class="txh corner" style="left:${t}px;top:${e}px" title="Drag for perspective" @pointerdown=${t=>h(t,i)}></span>`)}
      ${d.map(([t,e,i])=>{const[n,o]=l(e,i);return H`<span class="txh slant ${t}" style="left:${n}px;top:${o}px" title="Drag to slant" @pointerdown=${e=>p(e,t)}></span>`})}`}_renderCrop(t,e,i){const n={top:0,right:0,bottom:0,left:0,...e.crop??{}},o=i.width,s=i.height,a=(e,a)=>{const r=this._local(e,t),l={...n};this._beginOp(e,t,([t,e])=>{const n=(t-r[0])/o*100,c=(e-r[1])/s*100,d={...l},h=(t,e)=>Math.round(10*Math.max(0,Math.min(e,t)))/10;return"top"===a&&(d.top=h(l.top+c,99-l.bottom)),"bottom"===a&&(d.bottom=h(l.bottom-c,99-l.top)),"left"===a&&(d.left=h(l.left+n,99-l.right)),"right"===a&&(d.right=h(l.right-n,99-l.left)),this._readout={left:i.left,top:i.top+i.height,text:`Crop ${d.top}% ${d.right}% ${d.bottom}% ${d.left}%`},{crop:d}})},r=n.left/100*o,l=n.top/100*s,c=o-n.right/100*o,d=s-n.bottom/100*s;return H`<div class="dim" style="left:0;top:0;width:${o}px;height:${l}px"></div>
      <div class="dim" style="left:0;top:${d}px;width:${o}px;height:${s-d}px"></div>
      <div class="dim" style="left:0;top:${l}px;width:${r}px;height:${d-l}px"></div>
      <div class="dim" style="left:${c}px;top:${l}px;width:${o-c}px;height:${d-l}px"></div>
      <div class="crop-frame" style="left:${r}px;top:${l}px;width:${c-r}px;height:${d-l}px"></div>
      <span class="croph h" style="left:${(r+c)/2}px;top:${l}px" @pointerdown=${t=>a(t,"top")}></span>
      <span class="croph h" style="left:${(r+c)/2}px;top:${d}px" @pointerdown=${t=>a(t,"bottom")}></span>
      <span class="croph v" style="left:${r}px;top:${(l+d)/2}px" @pointerdown=${t=>a(t,"left")}></span>
      <span class="croph v" style="left:${c}px;top:${(l+d)/2}px" @pointerdown=${t=>a(t,"right")}></span>`}_renderMask(t,e,i){const n=e.mask;if(!n?.type)return J;const o=i.width,s=i.height,a=(t,e)=>null!=t&&""!==t&&Number.isFinite(Number(t))?Number(t):e,r=t=>({mask:{...n,...t}}),l=t=>Math.round(10*t)/10,c=([t,e])=>[t+o/2,e+s/2],d=[n.x,n.y,n.width,n.height,n.feather,n.density].every(t=>void 0===t),h=Math.min(o,s)||1,p="circle"===n.type&&d?.5*Math.sqrt((o*o+s*s)/2):a(n.width,100)/100*(h/2),u="circle"===n.type&&d?{width:l(p/(h/2)*100)}:{},g=a(n.x,50)/100*o,m=a(n.y,50)/100*s,f=e=>this._beginOp(e,t,(t,e)=>{const[n,a]=c(t);let d=n/(o||1)*100,h=a/(s||1)*100;if(!e.ctrlKey&&!e.metaKey){const t=this.scale||1,e=(e,i)=>[0,50,100].find(n=>Math.abs((e-n)/100*i)<8/t);d=e(d,o)??d,h=e(h,s)??h}return this._readout={left:i.left,top:i.top+i.height,text:`Mask centre ${l(d)}% × ${l(h)}%`},r({...u,x:l(d),y:l(h)})}),b=(t,e=g,i=m)=>H`<span class="mcentre ${t?"":"fixed"}" style="left:${e}px;top:${i}px" title=${t?"Mask centre: drag to move it (snaps to the middle and edges; Ctrl: no snap)":"Middle of the fade"}
        @pointerdown=${t?f:void 0}></span>`;if("image"===n.type)return b(!0);if("linear"===n.type){const e=a(n.angle,180)*Math.PI/180,c=Math.abs(o*Math.sin(e))+Math.abs(s*Math.cos(e)),d=Math.sin(e),h=-Math.cos(e),p=t=>[o/2+(t/100-.5)*c*d,s/2+(t/100-.5)*c*h],u=([t,e])=>l(Math.max(0,Math.min(100,100*((t*d+e*h)/(c||1)+.5)))),g=(e,n)=>this._beginOp(e,t,t=>{const e=u(t);return this._readout={left:i.left,top:i.top+i.height,text:`Fade ${"start"===n?"starts":"ends"} at ${e}%`},r({[n]:e})}),m=e=>this._beginOp(e,t,([t,e],n)=>{let o=(180*Math.atan2(t,-e)/Math.PI+360)%360;return o=n.shiftKey?15*Math.round(o/15):Math.round(o),this._readout={left:i.left,top:i.top+i.height,text:`Fade direction ${o}°`},r({angle:o})}),[f,y]=p(0),[v,_]=p(100),[x,w]=p(a(n.start,50)),[$,k]=p(a(n.end,100)),S=18/(this.scale||1);return H`<svg class="grad-line mask-line" width=${o} height=${s}>
          <line x1=${f} y1=${y} x2=${v} y2=${_} class="shadow"></line>
          <line x1=${f} y1=${y} x2=${v} y2=${_}></line>
        </svg>
        ${b(!1,o/2,s/2)}
        <span class="mstop" title="Where the fade starts: drag along the line" style="left:${x}px;top:${w}px" @pointerdown=${t=>g(t,"start")}></span>
        <span class="mstop end" title="Where the fade ends: drag along the line" style="left:${$}px;top:${k}px" @pointerdown=${t=>g(t,"end")}></span>
        <span class="gend" title="Drag to turn the fade (Shift: 15° steps)" style="left:${v+d*S}px;top:${_+h*S}px" @pointerdown=${m}></span>`}const y="circle"===n.type?p:a(n.width,100)/100*(o/2),v="circle"===n.type?p:a(n.height,a(n.width,100))/100*(s/2),_=(e,d)=>this._beginOp(e,t,t=>{const[e,p]=c(t);if("r"===d){const t=Math.hypot(e-g,p-m),n=l(t/(h/2)*100);return this._readout={left:i.left,top:i.top+i.height,text:`Mask size ${n}%`},r({...u,width:n})}const f=l("x"===d?Math.abs(e-g)/(o/2||1)*100:Math.abs(p-m)/(s/2||1)*100);this._readout={left:i.left,top:i.top+i.height,text:`Mask ${"x"===d?"width":"height"} ${f}%`};const b="x"===d&&void 0===n.height?{width:f,height:a(n.width,100)}:{};return r("x"===d?{...b,width:f}:{height:f})}),x="radial"===n.type?[a(n.start,50),a(n.end,100)]:[100];return H`<svg class="grad-line mask-line" width=${o} height=${s}>
        ${x.map(t=>H`<ellipse cx=${g} cy=${m} rx=${y*t/100} ry=${v*t/100} class="shadow"></ellipse>
          <ellipse cx=${g} cy=${m} rx=${y*t/100} ry=${v*t/100}></ellipse>`)}
      </svg>
      ${b(!0)}
      ${"circle"===n.type?H`<span class="msize" title="Drag to resize the circle" style="left:${g+y}px;top:${m}px" @pointerdown=${t=>_(t,"r")}></span>`:H`<span class="msize" title="Drag to change the width" style="left:${g+y}px;top:${m}px" @pointerdown=${t=>_(t,"x")}></span>
            <span class="msize" title="Drag to change the height" style="left:${g}px;top:${m+v}px" @pointerdown=${t=>_(t,"y")}></span>`}`}_gradTarget(t){const e=this.gradEdit.key;if("card"===e)return{g:this.cardGradient,send:t=>({background_gradient:t})};if(!t)return{send:()=>({})};if("shape"===e)return{g:t.shape?.gradient,send:e=>({shape:{...t.shape,gradient:e}})};if(e.startsWith("fx:")){const i=Number(e.slice(3)),n=pe(t),o=n[i];return o&&"gradient_overlay"===o.type?{g:Ft(o),send:t=>({effects:n.map((e,n)=>n===i?{...e,gradient:t}:e)})}:{send:()=>({})}}return{g:t.background_gradient,send:t=>({background_gradient:t})}}_renderGradient(t,e,i){const{g:n,send:o}=this._gradTarget(e);if(!n||(n.colors??[]).length<1)return J;const s=i.width,a=i.height,r=n.colors.length,l=n.colors.map((t,e)=>"number"==typeof n.stops?.[e]?n.stops[e]:r>1?e/(r-1)*100:0),c=(t,e)=>{const i=t.map((t,e)=>e).sort((t,i)=>e[t]-e[i]);return{colors:i.map(e=>t[e]),stops:i.map(t=>e[t])}};let d,h;const p="conic"===n.type,u="radial"===n.type;let g=0,m=0,f=0,b=0;const y=Math.max(12,.35*Math.min(s,a)),v=Number(n.angle??(p?0:180));if(p)h=t=>{const e=(v+3.6*t-90)*Math.PI/180;return[s/2+y*Math.cos(e),a/2+y*Math.sin(e)]},d=([t,e])=>{const i=(180*Math.atan2(t,-e)/Math.PI-v+720)%360;return{pos:Math.round(i/3.6*10)/10,dist:Math.abs(Math.hypot(t,e)-y)}};else{if(u)f=Math.sqrt(s*s+a*a)/2;else{const t=v*Math.PI/180,e=Math.abs(s*Math.sin(t))+Math.abs(a*Math.cos(t));f=Math.sin(t)*e/2,b=-Math.cos(t)*e/2,g=-f,m=-b}h=t=>[g+(f-g)*t/100+s/2,m+(b-m)*t/100+a/2],d=([t,e])=>{const i=f-g,n=b-m,o=((t-g)*i+(e-m)*n)/(i*i+n*n||1),s=Math.abs((t-g)*n-(e-m)*i)/Math.sqrt(i*i+n*n||1);return{pos:Math.round(10*Math.max(0,Math.min(100,100*o)))/10,dist:s}}}const _=(e,s)=>{this._beginOp(e,t,([t,e],a)=>{const r="end"===s?t:-t,l="end"===s?e:-e;let c=(180*Math.atan2(r,-l)/Math.PI+360)%360;return c=a.shiftKey?15*Math.round(c/15):Math.round(c),this._readout={left:i.left,top:i.top+i.height,text:`Angle ${c}°`},o({...n,angle:c})})},x=(e,s,a,r)=>{let l={colors:a,stops:r};const h=40/(this.scale||1);this._beginOp(e,t,t=>{const{pos:e,dist:a}=d(t),r=[...l.stops];return r[s]=e,l={colors:l.colors,stops:r},this._removing=a>h&&l.colors.length>2?s:-1,this._readout={left:i.left,top:i.top+i.height,text:this._removing>=0?"Let go to remove this colour":`${e}%`},o({...n,colors:l.colors,stops:r})},()=>{let t=l.colors,e=l.stops;return this._removing===s&&(t=t.filter((t,e)=>e!==s),e=e.filter((t,e)=>e!==s)),this._removing=-1,o({...n,...c(t,e)})})},w=e=>{const{pos:i}=d(this._local(e,t));let s=0;l.forEach((t,e)=>{Math.abs(t-i)<Math.abs(l[s]-i)&&(s=e)});const a=[...n.colors,n.colors[s]],r=[...l,i];x(e,a.length-1,a,r),this._emit("lc-patch",{index:t,patch:o({...n,colors:a,stops:r}),commit:!1})},$=n.colors.map((t,e)=>{const[i,o]=h(l[e]);return H`<span class="gstop ${this._removing===e?"removing":""}" title="Drag along the ${p?"ring":"line"}; drag away to remove"
        style="left:${i}px;top:${o}px;background:${t}" @pointerdown=${t=>x(t,e,[...n.colors],[...l])}></span>`}),k=18/(this.scale||1);if(p){const t=(v-90)*Math.PI/180,e=s/2+(y+k)*Math.cos(t),i=a/2+(y+k)*Math.sin(t);return H`<svg class="grad-line" width=${s} height=${a}>
          <circle cx=${s/2} cy=${a/2} r=${y} class="shadow"></circle>
          <circle cx=${s/2} cy=${a/2} r=${y}></circle>
          <line x1=${s/2} y1=${a/2} x2=${e} y2=${i}></line>
          <circle cx=${s/2} cy=${a/2} r=${y} class="hit" @pointerdown=${w}><title>Click to add a colour</title></circle>
        </svg>
        <span class="gend" title="Drag to turn the gradient" style="left:${e}px;top:${i}px" @pointerdown=${t=>_(t,"end")}></span>
        ${$}`}const[S,M]=h(0),[C,E]=h(100),L=Math.hypot(C-S,E-M)||1,A=(C-S)/L,T=(E-M)/L;return H`<svg class="grad-line" width=${s} height=${a}>
        <line x1=${S} y1=${M} x2=${C} y2=${E} class="shadow"></line>
        <line x1=${S} y1=${M} x2=${C} y2=${E}></line>
        <line x1=${S} y1=${M} x2=${C} y2=${E} class="hit" @pointerdown=${w}><title>Click to add a colour</title></line>
      </svg>
      ${u?J:H`<span class="gend" title="Drag to turn the gradient" style="left:${S-A*k}px;top:${M-T*k}px" @pointerdown=${t=>_(t,"start")}></span>
        <span class="gend" title="Drag to turn the gradient" style="left:${C+A*k}px;top:${E+T*k}px" @pointerdown=${t=>_(t,"end")}></span>`}
      ${$}`}_renderRulers(){const t=this.scale||1,e=[10,25,50,100,200,250,500].find(e=>e*t>=45)??1e3,i=[];for(let t=0;t<=this.W;t+=e)i.push(t);const n=[];for(let t=0;t<=this.H;t+=e)n.push(t);const o=this.rects[this.selected];return H`<div class="ruler top">
        ${i.map(t=>H`<span class="tick" style="left:${t}px"><i>${t}</i></span>`)}
        ${o?H`<span class="mark" style="left:${o.left}px;width:${o.width}px"></span>`:J}
      </div>
      <div class="ruler left">
        ${n.map(t=>H`<span class="tick" style="top:${t}px"><i>${t}</i></span>`)}
        ${o?H`<span class="mark" style="top:${o.top}px;height:${o.height}px"></span>`:J}
      </div>`}render(){const t=1/(this.scale||1);return H`<div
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
      ${this.layers.map((t,e)=>{const i=this.rects[e];if(!i||!i.width)return J;const n=e===this.selected;if(t.folder&&(!n||"crop"===this.mode))return J;if(!n&&"transform"===this.mode&&this.layers[this.selected]?.folder)return J;const o=this._locked(e),s=this._origin(t),a=n&&!o&&"anchor"===this.mode&&!t._bound?.includes("rotation"),r=a||n&&!o&&(50!==s.x||50!==s.y)&&"crop"!==this.mode;return H`<div
          class="box ${n?"selected":""} ${this.multi.includes(e)?"multi":""} ${o?"locked":""} ${t.folder?"folder":""} ${a?"anchoring":""}"
          data-i=${e}
          style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${t.folder?1e4:n?9e3:e+1};transform:rotate(${Number(t.rotation??0)}deg);transform-origin:${s.x}% ${s.y}%"
          @dblclick=${t.folder?t=>{const i=this._under(t.clientX,t.clientY).filter(t=>t!==e&&!this.layers[t]?.folder);i.length&&(t.stopPropagation(),this._select(i[0]))}:void 0}
          title=${t.name??t.card?.type??t.shape?.type??(t.text?"Text":t.adjust?"Adjustment":"Layer")}
          @pointerdown=${t=>2!==t.button&&this._start(t,e,"move")}
          @contextmenu=${t=>{t.preventDefault(),t.stopPropagation(),this.multi.includes(e)||(this._setMulti([]),this._select(e)),this._emit("lc-context",{index:e,x:t.clientX,y:t.clientY,under:this._under(t.clientX,t.clientY)})}}
        >
          ${t.share?H`<button class="gear" title="Shared space options" @pointerdown=${t=>t.stopPropagation()}
                @click=${t=>{t.stopPropagation(),this._emit("lc-share",e)}}>⚙</button>`:J}
          ${n&&!o&&"transform"===this.mode?this._renderTransform(e,t,i):J}
          ${n&&!o&&"crop"===this.mode?this._renderCrop(e,t,i):J}
          ${n&&!o&&"move"===this.mode&&this.gradEdit?.index===e?this._renderGradient(e,t,i):J}
          ${n&&!o&&"move"===this.mode&&t.mask?.type&&!this.multi.length?this._renderMask(e,t,i):J}
          ${r?a?H`<span class="anchor" style="left:${s.x}%;top:${s.y}%" title="Anchor point: drag it, or click anywhere in the layer (snaps to corners, edges and middle; Ctrl: no snap); double-click for the middle"
                  @pointerdown=${t=>this._anchorDrag(t,e)}
                  @dblclick=${t=>{t.stopPropagation(),this._emit("lc-patch",{index:e,patch:this._anchorPatch(e,50,50),commit:!0})}}></span>`:H`<span class="anchor passive" style="left:${s.x}%;top:${s.y}%"></span>`:J}
          ${n&&!o&&"move"===this.mode?H`${ha.map(t=>H`<span class="handle ${t}" @pointerdown=${i=>this._start(i,e,t)}></span>`)}${t._bound?.includes("rotation")?J:H`<span class="rotate" @pointerdown=${t=>this._start(t,e,"rotate")}></span>`}`:J}
          ${n?H`<span class="tag">${t.name??t.card?.type??t.shape?.type}</span>`:J}
        </div>`})}
      ${-1===this.gradEdit?.index&&"move"===this.mode&&this.W&&this.H?H`<div class="card-grad" style="width:${this.W}px;height:${this.H}px">${this._renderGradient(-1,void 0,{left:0,top:0,width:this.W,height:this.H})}</div>`:J}
      ${this.grid>0?H`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`:J}
      ${this.rulers?this._renderRulers():J}
      ${this._readout?H`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`:J}
      ${this._guides.x.map(t=>H`<div class="guide v" style="left:${t}px"></div>`)}
      ${this._guides.y.map(t=>H`<div class="guide h" style="top:${t}px"></div>`)}
      ${this._marks.map(t=>{const e=t.x1===t.x2;return H`<div class="gap ${e?"v":"h"} ${t.eq?"eq":""}" style=${e?`left:${t.x1}px;top:${t.y1}px;height:${t.y2-t.y1}px`:`left:${t.x1}px;top:${t.y1}px;width:${t.x2-t.x1}px`}
          ><span>${t.text}</span></div>`})}
    </div>`}}pa.properties={layers:{attribute:!1},rects:{attribute:!1},W:{type:Number},H:{type:Number},scale:{type:Number},selected:{type:Number},multi:{attribute:!1},grid:{type:Number},rulers:{type:Boolean},mode:{},gradEdit:{attribute:!1},cardGradient:{attribute:!1},_removing:{state:!0},_readout:{state:!0},_guides:{state:!0},_marks:{state:!0}},pa.styles=s`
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
    .gap {
      position: absolute;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      --c: #ff4081;
    }
    .gap.eq { --c: #00b0ff; }
    .gap.h { height: 0; border-top: calc(1px * var(--inv, 1)) dashed var(--c); }
    .gap.v { width: 0; border-left: calc(1px * var(--inv, 1)) dashed var(--c); }
    .gap span {
      background: var(--c);
      color: #fff;
      font: 600 10px/1 system-ui, sans-serif;
      padding: 2px 4px;
      border-radius: 3px;
      white-space: nowrap;
      position: absolute;
      transform: scale(var(--inv, 1));
    }
  `,customElements.get("layer-card-overlay")||customElements.define("layer-card-overlay",pa);class ua extends ct{constructor(){super(...arguments),this.url="",this.fit="cover no-repeat",this.position="center",this.under="transparent",this._shown="",this._next="",this._fading=!1,this._loading=""}willUpdate(t){if(!t.has("url")||this.url===this._shown||this.url===this._loading)return;if(!this._shown)return void(this._shown=this.url);const e=this.url;this._loading=e;const i=new Image,n=()=>{this._loading===e&&(this._loading="",this._next=e,this._fading=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>this._fading=!0)),window.setTimeout(()=>{this._next===e&&(this._shown=e,this._next="",this._fading=!1)},1100))};i.onload=n,i.onerror=n,i.src=e}_bg(t){return`background: url("${t.replace(/"/g,"%22")}") ${this.position} / ${this.fit}, ${this.under}`}render(){return H`<div class="pic" style=${this._bg(this._shown)}></div>
      ${this._next?H`<div class="pic next ${this._fading?"in":""}" style=${this._bg(this._next)}></div>`:""}`}}ua.properties={url:{},fit:{},position:{},under:{},_shown:{state:!0},_next:{state:!0},_fading:{state:!0}},ua.styles=s`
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
  `,customElements.get("layer-card-bg")||customElements.define("layer-card-bg",ua);let ga,ma=!1,fa=0;const ba=Element.prototype.getBoundingClientRect,ya=Element.prototype.getClientRects;function va(t,e){const i=t.map(t=>t.style.getPropertyValue("transform")),n=t.map(t=>t.style.getPropertyPriority("transform"));fa++;try{for(const e of t)e.style.setProperty("transform","none","important");return e()}finally{t.forEach((t,e)=>{i[e]?t.style.setProperty("transform",i[e],n[e]):t.style.removeProperty("transform")}),fa--}}function _a(t,e){const i=getComputedStyle(t),n=i.transform;if(!n||"none"===n)return new DOMMatrix;const o=new DOMMatrix(n),s=va(e,()=>ba.call(t)),a=t.offsetWidth?s.width/t.offsetWidth:1,[r,l]=i.transformOrigin.split(" ").map(t=>parseFloat(t)||0),c=s.left+r*a,d=s.top+l*a;return(new DOMMatrix).translate(c,d).scale(a).multiply(o).scale(1/a).translate(-c,-d)}function xa(t,e,i){if(!ga)return;const n=ga.inverse.transformPoint(new DOMPoint(e,i)),o=n.x/(n.w||1),s=n.y/(n.w||1),a=o-e,r=s-i,l=t;for(const[e,i]of[["clientX",o],["clientY",s],["x",o],["y",s],["pageX",l.pageX+a],["pageY",l.pageY+r]])Object.defineProperty(t,e,{value:i,configurable:!0})}function wa(t){if(ga=void 0,t.button>0)return;const e=t.composedPath();if(e.some(t=>t instanceof HTMLElement&&("LAYER-CARD-OVERLAY"===t.tagName||t.classList?.contains("tap"))))return;const i=function(t){const e=[];for(const i of t)i instanceof HTMLElement&&i.classList.contains("tf")&&e.unshift(i);return e}(e);if(!i.length)return;let n=new DOMMatrix;for(const t of i)n=n.multiply(_a(t,i));n.isIdentity||(ga={chain:i,inverse:n.inverse(),pointerId:t.pointerId},xa(t,t.clientX,t.clientY))}function $a(t){ga&&("pointerId"in t&&t.pointerId!==ga.pointerId||xa(t,t.clientX,t.clientY))}function ka(t){if(!ga)return;if("pointerId"in t&&t.pointerId!==ga.pointerId)return;xa(t,t.clientX,t.clientY);const e=ga;setTimeout(()=>{ga===e&&(ga=void 0)},0)}function Sa(t,e){let i=t;for(;i;){if(e.includes(i))return!0;i=i.assignedSlot??i.parentNode??i.host??null}return!1}const Ma=t=>`url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}")`;const Ca=new Map,Ea=new Map;function La(t){const e=new Uint8Array(t);let i="";for(let t=0;t<e.length;t+=32768)i+=String.fromCharCode(...e.subarray(t,t+32768));return btoa(i)}async function Aa(t){const e=await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}:wght@400;700&display=swap`).then(e=>e.ok?e:fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}&display=swap`)),i=await e.text(),n=i.split(/(?=\/\*)/).filter(t=>/\/\*\s*latin\s*\*\//.test(t));let o="";for(const t of n.length?n:[i]){const e=/url\((https:[^)]+)\)/.exec(t);if(!e)continue;const i=await(await fetch(e[1])).arrayBuffer();o+=t.replace(e[1],`data:font/woff2;base64,${La(i)}`)}return o}const Ta=2;class Na{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}class za extends Na{constructor(t){if(super(t),this.it=J,t.type!==Ta)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===J||null==t)return this._t=void 0,this.it=t;if(t===U)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}za.directiveName="unsafeHTML",za.resultType=1;const Pa=(t=>(...e)=>({_$litDirective$:t,values:e}))(za);function Oa(t,e){const i=t.vw/t.pw,n=Math.min(t.vw/t.cw,t.vh/t.ch);return{min:Math.min(n,i*(e?.min_zoom??100)/100),max:Math.max(n,i*(e?.max_zoom??400)/100),fit:n,one:i}}function Ra(t,e,i){const{min:n,max:o}=Oa(e,i),s=Math.min(o,Math.max(n,t.s)),a=e.cw*s,r=e.ch*s;return{s:s,x:a<=e.vw?(e.vw-a)/2:Math.min(0,Math.max(e.vw-a,t.x)),y:r<=e.vh?(e.vh-r)/2:Math.min(0,Math.max(e.vh-r,t.y))}}function ja(t,e){const{fit:i,one:n}=Oa(t,e),o="center"===e?.start?n:i;return Ra({s:o,x:(t.vw-t.cw*o)/2,y:(t.vh-t.ch*o)/2},t,e)}function Ba(t,e,i,n,o,s){const a=t.s*e;return Ra({s:a,x:i-(i-t.x)/t.s*a,y:n-(n-t.y)/t.s*a},o,s)}class Fa{constructor(t){this._on=t,this._last=Date.now(),this._resting=!1,this._cfg={},this._wake=()=>{this._last=Date.now(),this._resting&&this._check()},this._check=()=>this._apply(this.shouldRest())}get resting(){return this._resting}set(t){this._cfg=t??{};if(!(Number(this._cfg.idle)>0||Number(this._cfg.battery)>0))return this.stop();if(void 0===this._timer){for(const t of["pointerdown","keydown","wheel","touchstart"])window.addEventListener(t,this._wake,{passive:!0,capture:!0});this._timer=window.setInterval(this._check,5e3);const t=navigator;t.getBattery?.().then(t=>{this._battery=t,t.addEventListener("levelchange",this._check),t.addEventListener("chargingchange",this._check),this._check()},()=>{})}this._check()}stop(){void 0!==this._timer&&window.clearInterval(this._timer),this._timer=void 0;for(const t of["pointerdown","keydown","wheel","touchstart"])window.removeEventListener(t,this._wake,{capture:!0});this._battery?.removeEventListener("levelchange",this._check),this._battery?.removeEventListener("chargingchange",this._check),this._battery=void 0,this._apply(!1)}shouldRest(t=Date.now()){const e=Number(this._cfg.idle)||0,i=Number(this._cfg.battery)||0;if(e>0&&t-this._last>=6e4*e)return!0;const n=this._battery;return!!(i>0&&n&&!n.charging&&100*n.level<=i)}_apply(t){t!==this._resting&&(this._resting=t,this._on(t))}}function Da(t){return[`font-size:${Number(t.size??24)}px`,`font-weight:${t.weight??400}`,t.font?`font-family:${t.font}`:"",t.color?`color:${t.color}`:"",`text-align:${t.align??"left"}`,"justify"===t.align?`text-align-last:${"justify"===t.align_last?"justify":t.align_last??"left"}`:"","justify-content:"+("center"===t.align?"center":"right"===t.align?"flex-end":"flex-start"),"align-items:"+("middle"===t.valign?"center":"bottom"===t.valign?"flex-end":"flex-start"),t.line_height?`line-height:${t.line_height}`:"",t.letter_spacing?`letter-spacing:${t.letter_spacing}px`:"",t.transform?`text-transform:${t.transform}`:"",t.padding?`padding:${t.padding}px;box-sizing:border-box`:""].filter(Boolean).join(";")}function Ia(t,e=!0){const i=t=>Number(t)||0,n=e?Math.max(1,Math.min(8,Math.round(i(t.columns))||1)):1;return"justify"===t.align||i(t.indent_left)||i(t.indent_right)||i(t.indent_first)||i(t.space_before)||i(t.space_after)||t.hyphenate||n>1?[i(t.indent_left)?`padding-left:${i(t.indent_left)}px`:"",i(t.indent_right)?`padding-right:${i(t.indent_right)}px`:"",i(t.indent_first)?`--lc-ti:${i(t.indent_first)}px`:"",i(t.space_before)?`--lc-sb:${i(t.space_before)}px`:"",i(t.space_after)?`--lc-sa:${i(t.space_after)}px`:"",t.hyphenate?"hyphens:auto;-webkit-hyphens:auto":"",n>1?`column-count:${n};column-gap:${t.column_gap??24}px`:"",n>1&&t.column_rule?"column-rule:1px solid color-mix(in srgb, currentColor 30%, transparent)":""].filter(Boolean).join(";"):""}const qa="1.9.3";function Ha(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t;if(!Array.isArray(e.layers))throw new Error("layer-card needs a `layers` list");return e.layers.forEach((t,e)=>{if(!t||"object"!=typeof t)throw new Error(`Layer ${e+1} is not an object`);if(t.shape){if("object"!=typeof t.shape||!t.shape.type)throw new Error(`Layer ${e+1}: \`shape\` needs a \`type\``)}else if(t.folder||t.share||t.adjust||t.text||t.picture||t.video||t.control);else if(!t.card||"object"!=typeof t.card||!t.card.type)throw new Error(`Layer ${e+1}${t.name?` (${t.name})`:""} needs a \`card\` with a \`type\`, or a \`shape\``);if(t.overrides&&!Array.isArray(t.overrides))throw new Error(`Layer ${e+1}: \`overrides\` must be a list`);if(t.visibility&&!Array.isArray(t.visibility))throw new Error(`Layer ${e+1}: \`visibility\` must be a list`)}),Je(e.aspect_ratio),Ue(e.height),e}let Wa=0;function Ua(t){return!!(Number(t.rotation)||Number(t.skew_x)||Number(t.skew_y)||Array.isArray(t.warp)&&t.warp.some(t=>Number(t)))}function Ja(t){const e=t.target;e.classList.add("broken");const i=e.nextElementSibling;i?.classList.contains("tint")&&i.classList.add("broken")}function Ya(t){const e=t.target;e.classList.remove("broken");const i=e.nextElementSibling;i?.classList.contains("tint")&&i.classList.remove("broken")}function Va(t,e,i){return`url("${t.replace(/"/g,"%22")}") ${e??"center"} / ${i} no-repeat`}class Ga extends ct{constructor(){super(...arguments),this.preview=!1,this.expanded=!1,this._scene=null,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=t=>window.matchMedia(t).matches,this._editing=!1,this._inEditor=!1,this._selected=-1,this._multi=[],this._rects=[],this._scale=1,this._canvasH=0,this._layoutW=0,this._offsetX=0,this._expandBaseW=0,this._offsetY=0,this._zoom=0,this._panX=0,this._panY=0,this._fit=1,this._fxPrefix="lc-fx"+ ++Wa,this._configJson="",this._editorOpen=!1,this._showAll=Te().showAll,this._offscreen=!1,this._onTemplate=()=>{this._config&&this._recompute(!1)},this._onVisibility=()=>this._setOffscreen("hidden"===document.visibilityState||this._outOfView),this._outOfView=!1,this._onVideoBlocked=t=>{t.stopPropagation();const e=!!t.detail?.blocked,i=this.renderRoot;for(const n of t.composedPath())n instanceof HTMLElement&&n.getRootNode()===i&&("LAYER-CARD-VIDEO"===n.tagName||n.classList.contains("layer"))&&n.classList.toggle("lc-raise",e&&!this._editing)},this._lowPower=new Fa(t=>{this.toggleAttribute("low-power",t),t?this._resumeVideos=function(t){const e=[],i=t=>{t.querySelectorAll("*").forEach(t=>{t instanceof HTMLVideoElement&&!t.paused&&(t.pause(),e.push(t));const n=t.shadowRoot;n&&i(n)})};return i(t),()=>e.forEach(t=>t.play().catch(()=>{}))}(this.renderRoot):(this._resumeVideos?.(),this._resumeVideos=void 0)}),this._onBusSelect=t=>{this._editing&&(this._selected=t.detail)},this._onBusMulti=t=>{this._editing&&(this._multi=t.detail??[])},this._onOverlayMulti=t=>{t.stopPropagation();const e=t.detail;this._multi=e,Te().multi=e,Ne("multi",e)},this._onBusState=()=>{this.preview&&this._config?.scenes?.length&&(Te().scene||void 0)!==(this._scene??void 0)&&this._recompute(!0);const t=this._ruleEdit(),e=t?`${t.layer}:${t.rule}`:"";e!==this._ruleKey&&(this._ruleKey=e,this._config&&(this._playStates(),this._recompute(!0)));const i=Te().active>0;if(i!==this._editorOpen&&(this._editorOpen=i,this._config?.layers.some(t=>uo(t))&&this.requestUpdate()),Te().showAll!==this._showAll){this._showAll=Te().showAll;for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this.expanded&&this._recompute(!0)}if(this.expanded){const t=Te();if(0===t.active)return void Fn?.close();if(t.configJson&&t.configJson!==this._configJson)try{this.setConfig(JSON.parse(t.configJson))}catch{}}this._checkEditing(),this._editing&&(this._measureEdit(),this.requestUpdate())},this._layout=()=>{const t=this._config;if(!t)return;const e=this._design(),i=this.clientWidth;let n=0,o=1,s=0,a=0;if(this.expanded){const t=this.clientHeight||this._availHeight(),r=48,l=!!(e&&e.width>0&&e.height>0);n=l?e.width:this._wantedWidth()||this._expandBaseW||Te().canvas.width||i-2*r,this._expandBaseW||(this._expandBaseW=n);const c=l?Mn(e):this._canvasH;let d=Math.min((i-2*r)/n,c>0?(t-2*r)/c:1/0);(!isFinite(d)||d<=0)&&(d=1),this._fit=d,o=this._zoom>0?this._zoom:d,s=(i-n*o)/2+this._panX,a=Math.max(r/2,(t-c*o)/2)+this._panY}else if(e&&e.width>0&&e.height>0){n=e.width;const a=this._moveMode(),r=He({width:Sn(e),height:Mn(e)},i,this._availHeight(),t.fit??"width");if("map"===a&&i>0){const n={w:i,h:Math.round(Mn(e)*r)};n.w===this._vp.w&&n.h===this._vp.h||(this._vp=n);const a=this._mapBox();a&&(this._mapView=this._mapView&&this._mapTouched?Ra(this._mapView,a,t.map):ja(a,t.map)),o=this._mapView?.s??r,s=0}else if("horizontal"===a&&i>0){o=r,s=0;const t={w:i,h:Math.round(e.height*r)};t.w===this._vp.w&&t.h===this._vp.h||(this._vp=t)}else o=He({width:e.width,height:Mn(e)},i,this._availHeight(),t.fit??"width"),s=Math.max(0,(i-e.width*o)/2)}else if(this._inEditor){const t=this._wantedWidth();t&&i&&(n=t,o=Math.min(1,i/t))}if(n!==this._layoutW&&(this._layoutW=n),Math.abs(o-this._scale)>5e-4&&(this._scale=o),Math.abs(s-this._offsetX)>.5&&(this._offsetX=s),Math.abs(a-this._offsetY)>.5&&(this._offsetY=a),this.expanded&&Math.abs(o-this._lastZoomSent)>5e-4&&(this._lastZoomSent=o,this.dispatchEvent(new CustomEvent("lc-zoom",{detail:{scale:o,fit:0===this._zoom}}))),this.expanded){const t=`${o.toFixed(4)}|${Math.round(s)}|${Math.round(a)}|${i}|${this.clientHeight}|${this._canvasH}`;t!==this._lastViewSent&&(this._lastViewSent=t,this.dispatchEvent(new CustomEvent("lc-view")))}const r=this.renderRoot?.querySelector(".canvas");r&&r.clientHeight!==this._canvasH&&(this._canvasH=r.clientHeight)},this._lastZoomSent=0,this._lastViewSent="",this._vp={w:0,h:0},this._roFrame=0,this._mapTouched=!1,this._hPage=0,this._vPage=0,this._onHScroll=t=>{const e=t.currentTarget,i=this._vp.w||e.clientWidth,n=i?Math.round(e.scrollLeft/i):0;n!==this._hPage&&(this._hPage=n),this.renderRoot?.querySelectorAll(".dots span").forEach((t,e)=>t.classList.toggle("on",e===n)),this._applyPins()},this._onOverlayPatch=t=>{t.stopPropagation();let e=t.detail;if(!this._config)return;if(-1===e.index)return this._config={...this._config,...e.patch},this._configJson=JSON.stringify(this._config),Te().configJson=this._configJson,this._recompute(!0),void Ne("patch",e);const i=this._layoutId(),n=this.preview&&Te().scene||void 0,o=this._ruleEdit();if(o&&(o.layer===e.index||e.more?.some(t=>t.index===o.layer))){const t=this._config.layers,i=(e,i)=>e===o.layer?wn(t[e],i,o.rule):i;e={...e,patch:i(e.index,e.patch),more:e.more?.map(t=>({index:t.index,patch:i(t.index,t.patch)}))}}else if(n){const t=this._config.layers;e={...e,patch:vn(t[e.index],e.patch,n),more:e.more?.map(e=>({index:e.index,patch:vn(t[e.index],e.patch,n)}))}}else if(i){const t=this._config.layers;e={...e,patch:fn(t[e.index],e.patch,i),more:e.more?.map(e=>({index:e.index,patch:fn(t[e.index],e.patch,i)}))}}const s=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._config.layers[t.index]);if(s.length){const t=[...this._config.layers];for(const e of s)t[e.index]={...t[e.index],...e.patch};this._config={...this._config,layers:t},this._configJson=JSON.stringify(this._config),Te().configJson=this._configJson,this._recompute(!0)}Ne("patch",e)},this._onOverlayDbl=t=>{const e=this._selected,i=this._config?.layers[e];if(!i?.text||!this.expanded||this._typing===e)return;const n=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]:not(.ghost)`),o=n?.getBoundingClientRect();!o||t.clientX<o.left-4||t.clientX>o.right+4||t.clientY<o.top-4||t.clientY>o.bottom+4||(t.stopPropagation(),this._startTextEdit(e,!1))},this._typing=-1,this._onTextRequest=t=>{const e=t.detail;this.expanded&&requestAnimationFrame(()=>this._startTextEdit(e.index,!!e.selectAll))},this._onTextEnd=()=>{this._typing<0||(this._typing=-1,this.renderRoot?.querySelectorAll(".text.typing").forEach(t=>t.classList.remove("typing")))},this._onOverlaySelect=t=>{t.stopPropagation();const e=t.detail;this._selected=e,Te().selected=e,Ne("select",e)},this._pinFrame=0,this._scrollers=new Set,this._onScroll=()=>{this._pinFrame||(this._pinFrame=requestAnimationFrame(()=>{this._pinFrame=0,this._vertical(),this._applyPins()}))},this._fitRo=new ResizeObserver(t=>{for(const e of t)this._fitOne(e.target)}),this._shownPics=new Map,this._onPicture=()=>{this._recompute(!1),this.requestUpdate()},this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const t=!this.preview&&new URLSearchParams(window.location.search).has("edit");t!==this._editMode&&(this._editMode=t)},this._scaleRo=new ResizeObserver(t=>{for(const e of t){const t=e.target,i=t.querySelector(":scope > .scale-box, :scope > .clip > .scale-box"),n=Number(t.dataset.bw),o=Number(t.dataset.bh);i&&n&&o&&(i.style.transform=`scale(${t.clientWidth/n}, ${t.clientHeight/o})`)}}),this._tweakMissing=[],this._applyTweaks=()=>{this._config?.layers.forEach((t,e)=>{const i=this._slots[e]?.el;i&&(t.analyze?.parts?.length||i.dataset.lcTweaked)&&(i.dataset.lcTweaked="1",this._tweakMissing[e]=io(i,t.analyze).missing)})},this._ruleKey="",this._playTimer=0,this._local=new Map,this._onLocalAction=t=>{t.stopPropagation(),this._editing||this.runLocalAction(t.detail)},this._clipping=-1,this._clipBoxes=new Map,this._sizes=new Map,this._folderBoxes=new Map,this._folderRo=new ResizeObserver(()=>this._measureFolders()),this._warpRo=new ResizeObserver(t=>{let e=!1;for(const i of t){const t=i.target,n=Number(t.dataset.layer),o=t.offsetWidth,s=t.offsetHeight,a=this._sizes.get(n);a&&a.w===o&&a.h===s||(this._sizes.set(n,{w:o,h:s}),e=!0)}e&&this.requestUpdate()})}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(t){const e=Ha(t);this._config=e,this._configJson=JSON.stringify(e),this._deps=this._collectDeps(e),this._checkEditing(),this._syncSlots(),this._watchPower(),this._listenMedia(),this._recompute(!0)}set hass(t){const e=this._hass;this._hass=t,this._inEditor&&!this.expanded&&Fn?.open&&function(t){t&&(Dn&&(Dn.hass=t),In&&(In.hass=t))}(t),this._slots.forEach((e,i)=>{e.el&&!1!==this._views[i]?.visible&&(e.el.hass=t)}),this._depsChanged(e,t)&&this._recompute(!1),this._scheduleTweaks()}get configJson(){return this._configJson}_collectDeps(t){const e=new Set;for(const i of t.layers){if(!Ae(i.visibility,e))return;for(const t of i.overrides??[]){if(!Ae(t.conditions,e))return;for(const i of Object.values(t.set??{}))Ge(i)&&e.add(i.entity)}for(const t of Ye){const n=i[t];Ge(n)&&e.add(n.entity)}ri(i.text?.content,e),ri(i.picture?.url,e),ri(i.background_image?.url,e),ri(i.video?.url,e),ri(i.background_video?.url,e);for(const t of[i.picture?.fade_with,i.video?.entity,i.background_video?.entity,i.control?.entity])t&&e.add(t);for(const t of[...i.video?.play_when??[],...i.background_video?.play_when??[],...i.animation?.when??[]])for(const i of[t.entity,t.entity_id])"string"==typeof i&&e.add(i)}return ri(t.background_image?.url,e),ri(t.background_video?.url,e),t.background_video?.entity&&e.add(t.background_video.entity),[...e]}_depsChanged(t,e){if(!t||!this._deps||t.user!==e.user)return!0;for(const i of this._deps)if(t.states[i]!==e.states[i])return!0;return!1}get hass(){return this._hass}getCardSize(){const t=this._config,e=t?.height;if("string"==typeof e&&e.endsWith("px"))return Math.max(1,Math.ceil(parseFloat(e)/50));const i=t?.design;if(i&&i.width>0&&i.height>0){const t=Math.min(i.width,450);return Math.max(1,Math.min(30,Math.ceil(t*i.height/i.width/50)))}return 6}getGridOptions(){const t=this._config,e=t?.design,i=t?.height,n="string"==typeof i&&i.endsWith("px")?parseFloat(i):0,o=n>0?Math.max(1,Math.round((n+8)/64)):"auto";if(e&&e.width>0&&e.height>0){const t=e.height/e.width;return{columns:t>1.2?6:12,rows:o,min_columns:t>1.2?3:6,min_rows:1}}return{columns:12,rows:o,min_columns:3,min_rows:1}}_childPreview(){return this.preview&&Te().showAll}_camerasPaused(){return this._offscreen||this._editorOpen&&!0===this._config?.layers.some(t=>uo(t)&&!0!==t.live_in_editor)}_setOffscreen(t){t!==this._offscreen&&(this._offscreen=t,this._config?.layers.some(t=>uo(t))&&this.requestUpdate())}_watchPower(){!this.isConnected||this.preview||this._editing?this._lowPower.stop():this._lowPower.set(this._config?.low_power)}connectedCallback(){super.connectedCallback(),queueMicrotask(()=>this._watchPower()),this.addEventListener("lc-video-blocked",this._onVideoBlocked),this.addEventListener("lc-local-action",this._onLocalAction),this._mapOff??=function(t){const e={pts:new Map,moved:!1,lastTap:-1/0,lastX:0,lastY:0};let i=-1/0;const n=e=>{const i=t.viewport()?.getBoundingClientRect();return{x:e.clientX-(i?.left??0),y:e.clientY-(i?.top??0)}},o=e=>{const i=t.viewport();return!!i&&e.composedPath().includes(i)&&!e.composedPath().some(t=>t instanceof HTMLElement&&t.classList?.contains("map-ui"))},s=()=>{const i=[...e.pts.values()],n=t.get();if(i.length>=2){const t=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1;e.start={v:n,x:0,y:0,d:t,cx:(i[0].x+i[1].x)/2,cy:(i[0].y+i[1].y)/2}}else e.start=1===i.length?{v:n,x:i[0].x,y:i[0].y,d:0,cx:0,cy:0}:void 0},a=i=>{t.box()&&o(i)&&("mouse"!==i.pointerType||0===i.button)&&(e.pts.set(i.pointerId,n(i)),1===e.pts.size&&(e.moved=!1),s(),e.pts.size>=2&&(e.moved=!0,t.cancelTap()))},r=i=>{if(!e.pts.has(i.pointerId)||!e.start)return;e.pts.set(i.pointerId,n(i));const o=t.box();if(!o)return;const s=[...e.pts.values()],a=e.start;if(s.length>=2&&a.d){const e=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y)||1,n=(s[0].x+s[1].x)/2,r=(s[0].y+s[1].y)/2,l=a.v.s*(e/a.d),c=(a.cx-a.v.x)/a.v.s,d=(a.cy-a.v.y)/a.v.s;return t.set(Ra({s:l,x:n-c*l,y:r-d*l},o,t.cfg())),void i.preventDefault()}const r=s[0].x-a.x,l=s[0].y-a.y;if(e.moved||!(Math.hypot(r,l)<8)){if(!e.moved){e.moved=!0,t.cancelTap();try{t.el.setPointerCapture(i.pointerId)}catch{}}t.set(Ra({s:a.v.s,x:a.v.x+r,y:a.v.y+l},o,t.cfg())),i.preventDefault()}},l=o=>{if(!e.pts.has(o.pointerId))return;const a=n(o);if(e.pts.delete(o.pointerId),e.moved)o.stopPropagation(),i=performance.now();else if(0===e.pts.size){const i=o.composedPath().some(t=>t instanceof HTMLElement&&(t.classList?.contains("tap")||"LAYER-CARD-CONTROL"===t.tagName)),n=performance.now();if(!i&&n-e.lastTap<300&&Math.hypot(a.x-e.lastX,a.y-e.lastY)<30){e.lastTap=0;const i=t.box(),n=t.cfg()?.double_tap??"zoom";if(i&&"none"!==n){const e=t.get(),{max:o}=Oa(i,t.cfg());"reset"===n||e.s>=.98*o?t.set(ja(i,t.cfg()),!0):t.set(Ba(e,2,a.x,a.y,i,t.cfg()),!0)}}else e.lastTap=n,e.lastX=a.x,e.lastY=a.y}0===e.pts.size?(e.start=void 0,t.idle()):s()},c=t=>{performance.now()-i<400&&(t.stopPropagation(),t.preventDefault())},d=e=>{if(!e.ctrlKey||!o(e))return;const i=t.box();if(!i)return;e.preventDefault();const s=n(e);t.set(Ba(t.get(),Math.exp(.01*-e.deltaY),s.x,s.y,i,t.cfg())),t.idle()},h=t.el;return h.addEventListener("pointerdown",a,!0),h.addEventListener("pointermove",r,!0),h.addEventListener("pointerup",l,!0),h.addEventListener("pointercancel",l,!0),h.addEventListener("click",c,!0),h.addEventListener("wheel",d,{passive:!1,capture:!0}),()=>{h.removeEventListener("pointerdown",a,!0),h.removeEventListener("pointermove",r,!0),h.removeEventListener("pointerup",l,!0),h.removeEventListener("pointercancel",l,!0),h.removeEventListener("click",c,!0),h.removeEventListener("wheel",d,!0)}}({el:this,viewport:()=>"map"===this._moveMode()?this.renderRoot?.querySelector("ha-card"):null,box:()=>"map"===this._moveMode()?this._mapBox():void 0,cfg:()=>this._config?.map,get:()=>this._mapView??{s:this._scale||1,x:0,y:0},set:(t,e)=>this._setMapView(t,e),cancelTap:()=>{const t=this._tapState;t?.timer&&window.clearTimeout(t.timer),t?.pending&&window.clearTimeout(t.pending),this._tapState=void 0},idle:()=>this._mapIdle()}),this._editorOpen=Te().active>0,this._io||"undefined"==typeof IntersectionObserver||(this._io=new IntersectionObserver(([t])=>{this._outOfView=!t.isIntersecting,this._onVisibility()}),this._io.observe(this)),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._layout),this._hostRo||(this._hostRo=new ResizeObserver(()=>{cancelAnimationFrame(this._roFrame),this._roFrame=requestAnimationFrame(()=>this._layout())}),this._hostRo.observe(this)),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),window.addEventListener($e,this._onTemplate),this._listenMedia();const t=Te();this.preview||t.cards.add(this),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("state",this._onBusState),t.addEventListener("edit-text-request",this._onTextRequest),t.addEventListener("edit-text-end",this._onTextEnd),this._checkEditing()}disconnectedCallback(){super.disconnectedCallback(),this._lowPower.stop(),this._mapOff?.(),this._mapOff=void 0,window.clearTimeout(this._springTimer),window.clearTimeout(this._snapTimer),this._unlistenScroll(),window.clearInterval(this._picTimer),this._picTimer=void 0,this._io?.disconnect(),this._io=void 0,document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._layout),this._hostRo?.disconnect(),this._hostRo=void 0,window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),window.removeEventListener($e,this._onTemplate),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia();const t=Te();t.cards.delete(this),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("state",this._onBusState),t.removeEventListener("edit-text-request",this._onTextRequest),t.removeEventListener("edit-text-end",this._onTextEnd),this._stopEditTimer(),this._pageDefs?.remove(),this._pageDefs=void 0}_checkEditing(){const t=Te(),e=!!this.preview&&t.active>0&&!!this._config&&t.configJson===this._configJson;e!==this._inEditor&&(this._inEditor=e,this._layout());const i=e&&this.expanded;i!==this._editing&&(this._editing=i,i?(this._selected=t.selected,this._multi=t.multi,this._editTimer=window.setInterval(()=>this._measureEdit(),1e3)):this._stopEditTimer(),this._layout())}_stopEditTimer(){this._editTimer&&window.clearInterval(this._editTimer),this._editTimer=void 0}_wantedWidth(){const t=Te();return"custom"===t.widthMode?Math.max(100,t.customWidth):"auto"===t.widthMode?t.dashWidth:0}_availHeight(){const t=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56;return window.innerHeight-t-16}_moveMode(){const t=this._config;if(!t||this.expanded||this._inEditor||this._editing)return;const e=this._design();if(!e||!(e.width>0&&e.height>0))return;const i=t.movement??((e.pages??1)>1?"vertical":void 0);return"horizontal"===i?(e.pages_across??1)>1?"horizontal":void 0:"vertical"===i?(e.pages??1)>1?"vertical":void 0:"map"===i?"map":void 0}_mapBox(){const t=this._design();if(t&&this._vp.w&&this._vp.h)return{vw:this._vp.w,vh:this._vp.h,cw:t.width,ch:t.height,pw:Sn(t),ph:Mn(t)}}_setMapView(t,e=!1){this._mapView=t,this._mapTouched=!0,this._scale=t.s,window.clearTimeout(this._springTimer),this._applyMap(e)}_applyMap(t=!1){const e=this._mapView,i=this.renderRoot?.querySelector(".scaler");if(!e||!i)return;i.style.transition=t?"transform 0.35s ease":"",i.style.transform=`translate(${e.x}px, ${e.y}px) scale(${e.s})`,t&&window.setTimeout(()=>i.style.transition="",400);const n=this._mapBox(),o=this.renderRoot?.querySelector(".mm-view");if(o&&n){const t=Math.max(0,-e.x/e.s/n.cw),i=Math.max(0,-e.y/e.s/n.ch);o.style.left=100*t+"%",o.style.top=100*i+"%",o.style.width=100*Math.min(1-t,n.vw/e.s/n.cw)+"%",o.style.height=100*Math.min(1-i,n.vh/e.s/n.ch)+"%"}const s=this.renderRoot?.querySelector(".map-reset");if(s&&n){const t=ja(n,this._config?.map);s.classList.toggle("off",Math.abs(t.s-e.s)<.001&&Math.abs(t.x-e.x)<1&&Math.abs(t.y-e.y)<1)}this._applyPins()}_mapIdle(){window.clearTimeout(this._springTimer);const t=Number(this._config?.map?.spring_back)||0;t>0&&(this._springTimer=window.setTimeout(()=>this._mapReset(),1e3*t))}_mapReset(){const t=this._mapBox();t&&(this._setMapView(ja(t,this._config?.map),!0),this._mapTouched=!1)}_mapZoom(t){const e=this._mapBox();e&&this._mapView&&(this._setMapView(Ba(this._mapView,t,e.vw/2,e.vh/2,e,this._config?.map),!0),this._mapIdle())}_goHPage(t){const e=this.renderRoot?.querySelector(".hscroller");if(!e)return;const i=t*(this._vp.w||e.clientWidth);e.scrollTo({left:i,behavior:"smooth"}),window.setTimeout(()=>{Math.abs(e.scrollLeft-i)>2&&e.scrollTo({left:i})},700)}_vertical(){const t=this._config,e=this._design(),i=this.renderRoot?.querySelector(".canvas");if(!t||!e||!i||"vertical"!==this._moveMode())return;const n=e.pages??1,o=i.getBoundingClientRect(),s=o.height/n,a=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56,r=Math.max(0,Math.min(n-1,Math.round((a-o.top)/s)));this._vPage=r;const l=this.renderRoot?.querySelector(".dots");if(l){l.querySelectorAll("span").forEach((t,e)=>t.classList.toggle("on",e===r));const e=Math.max(0,a-o.top),i=Math.min(o.height,window.innerHeight-o.top),n=t.page_dots,s="top"===n?e+8:"bottom"===n?i-24:(e+i)/2;l.style.top=`${Math.max(0,Math.min(o.height-16,s))}px`}t.pages_snap&&(window.clearTimeout(this._snapTimer),this._snapTimer=window.setTimeout(()=>{const t=i.getBoundingClientRect();if(t.top>a+2||t.bottom<window.innerHeight-2)return;const e=Math.max(0,Math.min(n-1,Math.round((a-t.top)/(t.height/n))));Math.abs(t.top+e*(t.height/n)-a)>4&&this._scrollToPage(e+1)},180))}get viewInfo(){const t=this._design(),e=t&&t.width>0&&t.height>0?t.height:this._canvasH;return{scale:this._scale||1,offsetX:this._offsetX,offsetY:this._offsetY,viewW:this.clientWidth,viewH:this.clientHeight,canvasW:this._layoutW,canvasH:e}}zoomTo(t,e,i){if(!this.expanded)return;if(t<=0)return this._zoom=0,this._panX=0,this._panY=0,void this._layout();t=Math.min(32,Math.max(.05,t));const n=this._scale||1,o=this.clientWidth,s=this.clientHeight,a=e??o/2,r=i??s/2,l=(a-this._offsetX)/n,c=(r-this._offsetY)/n,d=this._design(),h=d&&d.width>0&&d.height>0?Mn(d):this._canvasH;this._zoom=t,this._panX=a-l*t-(o-this._layoutW*t)/2,this._panY=r-c*t-Math.max(24,(s-h*t)/2),this._layout()}remoteDrag(t,e=.5){return this._overlayEl()?.remoteDrag(t,e)??!1}_overlayEl(){return this.renderRoot?.querySelector("layer-card-overlay")}cancelDrag(){this._overlayEl()?.cancelDrag()}nudge(t,e=!1){this._overlayEl()?.nudge(t,e)}zoomBy(t,e,i){this.zoomTo((this._scale||1)*t,e,i)}panBy(t,e){this.expanded&&(0===this._zoom&&(this._zoom=this._scale),this._panX+=t,this._panY+=e,this._layout())}get zoom(){return this._scale}get fitZoom(){return this._fit}_measureEdit(){if(!this._editing)return;const t=this.renderRoot?.querySelector(".canvas");if(!t)return;this._layout();const e=this._config?.layers??[],i=En(e),n={left:0,top:0,width:0,height:0},o=e.map((o,s)=>{if(o.folder){const t=this._folderBox(s);return t?{left:t.x,top:t.y,width:t.w,height:t.h}:n}const a=void 0!==o.parent?i.get(o.parent):void 0;if(void 0!==a&&e[a]?.share&&!o.share)return n;const r=this.renderRoot?.querySelector(`.layer[data-layer="${s}"]`);if(!r||"none"===r.style.display||!r.offsetParent)return n;let l=r.offsetLeft,c=r.offsetTop,d=r.offsetParent;for(;d&&d!==t&&d.classList.contains("layer");)l+=d.offsetLeft,c+=d.offsetTop,d=d.offsetParent;return{left:l,top:c,width:r.offsetWidth,height:r.offsetHeight}});JSON.stringify(o)!==JSON.stringify(this._rects)&&(this._rects=o);const s=Te(),a={width:t.clientWidth,height:t.clientHeight};JSON.stringify(s.rects)===JSON.stringify(o)&&JSON.stringify(s.canvas)===JSON.stringify(a)||(s.rects=o,s.canvas=a,Ne("measured"))}_startTextEdit(t,e){const i=this.renderRoot?.querySelector(`.layer[data-layer="${t}"]:not(.ghost)`),n=i?.querySelector(".text");if(!i||!n)return;const o=i.getBoundingClientRect(),s=getComputedStyle(n),a=[`font-family:${s.fontFamily}`,`font-size:${s.fontSize}`,`font-weight:${s.fontWeight}`,`font-style:${s.fontStyle}`,`color:${s.color}`,`line-height:${s.lineHeight}`,`letter-spacing:${s.letterSpacing}`,`text-align:${s.textAlign}`,`text-transform:${s.textTransform}`,`padding:${s.padding}`,`white-space:${s.whiteSpace}`,`overflow-wrap:${s.overflowWrap}`,"justify-content:"+("center"===s.alignItems?"center":"flex-end"===s.alignItems?"flex-end":"flex-start"),`text-shadow:${s.textShadow}`].join(";"),r=Number(this._config?.layers[t]?.rotation)||0;this._typing=t,n.classList.add("typing"),Ne("edit-text",{index:t,selectAll:e,cx:o.left+o.width/2,cy:o.top+o.height/2,w:n.offsetWidth,h:n.offsetHeight,scale:this._scale||1,rotation:Ge(r)?0:r,css:a})}_overlayLayers(){const t=this._layoutId(),e=this._sceneId(),i=this._ruleEdit();return(this._config?.layers??[]).map((n,o)=>{const s=$n(_n(bn(n,t),e),i&&i.layer===o?i.rule:void 0),a=Ye.filter(t=>Ge(s[t]));if(!a.length)return s;const r=this._views[o]?.settings??{},l={...s,_bound:a};for(const t of a)l[t]=r[t];return l})}_scrolled(){let t=window.scrollY||0,e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);i instanceof HTMLElement&&i.scrollTop>0&&(t+=i.scrollTop),e=i}return t}_listenScroll(){const t=new Set([window]);let e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);if(i instanceof HTMLElement){const e=getComputedStyle(i).overflowY;"auto"!==e&&"scroll"!==e&&"overlay"!==e||t.add(i)}e=i}for(const e of this._scrollers)t.has(e)||e.removeEventListener("scroll",this._onScroll);for(const e of t)this._scrollers.has(e)||e.addEventListener("scroll",this._onScroll,{passive:!0});this._scrollers=t}_unlistenScroll(){for(const t of this._scrollers)t.removeEventListener("scroll",this._onScroll);this._scrollers.clear()}_applyPins(){const t=this._config?.layers??[];if(!t.some(t=>t.pinned))return;const e=this._moveMode();if("map"===e||"horizontal"===e)return void this._applyPinsMoving(e);const i=this.expanded||this._editing||this._inEditor,n=this._scale||1,o=i?0:this._scrolled()/n,s=this.renderRoot?.querySelector(".canvas"),a=s?.clientHeight??0;t.forEach((t,e)=>{if(!t.pinned||t.folder)return;const i=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${e}"]`)??[]),n=i.find(t=>!t.classList.contains("ghost"));if(!n)return;const s=n.offsetTop-(parseFloat(n.style.marginTop)||0),r=Math.max(0,a-(s+n.offsetHeight)),l=Math.min(o,r);for(const t of i)t.style.marginTop=l>0?`${l}px`:""})}_applyPinsMoving(t){const e=this._config?.layers??[],i=this._mapBox(),n=this._mapView,o="map"===t&&i?ja(i,this._config?.map):void 0,s=this.renderRoot?.querySelector(".hscroller"),a="horizontal"===t&&s?s.scrollLeft/(this._scale||1):0;e.forEach((e,i)=>{if(!e.pinned||e.folder)return;const s=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${i}"]`)??[]);for(const e of s){if(e.style.marginTop="","horizontal"===t){e.style.translate=a?`${a}px 0px`:"";continue}if(!n||!o)continue;const i=e.offsetLeft+e.offsetWidth/2,s=e.offsetTop+e.offsetHeight/2,r=(o.x+o.s*i-n.x)/n.s-i,l=(o.y+o.s*s-n.y)/n.s-s;e.style.translate=`${r}px ${l}px`,e.style.scale=String(o.s/n.s)}})}_shrinkText(){const t=this.renderRoot?.querySelectorAll(".text.fit")??[];for(const e of t)this._fitRo.observe(e),this._fitOne(e)}_fitOne(t){const e=t.querySelector(":scope > .fitbox");if(!e)return;const i=getComputedStyle(t),n=parseFloat(i.paddingLeft)+parseFloat(i.paddingRight),o=parseFloat(i.paddingTop)+parseFloat(i.paddingBottom),s=t.clientWidth-n,a=t.clientHeight-o,r=`${s}x${a}|${e.innerHTML.length}|${e.textContent}|${t.dataset.fit}`;if(!(s>0&&a>0)||e.dataset.key===r)return;const l="0"!==t.dataset.wrap,c=Number(t.dataset.size)||24,d=Math.max(.02,(Number(t.dataset.min)||1)/c),h="shrink"===t.dataset.fit?1:Math.max(d,(Number(t.dataset.max)||40*c)/c);e.style.transform="none";const p=t=>(e.style.width=l?s/t+"px":"max-content",e.scrollHeight*t<=a+.5&&e.scrollWidth*t<=s+.5);let u=d,g=h;if(p(g))u=g;else for(let t=0;t<18&&g-u>.002;t++){const t=(u+g)/2;p(t)?u=t:g=t}const m=u;p(m);const f=(l?s/m:e.scrollWidth)*m,b=e.scrollHeight*m,y=t.dataset.align??"left",v=t.dataset.valign??"top",_=parseFloat(i.paddingLeft)+("center"===y?(s-f)/2:"right"===y?s-f:0),x=parseFloat(i.paddingTop)+("middle"===v?(a-b)/2:"bottom"===v?a-b:0);e.style.transform=`translate(${_}px, ${x}px) scale(${m})`,e.dataset.key=r}_scanPictures(){const t=this._config?.layers??[];let e=!1;t.forEach((t,i)=>{if(!(t.effects??[]).some(t=>"dominant_color"===t.type&&!1!==t.enabled))return void(this._shownPics.delete(i)&&(e=!0));const n=this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`),o=n?function(t){let e,i=0;const n=(t,i)=>{if(!t||t.startsWith("data:image/svg"))return;const n=i.getBoundingClientRect(),o=n.width*n.height;o>64&&(!e||o>e.area)&&(e={url:t,area:o})},o=t=>{for(const e of Array.from(t.children)){if(++i>3e3)return;if(!e.classList?.contains("ghost")){if(e instanceof HTMLImageElement)n(e.currentSrc||e.src,e);else if(e instanceof HTMLVideoElement)n(e.poster,e);else if(e instanceof HTMLElement){const t=e.style.backgroundImage||(e.getBoundingClientRect().width>40?getComputedStyle(e).backgroundImage:""),i=t&&"none"!==t?/url\(["']?([^"')]+)["']?\)/.exec(t):null;i&&n(i[1],e)}e.shadowRoot&&o(e.shadowRoot),o(e)}}};return o(t),e?.url}(n):void 0;o!==this._shownPics.get(i)&&(o?this._shownPics.set(i,o):this._shownPics.delete(i),e=!0)}),e&&this._onPicture()}_recompute(t){if(!this._config)return;const e=this._hass??{states:{}};let i;try{const t=this._layoutId(),n=Date.now(),o=this.expanded&&Te().showAll,s=this._onPicture,a=this._shownPics,r=this._sceneId();null!==this._scene&&(this._scene??void 0)!==r&&this._views.length&&this._startMorph(),this._scene=r??void 0;const l=this._morph&&n<this._morph.until?this._morph.shown:void 0,c=this._ruleEdit(),d=(i,d,h)=>Yi(i,d,e,this._matcher,this._fxPrefix,{layout:t,scene:r,rule:c&&c.layer===d?c.rule:void 0,fadeHidden:l?.has(d),now:n,color:h,showAll:o,onPicture:s,shownPicture:a.get(d),local:this._local,light:this._config?.light});i=this._config.layers.map((t,e)=>d(t,e)),this._config.layers.forEach((t,e)=>{if(!0!==t.auto_color)return;const n=this._autoColor(e,i);n&&(i[e]=d(t,e,n))})}catch(t){return this._error=t.message,void this.requestUpdate()}this._error=void 0;const n=JSON.stringify(i.map(t=>[t.visible,t.style,t.clip,t.effects,t.bg,t.text,t.picture,t.video,t.videoPlaying,t.bgVideo]));(t||n!==this._viewKey)&&(this._viewKey=n,this._hass&&i.forEach((e,i)=>{const n=this._slots[i]?.el;e.visible&&n&&(t||!1===this._views[i]?.visible)&&(n.hass=this._hass)}),this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const t=this._config?.layers??[],e=new Map;for(const t of this._slots){const i=e.get(t.key)??[];i.push(t),e.set(t.key,i)}this._slots=t.map(t=>{if(!t.card)return{key:"none"};const i=JSON.stringify(t.card),n=e.get(i)?.shift();if(n)return n;const o={key:i};return this._createChild(o,t),o})}async _createChild(t,e){try{const i=(await this._getHelpers()).createCardElement(e.card);this._hass&&(i.hass=this._hass),i.preview=this._childPreview(),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(t,e)},{once:!0}),t.el=i}catch(i){const n=document.createElement("div");n.className="child-error",n.textContent=`Layer "${e.name??e.card?.type}": ${i.message}`,t.el=n}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const t=new Set;let e=!1;for(const i of this._config.layers){Ee(i.visibility,t),e||=Le(i.visibility);for(const n of i.overrides??[])Ee(n.conditions,t),e||=Le(n.conditions)}for(const e of this._config.layouts??[])e.media&&t.add(e.media);e||=this._config.layers.some(t=>function(t){if(!t)return!1;for(const e of t.matchAll(ii)){const[t,...i]=ai(e[1]);if("now"===t||i.some(t=>/^ago\b/.test(t)))return!0}return!1}(t.text?.content));const i=this._config.layers.some(t=>"turns"===t.share?.arrange),n=this._config.layers.some(t=>Number(t.background_image?.refresh)>0)||Number(this._config.background_image?.refresh)>0;if(i||e||n){let t=0;this._clockTimer=window.setInterval(()=>{t++,i&&this.requestUpdate(),t%30==0&&this._recompute(!1)},1e3)}for(const e of t){const t=window.matchMedia(e),i=()=>{this._recompute(!1),this._layout()};t.addEventListener("change",i),this._media.push({mql:t,fn:i})}}_unlistenMedia(){for(const{mql:t,fn:e}of this._media)t.removeEventListener("change",e);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}_syncPageDefs(){const t=this.isConnected&&this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&Kt(t)));if(!t)return this._pageDefs?.remove(),void(this._pageDefs=void 0);this._pageDefs||(this._pageDefs=document.createElementNS("http://www.w3.org/2000/svg","svg"),this._pageDefs.setAttribute("aria-hidden","true"),this._pageDefs.setAttribute("width","0"),this._pageDefs.setAttribute("height","0"),this._pageDefs.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(this._pageDefs)),rt(W`${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?he(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>de(t,`${this._fxPrefix}-${e}-g${i}`,this._fxSize(e))??J)])}`,this._pageDefs)}_scheduleTweaks(){(this._config?.layers.some(t=>t.analyze?.parts?.length)||this._slots.some(t=>t.el?.dataset?.lcTweaked))&&(window.clearTimeout(this._tweakTimer),requestAnimationFrame(this._applyTweaks),this._tweakTimer=window.setTimeout(()=>{this._applyTweaks(),this._tweakTimer=window.setTimeout(this._applyTweaks,1500)},300))}childCard(t){return this._slots[t]?.el}tweaksMissing(t){const e=this.childCard(t),i=this._config?.layers[t];return e&&i?io(e,i.analyze).missing:[]}updated(t){this._scheduleTweaks();const e="vertical"===this._moveMode()&&!!(this._config?.page_dots&&"none"!==this._config.page_dots||this._config?.pages_snap),i=!!this._config?.layers.some(t=>t.pinned);i||e?this._listenScroll():this._unlistenScroll(),i&&this._applyPins(),e&&this._vertical();const n=(this._config?.layers??[]).some(t=>(t.effects??[]).some(t=>"dominant_color"===t.type));if(n&&!this._picTimer?(this._picTimer=window.setInterval(()=>this._scanPictures(),2e3),requestAnimationFrame(()=>this._scanPictures())):!n&&this._picTimer&&(window.clearInterval(this._picTimer),this._picTimer=void 0),this.renderRoot?.querySelectorAll(".scale-locked").forEach(t=>this._scaleRo.observe(t)),this.renderRoot?.querySelectorAll(".warped, .gradfx").forEach(t=>this._warpRo.observe(t)),this._measureClips(),this._syncPageDefs(),this._shrinkText(),"map"===this._moveMode()&&this._applyMap(),!this._sizeRo){const t=this.renderRoot?.querySelector(".canvas");t&&(this._sizeRo=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);e===this._size.w&&i===this._size.h||(this._size={w:e,h:i})}),this._sizeRo.observe(t))}if(t.has("preview")){this.preview?Te().cards.delete(this):this.isConnected&&Te().cards.add(this);for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this._checkEditing()}requestAnimationFrame(()=>this._measureFolders()),this._editing?requestAnimationFrame(()=>this._measureEdit()):requestAnimationFrame(()=>this._layout())}_ruleEdit(){const t=this.preview&&Te().active>0?Te().ruleEdit:void 0;return t&&this._config?.layers[t.layer]?.overrides?.[t.rule]?t:void 0}_playStates(){const t=this.renderRoot?.querySelector(".canvas");t&&(t.classList.add("play"),window.clearTimeout(this._playTimer),this._playTimer=window.setTimeout(()=>t.classList.remove("play"),3e3))}_sceneId(){const t=this._config?.scenes;if(!t?.length)return;if(this.preview&&Te().active>0)return Te().scene||void 0;if(void 0!==this._pickedScene)return this._pickedScene||void 0;const e=this._hass??{states:{}};for(const i of t)if(i.when?.length&&Ce(i.when,e,this._matcher))return i.id}pickScene(t){const e=this._config?.scenes??[];if("next"===t){const i=["",...e.map(t=>t.id)],n=this._sceneId()??"";t=i[(i.indexOf(n)+1)%i.length]}this._pickedScene=t,this._recompute(!0)}_mm(){const t=this._config?.magic_move??{};return{dur:Math.max(0,Number(t.duration??700)),ease:t.easing||"cubic-bezier(.4,0,.2,1)",stagger:Math.max(0,Number(t.stagger??0))}}_startMorph(){const{dur:t,stagger:e}=this._mm();this._morph&&window.clearTimeout(this._morph.timer);const i=new Set;this._views.forEach((t,e)=>t.visible&&!t.settings.hidden&&i.add(e));const n=t+e*(this._config?.layers.length??0);this._morph={until:Date.now()+n,shown:i,timer:window.setTimeout(()=>{this._morph=void 0,this._recompute(!0)},n+30)},this.updateComplete.then(()=>{this._views.forEach((n,o)=>{if(i.has(o)||!n.visible||n.settings.hidden)return;const s=this.renderRoot?.querySelector(`.layer[data-layer="${o}"]`);s?.animate?.([{opacity:0},{}],{duration:t,delay:e*o,easing:this._mm().ease,fill:"backwards"})})})}_layoutId(){const t=this._config?.layouts;if(t?.length){if(void 0!==this.forceLayout)return this.forceLayout||void 0;if(this.preview&&Te().active>0)return Te().layout||void 0;for(const e of t)if(e.media&&this._matcher(e.media))return e.id}}_design(){return this._config?kn(this._config,this._layoutId()):void 0}_autoColor(t,e){const i=this._config,n=this._design(),o=n?.width||this._size.w||1e3,s=n?.height||this._size.h||600,a=(t,e,i)=>{if("number"==typeof t)return t/100*e;const n=String(t??"");return n.endsWith("px")?parseFloat(n):n.endsWith("%")?parseFloat(n)/100*e:i},r=t=>{const i=e[t].settings;return{x:a(i.x,o,0),y:a(i.y,s,0),w:a(i.width,o,o),h:a(i.height,s,40)}},l=r(t),c=l.x+l.w/2,d=l.y+Math.min(l.h,40)/2,h=En(i.layers);let p;const u=t=>(p??=getComputedStyle(this)).getPropertyValue(t).trim(),g=()=>this._recompute(!0),m=t=>{const e=(t?.colors??[]).map(ut).filter(t=>!!t&&t[3]>.3);return e.length?e.reduce((t,e)=>t+gt(e),0)/e.length:void 0},f=(t,e,i)=>{if(i?.url)return function(t,e){const i=mt.get(t);if("loading"===i)return void ft.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;mt.set(t,"loading"),ft.set(t,new Set([e]));const n=()=>{const e=ft.get(t);ft.delete(t),e?.forEach(t=>t())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const e=document.createElement("canvas");e.width=16,e.height=16;const i=e.getContext("2d");i.drawImage(o,0,0,16,16);const n=i.getImageData(0,0,16,16).data;let s=0;for(let t=0;t<n.length;t+=4)s+=gt([n[t],n[t+1],n[t+2]]);mt.set(t,s/(n.length/4))}catch{mt.set(t,null)}n()},o.onerror=()=>{mt.set(t,null),n()},o.src=t}(i.url,g)??null;if(e)return m(e);if("string"==typeof t&&"default"!==t){if("transparent"===t||"none"===t)return;const e=ut(t);return e&&e[3]>.4?gt(e):void 0}};for(let n=t-1;n>=0;n--){const t=i.layers[n],o=e[n];if(!o?.visible||o.settings.hidden||t.folder||t.adjust||t.text||t.share)continue;const s=void 0!==t.parent?h.get(t.parent):void 0;if(void 0!==s&&i.layers[s]?.share)continue;const a=r(n);if(c<a.x||c>a.x+a.w||d<a.y||d>a.y+a.h)continue;let l;if(t.shape)l=t.shape.gradient?m(t.shape.gradient):gt(ut(t.shape.fill??"#03a9f4")??[3,169,244,1]);else if(l=f(o.settings.background,o.settings.background_gradient,o.settings.background_image),void 0===l&&(void 0===o.settings.background||"default"===o.settings.background)){const t=ut(u("--ha-card-background")||u("--card-background-color")||"#ffffff");l=t?gt(t):void 0}if(null===l)return;if(void 0!==l)return l>.3?"#141414":"#ffffff"}let b=f(i.background,i.background_gradient,i.background_image);if(null!==b){if(void 0===b){const t=ut("transparent"===i.background?u("--primary-background-color")||"#fafafa":u("--ha-card-background")||u("--card-background-color")||"#ffffff");b=t?gt(t):1}return b>.3?"#141414":"#ffffff"}}runLocalAction(t){const e=t=>Array.isArray(t)?t.map(String):null==t||""===t?[]:[String(t)],i=new Map(this._local),n=this._config?.layers??[],o=t=>{if(this._local.has(t))return this._local.get(t);const e=n.find(e=>Ji(e)===t);return!!e&&!e.hidden};for(const i of e(t.hide))this._local.set(i,!1);for(const i of e(t.show))this._local.set(i,!0);for(const i of e(t.toggle))this._local.set(i,!o(i));if(void 0!==t.page&&this._scrollToPage(Number(t.page)),void 0!==t.scene&&"next"!==t.scene&&(this._pickedScene=String(t.scene)),"next"===t.scene)return void this.pickScene("next");const s=Number(t.reset_after);s>0&&(window.clearTimeout(this._localTimer),this._localTimer=window.setTimeout(()=>{this._local=i,this._recompute(!0),this.requestUpdate()},1e3*s)),this._recompute(!0),this.requestUpdate()}_scrollToPage(t){const e=kn(this._config,this._layoutId()),i=e?.pages??1,n=this.renderRoot?.querySelector(".canvas");if(!n||!e)return;const o=Math.max(1,Math.min(i,Math.round(t)||1)),s=n.getBoundingClientRect(),a=s.top+s.height/i*(o-1);let r=this,l=0;for(;r&&l++<200;){const t=r.parentElement??(r.getRootNode().host||null);if(t instanceof HTMLElement&&/auto|scroll|overlay/.test(getComputedStyle(t).overflowY)&&t.scrollHeight>t.clientHeight)return void t.scrollBy({top:a-t.getBoundingClientRect().top,behavior:"smooth"});r=t}window.scrollBy({top:a,behavior:"smooth"})}_fireAction(t,e){const i=this._config?.layers[t];if(!i)return;const n=i[`${e}_action`];if("layer-card"===n?.action)return this.runLocalAction(n);const o=i.entity??i.card?.entity,s=t=>{if(!t||!o||"perform-action"!==t.action&&"call-service"!==t.action)return t;const e=t.target,i=t.data,n=e&&Object.values(e).some(t=>Array.isArray(t)?t.length:t)||i?.entity_id||t.service_data?.entity_id;return n?t:{...t,target:{entity_id:o}}},a={entity:o,tap_action:s(i.tap_action),hold_action:s(i.hold_action),double_tap_action:s(i.double_tap_action)};this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:a,action:e},bubbles:!0,composed:!0}))}_actionLabel(t){const e=t.entity??t.card?.entity,i=e?this._hass?.states?.[e]?.attributes?.friendly_name:void 0;return String(t.name||i||e||"Button")}_tapDown(t,e){const i=this._config.layers[e],n=this._tapState?.i===e?this._tapState:void 0,o={i:e,held:!1,last:n?.last??0,pending:n?.pending};this._tapState=o,i.hold_action&&"none"!==i.hold_action.action&&(o.timer=window.setTimeout(()=>{o.held=!0,this._fireAction(e,"hold")},500)),t.stopPropagation()}_tapUp(t,e){const i=this._tapState;if(t.stopPropagation(),!i||i.i!==e)return;if(i.timer&&window.clearTimeout(i.timer),i.held)return;const n=this._config.layers[e];if(!(n.double_tap_action&&"none"!==n.double_tap_action.action))return void this._fireAction(e,"tap");const o=performance.now();if(i.pending&&o-i.last<250)return window.clearTimeout(i.pending),i.pending=void 0,i.last=0,void this._fireAction(e,"double_tap");i.last=o,i.pending=window.setTimeout(()=>{i.pending=void 0,this._fireAction(e,"tap")},250)}_clipBase(t){const e=this._config?.layers??[];for(let i=t-1;i>=0;i--)if(e[i]&&e[i].parent===e[t].parent&&!e[i].clip_to_below)return i;return-1}_clipMask(t){const e=this._clipBase(t),i=this._config?.layers[e],n=this._views[e],o=this._clipBoxes.get(t);if(!(i&&n&&o&&o.w&&o.h))return;const s=t=>[t?.top,t?.right,t?.bottom,t?.left].map(t=>Math.max(0,Math.min(100,Number(t)||0))/100),[a,r,l,c]=s(n.settings.bleed),[d,h,p,u]=s(n.settings.crop),g={...o,x:o.x-c*o.w,y:o.y-a*o.h,w:o.w*(1+c+r),h:o.h*(1+a+l)},m=a||r||l||c||d||h||p||u?`, linear-gradient(#000, #000) ${(c+u)*o.w}px ${(a+d)*o.h}px / ${Math.max(0,o.w*(1-u-h))}px ${Math.max(0,o.h*(1-d-p))}px no-repeat`:"";let f;if(i.shape)f=function(t,e,i){let n;if("rectangle"===t.type)n=`<rect width='${e}' height='${i}' rx='${Math.min(Number(t.radius??0),e/2,i/2)}'/>`;else if("ellipse"===t.type)n=`<ellipse cx='${e/2}' cy='${i/2}' rx='${e/2}' ry='${i/2}'/>`;else if("line"===t.type){const o=Math.max(1,Number(t.stroke_width??0)||2);n=`<rect y='${(i-o)/2}' width='${e}' height='${o}' rx='${o/2}'/>`}else{const o=ti(t).split(" ").map(t=>{const[n,o]=t.split(",").map(Number);return`${(n/100*e).toFixed(2)},${(o/100*i).toFixed(2)}`}).join(" ");n=`<polygon points='${o}'/>`}return`${Ma(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}'>${n}</svg>`)} 0 0 / 100% 100% no-repeat`}(i.shape,g.w,g.h);else if(i.picture&&n.picture)f=function(t,e){const i="cover"===t.fit?"cover":"stretch"===t.fit?"100% 100%":"contain";return`url("${e.replace(/"/g,"%22")}") ${t.position??"center"} / ${i} no-repeat`}(i.picture,n.picture);else if(i.text){const t=function(t,e){let i="";for(const n of t){const t=n.trim().replace(/^['"]|['"]$/g,"");if(!Ai(t))continue;const o=Ca.get(t);null===o&&Ea.get(t)?.add(e),void 0===o?(Ca.set(t,null),Ea.set(t,new Set([e])),Aa(t).then(e=>{Ca.set(t,e);for(const e of Ea.get(t)??[])e();Ea.delete(t)}).catch(e=>{console.warn("layer-card: font for clipping mask",t,e),Ca.set(t,"")})):o&&(i+=o)}return i}(Ni(i.text.content,i.text.font),()=>this.requestUpdate());f=function(t,e,i,n,o){const s=document.createElement("div");s.innerHTML=t;const a=(new XMLSerializer).serializeToString(s).replace(/^<div[^>]*>/,"").replace(/<\/div>$/,""),r=`<svg xmlns='http://www.w3.org/2000/svg' width='${n}' height='${o}'><foreignObject width='100%' height='100%'><div xmlns='http://www.w3.org/1999/xhtml' style='position:absolute;inset:0;display:flex;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.2;font-family:Roboto,sans-serif;${e.replace(/'/g,"&quot;")}'><style>${i.replace(/</g,"")} *{color:#000 !important;text-shadow:none !important}</style><div style='width:100%'>${a}</div></div></foreignObject></svg>`;return`${Ma(r)} 0 0 / 100% 100% no-repeat`}(n.text??"",Da(i.text),t,g.w,g.h)}if(!f)return;const b=n.transform||"none";let y="none";try{"none"!==b&&(y=new DOMMatrix(b).inverse().toString())}catch{}const v=Fi(n.settings.origin),_=o.x+o.w*v.x/100,x=o.y+o.h*v.y/100;return{...g,mask:f+m,composite:m?";-webkit-mask-composite:source-in;mask-composite:intersect":"",t:b,inv:y,ax:_,ay:x}}_measureClips(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((t,n)=>{if(!t.clip_to_below)return;const o=this._clipBase(n),s=o>=0?this.renderRoot?.querySelector(`.layer[data-layer="${o}"]`):null;if(!s||!s.offsetParent)return;i.add(n);const a=s.offsetParent,r={x:s.offsetLeft,y:s.offsetTop,w:s.offsetWidth,h:s.offsetHeight,pw:a.clientWidth,ph:a.clientHeight};JSON.stringify(r)!==JSON.stringify(this._clipBoxes.get(n))&&(this._clipBoxes.set(n,r),e=!0),this._warpRo.observe(s)});for(const t of[...this._clipBoxes.keys()])i.has(t)||(this._clipBoxes.delete(t),e=!0);e&&this.requestUpdate()}_fxSize(t){const e=this._sizes.get(t);return e?{width:e.w,height:e.h}:this._rects[t]}_folderBox(t){const e=this._config?.layers??[];let i=1/0,n=1/0,o=-1/0,s=-1/0;for(const a of An(e,t)){if(e[a]?.folder)continue;const t=this.renderRoot?.querySelector(`.layer[data-layer="${a}"]`);if(!t||"none"===t.style.display||!t.offsetParent)continue;let r=t.offsetLeft,l=t.offsetTop,c=t.offsetParent;for(;c&&c.classList.contains("layer");)r+=c.offsetLeft,l+=c.offsetTop,c=c.offsetParent;i=Math.min(i,r),n=Math.min(n,l),o=Math.max(o,r+t.offsetWidth),s=Math.max(s,l+t.offsetHeight)}return o>i&&s>n?{x:i,y:n,w:o-i,h:s-n}:void 0}_measureFolders(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((n,o)=>{const s=this._views[o]?.settings;if(!n.folder||!s||!Ua(s)&&!Ki(s.animation))return;i.add(o);for(const e of An(t,o)){const t=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]`);t&&this._folderRo.observe(t)}const a=this._folderBox(o),r=this._folderBoxes.get(o);JSON.stringify(a)!==JSON.stringify(r)&&(a?this._folderBoxes.set(o,a):this._folderBoxes.delete(o),e=!0)});for(const t of[...this._folderBoxes.keys()])i.has(t)||(this._folderBoxes.delete(t),e=!0);e&&this.requestUpdate()}_renderLayer(t,e,i){const n=this._config.layers[t],o=this._views[t];if(!n||!o)return J;if(n.clip_to_below&&this._clipping!==t&&!i){const n=this._clipMask(t);if(n){this._clipping=t;const s=this._renderLayer(t,e,i);this._clipping=-1;const a=o.settings.blend_mode&&"normal"!==o.settings.blend_mode?`;mix-blend-mode:${o.settings.blend_mode}`:"";return H`<div class="cm" data-clip=${t} style="left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px;z-index:${t+1};transform-origin:${n.ax-n.x}px ${n.ay-n.y}px;transform:${n.t};-webkit-mask:${n.mask};mask:${n.mask}${n.composite}${a}${o.visible&&!o.settings.hidden?"":";display:none"}">
          <div class="cm-in" style="left:${-n.x}px;top:${-n.y}px;width:${n.pw}px;height:${n.ph}px;transform-origin:${n.ax}px ${n.ay}px;transform:${n.inv}">${s}</div>
        </div>`}}let s=o.style;this._clipping===t&&(s=s.replace(/(^|; )mix-blend-mode: [^;]+/,"")),i&&(s+="turns"===i.arrange?"; left: 0; top: 0; width: 100%; height: 100%":"; position: relative; left: auto; top: auto; width: auto; height: auto; flex: 1 1 0; min-width: 0; min-height: 0",i.shown||(s+="; display: none"));const a=o.settings.warp;let r=!1;if(!n.folder&&a?.some(t=>Number(t))){r=!0;const e=this._sizes.get(t),i=e?zn(e.w,e.h,a):void 0,n=Fi(o.settings.origin),l=i?e.w*n.x/100:0,c=i?e.h*n.y/100:0;i&&(s+=`; transform: ${o.transform} translate(${-l}px, ${-c}px) ${i} translate(${l}px, ${c}px)`)}const l=e.kids.get(t)??[];if(n.folder){const i=this._folderBoxes.get(t),n=Fi(o.settings.origin);if(i&&Ua(o.settings)){const t=i.x+i.w*n.x/100,e=i.y+i.h*n.y/100,r=a?.some(t=>Number(t))?zn(i.w,i.h,a):void 0;s+=`; transform-origin: ${t}px ${e}px; transform: ${`${o.transform}${r?` translate(${-(t-i.x)}px, ${-(e-i.y)}px) ${r} translate(${t-i.x}px, ${e-i.y}px)`:""}`.trim()||"none"}`}else i&&(s+=`; transform-origin: ${i.x+i.w*n.x/100}px ${i.y+i.h*n.y/100}px`),s+="; transform: none";const r=!!i&&Ua(o.settings);return H`<div class="layer folder ${r?"tf":""}" data-layer=${t} style=${s}>${l.map(t=>this._renderLayer(t,e))}</div>`}const c=o.bgVideo?H`<layer-card-video class="lc-bg" .config=${o.bgVideo.config} .hass=${this._hass} url=${o.bgVideo.url} .playing=${o.bgVideo.playing}
          .still=${this._camerasPaused()} style="opacity:${o.settings.background_opacity??1}"></layer-card-video>`:o.bg?H`<layer-card-bg class="lc-bg" .url=${o.bg.url} .fit=${o.bg.fit} .position=${o.bg.position} .under=${o.bg.under} style="opacity:${o.bg.opacity}"></layer-card-bg>`:J,d=!this._editing&&[n.tap_action,n.hold_action,n.double_tap_action].some(t=>t&&"none"!==t.action),h=d?H`<div class="tap" role="button" tabindex="0" aria-label=${this._actionLabel(n)}
          @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),this._fireAction(t,n.tap_action&&"none"!==n.tap_action.action?"tap":n.hold_action&&"none"!==n.hold_action.action?"hold":"double_tap"))}}
          @pointerdown=${e=>this._tapDown(e,t)} @pointerup=${e=>this._tapUp(e,t)}
          @click=${t=>t.stopPropagation()} @contextmenu=${t=>n.hold_action&&t.preventDefault()}></div>`:J,p=o.effects.some(t=>"gradient_overlay"===t.type&&!1!==t.enabled),u=`layer ${r?"warped":""} ${p?"gradfx":""} ${r||o.transform?"tf":""}`;if(n.share){const i=n.share,a=i.arrange??"row",r=l.filter(t=>this._views[t]?.visible&&!this._views[t]?.settings.hidden);let d=-1;if("turns"===a&&r.length&&(d=r[Math.floor(Date.now()/1e3/Math.max(1,Number(i.interval)||5))%r.length]),o.visible&&!o.settings.hidden){const t=Number(i.gap??8),e=i.align&&"stretch"!==i.align?"; align-items: "+("start"===i.align?"flex-start":"end"===i.align?"flex-end":"center"):"";if("row"===a||"column"===a)s+=`; display: flex; flex-direction: ${a}; gap: ${t}px${e}`;else if("grid"===a){const e=Math.max(1,Math.ceil(Math.sqrt(r.length)));s+=`; display: grid; grid-template-columns: repeat(${e}, minmax(0, 1fr)); grid-template-rows: repeat(${Math.max(1,Math.ceil(r.length/e))}, minmax(0, 1fr)); gap: ${t}px`}}return H`<div class="${u} share ${a}" data-layer=${t} style=${s}>${c}${l.map(t=>this._renderLayer(t,e,{arrange:a,shown:"turns"!==a||t===d}))}${h}</div>`}let g=J;if("string"==typeof n.font&&n.font&&Ti([n.font]),n.shape)g=function(t){const e=Qe(t.gradient)??t.fill??"#03a9f4",i=Math.max(0,Number(t.stroke_width??0)),n=t.stroke??"transparent";if("rectangle"===t.type||"ellipse"===t.type){const o="ellipse"===t.type?"50%":`${Number(t.radius??0)}px`;return H`<div class="shape" style="background:${e};border-radius:${o};${i?`border:${i}px solid ${n};`:""}"></div>`}if("line"===t.type)return H`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1,i||2)}px;background:${t.gradient?e:t.stroke??t.fill??"#fff"};border-radius:${Math.max(1,i||2)}px"></div></div>`;const o=ti(t);if(t.gradient){const t=o.split(" ").map(t=>t.split(",").map(t=>`${t}%`).join(" ")).join(", ");return H`<div class="shape" style="background:${e};clip-path:polygon(${t})"></div>`}const s="lc-shape-"+ ++ei;return H`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${s}>
    ${W`<polygon points=${o} fill=${e} stroke=${n} stroke-width=${i} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`}(n.shape);else if(n.picture){const t=n.picture,e="cover"===t.fit?"cover":"stretch"===t.fit?"fill":"contain",i=function(t){const e=[],i=Number(t.hue)||0,n=Number(t.saturation)||0,o=Number(t.lightness)||0;return i&&e.push(`hue-rotate(${i}deg)`),n&&e.push(`saturate(${Math.max(0,100+n)}%)`),o&&e.push(`brightness(${Math.max(0,100+o)}%)`),e.join(" ")}(t),s=t.tint?"theme"===t.tint?"var(--primary-color, #03a9f4)":t.tint:"",a="fill"===e?"100% 100%":e,r=function(t){const e=(t??"").trim();if(e&&!/^(unknown|unavailable|none|null|undefined)$/i.test(e))return/[/:]/.test(e)?e:void 0}(o.picture);g=r?H`<img class="picture" src=${r} alt=${n.name??""} draggable="false" @error=${Ja} @load=${Ya} style="object-fit:${e};object-position:${t.position??"center"}${i?`;filter:${i}`:""}" />${s?H`<div class="picture tint" style=${`background:${s};opacity:${Math.max(0,Math.min(1,t.tint_amount??1))};-webkit-mask:${Va(r,t.position,a)};mask:${Va(r,t.position,a)}`}></div>`:J}`:J}else if(n.control)g=H`<layer-card-control .config=${n.control} .hass=${this._hass} .editing=${this._editing}></layer-card-control>`;else if(n.video)g=H`<layer-card-video class="video" .config=${n.video} .hass=${this._hass} url=${o.video??""} .playing=${o.videoPlaying}
        .still=${"camera"===n.video.source&&this._camerasPaused()&&!0!==n.live_in_editor}></layer-card-video>`;else if(n.text){const e=n.text,i=Da(e);Ti(Ni(e.content,e.font));const s=Ia(e,!e.fit),a=this._hass?.language||"en",r=s?H`<div class="tbody" lang=${a} style=${s}>${o.rich?H`<div class="rt-body">${Pa(o.text??"")}</div>`:String(o.text??"").split("\n").map(t=>H`<div class="tp">${t||"​"}</div>`)}</div>`:o.rich?H`<div class="rt-body">${Pa(o.text??"")}</div>`:o.text;g=e.fit?H`<div class="text fit ${this._typing===t?"typing":""}" data-fit=${e.fit} data-wrap=${!1===e.fit_wrap?"0":"1"}
            data-size=${Number(e.size??24)} data-min=${e.fit_min??""} data-max=${e.fit_max??""} data-align=${e.align??"left"} data-valign=${e.valign??"top"}
            style=${i}><div class="fitbox" style="white-space:${!1===e.fit_wrap?"pre":"pre-wrap"}">${r}</div></div>`:e.scroll?this._scrollText(e,i,r,t):H`<div class="text ${this._typing===t?"typing":""}" data-size=${Number(e.size??24)} style=${i}>${r}</div>`}else if(n.card){const e=uo(n);if(e&&this._camerasPaused()){const t=this._offscreen?void 0:this._hass?.states?.[e]?.attributes?.entity_picture;g=H`<div class="cam-snap">${t?H`<img src=${t} alt="" />`:J}${this._offscreen?J:H`<span class="cam-tag">📷 snapshot while editing</span>`}</div>`}else g=this._slots[t]?.el??J}const m=t=>o.clip?H`<div class="clip" style=${o.clip}>${t}</div>`:t,f=n.lock_scale;if(f&&f.width>0&&f.height>0)return H`<div class="${u} fill scale-locked" data-layer=${t} data-bw=${f.width} data-bh=${f.height}
          style=${s.replace(/(^|; )height: auto/,"$1height: "+f.height+"px")}
        >${m(H`${c}<div class="scale-box" style="width:${f.width}px;height:${f.height}px">${g}</div>`)}${h}</div>`;const b=H`<div class="${u} ${o.autoHeight&&!i?"auto-height":"fill"} ${n.adjust?"adjust":""}" data-layer=${t} style=${s}>${m(H`${c}${g}`)}${h}</div>`;if(!o.ghosts.length||!o.visible)return b;const y=s.split(";").filter(t=>!/^\s*(filter|mix-blend-mode|backdrop-filter|-webkit-backdrop-filter)\s*:/.test(t)).join(";"),v=o.ghosts.map(({e:e,j:n})=>H`<div class="${u} ghost ${o.autoHeight&&!i?"auto-height":"fill"}" aria-hidden="true"
        style="${y}; filter: url(#${this._fxPrefix}-${t}-g${n}); mix-blend-mode: ${String(e.blend)}; pointer-events: none">${m(g)}</div>`);return H`${v}${b}`}_scrollText(t,e,i,n){const o="horizontal"===t.scroll,s=Number(t.scroll_auto)||0,a=(Number(t.columns)||1)>1,r=this._typing===n?"typing":"";return s>0?H`<div class="text scroll auto ${o?"sh":"sv"} ${r}" data-size=${Number(t.size??24)} style=${e}>
        <div class="marq" style="animation-duration:${s}s"><div class="mq">${i}</div><div class="mq" aria-hidden="true">${i}</div></div></div>`:H`<div class="text scroll ${o?"sh":"sv"} ${o&&a?"cols":""} ${r}" data-size=${Number(t.size??24)} style=${e}>${i}</div>`}_moveWrap(t,e){const i=this._config,n=this._design(),o=i.page_dots&&"none"!==i.page_dots?i.page_dots:void 0,s=(t,e,i)=>o&&t>1?H`<div class="dots map-ui dots-${o}">${Array.from({length:t},(t,n)=>H`<span class=${n===e?"on":""} @click=${t=>{t.stopPropagation(),i(n)}}></span>`)}</div>`:J;if("horizontal"===t&&n){const t=n.pages_across??1,o=this._vp.w;return H`<div class="hscroller ${!1===i.pages_snap?"":"snap"}" @scroll=${this._onHScroll}>
          ${e}
          <div class="hspace" style="width:${o*t}px"></div>
          ${Array.from({length:t},(t,e)=>H`<div class="snap-pt" style="left:${e*o}px;width:${o}px"></div>`)}
        </div>
        ${s(t,this._hPage,t=>this._goHPage(t))}`}if("vertical"===t&&n)return H`${e}${s(n.pages??1,this._vPage,t=>this._scrollToPage(t+1))}`;if("map"===t&&n){const t=i.map?.minimap&&"none"!==i.map.minimap?i.map.minimap:void 0,o=t=>t.stopPropagation();return H`${e}
        ${t?H`<div class="minimap map-ui mm-${t}" style="aspect-ratio:${n.width} / ${n.height}"><div class="mm-view"></div></div>`:J}
        <div class="map-btns map-ui ${"bottom-left"===t?"right":""}" @pointerdown=${o} @pointerup=${o}>
          <button aria-label="Zoom in" @click=${()=>this._mapZoom(1.5)}>＋</button>
          <button aria-label="Zoom out" @click=${()=>this._mapZoom(1/1.5)}>－</button>
          <button class="map-reset off" aria-label="Back to the start" @click=${()=>this._mapReset()}>⤢</button>
        </div>`}return e}render(){if(!this._config)return J;if(this._error)return H`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const t=this._config,e=Je(t.aspect_ratio),i=Ue(t.height),n=this._design(),o=n&&n.width>0&&n.height>0?`height: ${n.height}px`:i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${e??"16 / 9"}`,s=t.background,a="number"==typeof t.background_opacity&&t.background_opacity<1?t.background_opacity:void 0,r=Hi(t,void 0,this._hass),l=Qe(t.background_gradient,a),c=r||t.background_video?.url||t.background_video?.entity?"background: transparent":l?`background: ${l}`:"transparent"===s||"none"===s?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":s&&"default"!==s?void 0!==a?`background: ${Ze(s,a)}`:`--ha-card-background: ${s}`:void 0!==a?`background: ${Ze("var(--ha-card-background, var(--card-background-color, #fff))",a)}`:"",d=Ln(t.layers),h=this._layoutW>0,p=this.expanded,u=this._moveMode(),g="map"===u?this._mapView:void 0,m=g?`width:${this._layoutW}px;transform:translate(${g.x}px, ${g.y}px) scale(${g.s});--inv:${1/g.s}`:h?`width:${this._layoutW}px;transform:scale(${this._scale});${p||"horizontal"===u?"":`margin-left:${this._offsetX}px;`}--inv:${1/(this._scale||1)}`:"";let f="map"!==u&&"horizontal"!==u||!this._vp.h?h&&this._canvasH?`; height:${Math.ceil(this._canvasH*this._scale)}px`:"":`; height:${this._vp.h}px`;p&&h&&(f+=`; width:${this._layoutW*this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`);const b=n&&n.width>0&&n.height>0?n:void 0;return H`
      <ha-card style=${c+f} class="${u?`move-${u}`:""} ${this._editing?"editing":""} ${this._inEditor?"in-editor":""} ${p?"workspace":""} ${t.show_outside?"spill":""}">
        ${this._moveWrap(u,H`        <div class="scaler ${h?"scaled":""}" style=${m}>
        <div class="canvas ${this._morph?"morph":""}" style=${o+(this._morph?`;--lc-mm-d:${this._mm().dur}ms;--lc-mm-e:${this._mm().ease};--lc-mm-s:${this._mm().stagger}ms`:"")}>
          ${this._views.some(t=>t.ghosts.length||t.effects.some(t=>!1!==t.enabled&&Kt(t)))?H`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?he(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>de(t,`${this._fxPrefix}-${e}-g${i}`,this._fxSize(e))??J)])}
              </svg>`:J}
          ${t.background_video&&(t.background_video.url||t.background_video.entity)?H`<layer-card-video class="card-bg" .config=${t.background_video} .hass=${this._hass}
                url=${ui(String(t.background_video.url??""),this._hass)}
                .playing=${Ce(t.background_video.play_when,this._hass,this._matcher)} .still=${this._camerasPaused()}
                style="opacity:${"number"==typeof t.background_opacity?t.background_opacity:1}"></layer-card-video>`:J}
          ${r?H`<layer-card-bg class="card-bg" .url=${r.url} .fit=${r.fit} .position=${r.position} .under=${r.under} style="opacity:${r.opacity}"></layer-card-bg>`:J}
          ${d.top.map(t=>this._renderLayer(t,d))}
          ${this._inEditor&&b?H`<div class="frame"><span class="frame-label">${Sn(b)} × ${Mn(b)} px${(b.pages??1)*(b.pages_across??1)>1?` · ${(b.pages??1)*(b.pages_across??1)} ${"map"===t.movement?"screens":"pages"}`:""}</span>
                ${Array.from({length:(b.pages??1)-1},(t,e)=>H`<div class="page-line" style="top:${100*(e+1)/(b.pages??1)}%"><span>${(b.pages_across??1)>1?"":`Page ${e+2}`}</span></div>`)}
                ${Array.from({length:(b.pages_across??1)-1},(t,e)=>H`<div class="page-line across" style="left:${100*(e+1)/(b.pages_across??1)}%"></div>`)}
                ${p?H`<div class="page-ctl" @pointerdown=${t=>t.stopPropagation()}>
                      <button title="Make the page one screen taller, for a scrolling page" @click=${()=>Te().dispatchEvent(new CustomEvent("pages",{detail:1}))}>＋ Add page</button>
                      ${(b.pages??1)>1?H`<button title="Remove the last page" @click=${()=>Te().dispatchEvent(new CustomEvent("pages",{detail:-1}))}>－ Remove page</button>`:J}
                    </div>`:J}
              </div>`:J}
          ${this._editMode&&this._size.w?H`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`:J}
        </div>
        ${this._editing?H`<layer-card-overlay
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
              @lc-context=${t=>{t.stopPropagation(),Ne("context",t.detail)}}
              @lc-share=${t=>{t.stopPropagation(),Ne("share",t.detail)}}
            ></layer-card-overlay>`:J}
        </div>`)}
      </ha-card>
    `}}Ga.properties={preview:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},_config:{state:!0},_views:{state:!0},_size:{state:!0},_editMode:{state:!0},_editing:{state:!0},_inEditor:{state:!0},_selected:{state:!0},_multi:{state:!0},_rects:{state:!0},_scale:{state:!0},_canvasH:{state:!0},_offsetX:{state:!0},_offsetY:{state:!0}},Ga.styles=s`
    :host([low-power]) *,
    :host([low-power]) *::before,
    :host([low-power]) *::after {
      animation-play-state: paused !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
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
    .layer > .picture.tint,
    .layer > .clip > .picture.tint {
      position: absolute;
      inset: 0;
      height: 100%;
      mix-blend-mode: color;
      pointer-events: none;
    }
    .picture.broken {
      visibility: hidden;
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
    .text.scroll {
      align-items: flex-start !important;
      overscroll-behavior: contain;
      scrollbar-width: thin;
    }
    .text.scroll.sv {
      overflow: hidden auto;
      touch-action: pan-y;
    }
    .text.scroll.sh {
      overflow: auto hidden;
      touch-action: pan-x;
      white-space: pre;
    }
    .text.scroll.sh.cols {
      white-space: pre-wrap;
    }
    .text.scroll.sh.cols > .tbody {
      height: 100%;
      column-fill: auto;
      width: auto;
      min-width: 100%;
    }
    .text.scroll.sh > .tbody {
      width: max-content;
      min-width: 100%;
    }
    .text.scroll.auto {
      overflow: hidden;
    }
    .text.scroll.auto .marq {
      display: flex;
      animation: lc-marq linear infinite;
    }
    .text.scroll.auto.sv .marq {
      flex-direction: column;
      width: 100%;
      animation-name: lc-marq-v;
    }
    .text.scroll.auto.sh .marq {
      flex-direction: row;
      width: max-content;
    }
    .text.scroll.auto.sh .mq {
      padding-right: 2em;
    }
    .text.scroll.auto.sv .mq {
      padding-bottom: 1em;
    }
    @keyframes lc-marq {
      to {
        transform: translateX(-50%);
      }
    }
    @keyframes lc-marq-v {
      to {
        transform: translateY(-50%);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .text.scroll.auto .marq {
        animation: none;
      }
    }
    .tbody {
      width: 100%;
      box-sizing: border-box;
    }
    .tbody > .tp,
    .tbody > .rt-body > * {
      text-indent: var(--lc-ti, 0);
      padding-top: var(--lc-sb, 0);
      padding-bottom: var(--lc-sa, 0);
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
  `,customElements.get("layer-card")||(customElements.define("layer-card",Ga),function(){if(ma||"undefined"==typeof window)return;ma=!0;const t={capture:!0,passive:!0};window.addEventListener("pointerdown",wa,t),window.addEventListener("pointermove",$a,t),window.addEventListener("pointerup",ka,t),window.addEventListener("pointercancel",ka,t);for(const e of["mousedown","mousemove","mouseup","click"])window.addEventListener(e,$a,t);Element.prototype.getBoundingClientRect=function(){const t=ga;return t&&!fa&&Sa(this,t.chain)?va(t.chain,()=>ba.call(this)):ba.call(this)},Element.prototype.getClientRects=function(){const t=ga;return t&&!fa&&Sa(this,t.chain)?va(t.chain,()=>ya.call(this)):ya.call(this)}}(),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),window.__layerCardVersion=qa,console.info(`%c LAYER-CARD %c ${qa} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{qa as CARD_VERSION,Ga as LayerCard,Ia as paraStyle,Ha as validateConfig};
