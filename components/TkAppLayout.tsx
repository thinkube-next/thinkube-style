/*
 * Copyright Alejandro Martínez Corriá and the Thinkube contributors
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useEffect, useState, ReactNode, MouseEvent } from "react";
import { TkBrandIcon, TkProductLogo } from "./brand-icons";
import type { TkProduct } from "./brand-icons";
import { Menu } from "@/components/sketch";
import { TkVerticalNav } from "./navigation/TkVerticalNav";
import type { TkNavItem } from "./navigation/TkVerticalNav";

interface TkAppLayoutProps {
  children: ReactNode;
  navigationItems: TkNavItem[];
  activeItem?: string;
  onItemClick?: (id: string) => void;
  renderLink?: (props: { to: string; className: string; children: ReactNode }) => ReactNode;
  product?: TkProduct;
  logoIcon?: string;
  logoText?: string;
  topBarTitle?: string;
  topBarLeftContent?: ReactNode;
  topBarContent?: ReactNode;
}

// Whether a media query matches, following changes of the window size.
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/**
 * The page frame: side navigation, top bar and the scrolling page.
 *
 * The navigation fits the window: from 1024px wide it starts open, from
 * 768px it starts collapsed to icons (either can be toggled), and below
 * 768px it leaves the page and opens over it from the menu button in the
 * top bar, closing when a page is chosen.
 */
export function TkAppLayout({
  children,
  navigationItems,
  activeItem,
  onItemClick,
  renderLink,
  product = "thinkube",
  logoIcon = "tk_logo",
  logoText = "thinkube",
  topBarTitle,
  topBarLeftContent,
  topBarContent,
}: TkAppLayoutProps) {
  const isPhone = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(max-width: 1023px)");
  const [collapsed, setCollapsed] = useState(isTablet);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => setCollapsed(isTablet), [isTablet]);
  useEffect(() => {
    if (!isPhone) setDrawerOpen(false);
  }, [isPhone]);

  const nav = (
    <TkVerticalNav
      items={navigationItems}
      activeItem={activeItem}
      onItemClick={(id) => {
        onItemClick?.(id);
        if (isPhone && !navigationItems.some((item) => item.id === id && item.isGroup)) setDrawerOpen(false);
      }}
      renderLink={renderLink}
      logoIcon={logoIcon}
      logoText={logoText}
      showHeader={false}
      showCollapseControl={false}
      collapsed={isPhone ? false : collapsed}
      onCollapsedChange={setCollapsed}
      className={isPhone ? "h-full" : ""}
    />
  );

  // A link chosen in the drawer closes it; group headers are buttons and keep it open.
  const closeOnLink = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("a")) setDrawerOpen(false);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [drawerOpen]);

  return (
    <div className="flex h-dvh flex-col bg-background">
      <header className="h-14 shrink-0 bg-background border-b border-border flex items-center justify-between gap-3 px-3 md:px-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            aria-label={isPhone ? "Toggle navigation" : collapsed ? "Expand navigation" : "Collapse navigation"}
            aria-expanded={isPhone ? drawerOpen : !collapsed}
            className="p-2 hover:bg-secondary"
            onClick={() => isPhone ? setDrawerOpen(!drawerOpen) : setCollapsed(!collapsed)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          {logoIcon === "tk_logo" && logoText.toLowerCase() === "thinkube" ? (
            <TkProductLogo product={product} width={112} />
          ) : (
            <span className="flex items-center gap-2 shrink-0">
              <TkBrandIcon icon={logoIcon} alt="" size={24} />
              <span className="text-sm font-semibold">{logoText}</span>
            </span>
          )}
          {topBarLeftContent}
          {topBarTitle && <h1 className="border-l border-border pl-3 text-sm font-medium truncate">{topBarTitle}</h1>}
        </div>
        <div className="flex items-center gap-2 shrink-0">{topBarContent}</div>
      </header>

      <div className="flex flex-1 min-h-0">
        {!isPhone && nav}
        {isPhone && drawerOpen && (
          <div className="fixed inset-x-0 bottom-0 top-14 z-50 flex" onClickCapture={closeOnLink}>
            {nav}
            <button type="button" aria-label="Close navigation" className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
          </div>
        )}
        <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

export type { TkNavItem, TkAppLayoutProps };

