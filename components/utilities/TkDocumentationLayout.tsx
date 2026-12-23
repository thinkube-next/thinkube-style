/*
 * Copyright Alejandro Martínez Corriá and the Thinkube contributors
 * SPDX-License-Identifier: Apache-2.0
 */
"use client"

import { useEffect, useId, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Menu } from "@/components/sketch"
import { TkProductLogo } from "../brand-icons"
import type { TkProduct } from "../brand-icons"

export interface TkDocumentationLayoutProps {
  product?: TkProduct
  contents: ReactNode
  actions?: ReactNode
  version?: string
  children: ReactNode
}

/** Render caller-provided documentation navigation and content; routing stays with the caller. */
export function TkDocumentationLayout({ product = "thinkube", contents, actions, version, children }: TkDocumentationLayoutProps) {
  const panelId = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1180px)")
    const update = () => setOpen(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return (
    <div className="tk-doc" data-contents-open={open} onKeyDown={(e) => {
      if (e.key === "Escape" && open) { setOpen(false); trigger.current?.focus() }
    }}>
      <header className="tk-doc-top">
        <button ref={trigger} type="button" aria-label="Contents" aria-controls={panelId}
          aria-expanded={open} onClick={() => setOpen(!open)}>
          <Menu size={18} aria-hidden="true" />
        </button>
        <TkProductLogo product={product} width={120} />
        <div className="tk-doc-actions">{version && <span>{version}</span>}{actions}</div>
        <nav id={panelId} className="tk-doc-contents" aria-label="Documentation contents"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a") && !window.matchMedia("(min-width: 1180px)").matches) setOpen(false)
          }}>{contents}</nav>
      </header>
      <article className="tk-doc-article">{children}</article>
    </div>
  )
}
