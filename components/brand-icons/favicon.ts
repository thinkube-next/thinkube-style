import { brandAssets } from "@/lib/brand-assets"

/** Use only in standalone entry points. Embedded pages inherit their host's icon. */
export function installThinkubeFavicon() {
  const scheme = window.matchMedia("(prefers-color-scheme: dark)")
  const icon = document.createElement("link")
  icon.rel = "icon"
  icon.type = "image/svg+xml"
  const update = () => {
    const token = scheme.matches ? "--tk-porcelain" : "--tk-petrol"
    const color = getComputedStyle(document.documentElement).getPropertyValue(token).trim()
    const svg = brandAssets.tk_logo.replace(/fill="#[0-9a-f]{6}"/gi, `fill="${color}"`)
    icon.href = `data:image/svg+xml,${encodeURIComponent(svg)}`
  }
  update()
  document.head.append(icon)
  scheme.addEventListener("change", update)
  return () => {
    scheme.removeEventListener("change", update)
    icon.remove()
  }
}
