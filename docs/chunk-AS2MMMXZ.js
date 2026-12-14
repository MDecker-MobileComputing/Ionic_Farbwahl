import {
  Farbe,
  SpeicherService
} from "./chunk-DYSRTRSY.js";
import {
  r as r3
} from "./chunk-QRGEESYM.js";
import "./chunk-3XSRUJM3.js";
import {
  CommonModule,
  Component,
  FormsModule,
  I,
  Injectable,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenuButton,
  IonRange,
  IonTitle,
  IonToolbar,
  IonicModule,
  J as J2,
  M,
  NgControlStatus,
  NgModel,
  NgModule,
  NumericValueAccessorDirective,
  OverlayBaseController,
  P,
  Q,
  RouterModule,
  S,
  T,
  U,
  V,
  W,
  an,
  b,
  cn,
  dn,
  ln,
  n as n2,
  nn as nn2,
  o,
  o2,
  q,
  r as r2,
  rn,
  s,
  setClassMetadata,
  sn,
  w,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-XT3BO2EK.js";
import "./chunk-5RF75TTD.js";
import "./chunk-2CFFHCW2.js";
import "./chunk-SEGIAHSP.js";
import "./chunk-3QZUA3RY.js";
import "./chunk-NDZANMRI.js";
import "./chunk-ODBCBKZN.js";
import "./chunk-3RHUO6GA.js";
import "./chunk-WXQILE2O.js";
import {
  r
} from "./chunk-FM5AGLBM.js";
import {
  f,
  m
} from "./chunk-3NIVOUTI.js";
import {
  n
} from "./chunk-YAYOLQY6.js";
import "./chunk-OEMTDXTH.js";
import {
  A,
  G,
  J,
  Kn,
  Rt,
  Vn,
  Y,
  _t,
  d,
  e,
  h,
  nn,
  re
} from "./chunk-4RYNWUZW.js";
import {
  d as d2
} from "./chunk-T3766TML.js";
import "./chunk-EKK2TKS6.js";
import "./chunk-EPTBVAVU.js";
import "./chunk-R2ME6CMF.js";
import "./chunk-AKGGYCLY.js";
import "./chunk-5XGX7I6K.js";
import "./chunk-FFAIEN7O.js";
import "./chunk-F2OXER33.js";
import "./chunk-NZ66OLFN.js";
import "./chunk-FXEMPCLK.js";
import "./chunk-BTQR4YOW.js";
import "./chunk-QHYK3LJO.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-2V4JE6EG.js";

// node_modules/@ionic/core/components/p-B8n838RS.js
var s2;
var c = (o5, t2, n5, i2, e4) => (n5 = "ios" === (n5 && h2(n5)) ? "ios" : "md", i2 && "ios" === n5 ? o5 = h2(i2) : e4 && "md" === n5 ? o5 = h2(e4) : (o5 || !t2 || a(t2) || (o5 = t2), d3(o5) && (o5 = h2(o5))), d3(o5) && "" !== o5.trim() ? "" !== o5.replace(/[a-z]|-|\d/gi, "") ? null : o5 : null);
var l = (o5) => d3(o5) && (o5 = o5.trim(), a(o5)) ? o5 : null;
var a = (o5) => o5.length > 0 && /(\/|\.)/.test(o5);
var d3 = (o5) => "string" == typeof o5;
var h2 = (o5) => o5.toLowerCase();
var f2 = (o5) => {
  for (let t2 = o5.children.length - 1; t2 >= 0; t2--) {
    const n5 = o5.children[t2];
    "foreignobject" === n5.nodeName.toLowerCase() ? n5.remove() : f2(n5);
  }
};
var u = /* @__PURE__ */ new Set(["script", "foreignobject", "iframe", "embed", "object"]);
var m2 = (o5) => o5.replace(/[\u0000-\u0020]/g, "").toLowerCase().includes("javascript:");
var p = (o5) => {
  if (1 === o5.nodeType) {
    if ("http://www.w3.org/2000/svg" !== o5.namespaceURI || u.has(o5.nodeName.toLowerCase())) return false;
    for (let t2 = 0; t2 < o5.attributes.length; t2++) {
      const { name: n5, value: i2 } = o5.attributes[t2];
      if (d3(n5) && 0 === n5.toLowerCase().indexOf("on")) return false;
      if (d3(i2) && m2(i2)) return false;
    }
    for (let t2 = 0; t2 < o5.childNodes.length; t2++) if (!p(o5.childNodes[t2])) return false;
  }
  return true;
};
var g = /* @__PURE__ */ new Map();
var b2 = /* @__PURE__ */ new Map();
var w2;
var v = (o5, t2) => `${false !== t2 ? "sanitized" : "unsanitized"}:${o5}`;
var y = (o5, t2) => ((o6, t3) => {
  const n5 = document.createElement("template");
  n5.innerHTML = o6;
  const i2 = n5.content;
  for (let o7 = i2.childNodes.length - 1; o7 >= 0; o7--) "svg" !== i2.childNodes[o7].nodeName.toLowerCase() && i2.removeChild(i2.childNodes[o7]);
  const e4 = i2.firstElementChild;
  if (e4 && "svg" === e4.nodeName.toLowerCase()) {
    const o7 = e4.getAttribute("class") || "";
    if (e4.setAttribute("class", (o7 + " s-ion-icon").trim()), f2(e4), 1 === i2.children.length && p(e4)) return n5.innerHTML;
    null == t3 || t3();
  }
  return "";
})(t2, (() => {
  const t3 = o5.length > 100 ? `${o5.slice(0, 100)}...` : o5;
  console.warn(`[Ionicons Warning]: The SVG from "${t3}" was not rendered because it failed sanitization. Only set sanitize="false" for SVG content from a trusted source.`);
}));
function k(o5) {
  return g.set(o5, ""), "";
}
var x = Kn(class extends A {
  constructor(o5) {
    super(), false !== o5 && this.__registerHost(), this.__attachShadow(), this.iconName = null, this.inheritedAttributes = {}, this.didLoadIcon = false, this.isVisible = false, this.mode = I2(), this.lazy = false, this.sanitize = true;
  }
  componentWillLoad() {
    this.inheritedAttributes = ((o5, t2 = []) => {
      const n5 = {};
      return t2.forEach(((t3) => {
        o5.hasAttribute(t3) && (null !== o5.getAttribute(t3) && (n5[t3] = o5.getAttribute(t3)), o5.removeAttribute(t3));
      })), n5;
    })(this.el, ["aria-label"]);
  }
  connectedCallback() {
    this.waitUntilVisible(this.el, "50px", (() => {
      this.isVisible = true, this.loadIcon();
    }));
  }
  componentDidLoad() {
    this.didLoadIcon || this.loadIcon();
  }
  disconnectedCallback() {
    this.io && (this.io.disconnect(), this.io = void 0);
  }
  waitUntilVisible(o5, t2, n5) {
    if (!Boolean(this.lazy && "undefined" != typeof window && window.IntersectionObserver)) return n5();
    const i2 = this.io = new window.IntersectionObserver(((o6) => {
      o6[0].isIntersecting && (i2.disconnect(), this.io = void 0, n5());
    }), { rootMargin: t2 });
    i2.observe(o5);
  }
  loadIcon() {
    if (this.isVisible) {
      const t2 = ((t3) => {
        let n5 = l(t3.src);
        if (n5) return n5;
        if (n5 = c(t3.name, t3.icon, t3.mode, t3.ios, t3.md), n5) return ((t4, n6) => {
          const i2 = (() => {
            if ("undefined" == typeof window) return /* @__PURE__ */ new Map();
            if (!s2) {
              const o5 = window;
              o5.Ionicons = o5.Ionicons || {}, s2 = o5.Ionicons.map = o5.Ionicons.map || /* @__PURE__ */ new Map();
            }
            return s2;
          })().get(t4);
          if (i2) return i2;
          try {
            return G(`svg/${t4}.svg`);
          } catch (o5) {
            console.log("e", o5), console.warn(`[Ionicons Warning]: Could not load icon with name "${t4}". Ensure that the icon is registered using addIcons or that the icon SVG data is passed directly to the icon component.`, n6);
          }
        })(n5, t3);
        if (t3.icon) {
          if (n5 = l(t3.icon), n5) return n5;
          if (n5 = l(t3.icon[t3.mode]), n5) return n5;
        }
        return null;
      })(this);
      if (t2) {
        const o5 = v(t2, this.sanitize);
        g.has(o5) ? this.svgContent = g.get(o5) : ((o6, t3) => {
          const n5 = v(o6, t3);
          return b2.get(n5) || ("undefined" != typeof fetch && "undefined" != typeof document ? ((o7) => o7.startsWith("data:image/svg+xml"))(o6) && ((o7) => -1 !== o7.indexOf(";utf8,"))(o6) ? Promise.resolve((function(o7, t4) {
            w2 || (w2 = new DOMParser());
            const n6 = w2.parseFromString(o7, "text/html").querySelector("svg");
            if (n6) {
              const i2 = false !== t4 ? y(o7, n6.outerHTML) : n6.outerHTML;
              return g.set(v(o7, t4), i2), i2;
            }
            throw new Error(`Could not parse svg from ${o7}`);
          })(o6, t3)) : (function(o7, t4) {
            const n6 = v(o7, t4), i2 = fetch(o7).then(((i3) => i3.text().then(((i4) => {
              i4 && false !== t4 && (i4 = y(o7, i4));
              const e4 = i4 || "";
              return g.set(n6, e4), e4;
            })).catch((() => k(n6))))).catch((() => k(n6)));
            return b2.set(n6, i2), i2;
          })(o6, t3) : Promise.resolve(k(n5)));
        })(t2, this.sanitize).then((() => this.svgContent = g.get(o5))), this.didLoadIcon = true;
      }
    }
    this.iconName = c(this.name, this.icon, this.mode, this.ios, this.md);
  }
  render() {
    const { flipRtl: o5, iconName: t2, inheritedAttributes: n5, el: r5 } = this, s7 = this.mode || "md", c5 = !!t2 && (t2.includes("arrow") || t2.includes("chevron")) && false !== o5, l3 = o5 || c5;
    return Rt(_t, Object.assign({ key: "d2d2ba17fc8933d6e411bb95a1dc89accb12b909", role: "img", class: Object.assign(Object.assign({ [s7]: true }, z(this.color)), { [`icon-${this.size}`]: !!this.size, "flip-rtl": l3, "icon-rtl": l3 && (a4 = r5, a4 && "" !== a4.dir ? "rtl" === a4.dir.toLowerCase() : "rtl" === (null === document || void 0 === document ? void 0 : document.dir.toLowerCase())) }) }, n5), this.svgContent ? Rt("div", { class: "icon-inner", innerHTML: this.svgContent }) : Rt("div", { class: "icon-inner" }, Rt("slot", null)));
    var a4;
  }
  static get assetsDirs() {
    return ["svg"];
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { name: [{ loadIcon: 0 }], src: [{ loadIcon: 0 }], icon: [{ loadIcon: 0 }], ios: [{ loadIcon: 0 }], md: [{ loadIcon: 0 }] };
  }
  static get style() {
    return ":host{display:inline-block;width:1em;height:1em;font-size:1em;contain:layout style;fill:currentColor;-webkit-box-sizing:content-box !important;box-sizing:content-box !important}:host .ionicon{stroke:currentColor}.ionicon-fill-none{fill:none}.ionicon-stroke-width{stroke-width:var(--ionicon-stroke-width, 32px)}.icon-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%}.ionicon,svg{display:block;height:100%;width:100%}::slotted(*){font-size:inherit !important}@supports (background: -webkit-named-image(i)){:host(.icon-rtl) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}}@supports not selector(:dir(rtl)) and selector(:host-context([dir='rtl'])){:host(.icon-rtl) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}}:host(.flip-rtl):host-context([dir='rtl']) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}@supports selector(:dir(rtl)){:host(.flip-rtl:dir(rtl)) .icon-inner{-webkit-transform:scaleX(-1);transform:scaleX(-1)}:host(.flip-rtl:dir(ltr)) .icon-inner{-webkit-transform:scaleX(1);transform:scaleX(1)}}:host(.icon-small){font-size:1.125rem !important}:host(.icon-large){font-size:2rem !important}:host(.ion-color){color:var(--ion-color-base) !important}:host(.ion-color-primary){--ion-color-base:var(--ion-color-primary, #3880ff)}:host(.ion-color-secondary){--ion-color-base:var(--ion-color-secondary, #0cd1e8)}:host(.ion-color-tertiary){--ion-color-base:var(--ion-color-tertiary, #f4a942)}:host(.ion-color-success){--ion-color-base:var(--ion-color-success, #10dc60)}:host(.ion-color-warning){--ion-color-base:var(--ion-color-warning, #ffce00)}:host(.ion-color-danger){--ion-color-base:var(--ion-color-danger, #f14141)}:host(.ion-color-light){--ion-color-base:var(--ion-color-light, #f4f5f8)}:host(.ion-color-medium){--ion-color-base:var(--ion-color-medium, #989aa2)}:host(.ion-color-dark){--ion-color-base:var(--ion-color-dark, #222428)}";
  }
}, [257, "ion-icon", { mode: [1025], color: [1], ios: [1], md: [1], flipRtl: [4, "flip-rtl"], name: [513], src: [1], icon: [8], size: [1], lazy: [4], sanitize: [4], svgContent: [32], isVisible: [32] }, void 0, { name: [{ loadIcon: 0 }], src: [{ loadIcon: 0 }], icon: [{ loadIcon: 0 }], ios: [{ loadIcon: 0 }], md: [{ loadIcon: 0 }] }]);
var I2 = () => "undefined" != typeof document && document.documentElement.getAttribute("mode") || "md";
var z = (o5) => o5 ? { "ion-color": true, [`ion-color-${o5}`]: true } : null;
function X() {
  "undefined" != typeof customElements && ["ion-icon"].forEach(((o5) => {
    "ion-icon" === o5 && (customElements.get(re(o5)) || customElements.define(re(o5), x));
  }));
}

// node_modules/@ionic/core/components/p-B5YExYUd.js
var m3 = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.__attachShadow(), this.type = "bounded";
  }
  async addRipple(t2, n5) {
    return new Promise(((e4) => {
      J((() => {
        const i2 = this.el.getBoundingClientRect(), o5 = i2.width, r5 = i2.height, s7 = Math.sqrt(o5 * o5 + r5 * r5), m4 = Math.max(r5, o5), u3 = this.unbounded ? m4 : s7 + f3, p3 = Math.floor(m4 * l2), d4 = u3 / p3;
        let b3 = t2 - i2.left, k2 = n5 - i2.top;
        this.unbounded && (b3 = 0.5 * o5, k2 = 0.5 * r5);
        const w3 = b3 - 0.5 * p3, y2 = k2 - 0.5 * p3, h3 = 0.5 * o5 - b3, g2 = 0.5 * r5 - k2;
        Y((() => {
          const t3 = document.createElement("div");
          t3.classList.add("ripple-effect");
          const n6 = t3.style;
          n6.top = y2 + "px", n6.left = w3 + "px", n6.width = n6.height = p3 + "px", n6.setProperty("--final-scale", `${d4}`), n6.setProperty("--translate-end", `${h3}px, ${g2}px`), (this.el.shadowRoot || this.el).appendChild(t3), setTimeout((() => {
            e4((() => {
              c2(t3);
            }));
          }), 325);
        }));
      }));
    }));
  }
  get unbounded() {
    return "unbounded" === this.type;
  }
  render() {
    const t2 = P(this);
    return Rt(_t, { key: "2302f087ab1c6755355736e4ca77309c5fdcf185", role: "presentation", class: { [t2]: true, unbounded: this.unbounded } });
  }
  get el() {
    return this;
  }
  static get style() {
    return ":host{left:0;right:0;top:0;bottom:0;position:absolute;contain:strict;pointer-events:none}:host(.unbounded){contain:layout size style}.ripple-effect{border-radius:50%;position:absolute;background-color:currentColor;color:inherit;contain:strict;opacity:0;-webkit-animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;will-change:transform, opacity;pointer-events:none}.fade-out{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1));-webkit-animation:150ms fadeOutAnimation forwards;animation:150ms fadeOutAnimation forwards}@-webkit-keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@-webkit-keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@-webkit-keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}@keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}";
  }
}, [1, "ion-ripple-effect", { type: [1], addRipple: [64] }]);
var c2 = (t2) => {
  t2.classList.add("fade-out"), setTimeout((() => {
    t2.remove();
  }), 200);
};
var f3 = 10;
var l2 = 0.5;
function u2() {
  "undefined" != typeof customElements && ["ion-ripple-effect"].forEach(((t2) => {
    "ion-ripple-effect" === t2 && (customElements.get(re(t2)) || customElements.define(re(t2), m3));
  }));
}

// node_modules/@ionic/core/components/p-B-hirT0v.js
var t = () => {
  let t2;
  return { lock: async () => {
    const e4 = t2;
    let n5;
    return t2 = new Promise(((t3) => n5 = t3)), void 0 !== e4 && await e4, n5;
  } };
};

// node_modules/@ionic/core/components/p-8KzDdVGg.js
var s3 = ({ overlay: s7, edge: n5 }) => Rt("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (o5) => ((o6, s8, n6) => {
  const e4 = o6.shadowRoot ? o6 : o6.querySelector(".ion-overlay-wrapper");
  if (!e4) return;
  const t2 = s8.relatedTarget, i2 = null !== t2 && t2 !== o6 && (o6.contains(t2) || true === o6.shadowRoot?.contains(t2));
  ("start" === n6 ? !i2 : i2) ? b(e4, o6) : w(e4, o6);
})(s7, o5, n5) });

// node_modules/@ionic/core/components/p-B2mPmeop.js
var c3 = Kn(class extends A {
  constructor(o5) {
    super(), false !== o5 && this.__registerHost(), this.__attachShadow(), this.ionBackdropTap = nn(this, "ionBackdropTap", 7), this.visible = true, this.tappable = true, this.stopPropagation = true;
  }
  onMouseDown(o5) {
    this.emitTap(o5);
  }
  emitTap(o5) {
    this.stopPropagation && (o5.preventDefault(), o5.stopPropagation()), this.tappable && this.ionBackdropTap.emit();
  }
  render() {
    const o5 = P(this);
    return Rt(_t, { key: "14141148f4a22371b8ad7cb9dcdc32398ec109aa", "aria-hidden": "true", class: { [o5]: true, "backdrop-hide": !this.visible, "backdrop-no-tappable": !this.tappable } });
  }
  static get style() {
    return { ios: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}", md: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}" };
  }
}, [33, "ion-backdrop", { visible: [4], tappable: [4], stopPropagation: [4, "stop-propagation"] }, [[2, "click", "onMouseDown"]]]);
function e2() {
  "undefined" != typeof customElements && ["ion-backdrop"].forEach(((o5) => {
    "ion-backdrop" === o5 && (customElements.get(re(o5)) || customElements.define(re(o5), c3));
  }));
}

// node_modules/@ionic/core/components/p-CEW4RXZO.js
var s4;
var n3;
!(function(t2) {
  t2.Heavy = "HEAVY", t2.Medium = "MEDIUM", t2.Light = "LIGHT";
})(s4 || (s4 = {})), (function(t2) {
  t2.Success = "SUCCESS", t2.Warning = "WARNING", t2.Error = "ERROR";
})(n3 || (n3 = {}));
var i = { getEngine() {
  const s7 = r3();
  if (s7?.isPluginAvailable("Haptics")) return s7.Plugins.Haptics;
}, available() {
  if (!this.getEngine()) return false;
  const s7 = r3();
  return "web" !== s7?.getPlatform() || "undefined" != typeof navigator && void 0 !== navigator.vibrate;
}, impact(t2) {
  const s7 = this.getEngine();
  s7 && s7.impact({ style: t2.style });
}, notification(t2) {
  const s7 = this.getEngine();
  s7 && s7.notification({ type: t2.type });
}, selection() {
  this.impact({ style: s4.Light });
}, selectionStart() {
  const t2 = this.getEngine();
  t2 && t2.selectionStart();
}, selectionChanged() {
  const t2 = this.getEngine();
  t2 && t2.selectionChanged();
}, selectionEnd() {
  const t2 = this.getEngine();
  t2 && t2.selectionEnd();
} };
var e3 = () => i.available();
var a2 = () => {
  e3() && i.selectionStart();
};
var c4 = () => {
  e3() && i.selectionChanged();
};
var r4 = () => {
  e3() && i.selectionEnd();
};

// node_modules/@ionic/core/components/p-BQRRx8hK.js
var s5 = (s7, a4) => {
  let i2, c5;
  const d4 = (t2, o5, e4) => {
    if ("undefined" == typeof document) return;
    const n5 = document.elementFromPoint(t2, o5);
    n5 && a4(n5) && !n5.disabled ? n5 !== i2 && (p3(), m4(n5, e4)) : p3();
  }, m4 = (o5, e4) => {
    i2 = o5, c5 || (c5 = i2);
    const n5 = i2;
    Y((() => n5.classList.add("ion-activated"))), e4();
  }, p3 = (o5 = false) => {
    if (!i2) return;
    const e4 = i2;
    Y((() => e4.classList.remove("ion-activated"))), o5 && c5 !== i2 && i2.click(), i2 = void 0;
  };
  return n({ el: s7, gestureName: "buttonActiveDrag", threshold: 0, onStart: (t2) => d4(t2.currentX, t2.currentY, a2), onMove: (t2) => d4(t2.currentX, t2.currentY, c4), onEnd: () => {
    p3(true), r4(), c5 = void 0;
  } });
};

// node_modules/@ionic/core/components/p-DxAKY2xh.js
var s6 = (e4, n5, o5) => {
  if (e4.nodeType === Node.TEXT_NODE) return e4.textContent ?? "";
  if (e4.nodeType !== Node.ELEMENT_NODE) return null;
  const r5 = e4, c5 = r5.tagName.toLowerCase(), a4 = `${n5}-${o5}`, i2 = { key: a4 };
  for (let t2 = 0; t2 < r5.attributes.length; t2++) {
    const e5 = r5.attributes.item(t2);
    i2[e5.name] = e5.value;
  }
  const l3 = Array.from(r5.childNodes).map(((t2, e5) => s6(t2, a4, e5))).filter(((t2) => null !== t2));
  return Rt(c5, i2, l3);
};
var n4 = (n5, o5, r5, c5 = false) => {
  const a4 = c5 ? "span" : "div", i2 = `${r5}-${n5}`;
  return n2(o5), Rt(a4, { class: r5, key: i2 }, Array.from(o5.childNodes).map(((t2, e4) => s6(t2, i2, e4))));
};
var o3 = (e4, s7, o5 = false) => {
  const { id: r5, label: c5, startContent: a4, endContent: i2, description: l3 } = e4, $ = !!a4 || !!i2 || !!l3, p3 = o5 ? "span" : "div";
  if (!($ || "string" != typeof c5 && c5)) return Rt(p3, { class: s7, key: `${s7}-${r5}` }, c5);
  const y2 = "string" != typeof c5 && c5 ? n4(r5, c5, `${s7}-text`, o5) : Rt(p3, { key: `${s7}-label-${r5}` }, c5);
  return $ ? Rt(p3, { class: `${s7} ${s7}-has-rich-content`, key: `${s7}-${r5}` }, a4 && n4(r5, a4, "select-option-start", o5), Rt(p3, { class: "select-option-content", key: `${s7}-content-${r5}` }, y2, l3 && Rt(p3, { class: "select-option-description", key: `${s7}-desc-${r5}` }, l3)), i2 && n4(r5, i2, "select-option-end", o5)) : Rt(p3, { class: s7, key: `${s7}-${r5}` }, y2);
};

// node_modules/@ionic/core/components/p-BSQPZ79H.js
var a3 = (a4, o5, s7) => "ios" === a4 && "radio" === o5 && "modal" !== s7 ? "start" : "end";
var o4 = (a4, o5, s7) => "ios" === a4 && "radio" === o5 && "modal" !== s7 ? "space-between" : "start";

// node_modules/@ionic/core/components/p-BI0fCetH.js
var H = (t2) => {
  const e4 = r(), i2 = r(), o5 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), o5.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: "0.01", transform: "scale(1.1)" }, { offset: 1, opacity: "1", transform: "scale(1)" }]), e4.addElement(t2).easing("ease-in-out").duration(200).addAnimation([i2, o5]);
};
var L = (t2) => {
  const e4 = r(), i2 = r(), o5 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), o5.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: 0.99, transform: "scale(1)" }, { offset: 1, opacity: 0, transform: "scale(0.9)" }]), e4.addElement(t2).easing("ease-in-out").duration(200).addAnimation([i2, o5]);
};
var G2 = (t2) => {
  const e4 = r(), i2 = r(), o5 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), o5.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: "0.01", transform: "scale(0.9)" }, { offset: 1, opacity: "1", transform: "scale(1)" }]), e4.addElement(t2).easing("ease-in-out").duration(150).addAnimation([i2, o5]);
};
var K = (t2) => {
  const e4 = r(), i2 = r(), o5 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), o5.addElement(t2.querySelector(".alert-wrapper")).fromTo("opacity", 0.99, 0), e4.addElement(t2).easing("ease-in-out").duration(150).addAnimation([i2, o5]);
};
var R = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.didPresent = nn(this, "ionAlertDidPresent", 7), this.willPresent = nn(this, "ionAlertWillPresent", 7), this.willDismiss = nn(this, "ionAlertWillDismiss", 7), this.didDismiss = nn(this, "ionAlertDidDismiss", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.delegateController = dn(this), this.lockController = t(), this.triggerController = cn(), this.cancelButtonController = ln(), this.customHTMLEnabled = e.get("innerHTMLTemplatesEnabled", s), this.processedInputs = [], this.processedButtons = [], this.isButtonGroupWrapped = false, this.presented = false, this.hasController = false, this.keyboardClose = true, this.buttons = [], this.inputs = [], this.backdropDismiss = true, this.translucent = false, this.animated = true, this.isOpen = false, this.onCheckboxKeydown = (t3) => {
      "Enter" === t3.key && t3.preventDefault();
    }, this.onBackdropTap = () => {
      this.dismiss(void 0, an);
    }, this.dispatchCancelHandler = (t3) => {
      if (U(t3.detail.role)) {
        const t4 = this.cancelButtonController.getCancelButton(this.processedButtons);
        this.callButtonHandler(t4);
      }
    };
  }
  onIsOpenChange(t2, e4) {
    true === t2 && false === e4 ? this.present() : false === t2 && true === e4 && this.dismiss();
  }
  triggerChanged() {
    const { trigger: t2, el: e4, triggerController: i2 } = this;
    t2 && i2.addClickListener(e4, t2);
  }
  onKeydown(t2) {
    const e4 = new Set(this.processedInputs.map(((t3) => t3.type)));
    if (t2.target.classList.contains("alert-wrapper") && "Tab" === t2.key && t2.shiftKey) {
      t2.preventDefault();
      const e5 = this.wrapperEl?.querySelector(".alert-button:last-child");
      return void e5.focus();
    }
    if (!e4.has("radio") || t2.target && !this.el.contains(t2.target) || t2.target.classList.contains("alert-button")) return;
    const i2 = this.el.querySelectorAll(".alert-radio"), o5 = Array.from(i2).filter(((t3) => !t3.disabled)), r5 = o5.findIndex(((e5) => e5.id === t2.target.id));
    let a4;
    if (["ArrowDown", "ArrowRight"].includes(t2.key) && (a4 = r5 === o5.length - 1 ? o5[0] : o5[r5 + 1]), ["ArrowUp", "ArrowLeft"].includes(t2.key) && (a4 = 0 === r5 ? o5[o5.length - 1] : o5[r5 - 1]), a4 && o5.includes(a4)) {
      const t3 = this.processedInputs.find(((t4) => t4.id === a4?.id));
      t3 && (this.rbClick(t3), a4.focus());
    }
  }
  buttonsChanged() {
    this.processedButtons = this.buttons.map(((t2) => "string" == typeof t2 ? { text: t2, role: "cancel" === t2.toLowerCase() ? "cancel" : void 0 } : t2)), this.isButtonGroupWrapped = false, this.checkButtonGroupWrap();
  }
  inputsChanged() {
    const t2 = this.inputs, e4 = t2.find(((t3) => !t3.disabled)), i2 = t2.find(((t3) => t3.checked && !t3.disabled)) || e4, o5 = new Set(t2.map(((t3) => t3.type)));
    o5.has("checkbox") && o5.has("radio") && d(`[ion-alert] - Alert cannot mix input types: ${Array.from(o5.values()).join("/")}. Please see alert docs for more info.`), this.inputType = o5.values().next().value, this.processedInputs = t2.map(((t3, e5) => __spreadProps(__spreadValues({}, t3), { type: t3.type || "text", name: t3.name || `${e5}`, placeholder: t3.placeholder || "", checked: !!t3.checked, disabled: !!t3.disabled, id: t3.id || `alert-input-${this.overlayIndex}-${e5}`, cssClass: t3.cssClass ?? "", attributes: t3.attributes || {}, tabindex: "radio" === t3.type && t3 !== i2 ? -1 : 0 })));
  }
  connectedCallback() {
    I(this.el), this.triggerChanged(), this.setupButtonGroupResizeObserver(), this.setupButtonActiveGesture(), this.presented && q(this.el);
  }
  componentWillLoad() {
    this.htmlAttributes?.id || M(this.el), this.inputsChanged(), this.buttonsChanged();
  }
  disconnectedCallback() {
    this.triggerController.removeClickListener(), this.gesture && (this.gesture.destroy(), this.gesture = void 0), this.presented && V(), this.buttonGroupResizeObserver?.disconnect(), this.buttonGroupResizeObserver = void 0;
  }
  setupButtonActiveGesture() {
    !this.gesture && "ios" === P(this) && this.wrapperEl && (this.gesture = s5(this.wrapperEl, ((t2) => t2.classList.contains("alert-button"))), this.gesture.enable(true));
  }
  componentDidLoad() {
    this.setupButtonActiveGesture(), this.setupButtonGroupResizeObserver(), true === this.isOpen && f((() => this.present())), this.triggerChanged();
  }
  async present() {
    const t2 = await this.lockController.lock();
    await this.delegateController.attachViewToDom(), await J2(this, "alertEnter", H, G2).then((() => {
      if (1 === this.buttons.length && 0 === this.inputs.length) {
        const t3 = this.wrapperEl?.querySelector(".alert-button");
        t3.focus();
      } else this.wrapperEl?.focus();
    })), t2();
  }
  async dismiss(t2, e4) {
    const i2 = await this.lockController.lock(), o5 = await W(this, t2, e4, "alertLeave", L, K);
    return o5 && this.delegateController.removeViewFromDom(), i2(), o5;
  }
  onDidDismiss() {
    return Q(this.el, "ionAlertDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionAlertWillDismiss");
  }
  rbClick(t2) {
    for (const e4 of this.processedInputs) e4.checked = e4 === t2, e4.tabindex = e4 === t2 ? 0 : -1;
    this.activeId = t2.id, nn2(t2.handler, t2), Vn(this);
  }
  cbClick(t2) {
    t2.checked = !t2.checked, nn2(t2.handler, t2), Vn(this);
  }
  async buttonClick(t2) {
    const e4 = t2.role, i2 = this.getValues();
    if (U(e4)) return this.cancelButtonController.setPressedButton(t2), this.dismiss({ values: i2 }, e4);
    const o5 = await this.callButtonHandler(t2, i2);
    return false !== o5 && this.dismiss(__spreadValues({ values: i2 }, o5), t2.role);
  }
  async callButtonHandler(t2, e4) {
    if (t2?.handler) {
      const i2 = await nn2(t2.handler, e4);
      if (false === i2) return false;
      if ("object" == typeof i2) return i2;
    }
    return {};
  }
  getValues() {
    if (0 === this.processedInputs.length) return;
    if ("radio" === this.inputType) {
      const t3 = this.processedInputs.find(((t4) => !!t4.checked));
      return t3 ? t3.value : void 0;
    }
    if ("checkbox" === this.inputType) return this.processedInputs.filter(((t3) => t3.checked)).map(((t3) => t3.value));
    const t2 = {};
    return this.processedInputs.forEach(((e4) => {
      t2[e4.name] = e4.value || "";
    })), t2;
  }
  renderAlertInputs() {
    switch (this.inputType) {
      case "checkbox":
        return this.renderCheckbox();
      case "radio":
        return this.renderRadio();
      default:
        return this.renderInput();
    }
  }
  renderCheckbox() {
    const t2 = this.processedInputs, e4 = P(this);
    return 0 === t2.length ? null : Rt("div", { class: "alert-checkbox-group" }, t2.map(((t3) => {
      const i2 = t3, o5 = { id: i2.id, label: i2.label, startContent: i2.startContent, endContent: i2.endContent, description: i2.description }, r5 = a3(e4, "checkbox"), a4 = o4(e4, "checkbox");
      return Rt("button", { type: "button", onClick: () => this.cbClick(t3), onKeyDown: this.onCheckboxKeydown, "aria-checked": `${t3.checked}`, id: t3.id, disabled: t3.disabled, tabIndex: t3.tabindex, role: "checkbox", class: __spreadProps(__spreadValues({}, r2(t3.cssClass)), { "alert-tappable": true, "alert-checkbox": true, "alert-checkbox-button": true, "ion-focusable": !t3.disabled, "ion-activatable": !t3.disabled, "alert-checkbox-button-disabled": t3.disabled || false }) }, Rt("div", { class: { "alert-button-inner": true, [`checkbox-label-placement-${i2.labelPlacement ?? r5}`]: true, [`checkbox-justify-${i2.justify ?? a4}`]: true } }, Rt("div", { class: "alert-checkbox-icon" }, Rt("div", { class: "alert-checkbox-inner" })), o3(o5, "alert-checkbox-label")), "md" === e4 && Rt("ion-ripple-effect", null));
    })));
  }
  renderRadio() {
    const t2 = this.processedInputs, e4 = P(this);
    return 0 === t2.length ? null : Rt("div", { class: "alert-radio-group", role: "radiogroup", "aria-activedescendant": this.activeId }, t2.map(((t3) => {
      const i2 = t3, o5 = { id: i2.id, label: i2.label, startContent: i2.startContent, endContent: i2.endContent, description: i2.description }, r5 = a3(e4, "radio"), a4 = o4(e4, "radio");
      return Rt("button", { type: "button", onClick: () => this.rbClick(t3), "aria-checked": `${t3.checked}`, disabled: t3.disabled, id: t3.id, tabIndex: t3.tabindex, class: __spreadProps(__spreadValues({}, r2(t3.cssClass)), { "alert-radio-button": true, "alert-tappable": true, "alert-radio": true, "ion-focusable": !t3.disabled, "ion-activatable": !t3.disabled, "alert-radio-button-disabled": t3.disabled || false }), role: "radio" }, Rt("div", { class: { "alert-button-inner": true, [`radio-label-placement-${i2.labelPlacement ?? r5}`]: true, [`radio-justify-${i2.justify ?? a4}`]: true } }, Rt("div", { class: "alert-radio-icon" }, Rt("div", { class: "alert-radio-inner" })), o3(o5, "alert-radio-label")));
    })));
  }
  renderInput() {
    const t2 = this.processedInputs;
    return 0 === t2.length ? null : Rt("div", { class: "alert-input-group" }, t2.map(((t3) => Rt("div", { class: "alert-input-wrapper" }, "textarea" === t3.type ? Rt("textarea", __spreadProps(__spreadValues({ placeholder: t3.placeholder, value: t3.value, id: t3.id, tabIndex: t3.tabindex }, t3.attributes), { disabled: t3.attributes?.disabled ?? t3.disabled, class: Y2(t3), onInput: (e4) => {
      t3.value = e4.target.value, t3.attributes?.onInput && t3.attributes.onInput(e4);
    } })) : Rt("input", __spreadProps(__spreadValues({ placeholder: t3.placeholder, type: t3.type, min: t3.min, max: t3.max, value: t3.value, id: t3.id, tabIndex: t3.tabindex }, t3.attributes), { disabled: t3.attributes?.disabled ?? t3.disabled, class: Y2(t3), onInput: (e4) => {
      t3.value = e4.target.value, t3.attributes?.onInput && t3.attributes.onInput(e4);
    } }))))));
  }
  setupButtonGroupResizeObserver() {
    this.buttonGroupEl && "undefined" != typeof ResizeObserver && (this.buttonGroupResizeObserver?.disconnect(), this.buttonGroupResizeObserver = new ResizeObserver((() => this.checkButtonGroupWrap())), this.buttonGroupResizeObserver.observe(this.buttonGroupEl), this.checkButtonGroupWrap());
  }
  checkButtonGroupWrap() {
    f((() => {
      if (!this.buttonGroupResizeObserver) return;
      const t2 = this.buttonGroupEl;
      if (!t2) return;
      const e4 = Array.from(t2.querySelectorAll(".alert-button"));
      if (e4.length < 2) return void (this.isButtonGroupWrapped = false);
      const i2 = e4[0].offsetTop;
      this.isButtonGroupWrapped = e4.some(((t3) => t3.offsetTop !== i2));
    }));
  }
  renderAlertButtons() {
    const t2 = this.processedButtons, e4 = P(this);
    return Rt("div", { class: { "alert-button-group": true, "alert-button-group-vertical": t2.length > 2 || this.isButtonGroupWrapped }, ref: (t3) => this.buttonGroupEl = t3 }, t2.map(((t3) => Rt("button", __spreadProps(__spreadValues({}, t3.htmlAttributes), { type: "button", id: t3.id, class: M2(t3), tabIndex: 0, onClick: () => this.buttonClick(t3) }), Rt("span", { class: "alert-button-inner" }, t3.text), "md" === e4 && Rt("ion-ripple-effect", null)))));
  }
  renderAlertMessage(t2) {
    const { customHTMLEnabled: e4, message: i2 } = this;
    return e4 ? Rt("div", { id: t2, class: "alert-message", innerHTML: o(i2) }) : Rt("div", { id: t2, class: "alert-message" }, i2);
  }
  render() {
    const { overlayIndex: t2, header: e4, subHeader: i2, message: o5, htmlAttributes: r5 } = this, a4 = P(this), l3 = `alert-${t2}-hdr`, c5 = `alert-${t2}-msg`, d4 = `alert-${t2}-sub-hdr`, p3 = this.inputs.length > 0 || this.buttons.length > 0 ? "alertdialog" : "alert", b3 = e4 && i2 ? `${l3} ${d4}` : e4 ? l3 : i2 ? d4 : null;
    return Rt(_t, { key: "34098847a42a4a3d8247f5ecd5104aa70f4e0776", tabindex: "-1", style: { zIndex: `${2e4 + t2}` }, class: __spreadProps(__spreadValues({}, r2(this.cssClass)), { [a4]: true, "overlay-hidden": true, "alert-translucent": this.translucent }), onIonAlertWillDismiss: this.dispatchCancelHandler, onIonBackdropTap: this.onBackdropTap }, Rt("ion-backdrop", { key: "6cefbd420bea2968a71d618749f02dfc8645e1be", tappable: this.backdropDismiss }), Rt(s3, { key: "13312a9087025a187561c9ced86e59eea48901b6", overlay: this.el, edge: "start" }), Rt("div", __spreadValues({ key: "feb0349ea7f0d3e5a3bda45d5d7d99e82ea06fcf", class: "alert-wrapper ion-overlay-wrapper", role: p3, "aria-modal": "true", "aria-labelledby": b3, "aria-describedby": void 0 !== o5 ? c5 : null, tabindex: "0", ref: (t3) => this.wrapperEl = t3 }, r5), Rt("div", { key: "2fe1d07b673707ea22322e1b932edcb529ee8599", class: "alert-head" }, e4 && Rt("h2", { key: "bcc3b1808b02fc5c1fbd5ac44f70dabe49f487d1", id: l3, class: "alert-title" }, e4), i2 && !e4 && Rt("h2", { key: "e0848101ade1b499bdf66610a2084cba18fd9acf", id: d4, class: "alert-sub-title" }, i2), i2 && e4 && Rt("h3", { key: "aaef7c1d72e80828ae4a70edf12c08d3d80193f3", id: d4, class: "alert-sub-title" }, i2)), this.renderAlertMessage(c5), this.renderAlertInputs(), this.renderAlertButtons()), Rt(s3, { key: "19287f879b40d1c5e5f99b800a63e2b4f5d1b717", overlay: this.el, edge: "end" }));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], buttons: [{ buttonsChanged: 0 }], inputs: [{ inputsChanged: 0 }] };
  }
  static get style() {
    return { ios: '.action-sheet-button-label-has-rich-content.sc-ion-alert-ios,.alert-radio-label-has-rich-content.sc-ion-alert-ios,.alert-checkbox-label-has-rich-content.sc-ion-alert-ios,.select-option-label-has-rich-content.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:16px}.action-sheet-button-label-has-rich-content.sc-ion-alert-ios,.alert-radio-label-has-rich-content.sc-ion-alert-ios,.alert-checkbox-label-has-rich-content.sc-ion-alert-ios,.select-option-content.sc-ion-alert-ios{-ms-flex:1;flex:1}.action-sheet-button-label-text.sc-ion-alert-ios,.alert-checkbox-label-text.sc-ion-alert-ios,.alert-radio-label-text.sc-ion-alert-ios,.select-option-label-text.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:12px}.select-option-start.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:8px}.select-option-description.sc-ion-alert-ios{padding-left:0;padding-right:0;padding-top:5px;padding-bottom:0;display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));font-size:0.75rem}.select-option-label.sc-ion-alert-ios:not(.select-option-label-has-rich-content){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.select-option-label-has-rich-content.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}ion-radio.select-option-has-rich-content.sc-ion-alert-ios::part(label),ion-radio.select-option-has-rich-content.sc-ion-alert-ios [part~="label"],ion-checkbox.select-option-has-rich-content.sc-ion-alert-ios::part(label),ion-checkbox.select-option-has-rich-content.sc-ion-alert-ios [part~="label"],.select-option-content.sc-ion-alert-ios{-ms-flex:1;flex:1;white-space:normal}.select-option-start.sc-ion-alert-ios>ion-avatar.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>ion-img.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>ion-thumbnail.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>img.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>svg.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-avatar.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-img.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-thumbnail.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>img.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>svg.sc-ion-alert-ios{width:44px;height:44px}.select-option-start.sc-ion-alert-ios>ion-icon.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-icon.sc-ion-alert-ios{font-size:28px}.action-sheet-button-label-text.sc-ion-alert-ios{-ms-flex-pack:center;justify-content:center}.select-option-has-rich-content.sc-ion-alert-ios{-webkit-padding-end:16px;padding-inline-end:16px}.sc-ion-alert-ios-h{--min-width:250px;--width:auto;--min-height:auto;--height:auto;--max-height:90%;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;font-family:var(--ion-font-family, inherit);contain:strict;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:1001}.overlay-hidden.sc-ion-alert-ios-h{display:none}.alert-top.sc-ion-alert-ios-h{padding-top:50px;-ms-flex-align:start;align-items:flex-start}.alert-wrapper.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:content;opacity:0;z-index:10}.alert-title.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-sub-title.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-weight:normal}.alert-message.sc-ion-alert-ios,.alert-input-group.sc-ion-alert-ios{-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-overflow-scrolling:touch;overflow-y:auto;overscroll-behavior-y:contain}.alert-checkbox-label.sc-ion-alert-ios,.alert-radio-label.sc-ion-alert-ios{overflow-wrap:anywhere}@media (any-pointer: coarse){.alert-checkbox-group.sc-ion-alert-ios::-webkit-scrollbar,.alert-radio-group.sc-ion-alert-ios::-webkit-scrollbar,.alert-message.sc-ion-alert-ios::-webkit-scrollbar{display:none}}.alert-input.sc-ion-alert-ios{padding-left:0;padding-right:0;padding-top:10px;padding-bottom:10px;width:100%;border:0;background:inherit;font:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}.alert-button-group.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;width:100%}.alert-button-group-vertical.sc-ion-alert-ios{-ms-flex-direction:column;flex-direction:column;-ms-flex-wrap:nowrap;flex-wrap:nowrap}.alert-button.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;border:0;font-size:0.875rem;line-height:1.25rem;z-index:0}.alert-button.ion-focused.sc-ion-alert-ios,.alert-tappable.ion-focused.sc-ion-alert-ios{background:var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6))}.alert-button-inner.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit}.radio-label-placement-start.sc-ion-alert-ios,.checkbox-label-placement-start.sc-ion-alert-ios{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.radio-label-placement-end.sc-ion-alert-ios,.checkbox-label-placement-end.sc-ion-alert-ios{-ms-flex-direction:row;flex-direction:row}.radio-justify-start.sc-ion-alert-ios,.checkbox-justify-start.sc-ion-alert-ios{-ms-flex-pack:start;justify-content:start}.radio-justify-end.sc-ion-alert-ios,.checkbox-justify-end.sc-ion-alert-ios{-ms-flex-pack:end;justify-content:end}.radio-justify-space-between.sc-ion-alert-ios,.checkbox-justify-space-between.sc-ion-alert-ios{-ms-flex-pack:justify;justify-content:space-between}.alert-input-disabled.sc-ion-alert-ios,.alert-checkbox-button-disabled.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios,.alert-radio-button-disabled.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios{cursor:default;opacity:0.5;pointer-events:none}.alert-tappable.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;display:-ms-flexbox;display:flex;width:100%;border:0;background:transparent;font-size:inherit;line-height:initial;text-align:start;-webkit-appearance:none;-moz-appearance:none;appearance:none;contain:content}.alert-button.sc-ion-alert-ios,.alert-checkbox.sc-ion-alert-ios,.alert-input.sc-ion-alert-ios,.alert-radio.sc-ion-alert-ios{outline:none}.alert-radio-icon.sc-ion-alert-ios,.alert-checkbox-icon.sc-ion-alert-ios,.alert-checkbox-inner.sc-ion-alert-ios{-webkit-box-sizing:border-box;box-sizing:border-box}textarea.alert-input.sc-ion-alert-ios{min-height:37px;resize:none}.sc-ion-alert-ios-h{--background:var(--ion-overlay-background-color, var(--ion-color-step-100, var(--ion-background-color-step-100, #f9f9f9)));--max-width:clamp(270px, 16.875rem, 324px);--backdrop-opacity:var(--ion-backdrop-opacity, 0.3);font-size:max(14px, 0.875rem)}.alert-wrapper.sc-ion-alert-ios{border-radius:13px;-webkit-box-shadow:none;box-shadow:none;overflow:hidden}.alert-button.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios{pointer-events:none}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){.alert-translucent.sc-ion-alert-ios-h .alert-wrapper.sc-ion-alert-ios{background:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.9);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}}.alert-head.sc-ion-alert-ios{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:12px;padding-bottom:7px;text-align:center}.alert-title.sc-ion-alert-ios{margin-top:8px;color:var(--ion-text-color, #000);font-size:max(17px, 1.0625rem);font-weight:600}.alert-sub-title.sc-ion-alert-ios{color:var(--ion-color-step-600, var(--ion-text-color-step-400, #666666));font-size:max(14px, 0.875rem)}.alert-message.sc-ion-alert-ios,.alert-input-group.sc-ion-alert-ios{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:0;padding-bottom:21px;color:var(--ion-text-color, #000);font-size:max(13px, 0.8125rem);text-align:center}.alert-message.sc-ion-alert-ios{max-height:240px}.alert-message.sc-ion-alert-ios:empty{padding-left:0;padding-right:0;padding-top:0;padding-bottom:12px}.alert-input.sc-ion-alert-ios{border-radius:7px;margin-top:10px;-webkit-padding-start:7px;padding-inline-start:7px;-webkit-padding-end:7px;padding-inline-end:7px;padding-top:7px;padding-bottom:7px;border:0.55px solid var(--ion-color-step-250, var(--ion-background-color-step-250, #bfbfbf));background-color:var(--ion-background-color, #fff);-webkit-appearance:none;-moz-appearance:none;appearance:none;font-size:1rem}.alert-input.sc-ion-alert-ios::-webkit-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-moz-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios:-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-ms-clear{display:none}.alert-input.sc-ion-alert-ios::-webkit-date-and-time-value{height:18px}.alert-radio-group.sc-ion-alert-ios,.alert-checkbox-group.sc-ion-alert-ios{-ms-scroll-chaining:none;overscroll-behavior:contain;max-height:240px;border-top:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);overflow-y:auto;-webkit-overflow-scrolling:touch}.alert-tappable.sc-ion-alert-ios{min-height:44px}.alert-radio-label.sc-ion-alert-ios{-webkit-padding-start:13px;padding-inline-start:13px;-webkit-padding-end:13px;padding-inline-end:13px;padding-top:13px;padding-bottom:13px;color:var(--ion-text-color, #000)}[aria-checked=true].sc-ion-alert-ios .alert-radio-label.sc-ion-alert-ios{color:var(--ion-color-primary, #0054e9)}.alert-radio-icon.sc-ion-alert-ios{position:relative;-ms-flex-negative:0;flex-shrink:0;min-width:30px}[aria-checked=true].sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{top:-7px;position:absolute;width:6px;height:12px;-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:2px;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-ios .radio-label-placement-end.sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{inset-inline-end:7px}[aria-checked=true].sc-ion-alert-ios .radio-label-placement-start.sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{inset-inline-start:7px}.alert-checkbox-label.sc-ion-alert-ios{-webkit-padding-start:13px;padding-inline-start:13px;-webkit-padding-end:13px;padding-inline-end:13px;padding-top:13px;padding-bottom:13px;color:var(--ion-text-color, #000)}.alert-checkbox-icon.sc-ion-alert-ios{border-radius:50%;margin-top:10px;margin-bottom:10px;position:relative;-ms-flex-negative:0;flex-shrink:0;width:min(1.375rem, 55.836px);height:min(1.375rem, 55.836px);border-width:0.125rem;border-style:solid;border-color:var(--ion-item-border-color, var(--ion-border-color, var(--ion-color-step-250, var(--ion-background-color-step-250, #c8c7cc))));background-color:var(--ion-item-background, var(--ion-background-color, #fff));contain:strict}.checkbox-label-placement-end.sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:6px;margin-inline-end:6px}.checkbox-label-placement-start.sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{-webkit-margin-start:6px;margin-inline-start:6px;-webkit-margin-end:16px;margin-inline-end:16px}[aria-checked=true].sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{border-color:var(--ion-color-primary, #0054e9);background-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{top:calc(min(1.375rem, 55.836px) / 8);position:absolute;width:calc(min(1.375rem, 55.836px) / 6 + 1px);height:calc(min(1.375rem, 55.836px) * 0.5);-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:0.125rem;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-background-color, #fff)}[aria-checked=true].sc-ion-alert-ios .checkbox-label-placement-end.sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{inset-inline-start:calc(min(1.375rem, 55.836px) / 3)}[aria-checked=true].sc-ion-alert-ios .checkbox-label-placement-start.sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{inset-inline-end:calc(min(1.375rem, 55.836px) / 3)}.alert-button-group.sc-ion-alert-ios{-webkit-margin-end:-0.55px;margin-inline-end:-0.55px;-ms-flex-wrap:wrap;flex-wrap:wrap}.alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios{border-right:none}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:none}}[dir=rtl].sc-ion-alert-ios .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:none}@supports selector(:dir(rtl)){.alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child:dir(rtl){border-right:none}}.alert-button.sc-ion-alert-ios{-webkit-padding-start:8px;padding-inline-start:8px;-webkit-padding-end:8px;padding-inline-end:8px;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;border-radius:0;-ms-flex:1 1 auto;flex:1 1 auto;min-width:50%;height:max(44px, 2.75rem);border-top:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);background-color:transparent;color:var(--ion-color-primary, #0054e9);font-size:max(17px, 1.0625rem);overflow:hidden}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:first-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:first-child{border-right:0}}[dir=rtl].sc-ion-alert-ios .alert-button.sc-ion-alert-ios:first-child{border-right:0}@supports selector(:dir(rtl)){.alert-button.sc-ion-alert-ios:first-child:dir(rtl){border-right:0}}.alert-button.sc-ion-alert-ios:last-child{border-right:0;font-weight:bold}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:last-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:last-child{border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}}[dir=rtl].sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}@supports selector(:dir(rtl)){.alert-button.sc-ion-alert-ios:last-child:dir(rtl){border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}}.alert-button.ion-activated.sc-ion-alert-ios{background-color:rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.1)}.alert-button-role-destructive.sc-ion-alert-ios,.alert-button-role-destructive.ion-activated.sc-ion-alert-ios,.alert-button-role-destructive.ion-focused.sc-ion-alert-ios{color:var(--ion-color-danger, #c5000f)}', md: '.action-sheet-button-label-has-rich-content.sc-ion-alert-md,.alert-radio-label-has-rich-content.sc-ion-alert-md,.alert-checkbox-label-has-rich-content.sc-ion-alert-md,.select-option-label-has-rich-content.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:16px}.action-sheet-button-label-has-rich-content.sc-ion-alert-md,.alert-radio-label-has-rich-content.sc-ion-alert-md,.alert-checkbox-label-has-rich-content.sc-ion-alert-md,.select-option-content.sc-ion-alert-md{-ms-flex:1;flex:1}.action-sheet-button-label-text.sc-ion-alert-md,.alert-checkbox-label-text.sc-ion-alert-md,.alert-radio-label-text.sc-ion-alert-md,.select-option-label-text.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:12px}.select-option-start.sc-ion-alert-md,.select-option-end.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:8px}.select-option-description.sc-ion-alert-md{padding-left:0;padding-right:0;padding-top:5px;padding-bottom:0;display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));font-size:0.75rem}.select-option-label.sc-ion-alert-md:not(.select-option-label-has-rich-content){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.select-option-label-has-rich-content.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}ion-radio.select-option-has-rich-content.sc-ion-alert-md::part(label),ion-radio.select-option-has-rich-content.sc-ion-alert-md [part~="label"],ion-checkbox.select-option-has-rich-content.sc-ion-alert-md::part(label),ion-checkbox.select-option-has-rich-content.sc-ion-alert-md [part~="label"],.select-option-content.sc-ion-alert-md{-ms-flex:1;flex:1;white-space:normal}.select-option-start.sc-ion-alert-md>ion-avatar.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-avatar.sc-ion-alert-md{width:40px;height:40px}.select-option-start.sc-ion-alert-md>ion-icon.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-icon.sc-ion-alert-md{font-size:24px}.select-option-start.sc-ion-alert-md>ion-img.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>img.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>svg.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>ion-thumbnail.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-img.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>img.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>svg.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-thumbnail.sc-ion-alert-md{width:56px;height:56px}.select-option-start.sc-ion-alert-md>video.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>video.sc-ion-alert-md{width:114px;height:56px}.sc-ion-alert-md-h{--min-width:250px;--width:auto;--min-height:auto;--height:auto;--max-height:90%;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;font-family:var(--ion-font-family, inherit);contain:strict;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:1001}.overlay-hidden.sc-ion-alert-md-h{display:none}.alert-top.sc-ion-alert-md-h{padding-top:50px;-ms-flex-align:start;align-items:flex-start}.alert-wrapper.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:content;opacity:0;z-index:10}.alert-title.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-sub-title.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-weight:normal}.alert-message.sc-ion-alert-md,.alert-input-group.sc-ion-alert-md{-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-overflow-scrolling:touch;overflow-y:auto;overscroll-behavior-y:contain}.alert-checkbox-label.sc-ion-alert-md,.alert-radio-label.sc-ion-alert-md{overflow-wrap:anywhere}@media (any-pointer: coarse){.alert-checkbox-group.sc-ion-alert-md::-webkit-scrollbar,.alert-radio-group.sc-ion-alert-md::-webkit-scrollbar,.alert-message.sc-ion-alert-md::-webkit-scrollbar{display:none}}.alert-input.sc-ion-alert-md{padding-left:0;padding-right:0;padding-top:10px;padding-bottom:10px;width:100%;border:0;background:inherit;font:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}.alert-button-group.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;width:100%}.alert-button-group-vertical.sc-ion-alert-md{-ms-flex-direction:column;flex-direction:column;-ms-flex-wrap:nowrap;flex-wrap:nowrap}.alert-button.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;border:0;font-size:0.875rem;line-height:1.25rem;z-index:0}.alert-button.ion-focused.sc-ion-alert-md,.alert-tappable.ion-focused.sc-ion-alert-md{background:var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6))}.alert-button-inner.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit}.radio-label-placement-start.sc-ion-alert-md,.checkbox-label-placement-start.sc-ion-alert-md{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.radio-label-placement-end.sc-ion-alert-md,.checkbox-label-placement-end.sc-ion-alert-md{-ms-flex-direction:row;flex-direction:row}.radio-justify-start.sc-ion-alert-md,.checkbox-justify-start.sc-ion-alert-md{-ms-flex-pack:start;justify-content:start}.radio-justify-end.sc-ion-alert-md,.checkbox-justify-end.sc-ion-alert-md{-ms-flex-pack:end;justify-content:end}.radio-justify-space-between.sc-ion-alert-md,.checkbox-justify-space-between.sc-ion-alert-md{-ms-flex-pack:justify;justify-content:space-between}.alert-input-disabled.sc-ion-alert-md,.alert-checkbox-button-disabled.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md,.alert-radio-button-disabled.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md{cursor:default;opacity:0.5;pointer-events:none}.alert-tappable.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;display:-ms-flexbox;display:flex;width:100%;border:0;background:transparent;font-size:inherit;line-height:initial;text-align:start;-webkit-appearance:none;-moz-appearance:none;appearance:none;contain:content}.alert-button.sc-ion-alert-md,.alert-checkbox.sc-ion-alert-md,.alert-input.sc-ion-alert-md,.alert-radio.sc-ion-alert-md{outline:none}.alert-radio-icon.sc-ion-alert-md,.alert-checkbox-icon.sc-ion-alert-md,.alert-checkbox-inner.sc-ion-alert-md{-webkit-box-sizing:border-box;box-sizing:border-box}textarea.alert-input.sc-ion-alert-md{min-height:37px;resize:none}.sc-ion-alert-md-h{--background:var(--ion-overlay-background-color, var(--ion-background-color, #fff));--max-width:280px;--backdrop-opacity:var(--ion-backdrop-opacity, 0.32);font-size:0.875rem}.alert-wrapper.sc-ion-alert-md{border-radius:4px;-webkit-box-shadow:0 11px 15px -7px rgba(0, 0, 0, 0.2), 0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12);box-shadow:0 11px 15px -7px rgba(0, 0, 0, 0.2), 0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12)}.alert-head.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:24px;padding-inline-end:24px;padding-top:20px;padding-bottom:15px;text-align:start}.alert-title.sc-ion-alert-md{color:var(--ion-text-color, #000);font-size:1.25rem;font-weight:500}.alert-sub-title.sc-ion-alert-md{color:var(--ion-text-color, #000);font-size:1rem}.alert-message.sc-ion-alert-md,.alert-input-group.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:24px;padding-inline-end:24px;padding-top:20px;padding-bottom:20px;color:var(--ion-color-step-550, var(--ion-text-color-step-450, #737373))}.alert-message.sc-ion-alert-md{font-size:1rem}@media screen and (max-width: 767px){.alert-message.sc-ion-alert-md{max-height:266px}}.alert-message.sc-ion-alert-md:empty{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-head.sc-ion-alert-md+.alert-message.sc-ion-alert-md{padding-top:0}.alert-input.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:5px;border-bottom:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));color:var(--ion-text-color, #000)}.alert-input.sc-ion-alert-md::-webkit-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-moz-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md:-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-ms-clear{display:none}.alert-input.sc-ion-alert-md:focus{margin-bottom:4px;border-bottom:2px solid var(--ion-color-primary, #0054e9)}.alert-radio-group.sc-ion-alert-md,.alert-checkbox-group.sc-ion-alert-md{position:relative;border-top:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));border-bottom:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));overflow:auto}@media screen and (max-width: 767px){.alert-radio-group.sc-ion-alert-md,.alert-checkbox-group.sc-ion-alert-md{max-height:266px}}.alert-tappable.sc-ion-alert-md{position:relative;min-height:48px}.alert-radio-label.sc-ion-alert-md{padding-top:13px;padding-bottom:13px;max-width:calc(100% - 20px);color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));font-size:1rem}.radio-label-placement-end.sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{-webkit-padding-start:56px;padding-inline-start:56px;-webkit-padding-end:24px;padding-inline-end:24px}.radio-label-placement-start.sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:56px;padding-inline-end:56px}.alert-radio-icon.sc-ion-alert-md{top:0;border-radius:50%;display:block;position:relative;-ms-flex-negative:0;flex-shrink:0;width:20px;height:20px;border-width:2px;border-style:solid;border-color:var(--ion-color-step-550, var(--ion-background-color-step-550, #737373))}.radio-label-placement-end.sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{inset-inline-start:24px}.radio-label-placement-start.sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{inset-inline-end:24px}.alert-radio-inner.sc-ion-alert-md{top:3px;border-radius:50%;position:absolute;width:10px;height:10px;-webkit-transform:scale3d(0, 0, 0);transform:scale3d(0, 0, 0);-webkit-transition:-webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:-webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:transform 280ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);background-color:var(--ion-color-primary, #0054e9)}.alert-radio-inner.sc-ion-alert-md{inset-inline-start:3px}[aria-checked=true].sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626))}[aria-checked=true].sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{border-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-md .alert-radio-inner.sc-ion-alert-md{-webkit-transform:scale3d(1, 1, 1);transform:scale3d(1, 1, 1)}.alert-checkbox-label.sc-ion-alert-md{padding-top:13px;padding-bottom:13px;max-width:calc(100% - 16px);color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));font-size:1rem}.checkbox-label-placement-end.sc-ion-alert-md .alert-checkbox-label.sc-ion-alert-md{-webkit-padding-start:56px;padding-inline-start:56px;-webkit-padding-end:24px;padding-inline-end:24px}.checkbox-label-placement-start.sc-ion-alert-md .alert-checkbox-label.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:56px;padding-inline-end:56px}.alert-checkbox-icon.sc-ion-alert-md{top:0;border-radius:2px;position:relative;-ms-flex-negative:0;flex-shrink:0;width:16px;height:16px;border-width:2px;border-style:solid;border-color:var(--ion-color-step-550, var(--ion-background-color-step-550, #737373));contain:strict}.checkbox-label-placement-end.sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{inset-inline-start:24px}.checkbox-label-placement-start.sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{inset-inline-end:24px}[aria-checked=true].sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{border-color:var(--ion-color-primary, #0054e9);background-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-md .alert-checkbox-inner.sc-ion-alert-md{top:0;position:absolute;width:6px;height:10px;-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:2px;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-color-primary-contrast, #fff)}[aria-checked=true].sc-ion-alert-md .alert-checkbox-inner.sc-ion-alert-md{inset-inline-start:3px}.alert-button-group.sc-ion-alert-md{-webkit-padding-start:8px;padding-inline-start:8px;-webkit-padding-end:8px;padding-inline-end:8px;padding-top:8px;padding-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-wrap:wrap-reverse;flex-wrap:wrap-reverse;-ms-flex-pack:end;justify-content:flex-end}.alert-button.sc-ion-alert-md{border-radius:2px;-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:8px;margin-inline-end:8px;margin-top:0;margin-bottom:0;-webkit-padding-start:10px;padding-inline-start:10px;-webkit-padding-end:10px;padding-inline-end:10px;padding-top:10px;padding-bottom:10px;position:relative;background-color:transparent;color:var(--ion-color-primary, #0054e9);font-weight:500;text-align:end;text-transform:uppercase;overflow:hidden}.alert-button-group.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md{-ms-flex-pack:end;justify-content:flex-end}@media screen and (min-width: 768px){.sc-ion-alert-md-h{--max-width:min(100vw - 96px, 560px);--max-height:min(100vh - 96px, 560px)}}' };
  }
}, [34, "ion-alert", { overlayIndex: [2, "overlay-index"], delegate: [16], hasController: [4, "has-controller"], keyboardClose: [4, "keyboard-close"], enterAnimation: [16], leaveAnimation: [16], cssClass: [1, "css-class"], header: [1], subHeader: [1, "sub-header"], message: [1], buttons: [16], inputs: [1040], backdropDismiss: [4, "backdrop-dismiss"], translucent: [4], animated: [4], htmlAttributes: [16], isOpen: [4, "is-open"], trigger: [1], isButtonGroupWrapped: [32], present: [64], dismiss: [64], onDidDismiss: [64], onWillDismiss: [64] }, [[4, "keydown", "onKeydown"]], { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], buttons: [{ buttonsChanged: 0 }], inputs: [{ inputsChanged: 0 }] }]);
var Y2 = (t2) => __spreadValues(__spreadValues({ "alert-input": true, "alert-input-disabled": (t2.attributes?.disabled ?? t2.disabled) || false }, r2(t2.cssClass)), r2(t2.attributes ? t2.attributes.class?.toString() : ""));
var M2 = (t2) => __spreadValues({ "alert-button": true, "ion-focusable": true, "ion-activatable": true, [`alert-button-role-${t2.role}`]: void 0 !== t2.role }, r2(t2.cssClass));
function S2() {
  "undefined" != typeof customElements && ["ion-alert", "ion-backdrop", "ion-ripple-effect"].forEach(((t2) => {
    switch (t2) {
      case "ion-alert":
        customElements.get(re(t2)) || customElements.define(re(t2), R);
        break;
      case "ion-backdrop":
        customElements.get(re(t2)) || e2();
        break;
      case "ion-ripple-effect":
        customElements.get(re(t2)) || u2();
    }
  }));
}

// node_modules/@ionic/core/components/ion-alert.js
var p2 = S2;

// node_modules/@ionic/angular/dist/standalone/providers/alert-controller.js
var AlertController = class _AlertController extends OverlayBaseController {
  constructor() {
    super(T);
    p2();
  }
  /** @nocollapse */
  static \u0275fac = function AlertController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertController)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AlertController,
    factory: _AlertController.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertController, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// node_modules/@ionic/core/components/ion-toast.js
var P2 = (t2, o5) => Math.floor(t2 / 2 - o5 / 2);
var A2 = (t2, o5) => {
  const e4 = r(), i2 = r(), { position: a4, top: s7, bottom: n5 } = o5, r5 = m(t2).querySelector(".toast-wrapper");
  switch (i2.addElement(r5), a4) {
    case "top":
      i2.fromTo("transform", "translateY(-100%)", `translateY(${s7})`);
      break;
    case "middle":
      const o6 = P2(t2.clientHeight, r5.clientHeight);
      r5.style.top = o6 + "px", i2.fromTo("opacity", 0.01, 1);
      break;
    default:
      i2.fromTo("transform", "translateY(100%)", `translateY(${n5})`);
  }
  return e4.easing("cubic-bezier(.155,1.105,.295,1.12)").duration(400).addAnimation(i2);
};
var G3 = (t2, o5) => {
  const e4 = r(), i2 = r(), { position: a4, top: s7, bottom: n5 } = o5, r5 = m(t2).querySelector(".toast-wrapper");
  switch (i2.addElement(r5), a4) {
    case "top":
      i2.fromTo("transform", `translateY(${s7})`, "translateY(-100%)");
      break;
    case "middle":
      i2.fromTo("opacity", 0.99, 0);
      break;
    default:
      i2.fromTo("transform", `translateY(${n5})`, "translateY(100%)");
  }
  return e4.easing("cubic-bezier(.36,.66,.04,1)").duration(300).addAnimation(i2);
};
var I3 = (t2, o5) => {
  const e4 = r(), i2 = r(), { position: a4, top: s7, bottom: n5 } = o5, r5 = m(t2).querySelector(".toast-wrapper");
  switch (i2.addElement(r5), a4) {
    case "top":
      r5.style.setProperty("transform", `translateY(${s7})`), i2.fromTo("opacity", 0.01, 1);
      break;
    case "middle":
      const o6 = P2(t2.clientHeight, r5.clientHeight);
      r5.style.top = o6 + "px", i2.fromTo("opacity", 0.01, 1);
      break;
    default:
      r5.style.setProperty("transform", `translateY(${n5})`), i2.fromTo("opacity", 0.01, 1);
  }
  return e4.easing("cubic-bezier(.36,.66,.04,1)").duration(400).addAnimation(i2);
};
var W2 = (t2) => {
  const o5 = r(), e4 = r(), i2 = m(t2).querySelector(".toast-wrapper");
  return e4.addElement(i2).fromTo("opacity", 0.99, 0), o5.easing("cubic-bezier(.36,.66,.04,1)").duration(300).addAnimation(e4);
};
var H2 = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.__attachShadow(), this.didPresent = nn(this, "ionToastDidPresent", 7), this.willPresent = nn(this, "ionToastWillPresent", 7), this.willDismiss = nn(this, "ionToastWillDismiss", 7), this.didDismiss = nn(this, "ionToastDidDismiss", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.delegateController = dn(this), this.lockController = t(), this.triggerController = cn(), this.cancelButtonController = ln(), this.customHTMLEnabled = e.get("innerHTMLTemplatesEnabled", s), this.presented = false, this.revealContentToScreenReader = false, this.hasController = false, this.duration = e.getNumber("toastDuration", 0), this.layout = "baseline", this.keyboardClose = false, this.position = "bottom", this.translucent = false, this.animated = true, this.isOpen = false, this.dispatchCancelHandler = (t3) => {
      if (U(t3.detail.role)) {
        const t4 = this.cancelButtonController.getCancelButton(this.getButtons());
        this.callButtonHandler(t4);
      }
    }, this.createSwipeGesture = (t3) => {
      const o5 = this.gesture = ((t4, o6, e4) => {
        const i2 = m(t4).querySelector(".toast-wrapper"), a4 = t4.clientHeight, s7 = i2.getBoundingClientRect();
        let n5 = 0;
        const r5 = "middle" === t4.position ? 0.5 : 0, d4 = "top" === t4.position ? -1 : 1, l3 = P2(a4, s7.height), c5 = [{ offset: 0, transform: `translateY(-${l3 + s7.height}px)` }, { offset: 0.5, transform: "translateY(0px)" }, { offset: 1, transform: `translateY(${l3 + s7.height}px)` }], h3 = r("toast-swipe-to-dismiss-animation").addElement(i2).duration(100);
        switch (t4.position) {
          case "middle":
            n5 = a4 + s7.height, h3.keyframes(c5), h3.progressStart(true, 0.5);
            break;
          case "top":
            n5 = s7.bottom, h3.keyframes([{ offset: 0, transform: `translateY(${o6.top})` }, { offset: 1, transform: "translateY(-100%)" }]), h3.progressStart(true, 0);
            break;
          default:
            n5 = a4 - s7.top, h3.keyframes([{ offset: 0, transform: `translateY(${o6.bottom})` }, { offset: 1, transform: "translateY(100%)" }]), h3.progressStart(true, 0);
        }
        const b3 = (t5) => t5 * d4 / n5, u3 = n({ el: i2, gestureName: "toast-swipe-to-dismiss", gesturePriority: rn, direction: "y", onMove: (t5) => {
          const o7 = r5 + b3(t5.deltaY);
          h3.progressStep(o7);
        }, onEnd: (o7) => {
          const a5 = o7.velocityY, s8 = (o7.deltaY + 1e3 * a5) / n5 * d4;
          u3.enable(false);
          let r6 = true, p3 = 1, m4 = 0, g2 = 0;
          if ("middle" === t4.position) {
            r6 = s8 >= 0.25 || s8 <= -0.25, p3 = 1, m4 = 0;
            const t5 = i2.getBoundingClientRect(), e5 = t5.top - l3, a6 = (l3 + t5.height) * (o7.deltaY <= 0 ? -1 : 1);
            h3.keyframes([{ offset: 0, transform: `translateY(${e5 + "px"})` }, { offset: 1, transform: `translateY(${r6 ? a6 + "px" : "0px"})` }]), g2 = a6 - e5;
          } else r6 = s8 >= 0.5, p3 = r6 ? 1 : 0, m4 = b3(o7.deltaY), g2 = (r6 ? 1 - m4 : m4) * n5;
          const f4 = Math.min(Math.abs(g2) / Math.abs(a5), 200);
          h3.onFinish((() => {
            r6 ? (e4(), h3.destroy()) : ("middle" === t4.position ? h3.keyframes(c5).progressStart(true, 0.5) : h3.progressStart(true, 0), u3.enable(true));
          }), { oneTimeCallback: true }).progressEnd(p3, m4, f4);
        } });
        return u3;
      })(this.el, t3, (() => {
        this.dismiss(void 0, sn);
      }));
      o5.enable(true);
    }, this.destroySwipeGesture = () => {
      const { gesture: t3 } = this;
      void 0 !== t3 && (t3.destroy(), this.gesture = void 0);
    }, this.prefersSwipeGesture = () => {
      const { swipeGesture: t3 } = this;
      return "vertical" === t3;
    };
  }
  swipeGestureChanged() {
    this.destroySwipeGesture(), this.presented && this.prefersSwipeGesture() && this.createSwipeGesture(this.lastPresentedPosition);
  }
  onIsOpenChange(t2, o5) {
    true === t2 && false === o5 ? this.present() : false === t2 && true === o5 && this.dismiss();
  }
  triggerChanged() {
    const { trigger: t2, el: o5, triggerController: e4 } = this;
    t2 && e4.addClickListener(o5, t2);
  }
  connectedCallback() {
    I(this.el), this.triggerChanged();
  }
  disconnectedCallback() {
    this.triggerController.removeClickListener();
  }
  componentWillLoad() {
    this.htmlAttributes?.id || M(this.el);
  }
  componentDidLoad() {
    true === this.isOpen && f((() => this.present())), this.triggerChanged();
  }
  async present() {
    const o5 = await this.lockController.lock();
    await this.delegateController.attachViewToDom();
    const { el: e4, position: i2 } = this, a4 = (function(o6, e5, i3, a5) {
      let s7;
      if (s7 = "md" === i3 ? "top" === o6 ? 8 : -8 : "top" === o6 ? 10 : -10, e5 && d2) {
        !(function(o7, e6) {
          null === o7.offsetParent && d("[ion-toast] - The positionAnchor element for ion-toast was found in the DOM, but appears to be hidden. This may lead to unexpected positioning of the toast.", e6);
        })(e5, a5);
        const i4 = e5.getBoundingClientRect();
        return "top" === o6 ? s7 += i4.bottom : "bottom" === o6 && (s7 -= d2.innerHeight - i4.top), { top: s7 + "px", bottom: s7 + "px" };
      }
      return { top: `calc(${s7}px + var(--ion-safe-area-top, 0px))`, bottom: `calc(${s7}px - var(--ion-safe-area-bottom, 0px))` };
    })(i2, this.getAnchorElement(), P(this), e4);
    this.lastPresentedPosition = a4, await J2(this, "toastEnter", A2, I3, { position: i2, top: a4.top, bottom: a4.bottom }), this.revealContentToScreenReader = true, this.duration > 0 && (this.durationTimeout = setTimeout((() => this.dismiss(void 0, "timeout")), this.duration)), this.prefersSwipeGesture() && this.createSwipeGesture(a4), o5();
  }
  async dismiss(t2, o5) {
    const e4 = await this.lockController.lock(), { durationTimeout: i2, position: a4, lastPresentedPosition: s7 } = this;
    i2 && clearTimeout(i2);
    const n5 = await W(this, t2, o5, "toastLeave", G3, W2, { position: a4, top: s7?.top ?? "", bottom: s7?.bottom ?? "" });
    return n5 && (this.delegateController.removeViewFromDom(), this.revealContentToScreenReader = false), this.lastPresentedPosition = void 0, this.destroySwipeGesture(), e4(), n5;
  }
  onDidDismiss() {
    return Q(this.el, "ionToastDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionToastWillDismiss");
  }
  getButtons() {
    return this.buttons ? this.buttons.map(((t2) => "string" == typeof t2 ? { text: t2 } : t2)) : [];
  }
  getAnchorElement() {
    const { position: o5, positionAnchor: i2, el: a4 } = this;
    if (void 0 !== i2) if ("middle" !== o5 || void 0 === i2) {
      if ("string" == typeof i2) {
        const o6 = document.getElementById(i2);
        return null === o6 ? void d(`[ion-toast] - An anchor element with an ID of "${i2}" was not found in the DOM.`, a4) : o6;
      }
      if (i2 instanceof A) return i2;
      d("[ion-toast] - Invalid positionAnchor value:", i2, a4);
    } else d('[ion-toast] - The positionAnchor property is ignored when using position="middle".', this.el);
  }
  async buttonClick(t2) {
    const o5 = t2.role;
    return U(o5) ? (this.cancelButtonController.setPressedButton(t2), this.dismiss(void 0, o5)) : await this.callButtonHandler(t2) ? this.dismiss(void 0, o5) : Promise.resolve();
  }
  async callButtonHandler(t2) {
    if (t2?.handler) try {
      if (false === await nn2(t2.handler)) return false;
    } catch (t3) {
      h("[ion-toast] - Exception in callButtonHandler:", t3);
    }
    return true;
  }
  renderButtons(t2, o5) {
    if (0 === t2.length) return;
    const e4 = P(this);
    return Rt("div", { class: { "toast-button-group": true, ["toast-button-group-" + o5]: true } }, t2.map(((t3) => Rt("button", __spreadProps(__spreadValues({}, t3.htmlAttributes), { type: "button", class: L2(t3), tabIndex: 0, onClick: () => this.buttonClick(t3), part: S3(t3) }), Rt("div", { class: "toast-button-inner" }, t3.icon && Rt("ion-icon", { "aria-hidden": "true", icon: t3.icon, slot: void 0 === t3.text ? "icon-only" : void 0, class: "toast-button-icon" }), t3.text), "md" === e4 && Rt("ion-ripple-effect", { type: void 0 !== t3.icon && void 0 === t3.text ? "unbounded" : "bounded" })))));
  }
  renderToastMessage(t2, o5 = null) {
    const { customHTMLEnabled: e4, message: i2 } = this;
    return e4 ? Rt("div", { key: t2, "aria-hidden": o5, class: "toast-message", part: "message", innerHTML: o(i2) }) : Rt("div", { key: t2, "aria-hidden": o5, class: "toast-message", part: "message" }, i2);
  }
  renderHeader(t2, o5 = null) {
    return Rt("div", { key: t2, class: "toast-header", "aria-hidden": o5, part: "header" }, this.header);
  }
  render() {
    const { layout: o5, el: e4, revealContentToScreenReader: i2, header: a4, message: s7 } = this, d4 = this.getButtons(), l3 = d4.filter(((t2) => "start" === t2.side)), p3 = d4.filter(((t2) => "start" !== t2.side)), c5 = P(this), h3 = { "toast-wrapper": true, ["toast-" + this.position]: true, ["toast-layout-" + o5]: true };
    return "stacked" === o5 && l3.length > 0 && p3.length > 0 && d("[ion-toast] - This toast is using start and end buttons with the stacked toast layout. We recommend following the best practice of using either start or end buttons with the stacked toast layout.", e4), Rt(_t, __spreadProps(__spreadValues({ key: "0f9584d20e110965100fd14f90bb8c22dba885f9", tabindex: "-1" }, this.htmlAttributes), { style: { zIndex: "" + (6e4 + this.overlayIndex) }, class: o2(this.color, __spreadProps(__spreadValues({ [c5]: true }, r2(this.cssClass)), { "overlay-hidden": true, "toast-translucent": this.translucent })), onIonToastWillDismiss: this.dispatchCancelHandler }), Rt("div", { key: "29d99bb085ce1f000ce6fe6db207502dc020b55b", class: h3, part: "wrapper" }, Rt("div", { key: "915ea476bf2cf9bbbd1e555b016202de67150bb5", class: "toast-container", part: "container" }, this.renderButtons(l3, "start"), void 0 !== this.icon && Rt("ion-icon", { key: "a07aae4c41aa8abf8f45186267b6c3aceb3cebed", class: "toast-icon", part: "icon", icon: this.icon, lazy: false, "aria-hidden": "true" }), Rt("div", { key: "4730a5b6b29a28be79649c0882092030f4656477", class: "toast-content", part: "content", role: "status", "aria-atomic": "true", "aria-live": "polite" }, !i2 && void 0 !== a4 && this.renderHeader("oldHeader", "true"), !i2 && void 0 !== s7 && this.renderToastMessage("oldMessage", "true"), i2 && void 0 !== a4 && this.renderHeader("header"), i2 && void 0 !== s7 && this.renderToastMessage("header")), this.renderButtons(p3, "end"))));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { swipeGesture: [{ swipeGestureChanged: 0 }], isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }] };
  }
  static get style() {
    return { ios: ":host{--border-width:0;--border-style:none;--border-color:initial;--box-shadow:none;--min-width:auto;--width:auto;--min-height:auto;--height:auto;--max-height:auto;--white-space:normal;top:0;display:block;position:absolute;width:100%;height:100%;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);contain:strict;z-index:1001;pointer-events:none}:host{inset-inline-start:0}:host(.overlay-hidden){display:none}:host(.ion-color){--button-color:inherit;color:var(--ion-color-contrast)}:host(.ion-color) .toast-button-cancel{color:inherit}:host(.ion-color) .toast-wrapper{background:var(--ion-color-base)}.toast-wrapper{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);pointer-events:auto}.toast-wrapper{inset-inline-start:var(--start);inset-inline-end:var(--end)}.toast-wrapper.toast-top{-webkit-transform:translate3d(0,  -100%,  0);transform:translate3d(0,  -100%,  0);top:0}.toast-wrapper.toast-bottom{-webkit-transform:translate3d(0,  100%,  0);transform:translate3d(0,  100%,  0);bottom:0}.toast-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;height:inherit;min-height:inherit;max-height:inherit;contain:content}.toast-layout-stacked .toast-container{-ms-flex-wrap:wrap;flex-wrap:wrap}.toast-layout-baseline .toast-content{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center}.toast-icon{-webkit-margin-start:16px;margin-inline-start:16px}.toast-content{-ms-flex:1;flex:1;min-width:0}.toast-message{-ms-flex:1;flex:1;white-space:var(--white-space)}.toast-button-group{display:-ms-flexbox;display:flex}.toast-layout-stacked .toast-button-group{-ms-flex-pack:end;justify-content:end;width:100%}.toast-button{border:0;outline:none;color:var(--button-color);z-index:0}.toast-icon,.toast-button-icon{font-size:1.4em}.toast-button-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}@media (any-hover: hover){.toast-button:hover{cursor:pointer}}:host{--background:var(--ion-color-step-50, var(--ion-background-color-step-50, #f2f2f2));--border-radius:14px;--button-color:var(--ion-color-primary, #0054e9);--color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));--max-width:700px;--max-height:478px;--start:10px;--end:10px;font-size:clamp(14px, 0.875rem, 43.4px)}.toast-wrapper{-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;margin-top:auto;margin-bottom:auto;display:block;position:absolute;z-index:10}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){:host(.toast-translucent) .toast-wrapper{background:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.8);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}:host(.ion-color.toast-translucent) .toast-wrapper{background:rgba(var(--ion-color-base-rgb), 0.8)}}.toast-wrapper.toast-middle{opacity:0.01}.toast-content{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:15px;padding-bottom:15px}.toast-header{margin-bottom:2px;font-weight:500}.toast-button{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:10px;padding-bottom:10px;min-height:44px;-webkit-transition:background-color, opacity 100ms linear;transition:background-color, opacity 100ms linear;border:0;background-color:transparent;font-family:var(--ion-font-family);font-size:clamp(17px, 1.0625rem, 21.998px);font-weight:500;overflow:hidden}.toast-button.ion-activated{opacity:0.4}@media (any-hover: hover){.toast-button:hover{opacity:0.6}}", md: ":host{--border-width:0;--border-style:none;--border-color:initial;--box-shadow:none;--min-width:auto;--width:auto;--min-height:auto;--height:auto;--max-height:auto;--white-space:normal;top:0;display:block;position:absolute;width:100%;height:100%;outline:none;color:var(--color);font-family:var(--ion-font-family, inherit);contain:strict;z-index:1001;pointer-events:none}:host{inset-inline-start:0}:host(.overlay-hidden){display:none}:host(.ion-color){--button-color:inherit;color:var(--ion-color-contrast)}:host(.ion-color) .toast-button-cancel{color:inherit}:host(.ion-color) .toast-wrapper{background:var(--ion-color-base)}.toast-wrapper{border-radius:var(--border-radius);width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);background:var(--background);-webkit-box-shadow:var(--box-shadow);box-shadow:var(--box-shadow);pointer-events:auto}.toast-wrapper{inset-inline-start:var(--start);inset-inline-end:var(--end)}.toast-wrapper.toast-top{-webkit-transform:translate3d(0,  -100%,  0);transform:translate3d(0,  -100%,  0);top:0}.toast-wrapper.toast-bottom{-webkit-transform:translate3d(0,  100%,  0);transform:translate3d(0,  100%,  0);bottom:0}.toast-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;height:inherit;min-height:inherit;max-height:inherit;contain:content}.toast-layout-stacked .toast-container{-ms-flex-wrap:wrap;flex-wrap:wrap}.toast-layout-baseline .toast-content{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center}.toast-icon{-webkit-margin-start:16px;margin-inline-start:16px}.toast-content{-ms-flex:1;flex:1;min-width:0}.toast-message{-ms-flex:1;flex:1;white-space:var(--white-space)}.toast-button-group{display:-ms-flexbox;display:flex}.toast-layout-stacked .toast-button-group{-ms-flex-pack:end;justify-content:end;width:100%}.toast-button{border:0;outline:none;color:var(--button-color);z-index:0}.toast-icon,.toast-button-icon{font-size:1.4em}.toast-button-inner{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}@media (any-hover: hover){.toast-button:hover{cursor:pointer}}:host{--background:var(--ion-color-step-800, var(--ion-background-color-step-800, #333333));--border-radius:4px;--box-shadow:0 3px 5px -1px rgba(0, 0, 0, 0.2), 0 6px 10px 0 rgba(0, 0, 0, 0.14), 0 1px 18px 0 rgba(0, 0, 0, 0.12);--button-color:var(--ion-color-primary, #0054e9);--color:var(--ion-color-step-50, var(--ion-text-color-step-950, #f2f2f2));--max-width:700px;--start:8px;--end:8px;font-size:0.875rem}.toast-wrapper{-webkit-margin-start:auto;margin-inline-start:auto;-webkit-margin-end:auto;margin-inline-end:auto;margin-top:auto;margin-bottom:auto;display:block;position:absolute;opacity:0.01;z-index:10}.toast-content{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:14px;padding-bottom:14px}.toast-header{margin-bottom:2px;font-weight:500;line-height:1.25rem}.toast-message{line-height:1.25rem}.toast-layout-baseline .toast-button-group-start{-webkit-margin-start:8px;margin-inline-start:8px}.toast-layout-stacked .toast-button-group-start{-webkit-margin-end:8px;margin-inline-end:8px;margin-top:8px}.toast-layout-baseline .toast-button-group-end{-webkit-margin-end:8px;margin-inline-end:8px}.toast-layout-stacked .toast-button-group-end{-webkit-margin-end:8px;margin-inline-end:8px;margin-bottom:8px}.toast-button{-webkit-padding-start:15px;padding-inline-start:15px;-webkit-padding-end:15px;padding-inline-end:15px;padding-top:10px;padding-bottom:10px;position:relative;background-color:transparent;font-family:var(--ion-font-family);font-size:0.875rem;font-weight:500;letter-spacing:0.84px;text-transform:uppercase;overflow:hidden}.toast-button-cancel{color:var(--ion-color-step-100, var(--ion-text-color-step-900, #e6e6e6))}.toast-button-icon-only{border-radius:50%;-webkit-padding-start:9px;padding-inline-start:9px;-webkit-padding-end:9px;padding-inline-end:9px;padding-top:9px;padding-bottom:9px;width:36px;height:36px}@media (any-hover: hover){.toast-button:hover{background-color:rgba(var(--ion-color-primary-rgb, 0, 84, 233), 0.08)}.toast-button-cancel:hover{background-color:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.08)}}" };
  }
}, [33, "ion-toast", { overlayIndex: [2, "overlay-index"], delegate: [16], hasController: [4, "has-controller"], color: [513], enterAnimation: [16], leaveAnimation: [16], cssClass: [1, "css-class"], duration: [2], header: [1], layout: [1], message: [1], keyboardClose: [4, "keyboard-close"], position: [1], positionAnchor: [1, "position-anchor"], buttons: [16], translucent: [4], animated: [4], icon: [1], htmlAttributes: [16], swipeGesture: [1, "swipe-gesture"], isOpen: [4, "is-open"], trigger: [1], revealContentToScreenReader: [32], present: [64], dismiss: [64], onDidDismiss: [64], onWillDismiss: [64] }, void 0, { swipeGesture: [{ swipeGestureChanged: 0 }], isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }] }]);
var L2 = (t2) => ({ "toast-button": true, "toast-button-icon-only": void 0 !== t2.icon && void 0 === t2.text, ["toast-button-" + t2.role]: void 0 !== t2.role, "ion-focusable": true, "ion-activatable": true });
var S3 = (t2) => U(t2.role) ? "button cancel" : "button";
var Z = function() {
  "undefined" != typeof customElements && ["ion-toast", "ion-icon", "ion-ripple-effect"].forEach(((t2) => {
    switch (t2) {
      case "ion-toast":
        customElements.get(re(t2)) || customElements.define(re(t2), H2);
        break;
      case "ion-icon":
        customElements.get(re(t2)) || X();
        break;
      case "ion-ripple-effect":
        customElements.get(re(t2)) || u2();
    }
  }));
};

// node_modules/@ionic/angular/dist/standalone/providers/toast-controller.js
var ToastController = class _ToastController extends OverlayBaseController {
  constructor() {
    super(S);
    Z();
  }
  /** @nocollapse */
  static \u0275fac = function ToastController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastController)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _ToastController,
    factory: _ToastController.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastController, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/home/home.page.ts
var _HomePage = class _HomePage {
  /**
   * Konstruktor für Dependency Injection, führt auch Event-Handler-Methode
   * zur Darstellung aktueller Farbwert aus.
   */
  constructor(toastController, alertController, speicherService) {
    this.toastController = toastController;
    this.alertController = alertController;
    this.speicherService = speicherService;
    this.rotWert = 240;
    this.gruenWert = 10;
    this.blauWert = 10;
    this.farbeHexCode = "";
    this.onFarbanteilChanged();
  }
  /**
   * Event-Handler-Methode, die aufgerufen wird, wenn einer der RGB-Farbwerte
   * über eines der "ion-range"-Elemente geändert wird.
   */
  onFarbanteilChanged() {
    const HEX_BASIS_WERT = 16;
    let rotHex = this.rotWert.toString(HEX_BASIS_WERT);
    let gruenHex = this.gruenWert.toString(HEX_BASIS_WERT);
    let blauHex = this.blauWert.toString(HEX_BASIS_WERT);
    if (rotHex.length === 1) {
      rotHex = "0" + rotHex;
    }
    if (gruenHex.length === 1) {
      gruenHex = "0" + gruenHex;
    }
    if (blauHex.length === 1) {
      blauHex = "0" + blauHex;
    }
    this.farbeHexCode = "#" + rotHex + gruenHex + blauHex;
  }
  /**
   * Event-Handler-Methode für Button zum Speichern der aktuellen Farbe.
   */
  async onFarbeSpeichernButton() {
    const nameVonFarbe = await this.speicherService.istFarbeSchonGespeichert(this.farbeHexCode);
    if (nameVonFarbe.length > 0) {
      this.zeigeToast(`Farbcode schon unter Namen >${nameVonFarbe}< gespeichert.`);
      return;
    }
    await this.frageNutzerNachNameFuerFarbe();
  }
  /**
   * Dialog (Alert) öffnen, in dem der Nutzer den Namen eingeben soll, unter dem
   * die Farbe gespeichert wird.
   *
   * Die handler-Funktionen für die beiden Buttons werden mit Pfeilfunktionen
   * () => {...} statt function() {...} definiert, damit "this" auf das
   * Page-Objekt zeigt, siehe auch
   * https://github.com/ionic-team/ionic-framework/issues/13446#issuecomment-345411733
   */
  async frageNutzerNachNameFuerFarbe() {
    const speichernButtonObject = {
      text: "Speichern",
      handler: async (inputWerte) => {
        let farbname = inputWerte.farbname;
        if (farbname !== null) {
          farbname = farbname.trim();
        }
        if (farbname === null || farbname.length === 0) {
          this.zeigeToast(`Kann Farbe nicht unter leerem Namen speichern.`);
          return;
        }
        const farbObjekt = new Farbe(this.farbeHexCode, farbname);
        let anzahl = await this.speicherService.speichereFarbcode(farbObjekt);
        this.zeigeToast(`Farbcode wurde gespeichert, es sind jetzt insgesamt ${anzahl} Farben gespeichert.`);
      }
    };
    const abbrechenButtonObject = {
      text: "Abbrechen",
      role: "cancel",
      handler: () => {
        this.zeigeToast("Farbe nicht gespeichert.");
      }
    };
    const alert = await this.alertController.create({
      header: "Name f\xFCr Farbe",
      message: "Geben Sie den Namen ein, unter dem der Farbcode gespeichert werden soll:",
      backdropDismiss: false,
      inputs: [{ label: "Name:", name: "farbname", type: "text" }],
      buttons: [
        speichernButtonObject,
        abbrechenButtonObject
      ]
    });
    await alert.present();
  }
  /**
   * Toast anzeigen, siehe auch https://ionicframework.com/docs/api/toast
   *
   * @param nachricht  Anzuzeigender Text
   */
  async zeigeToast(nachricht) {
    const ANZEIGEDAUER_SEKUNDEN = 2;
    const toast = await this.toastController.create({
      message: nachricht,
      duration: ANZEIGEDAUER_SEKUNDEN * 1e3
    });
    await toast.present();
  }
};
_HomePage.\u0275fac = function HomePage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePage)(\u0275\u0275directiveInject(ToastController), \u0275\u0275directiveInject(AlertController), \u0275\u0275directiveInject(SpeicherService));
};
_HomePage.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home"]], standalone: false, decls: 40, vars: 7, consts: [[3, "translucent"], ["slot", "start"], [1, "ion-padding"], ["position", "fixed"], ["color", "danger", "min", "0", "max", "255", "step", "1", "pin", "true", "snaps", "true", 3, "ngModelChange", "ionChange", "ngModel"], ["slot", "start", 1, "schrift-groesser"], ["slot", "end", 1, "schrift-groesser"], ["color", "success", "min", "0", "max", "255", "step", "1", "pin", "true", "snaps", "true", 3, "ngModelChange", "ionChange", "ngModel"], ["color", "tertiary", "min", "0", "max", "255", "step", "1", "pin", "true", "snaps", "true", 3, "ngModelChange", "ionChange", "ngModel"], ["id", "farb-anzeige-toolbar"], ["id", "hex-code-title", 1, "monospace-title"], ["slot", "end", "color", "primary", 3, "click"], ["name", "save"]], template: function HomePage_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Hauptseite");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-list")(8, "ion-list-header");
    \u0275\u0275text(9, " Intensit\xE4t f\xFCr die drei Grundfarben einstellen: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "ion-item")(11, "ion-label", 3);
    \u0275\u0275text(12, "Rot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "ion-range", 4);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function HomePage_Template_ion_range_ngModelChange_13_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.rotWert, $event) || (ctx.rotWert = $event);
      return $event;
    });
    \u0275\u0275listener("ionChange", function HomePage_Template_ion_range_ionChange_13_listener() {
      return ctx.onFarbanteilChanged();
    });
    \u0275\u0275elementStart(14, "ion-label", 5);
    \u0275\u0275text(15, " 0%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "ion-label", 6);
    \u0275\u0275text(17, "100%");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "ion-item")(19, "ion-label", 3);
    \u0275\u0275text(20, "Gr\xFCn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "ion-range", 7);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function HomePage_Template_ion_range_ngModelChange_21_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.gruenWert, $event) || (ctx.gruenWert = $event);
      return $event;
    });
    \u0275\u0275listener("ionChange", function HomePage_Template_ion_range_ionChange_21_listener() {
      return ctx.onFarbanteilChanged();
    });
    \u0275\u0275elementStart(22, "ion-label", 5);
    \u0275\u0275text(23, " 0%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "ion-label", 6);
    \u0275\u0275text(25, "100%");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "ion-item")(27, "ion-label", 3);
    \u0275\u0275text(28, "Blau");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "ion-range", 8);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function HomePage_Template_ion_range_ngModelChange_29_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.blauWert, $event) || (ctx.blauWert = $event);
      return $event;
    });
    \u0275\u0275listener("ionChange", function HomePage_Template_ion_range_ionChange_29_listener() {
      return ctx.onFarbanteilChanged();
    });
    \u0275\u0275elementStart(30, "ion-label", 5);
    \u0275\u0275text(31, " 0%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "ion-label", 6);
    \u0275\u0275text(33, "100%");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275text(34, " \xA0 ");
    \u0275\u0275elementStart(35, "ion-toolbar", 9)(36, "ion-title", 10);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "ion-button", 11);
    \u0275\u0275listener("click", function HomePage_Template_ion_button_click_38_listener() {
      return ctx.onFarbeSpeichernButton();
    });
    \u0275\u0275element(39, "ion-icon", 12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(13);
    \u0275\u0275twoWayProperty("ngModel", ctx.rotWert);
    \u0275\u0275control();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx.gruenWert);
    \u0275\u0275control();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx.blauWert);
    \u0275\u0275control();
    \u0275\u0275advance(6);
    \u0275\u0275styleProp("--%NS%background", ctx.farbeHexCode);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.farbeHexCode);
  }
}, dependencies: [NgControlStatus, NgModel, IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonMenuButton, IonRange, IonTitle, IonToolbar, NumericValueAccessorDirective], styles: ["\n/*# sourceMappingURL=home.page.css.map */"] });
var HomePage = _HomePage;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{ selector: "app-home", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>Hauptseite</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n    <ion-list>\r\n\r\n      <ion-list-header>\r\n        Intensit\xE4t f\xFCr die drei Grundfarben einstellen:\r\n      </ion-list-header>\r\n\r\n      <!-- Rot-Anteil -->\r\n      <ion-item>\r\n        <ion-label position="fixed">Rot</ion-label>\r\n        <ion-range color="danger" min="0" max="255" step="1" pin="true" snaps="true"\r\n                   [(ngModel)]="rotWert" (ionChange)="onFarbanteilChanged()" >\r\n          <ion-label slot="start" class="schrift-groesser">  0%</ion-label>\r\n          <ion-label slot="end"   class="schrift-groesser">100%</ion-label>\r\n        </ion-range>\r\n      </ion-item>\r\n\r\n      <!-- Gr\xFCn-Anteil -->\r\n      <ion-item>\r\n        <ion-label position="fixed">Gr\xFCn</ion-label>\r\n        <ion-range color="success" min="0" max="255" step="1" pin="true" snaps="true"\r\n                   [(ngModel)]="gruenWert" (ionChange)="onFarbanteilChanged()" >\r\n          <ion-label slot="start" class="schrift-groesser">  0%</ion-label>\r\n          <ion-label slot="end"   class="schrift-groesser">100%</ion-label>\r\n        </ion-range>\r\n      </ion-item>\r\n\r\n      <!-- Blau-Anteil -->\r\n      <ion-item>\r\n        <ion-label position="fixed">Blau</ion-label>\r\n        <ion-range color="tertiary" min="0" max="255" step="1" pin="true" snaps="true"\r\n                   [(ngModel)]="blauWert" (ionChange)="onFarbanteilChanged()" >\r\n          <ion-label slot="start" class="schrift-groesser">  0%</ion-label>\r\n          <ion-label slot="end"   class="schrift-groesser">100%</ion-label>\r\n        </ion-range>\r\n      </ion-item>\r\n\r\n    </ion-list>\r\n\r\n    &nbsp;\r\n\r\n    <ion-toolbar id="farb-anzeige-toolbar" [style.--background]="farbeHexCode">\r\n\r\n      <ion-title class="monospace-title" id="hex-code-title" >{{farbeHexCode}}</ion-title>\r\n      <ion-button slot="end" color="primary" (click)="onFarbeSpeichernButton()" >\r\n        <ion-icon name="save"></ion-icon>\r\n      </ion-button>\r\n\r\n    </ion-toolbar>\r\n\r\n</ion-content>\r\n', styles: ["/* src/app/home/home.page.scss */\n/*# sourceMappingURL=home.page.css.map */\n"] }]
  }], () => [{ type: ToastController }, { type: AlertController }, { type: SpeicherService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/home/home.page.ts", lineNumber: 17 });
})();

// src/app/home/home-routing.module.ts
var routes = [
  {
    path: "",
    component: HomePage
  }
];
var _HomePageRoutingModule = class _HomePageRoutingModule {
};
_HomePageRoutingModule.\u0275fac = function HomePageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePageRoutingModule)();
};
_HomePageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HomePageRoutingModule });
_HomePageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var HomePageRoutingModule = _HomePageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/home/home.module.ts
var _HomePageModule = class _HomePageModule {
};
_HomePageModule.\u0275fac = function HomePageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _HomePageModule)();
};
_HomePageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HomePageModule });
_HomePageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  HomePageRoutingModule
] });
var HomePageModule = _HomePageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        HomePageRoutingModule
      ],
      declarations: [HomePage]
    }]
  }], null, null);
})();
export {
  HomePageModule
};
//# debugId=58848ea4-eab0-5582-bd95-4bc72752ad8b
//# sourceMappingURL=chunk-AS2MMMXZ.js.map
