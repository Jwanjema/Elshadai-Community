export const instagramUrl = 'https://www.instagram.com/elshadaineighbourhoodcommunity/';

// Android Chrome can target the full Instagram package, with the public profile as a fallback.
export function instagramAndroidIntent(userAgent) {
  const isAndroidChrome = /Android/i.test(userAgent) && /Chrome\/\d+/i.test(userAgent);
  const isOtherBrowserOrWebView = /EdgA|OPR|SamsungBrowser|;\s*wv\)|FBAN|FBAV|Instagram/i.test(userAgent);
  if (!isAndroidChrome || isOtherBrowserOrWebView) return null;
  return `intent://www.instagram.com/elshadaineighbourhoodcommunity/#Intent;scheme=https;package=com.instagram.android;S.browser_fallback_url=${encodeURIComponent(instagramUrl)};end`;
}

export function openInstagram(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const intent = instagramAndroidIntent(navigator.userAgent);
  if (!intent) return;
  event.preventDefault();
  window.location.href = intent;
}
