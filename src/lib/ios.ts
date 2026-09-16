/** iOS (iPhone, iPad, iPod; iPadOS reports itself as a Mac with touch): every browser there is WebKit. */
export const IOS =
  typeof navigator !== 'undefined' &&
  (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
