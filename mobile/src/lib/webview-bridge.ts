/** Injected into the site WebView to sync profile phone → native push registration. */
export const PROFILE_BRIDGE_JS = `
(function () {
  if (window.__maruPushBridge) return;
  window.__maruPushBridge = true;

  function readProfile() {
    try {
      var raw = localStorage.getItem('maru-profile');
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  var lastPhone = '';
  function publish() {
    try {
      var profile = readProfile();
      var phone = profile && typeof profile.phone === 'string' ? profile.phone.trim() : '';
      if (!phone || phone === lastPhone) return;
      lastPhone = phone;
      if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'profile',
          phone: phone,
          name: profile && profile.name ? profile.name : ''
        }));
      }
    } catch (e) {}
  }

  publish();
  setInterval(publish, 2500);
  window.addEventListener('storage', publish);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') publish();
  });
})();
true;
`;

export type WebViewBridgeMessage =
  | { type: "profile"; phone: string; name?: string }
  | { type: string; [key: string]: unknown };

export function parseBridgeMessage(raw: string): WebViewBridgeMessage | null {
  try {
    const data = JSON.parse(raw) as WebViewBridgeMessage;
    if (!data || typeof data !== "object" || typeof data.type !== "string") {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}
