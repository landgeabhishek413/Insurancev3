import '@vaadin/polymer-legacy-adapter/style-modules.js';
import '@vaadin/text-field/src/vaadin-text-field.js';
import '@vaadin/password-field/src/vaadin-password-field.js';
import '@vaadin/vertical-layout/src/vaadin-vertical-layout.js';
import '@vaadin/tooltip/src/vaadin-tooltip.js';
import '@vaadin/button/src/vaadin-button.js';
import 'Frontend/generated/jar-resources/buttonFunctions.js';
import '@vaadin/notification/src/vaadin-notification.js';
import 'Frontend/generated/jar-resources/flow-component-renderer.js';
import '@vaadin/common-frontend/ConnectionIndicator.js';
import '@vaadin/vaadin-lumo-styles/color-global.js';
import '@vaadin/vaadin-lumo-styles/typography-global.js';
import '@vaadin/vaadin-lumo-styles/sizing.js';
import '@vaadin/vaadin-lumo-styles/spacing.js';
import '@vaadin/vaadin-lumo-styles/style.js';
import '@vaadin/vaadin-lumo-styles/vaadin-iconset.js';

const loadOnDemand = (key) => {
  const pending = [];
  if (key === '64e72e61e634d6213253f07a1e91c1a8c4cdae70aa1f9ed60f251e4222335a94') {
    pending.push(import('./chunks/chunk-5b4dd7244ac233c5b2155ae33a42ba50e3e995db916cb2f46c6019f5b8bb7ba6.js'));
  }
  if (key === '5b6e1dd328f9b3f65a0ac52df0bfd6a6c1ef8c8485bfc476a6da4a625d7b92fc') {
    pending.push(import('./chunks/chunk-fe3ad036028b06a58f72958e9c6343208a9d2b5b22e230921879089e292711b5.js'));
  }
  if (key === 'f8c01ebd1e16174a4092fef4f0c38987b8567251d4052fcd64fc4c196b635752') {
    pending.push(import('./chunks/chunk-5b4dd7244ac233c5b2155ae33a42ba50e3e995db916cb2f46c6019f5b8bb7ba6.js'));
  }
  return Promise.all(pending);
}

window.Vaadin = window.Vaadin || {};
window.Vaadin.Flow = window.Vaadin.Flow || {};
window.Vaadin.Flow.loadOnDemand = loadOnDemand;
window.Vaadin.Flow.resetFocus = () => {
 let ae=document.activeElement;
 while(ae&&ae.shadowRoot) ae = ae.shadowRoot.activeElement;
 return !ae || ae.blur() || ae.focus() || true;
}