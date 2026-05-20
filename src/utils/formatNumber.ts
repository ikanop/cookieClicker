export function formatNumber(n: number) {
  if (n >= 1e6) {
    return new Intl.NumberFormat("en", { notation: "compact" }).format(n)
  }
  return n.toFixed(1)
}
