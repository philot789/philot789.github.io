'use strict';
// No tracking, external services or query-controlled redirect destinations.
function spatialRiskLabStore(userAgent, platform, maxTouchPoints) {
  if (/android/i.test(userAgent)) return 'android';
  if (/iPhone|iPad|iPod/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1)) return 'ios';
  return null;
}
(function () {
  const store = spatialRiskLabStore(navigator.userAgent, navigator.platform, navigator.maxTouchPoints || 0);
  const urls = {
    ios: 'https://apps.apple.com/gb/app/spatial-risk-lab/id6826859066',
    android: 'https://play.google.com/store/apps/details?id=com.philippotto.spatialrisklab'
  };
  if (!store) return;
  document.getElementById('redirect-status').textContent = 'Opening ' + (store === 'ios' ? 'the App Store' : 'Google Play') + '…';
  window.location.replace(urls[store]);
})();
