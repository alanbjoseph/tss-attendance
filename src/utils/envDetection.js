export function isAndroid() {
  return window.Capacitor?.getPlatform() === 'android'
}
