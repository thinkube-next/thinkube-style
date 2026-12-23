/*
 * Copyright Alejandro Martínez Corriá and the Thinkube contributors
 * SPDX-License-Identifier: Apache-2.0
 */

"use client"

import { ReactNode } from "react"
import { TkProductLogo } from "../brand-icons"
import type { TkProduct } from "../brand-icons"
import { TkThemeToggle } from "../theme"

export interface TkAppHeaderProps {
  product?: TkProduct
  title?: string
  logo?: string
  logoAlt?: string
  children?: ReactNode
}

export function TkAppHeader({
  product = "thinkube",
  title,
  logo,
  logoAlt = "thinkube",
  children
}: TkAppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            {logo ? <div
              role="img"
              aria-label={logoAlt}
              className="h-8 w-8 text-[color:var(--brand-mark)]"
              style={{
                backgroundColor: "currentColor",
                maskImage: `url(${logo})`,
                WebkitMaskImage: `url(${logo})`,
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
              }}
            /> : <TkProductLogo product={product} width={112} />}
            {title && <h1 className="text-sm font-medium border-l border-border pl-3">{title}</h1>}
          </div>

          <div className="flex-1 flex justify-center">
            {children}
          </div>

          <div>
            <TkThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}

