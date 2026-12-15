// Preserve the original lightness hierarchy of lacquer, silk and paper across
// the shared stylesheet, including alpha channels and portal-specific palettes.
function mistBlue(r, g, b) {
  const high = Math.max(r, g, b)
  const low = Math.min(r, g, b)
  if (high === low || (r > g * 1.35 && g < b * 1.2)) return [r, g, b]
  const light = .24 * r + .64 * g + .12 * b
  const chroma = Math.min(high - low, (255 - light) * .9, light * .9)
  return [-.41, .06, .54].map(factor => Math.round(light + chroma * factor))
}

export function studioPalette(css) {
  return css.replace(/#([\da-f]{6})([\da-f]{2})?\b/gi, (_, rgb, alpha = '') => {
    const channels = rgb.match(/../g).map(channel => parseInt(channel, 16))
    return '#' + mistBlue(...channels).map(channel => channel.toString(16).padStart(2, '0')).join('') + alpha
  }).replace(/(rgba?\()(\d+)([,\s]+)(\d+)([,\s]+)(\d+)/g, (_, fn, r, sep, g, sep2, b) => {
    const [red, green, blue] = mistBlue(Number(r), Number(g), Number(b))
    return fn + red + sep + green + sep2 + blue
  })
}
