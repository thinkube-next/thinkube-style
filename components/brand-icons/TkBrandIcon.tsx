/*
 * Copyright Alejandro Martínez Corriá and the Thinkube contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { iconVersion } from "@/lib/brand-icons"
import { brandAssets } from "@/lib/brand-assets"

interface TkBrandIconProps {
  icon: string
  alt: string
  size?: number
  className?: string
  color?: string
}

function mask(icon: string): string {
  const artwork = Object.prototype.hasOwnProperty.call(brandAssets, icon) ? brandAssets[icon] : undefined
  return artwork
    ? `url("data:image/svg+xml,${encodeURIComponent(artwork)}")`
    : `url("/icons/${icon}.svg?v=${iconVersion}")`
}

function Artwork({ icon, alt, width, height, className = "", color }: {
  icon: string; alt: string; width: number; height: number; className?: string; color?: string;
}) {
  const image = mask(icon)
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`inline-block shrink-0 align-middle ${className}`}
      style={{
        width, height, color: color ?? "var(--brand-mark)",
        backgroundColor: "currentColor",
        maskImage: image, WebkitMaskImage: image,
        maskSize: "contain", WebkitMaskSize: "contain",
        maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat",
        maskPosition: "center", WebkitMaskPosition: "center",
      }}
    />
  )
}

export function TkBrandIcon({ icon, alt, size = 20, className, color }: TkBrandIconProps) {
  return <Artwork icon={icon} alt={alt} width={size} height={size} className={className} color={color} />
}

export type TkProduct = "thinkube" | "ai-studio" | "trainer"

const productLogos = {
  thinkube: { icon: "tk_full_logo", name: "thinkube", ratio: 1924 / 310 },
  "ai-studio": { icon: "tk_ai_studio_logo", name: "thinkube AI studio", ratio: 1924 / 520 },
  trainer: { icon: "tk_trainer_logo", name: "thinkube trainer", ratio: 1924 / 520 },
} as const

/** Shared mark and exact outlined wordmark. Only the product descriptor changes. */
export function TkProductLogo({ product = "thinkube", width = 140, className, color }: {
  product?: TkProduct; width?: number; className?: string; color?: string
}) {
  const logo = productLogos[product]
  return <Artwork icon={logo.icon} alt={logo.name} width={width} height={width / logo.ratio} className={className} color={color} />
}
