import {
  __spreadValues
} from "./chunk-2V4JE6EG.js";

// node_modules/@ionic/core/dist/esm/config-DWCzVL3Y.js
var setupConfig = (config) => {
  const win = window;
  const Ionic = win.Ionic;
  if (Ionic && Ionic.config && Ionic.config.constructor.name !== "Object") {
    return;
  }
  win.Ionic = win.Ionic || {};
  win.Ionic.config = __spreadValues(__spreadValues({}, win.Ionic.config), config);
  return win.Ionic.config;
};
var ENABLE_HTML_CONTENT_DEFAULT = false;

export {
  setupConfig,
  ENABLE_HTML_CONTENT_DEFAULT
};
//# debugId=070fe2a0-31ab-57f5-896d-1742c4f2685a
//# sourceMappingURL=chunk-ODBCBKZN.js.map
