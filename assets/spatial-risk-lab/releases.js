'use strict';
// The main information page always offers explicit store choices.
(async function () {
  try {
    const response = await fetch('assets/spatial-risk-lab/release-links.json', {cache: 'no-cache'});
    if (!response.ok) return;
    const data = await response.json();
    for (const [platform, host, label] of [
      ['ios', 'apps.apple.com', 'Download on the App Store'],
      ['android', 'play.google.com', 'Get it on Google Play']
    ]) {
      const release = data[platform];
      if (!release || release.available !== true) continue;
      const url = new URL(release.url);
      if (url.protocol !== 'https:' || url.hostname !== host) continue;
      const link = document.createElement('a');
      link.className = 'srl-store-button';
      link.id = platform + '-store';
      link.href = url.href;
      link.textContent = label;
      document.getElementById(link.id).replaceWith(link);
      document.getElementById(platform + '-status').textContent = 'Available now';
    }
  } catch (_) {
    // The static page and QR code remain useful without script or a working config request.
  }
})();
