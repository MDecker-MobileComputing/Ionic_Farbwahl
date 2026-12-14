import {
  CommonModule,
  Component,
  FormsModule,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonMenuButton,
  IonRange,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgControlStatus,
  NgModel,
  NgModule,
  NumericValueAccessorDirective,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate3,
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

// src/app/seite3/seite3.page.ts
var _Seite3Page = class _Seite3Page {
  constructor() {
    this.zweiWerte = {
      lower: 10,
      upper: 90
    };
  }
};
_Seite3Page.\u0275fac = function Seite3Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3Page)();
};
_Seite3Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite3Page, selectors: [["app-seite3"]], standalone: false, decls: 16, vars: 6, consts: [[3, "translucent"], ["slot", "start"], [1, "ion-padding"], ["min", "1", "max", "100", "step", "1", "pin", "true", "snaps", "true", 3, "ngModelChange", "ngModel", "dualKnobs"], ["slot", "start", 1, "schrift-groesser"], ["slot", "end", 1, "schrift-groesser"]], template: function Seite3Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Double Range");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-item")(8, "ion-range", 3);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function Seite3Page_Template_ion_range_ngModelChange_8_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.zweiWerte, $event) || (ctx.zweiWerte = $event);
      return $event;
    });
    \u0275\u0275elementStart(9, "ion-label", 4);
    \u0275\u0275text(10, " 1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "ion-label", 5);
    \u0275\u0275text(12, "100");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "ion-item")(14, "ion-label");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx.zweiWerte);
    \u0275\u0275property("dualKnobs", true);
    \u0275\u0275control();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate3(" Von ", ctx.zweiWerte.lower, " bis ", ctx.zweiWerte.upper, " (Delta: ", ctx.zweiWerte.upper - ctx.zweiWerte.lower, ") ");
  }
}, dependencies: [NgControlStatus, NgModel, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonMenuButton, IonRange, IonTitle, IonToolbar, NumericValueAccessorDirective], styles: ["\n/*# sourceMappingURL=seite3.page.css.map */"] });
var Seite3Page = _Seite3Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3Page, [{
    type: Component,
    args: [{ selector: "app-seite3", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>Double Range</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class="ion-padding">\r\n\r\n  <ion-item>\r\n    <ion-range min="1"\r\n               max="100"\r\n               step="1"\r\n               pin="true"\r\n               snaps="true"\r\n               [(ngModel)]="zweiWerte"\r\n               [dualKnobs]="true" >\r\n\r\n      <ion-label slot="start" class="schrift-groesser">  1</ion-label>\r\n      <ion-label slot="end"   class="schrift-groesser">100</ion-label>\r\n    </ion-range>\r\n  </ion-item>\r\n\r\n  <ion-item>\r\n    <ion-label>\r\n      Von {{zweiWerte.lower}} bis {{zweiWerte.upper}}\r\n      (Delta: {{zweiWerte.upper - zweiWerte.lower}})\r\n    </ion-label>\r\n  </ion-item>\r\n\r\n</ion-content>\r\n', styles: ["/* src/app/seite3/seite3.page.scss */\n/*# sourceMappingURL=seite3.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite3Page, { className: "Seite3Page", filePath: "src/app/seite3/seite3.page.ts", lineNumber: 14 });
})();

// src/app/seite3/seite3-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite3Page
  }
];
var _Seite3PageRoutingModule = class _Seite3PageRoutingModule {
};
_Seite3PageRoutingModule.\u0275fac = function Seite3PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageRoutingModule)();
};
_Seite3PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageRoutingModule });
_Seite3PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite3PageRoutingModule = _Seite3PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite3/seite3.module.ts
var _Seite3PageModule = class _Seite3PageModule {
};
_Seite3PageModule.\u0275fac = function Seite3PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageModule)();
};
_Seite3PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageModule });
_Seite3PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite3PageRoutingModule
] });
var Seite3PageModule = _Seite3PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite3PageRoutingModule
      ],
      declarations: [Seite3Page]
    }]
  }], null, null);
})();
export {
  Seite3PageModule
};
//# debugId=599f657a-c736-5e9f-b677-adcf494fc320
//# sourceMappingURL=chunk-UC4MA237.js.map
