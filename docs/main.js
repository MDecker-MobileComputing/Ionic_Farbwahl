import {
  Storage
} from "./chunk-3XSRUJM3.js";
import {
  BrowserModule,
  Component,
  InjectionToken,
  IonApp,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
  IonRouterOutlet,
  IonSplitPane,
  IonicModule,
  IonicRouteStrategy,
  NgModule,
  PLATFORM_ID,
  PreloadAllModules,
  RouteReuseStrategy,
  RouterLink,
  RouterLinkActive,
  RouterLinkDelegateDirective,
  RouterModule,
  isPlatformServer,
  platformBrowser,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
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

// node_modules/@ionic/storage-angular/fesm2020/ionic-storage-angular.mjs
var StorageConfigToken = new InjectionToken("STORAGE_CONFIG_TOKEN");
var NoopStorage = class extends Storage {
  constructor() {
    super();
  }
  async create() {
    return this;
  }
  async defineDriver() {
  }
  get driver() {
    return "noop";
  }
  async get(key) {
    return null;
  }
  async set(key, value) {
  }
  async remove(key) {
  }
  async clear() {
  }
  async length() {
    return 0;
  }
  async keys() {
    return [];
  }
  // eslint-disable-next-line @typescript-eslint/ban-types
  async forEach(iteratorCallback) {
  }
  setEncryptionKey(key) {
  }
};
function provideStorage(platformId, storageConfig) {
  if (isPlatformServer(platformId)) {
    return new NoopStorage();
  }
  return new Storage(storageConfig);
}
var IonicStorageModule = class _IonicStorageModule {
  static forRoot(storageConfig = null) {
    return {
      ngModule: _IonicStorageModule,
      providers: [
        { provide: StorageConfigToken, useValue: storageConfig },
        {
          provide: Storage,
          useFactory: provideStorage,
          deps: [PLATFORM_ID, StorageConfigToken]
        }
      ]
    };
  }
};
IonicStorageModule.\u0275fac = function IonicStorageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || IonicStorageModule)();
};
IonicStorageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
  type: IonicStorageModule
});
IonicStorageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonicStorageModule, [{
    type: NgModule
  }], null, null);
})();

// src/app/app.component.ts
var _c0 = (a0) => [a0];
function AppComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-menu-toggle", 3)(1, "ion-item", 5);
    \u0275\u0275element(2, "ion-icon", 6);
    \u0275\u0275elementStart(3, "ion-label");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, p_r1.url));
    \u0275\u0275advance();
    \u0275\u0275property("ios", p_r1.icon + "-outline")("md", p_r1.icon + "-sharp");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r1.title);
  }
}
var _AppComponent = class _AppComponent {
  constructor() {
    this.appPages = [
      { title: "Home", url: "/home", icon: "home" },
      { title: "Favoriten", url: "/seite2", icon: "heart" },
      { title: "Double Range", url: "/seite3", icon: "options" }
    ];
  }
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)();
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: false, decls: 12, vars: 0, consts: [["contentId", "main-content"], ["contentId", "main-content", "type", "overlay"], ["id", "inbox-list"], ["auto-hide", "false"], ["id", "main-content"], ["routerDirection", "root", "lines", "none", "detail", "false", "routerLinkActive", "selected", 3, "routerLink"], ["aria-hidden", "true", "slot", "start", 3, "ios", "md"]], template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-app")(1, "ion-split-pane", 0)(2, "ion-menu", 1)(3, "ion-content")(4, "ion-list", 2)(5, "ion-list-header");
    \u0275\u0275text(6, "Farbwahl-App");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ion-note");
    \u0275\u0275text(8, "Demo f\xFCr Range-Element");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, AppComponent_For_10_Template, 5, 6, "ion-menu-toggle", 3, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(11, "ion-router-outlet", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx.appPages);
  }
}, dependencies: [IonApp, IonContent, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonMenu, IonMenuToggle, IonNote, IonSplitPane, IonRouterOutlet, RouterLinkDelegateDirective, RouterLink, RouterLinkActive], styles: ["\nion-menu[_ngcontent-%COMP%]   ion-content[_ngcontent-%COMP%] {\n  --%NS%background: var(--%NS%ion-item-background, var(--%NS%ion-background-color, #fff));\n}\nion-menu.md[_ngcontent-%COMP%]   ion-content[_ngcontent-%COMP%] {\n  --%NS%padding-start: 8px;\n  --%NS%padding-end: 8px;\n  --%NS%padding-top: 20px;\n  --%NS%padding-bottom: 20px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list[_ngcontent-%COMP%] {\n  padding: 20px 0;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%], \nion-menu.md[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  padding-left: 10px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list#inbox-list[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--%NS%ion-background-color-step-150, #d7d8da);\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list#inbox-list[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 600;\n  min-height: 20px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list#labels-list[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%] {\n  font-size: 16px;\n  margin-bottom: 18px;\n  color: #757575;\n  min-height: 26px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%] {\n  --%NS%padding-start: 10px;\n  --%NS%padding-end: 10px;\n  border-radius: 4px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item.selected[_ngcontent-%COMP%] {\n  --%NS%background: rgba(var(--%NS%ion-color-primary-rgb), 0.14);\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item.selected[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ion-color-primary);\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #616e7e;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-content[_ngcontent-%COMP%] {\n  --%NS%padding-bottom: 20px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-list[_ngcontent-%COMP%] {\n  padding: 20px 0 0 0;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  line-height: 24px;\n  margin-bottom: 20px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%] {\n  --%NS%padding-start: 16px;\n  --%NS%padding-end: 16px;\n  --%NS%min-height: 50px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-item.selected[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ion-color-primary);\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #73849a;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-list#labels-list[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%], \nion-menu.ios[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  padding-left: 16px;\n  padding-right: 16px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\nion-note[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 16px;\n  color: var(--%NS%ion-color-medium-shade);\n}\nion-item.selected[_ngcontent-%COMP%] {\n  --%NS%color: var(--%NS%ion-color-primary);\n}\n/*# sourceMappingURL=app.component.css.map */"] });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: false, template: `<ion-app>
  <ion-split-pane contentId="main-content">
    <ion-menu contentId="main-content" type="overlay">
      <ion-content>
        <ion-list id="inbox-list">
          <ion-list-header>Farbwahl-App</ion-list-header>
          <ion-note>Demo f\xFCr Range-Element</ion-note>

          @for (p of appPages; track p; let i = $index) {
            <ion-menu-toggle auto-hide="false">
              <ion-item routerDirection="root" [routerLink]="[p.url]" lines="none" detail="false" routerLinkActive="selected">
                <ion-icon aria-hidden="true" slot="start" [ios]="p.icon + '-outline'" [md]="p.icon + '-sharp'"></ion-icon>
                <ion-label>{{ p.title }}</ion-label>
              </ion-item>
            </ion-menu-toggle>
          }
        </ion-list>

      </ion-content>
    </ion-menu>
    <ion-router-outlet id="main-content"></ion-router-outlet>
  </ion-split-pane>
</ion-app>
`, styles: ["/* src/app/app.component.scss */\nion-menu ion-content {\n  --background: var(--ion-item-background, var(--ion-background-color, #fff));\n}\nion-menu.md ion-content {\n  --padding-start: 8px;\n  --padding-end: 8px;\n  --padding-top: 20px;\n  --padding-bottom: 20px;\n}\nion-menu.md ion-list {\n  padding: 20px 0;\n}\nion-menu.md ion-note {\n  margin-bottom: 30px;\n}\nion-menu.md ion-list-header,\nion-menu.md ion-note {\n  padding-left: 10px;\n}\nion-menu.md ion-list#inbox-list {\n  border-bottom: 1px solid var(--ion-background-color-step-150, #d7d8da);\n}\nion-menu.md ion-list#inbox-list ion-list-header {\n  font-size: 22px;\n  font-weight: 600;\n  min-height: 20px;\n}\nion-menu.md ion-list#labels-list ion-list-header {\n  font-size: 16px;\n  margin-bottom: 18px;\n  color: #757575;\n  min-height: 26px;\n}\nion-menu.md ion-item {\n  --padding-start: 10px;\n  --padding-end: 10px;\n  border-radius: 4px;\n}\nion-menu.md ion-item.selected {\n  --background: rgba(var(--ion-color-primary-rgb), 0.14);\n}\nion-menu.md ion-item.selected ion-icon {\n  color: var(--ion-color-primary);\n}\nion-menu.md ion-item ion-icon {\n  color: #616e7e;\n}\nion-menu.md ion-item ion-label {\n  font-weight: 500;\n}\nion-menu.ios ion-content {\n  --padding-bottom: 20px;\n}\nion-menu.ios ion-list {\n  padding: 20px 0 0 0;\n}\nion-menu.ios ion-note {\n  line-height: 24px;\n  margin-bottom: 20px;\n}\nion-menu.ios ion-item {\n  --padding-start: 16px;\n  --padding-end: 16px;\n  --min-height: 50px;\n}\nion-menu.ios ion-item.selected ion-icon {\n  color: var(--ion-color-primary);\n}\nion-menu.ios ion-item ion-icon {\n  font-size: 24px;\n  color: #73849a;\n}\nion-menu.ios ion-list#labels-list ion-list-header {\n  margin-bottom: 8px;\n}\nion-menu.ios ion-list-header,\nion-menu.ios ion-note {\n  padding-left: 16px;\n  padding-right: 16px;\n}\nion-menu.ios ion-note {\n  margin-bottom: 8px;\n}\nion-note {\n  display: inline-block;\n  font-size: 16px;\n  color: var(--ion-color-medium-shade);\n}\nion-item.selected {\n  --color: var(--ion-color-primary);\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 8 });
})();

// src/app/app-routing.module.ts
var routes = [
  {
    path: "",
    redirectTo: "home",
    pathMatch: "full"
  },
  {
    path: "home",
    loadChildren: () => import("./chunk-AS2MMMXZ.js").then((m) => m.HomePageModule)
  },
  {
    path: "seite2",
    loadChildren: () => import("./chunk-BZ5XZMXR.js").then((m) => m.Seite2PageModule)
  },
  {
    path: "seite3",
    loadChildren: () => import("./chunk-UC4MA237.js").then((m) => m.Seite3PageModule)
  }
];
var _AppRoutingModule = class _AppRoutingModule {
};
_AppRoutingModule.\u0275fac = function AppRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppRoutingModule)();
};
_AppRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppRoutingModule });
_AppRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, bindToComponentInputs: true }), RouterModule] });
var AppRoutingModule = _AppRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [
        RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, bindToComponentInputs: true })
      ],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/app.module.ts
var _AppModule = class _AppModule {
};
_AppModule.\u0275fac = function AppModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppModule)();
};
_AppModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppModule, bootstrap: [AppComponent] });
_AppModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
], imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, IonicStorageModule.forRoot()] });
var AppModule = _AppModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppModule, [{
    type: NgModule,
    args: [{
      declarations: [AppComponent],
      imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, IonicStorageModule.forRoot()],
      providers: [
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
      ],
      bootstrap: [AppComponent]
    }]
  }], null, null);
})();

// src/main.ts
platformBrowser().bootstrapModule(AppModule).catch((err) => console.log(err));
//# debugId=d4c8e8fa-4dda-5ebd-81b5-590d76e98321
//# sourceMappingURL=main.js.map
