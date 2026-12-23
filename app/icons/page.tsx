/*
 * Copyright Alejandro Martínez Corriá and the Thinkube contributors
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState } from "react";
import { TkPageWrapper } from "@/components/utilities";
import { TkCard, TkCardContent, TkCardDescription, TkCardHeader, TkCardTitle } from "@/components/cards-data";
import { TkBrandIcon } from "@/components/brand-icons";
import { TkInput } from "@/components/forms-inputs";
import { logoIcons, serviceIcons, sketchNames, charIcons } from "@/lib/brand-icons";

const GROUPS: { title: string; description: string; names: readonly string[]; size: number }[] = [
  { title: "Logos", description: "Drawn by brand/build_logo.py.", names: logoIcons, size: 72 },
  { title: "Service icons", description: "Open sketch symbols from brand/artwork/sketch.", names: serviceIcons, size: 40 },
  {
    title: "Interface sketches",
    description: "Commands, navigation and status symbols. Use the sketch/ prefix with these names. Try each drawing at control sizes.",
    names: sketchNames,
    size: 24,
  },
  { title: "Characters", description: "Unframed digits and letters, from brand/chars.json.", names: charIcons, size: 32 },
];

export default function IconsPage() {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(24);
  const q = query.trim().toLowerCase();

  return (
    <TkPageWrapper
      title="Icons"
      description="Use TkBrandIcon with the names below, or import a drawing from thinkube-style/components/sketch."
    >
      <div className="mb-6 max-w-sm">
        <TkInput placeholder="Search icons" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="flex items-center gap-2 mb-4 text-sm">
        Interface size
        {[16, 20, 24, 40].map(n => <button key={n} aria-pressed={size === n} onClick={() => setSize(n)}
          className="border border-border px-3 py-1 aria-pressed:bg-primary aria-pressed:text-primary-foreground">{n}</button>)}
      </div>
      {GROUPS.map((group) => {
        const names = group.names.filter((n) => n.toLowerCase().includes(q));
        if (names.length === 0) return null;
        return (
          <TkCard key={group.title} className="mb-8">
            <TkCardHeader>
              <TkCardTitle>
                {group.title} ({names.length})
              </TkCardTitle>
              <TkCardDescription>{group.description}</TkCardDescription>
            </TkCardHeader>
            <TkCardContent>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-3">
                {names.map((name) => (
                  <div key={name} className="flex flex-col items-center gap-2 p-3 border border-border min-w-0">
                    <TkBrandIcon icon={name} alt={name} size={group.names === sketchNames ? size : group.size} />
                    <code className="text-[10px] font-mono text-muted-foreground text-center break-words">{name.replace(/^sketch\//, "")}</code>
                  </div>
                ))}
              </div>
            </TkCardContent>
          </TkCard>
        );
      })}
    </TkPageWrapper>
  );
}
