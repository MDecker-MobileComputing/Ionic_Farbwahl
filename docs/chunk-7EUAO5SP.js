import {
  focusFirstDescendant,
  focusLastDescendant
} from "./chunk-5XGX7I6K.js";
import {
  h
} from "./chunk-BTQR4YOW.js";

// node_modules/@ionic/core/dist/esm/overlay-focus-boundary-Y7bUWprL.js
var onBoundaryFocus = (overlay, ev, edge) => {
  const container = overlay.shadowRoot ? overlay : overlay.querySelector(".ion-overlay-wrapper");
  if (!container) {
    return;
  }
  const from = ev.relatedTarget;
  const fromInside = from !== null && from !== overlay && (overlay.contains(from) || overlay.shadowRoot?.contains(from) === true);
  const focusFirst = edge === "start" ? !fromInside : fromInside;
  if (focusFirst) {
    focusFirstDescendant(container, overlay);
  } else {
    focusLastDescendant(container, overlay);
  }
};
var OverlayFocusBoundary = ({ overlay, edge }) => h("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (ev) => onBoundaryFocus(overlay, ev, edge) });

export {
  OverlayFocusBoundary
};
//# debugId=bb2870e4-5874-56d8-80f3-ae6945964c9c
//# sourceMappingURL=chunk-7EUAO5SP.js.map
