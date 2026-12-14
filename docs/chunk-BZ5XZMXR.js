import {
  SpeicherService
} from "./chunk-DYSRTRSY.js";
import "./chunk-3XSRUJM3.js";
import {
  AsyncPipe,
  CommonModule,
  Component,
  FormsModule,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgForOf,
  NgModule,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-XT3BO2EK.js";
import "./chunk-5RF75TTD.js";
import "./chunk-2CFFHCW2.js";
import "./chunk-SEGIAHSP.js";
import "./chunk-3QZUA3RY.js";
import "./chunk-NDZANMRI.js";
import "./chunk-ODBCBKZN.js";
import "./chunk-3RHUO6GA.js";
import "./chunk-WXQILE2O.js";
import "./chunk-FM5AGLBM.js";
import "./chunk-3NIVOUTI.js";
import "./chunk-YAYOLQY6.js";
import "./chunk-OEMTDXTH.js";
import "./chunk-4RYNWUZW.js";
import "./chunk-T3766TML.js";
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
import "./chunk-2V4JE6EG.js";

// src/app/seite2/seite2.page.ts
function Seite2Page_ion_item_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-item")(1, "ion-label")(2, "h1");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 4);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div");
    \u0275\u0275text(7, "\xA0");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const farbObjekt_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(farbObjekt_r1.farbname);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(farbObjekt_r1.hexcode);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", farbObjekt_r1.hexcode);
  }
}
var _Seite2Page = class _Seite2Page {
  /**
   * Konstruktor für *Dependency Injection*.
   */
  constructor(speicherService) {
    this.speicherService = speicherService;
    this.anzahlFarbenPromise = Promise.resolve(0);
    this.farbArrayPromise = Promise.resolve([]);
    this.farbenHolen();
  }
  /**
   * Lifecycle-Methode, die bei (erneuter) Anzeige der Seite aufgerufen wird:
   * Holt die Farben aus dem Speicher-Service.
   */
  ionViewDidEnter() {
    this.farbenHolen();
  }
  /**
   * Methode, die vom Speicher-Service Promises mit der Anzahl der gespeicherten
   * Farben und einen Array von Objekten der Klasse `Farbe` holt.
   */
  farbenHolen() {
    this.anzahlFarbenPromise = this.speicherService.getAnzahlGespeicherteFarben();
    this.farbArrayPromise = this.speicherService.holeAlleFarbcodes();
  }
};
_Seite2Page.\u0275fac = function Seite2Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2Page)(\u0275\u0275directiveInject(SpeicherService));
};
_Seite2Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite2Page, selectors: [["app-seite2"]], standalone: false, decls: 11, vars: 7, consts: [[3, "translucent"], ["slot", "start"], [1, "ion-padding"], [4, "ngFor", "ngForOf"], [1, "farbcode"]], template: function Seite2Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "async");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "ion-content", 2)(8, "ion-list");
    \u0275\u0275template(9, Seite2Page_ion_item_9_Template, 8, 4, "ion-item", 3);
    \u0275\u0275pipe(10, "async");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Gespeicherte Farben (", \u0275\u0275pipeBind1(6, 3, ctx.anzahlFarbenPromise), ")");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", \u0275\u0275pipeBind1(10, 5, ctx.farbArrayPromise));
  }
}, dependencies: [NgForOf, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonMenuButton, IonTitle, IonToolbar, AsyncPipe], styles: ["\n/*# sourceMappingURL=seite2.page.css.map */"] });
var Seite2Page = _Seite2Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2Page, [{
    type: Component,
    args: [{ selector: "app-seite2", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>Gespeicherte Farben ({{ anzahlFarbenPromise | async }})</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n    <ion-list>\r\n\r\n      <ion-item *ngFor="let farbObjekt of farbArrayPromise | async">\r\n\r\n        <ion-label>\r\n\r\n          <h1>{{farbObjekt.farbname}}</h1>\r\n          <h2 class="farbcode">{{farbObjekt.hexcode}}</h2>\r\n          <div [style.background]="farbObjekt.hexcode">&nbsp;</div>\r\n\r\n        </ion-label>\r\n\r\n      </ion-item>\r\n\r\n    </ion-list>\r\n\r\n</ion-content>\r\n', styles: ["/* src/app/seite2/seite2.page.scss */\n/*# sourceMappingURL=seite2.page.css.map */\n"] }]
  }], () => [{ type: SpeicherService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite2Page, { className: "Seite2Page", filePath: "src/app/seite2/seite2.page.ts", lineNumber: 16 });
})();

// src/app/seite2/seite2-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite2Page
  }
];
var _Seite2PageRoutingModule = class _Seite2PageRoutingModule {
};
_Seite2PageRoutingModule.\u0275fac = function Seite2PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2PageRoutingModule)();
};
_Seite2PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite2PageRoutingModule });
_Seite2PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite2PageRoutingModule = _Seite2PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite2/seite2.module.ts
var _Seite2PageModule = class _Seite2PageModule {
};
_Seite2PageModule.\u0275fac = function Seite2PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2PageModule)();
};
_Seite2PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite2PageModule });
_Seite2PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite2PageRoutingModule
] });
var Seite2PageModule = _Seite2PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite2PageRoutingModule
      ],
      declarations: [Seite2Page]
    }]
  }], null, null);
})();
export {
  Seite2PageModule
};
//# debugId=2e3fec1a-4daa-5b06-8edb-1dbe172cc769
//# sourceMappingURL=chunk-BZ5XZMXR.js.map
