// Fullscreen API with the webkit prefix (older Safari); SSR-safe
export const FULLSCREEN_EVENTS = ['fullscreenchange', 'webkitfullscreenchange']

export function fullscreenSupported() {
  return typeof document !== 'undefined' && Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled)
}

export function fullscreenElement() {
  return document.fullscreenElement ?? document.webkitFullscreenElement ?? null
}

export function requestFullscreen(element) {
  const request = element.requestFullscreen ?? element.webkitRequestFullscreen
  // The browser may refuse (e.g. without a user gesture): nothing to do then
  return Promise.resolve(request?.call(element)).catch(() => {})
}

export function exitFullscreen() {
  const exit = document.exitFullscreen ?? document.webkitExitFullscreen
  return Promise.resolve(exit?.call(document)).catch(() => {})
}

// Focus from the keyboard pauses the animation; a mouse click on a button does not
export function isKeyboardFocus(element) {
  try {
    return element.matches(':focus-visible')
  } catch {
    return true
  }
}
