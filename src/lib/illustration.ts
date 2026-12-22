// Native SVG animation runs even without JavaScript. Defer until the player can pause it.
export function deferMotion(svg: string) {
  return svg.replace(/<animate(?:Transform|Motion)?\b/g, '$& begin="indefinite"')
    .replace(/ begin="([.\d]+s)"/g, ' data-begin="$1"');
}
