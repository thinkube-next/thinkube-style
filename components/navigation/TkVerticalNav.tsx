/*
 * Copyright Alejandro Martínez Corriá and the Thinkube contributors
 * SPDX-License-Identifier: Apache-2.0
 */

"use client"

import { useState, useEffect, ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, SketchIcon } from "@/components/sketch"
import { TkBrandIcon, TkProductLogo } from "../brand-icons/TkBrandIcon"

export interface TkNavItem {
  id: string
  label: string
  lucideIcon?: SketchIcon
  brandIcon?: string
  href?: string
  onClick?: () => void
  isGroup?: boolean
  children?: TkNavItem[]
}

interface TkVerticalNavProps {
  items: TkNavItem[]
  activeItem?: string
  onItemClick?: (id: string) => void
  renderLink?: (props: { to: string; className: string; children: ReactNode }) => ReactNode
  logoIcon?: string
  logoText?: string
  collapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  className?: string
  showHeader?: boolean
  showCollapseControl?: boolean
}

export function TkVerticalNav({
  items,
  activeItem,
  onItemClick,
  renderLink,
  logoIcon = "tk_logo",
  logoText = "thinkube",
  collapsed: controlledCollapsed,
  onCollapsedChange,
  className = "",
  showHeader = true,
  showCollapseControl = true,
}: TkVerticalNavProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(false)
  const isCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed

  const [expandedGroups, setExpandedGroups] = useState<string[]>(() => {
    return items.filter((item) => item.isGroup).map((item) => item.id)
  })

  useEffect(() => {
    if (!activeItem) return
    for (const item of items) {
      if (item.isGroup && item.children) {
        const hasActiveChild = item.children.some((child) => child.id === activeItem)
        if (hasActiveChild && !expandedGroups.includes(item.id)) {
          setExpandedGroups((prev) => [...prev, item.id])
        }
      }
    }
  }, [activeItem, items])

  const handleCollapsedChange = (newCollapsed: boolean) => {
    if (onCollapsedChange) {
      onCollapsedChange(newCollapsed)
    } else {
      setInternalCollapsed(newCollapsed)
    }
  }

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) =>
      prev.includes(groupId) ? prev.filter((g) => g !== groupId) : [...prev, groupId]
    )
  }

  const handleItemClick = (item: TkNavItem) => {
    if (item.isGroup) {
      if (isCollapsed) {
        handleCollapsedChange(false)
        setExpandedGroups((prev) =>
          prev.includes(item.id) ? prev : [...prev, item.id]
        )
      } else {
        toggleGroup(item.id)
      }
    } else {
      if (onItemClick) onItemClick(item.id)
      if (item.onClick) item.onClick()
    }
  }

  const activeClass = "text-foreground font-medium border-l border-l-[color:var(--brand-secondary)] bg-secondary"
  const inactiveClass = "border-l border-l-transparent text-muted-foreground hover:bg-secondary hover:text-foreground"

  const renderNavItem = (item: TkNavItem, isChild = false) => {
    const isActive = activeItem === item.id
    const iconSize = isChild ? "w-4 h-4" : "w-5 h-5"
    const brandIconSize = isChild ? 16 : 20

    const className = `w-full flex items-center gap-2 px-3 py-1.5 transition-colors ${
      isActive ? activeClass : inactiveClass
    }`

    const content = (
      <>
        {item.lucideIcon && <item.lucideIcon className={`${iconSize} flex-shrink-0`} />}
        {item.brandIcon && <TkBrandIcon icon={item.brandIcon} alt="" size={brandIconSize} />}
        <span className={isCollapsed ? "sr-only" : "text-xs text-left"}>{item.label}</span>
      </>
    )

    if (renderLink && item.href) {
      return renderLink({ to: item.href, className, children: content })
    }

    return (
      <button type="button" aria-label={item.label} aria-current={isActive ? "page" : undefined} onClick={() => handleItemClick(item)} className={className}>
        {content}
      </button>
    )
  }

  return (
    <aside
      className={`${
        isCollapsed ? "w-12" : "w-48"
      } bg-background border-r border-border flex flex-col shrink-0 ${className}`}
    >
      {showHeader && <div className="h-14 flex items-center justify-between px-3 border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            {logoIcon === "tk_logo" && logoText.toLowerCase() === "thinkube" ? <TkProductLogo width={112} /> : <><TkBrandIcon icon={logoIcon} alt="" size={24} /><span className="text-sm font-medium">{logoText}</span></>}
          </div>
        )}
        {isCollapsed && <TkBrandIcon icon={logoIcon} alt={logoText} size={32} className="mx-auto" />}
      </div>}

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto py-2">
        {items.map((item) => (
          <div key={item.id}>
            {!item.isGroup ? (
              renderNavItem(item)
            ) : (
              <>
                <button
                  type="button"
                  aria-label={item.label}
                  aria-expanded={!isCollapsed && expandedGroups.includes(item.id)}
                  onClick={() => handleItemClick(item)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 ${inactiveClass} transition-colors ${
                    isCollapsed ? "" : "justify-between"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.lucideIcon && <item.lucideIcon className="w-5 h-5 flex-shrink-0" />}
                    {item.brandIcon && <TkBrandIcon icon={item.brandIcon} alt="" size={20} />}
                    {!isCollapsed && <span className="text-xs font-medium text-left">{item.label}</span>}
                  </div>
                  {!isCollapsed && (
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        expandedGroups.includes(item.id) ? "rotate-90" : ""
                      }`}
                    />
                  )}
                </button>
                {!isCollapsed && expandedGroups.includes(item.id) && item.children && (
                  <div className="ml-4 border-l border-border">
                    {item.children.map((child) => (
                      <div key={child.id}>{renderNavItem(child, true)}</div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </nav>

      {showCollapseControl && <div className="p-2 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          aria-label={isCollapsed ? "Expand navigation" : "Collapse navigation"}
          onClick={() => handleCollapsedChange(!isCollapsed)}
          className="w-full"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span className="ml-2">Collapse</span>
            </>
          )}
        </Button>
      </div>}
    </aside>
  )
}

