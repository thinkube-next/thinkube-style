import { useState } from "react"
import { TkPageWrapper } from "@/components/utilities"
import { TkArrow, type TkArrowProps } from "@/components/sketch"

const shapes = ["straight", "curve", "elbow", "sweep", "loop"] as const

export default function ArrowsPage() {
  const [shape, setShape] = useState<typeof shapes[number]>("sweep")
  const [direction, setDirection] = useState<TkArrowProps["direction"]>("right")
  const [heads, setHeads] = useState<TkArrowProps["heads"]>("end")
  const [length, setLength] = useState(240)
  const [bend, setBend] = useState(60)
  const [dashed, setDashed] = useState(false)
  const options = { shape, length, bend, direction, heads, dashed }
  const snippet = `<TkArrow shape="${shape}" direction="${direction}" length={${length}} bend={${bend}} heads="${heads}"${dashed ? " dashed" : ""} />`

  function download() {
    const svg = document.querySelector("#arrow-preview svg")!.cloneNode(true) as SVGSVGElement
    svg.setAttribute("color", getComputedStyle(document.documentElement).getPropertyValue("--brand-mark").trim())
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }))
    const link = document.createElement("a")
    link.href = url
    link.download = `thinkube-${shape}-${direction}.svg`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <TkPageWrapper title="Arrows" description="Connect workflow steps or point to a detail in a diagram, slide or guide.">
    <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(8rem,1fr))]">
      {shapes.map(s => <button key={s} onClick={() => setShape(s)} aria-pressed={shape === s}
        className="flex flex-col items-center border border-border py-3 bg-card text-sm capitalize hover:bg-hover aria-pressed:border-primary aria-pressed:text-primary">
        <span className="grid h-16 place-items-center"><TkArrow length={112} shape={s} bend={28} /></span>{s}
      </button>)}
    </div>
    <div className="grid gap-6 lg:grid-cols-[1fr_16rem]">
      <div id="arrow-preview" className="grid min-w-0 place-items-center min-h-80 border border-border bg-card text-[var(--brand-mark)]">
        <TkArrow {...options} className="max-w-full" aria-label={`${shape} arrow facing ${direction}`} />
      </div>
      <div className="space-y-4 text-sm">
        <label className="block">Direction
          <select className="block w-full border border-border bg-card p-2" value={direction} onChange={e => setDirection(e.target.value as typeof direction)}>
            {["right","down","left","up"].map(v => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="block">Arrowheads
          <select className="block w-full border border-border bg-card p-2" value={heads} onChange={e => setHeads(e.target.value as typeof heads)}>
            {["end","start","both","none"].map(v => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="block">Length · {length} px
          <input className="block w-full accent-primary" type="range" min="80" max="480" value={length} onChange={e => setLength(+e.target.value)} />
        </label>
        <label className="block">Bend · {shape === "straight" ? 0 : bend} px
          <input className="block w-full accent-primary" type="range" min="-96" max="96" disabled={shape === "straight"} value={bend} onChange={e => setBend(+e.target.value)} />
        </label>
        <label className="flex items-center gap-2"><input type="checkbox" className="accent-primary" checked={dashed} onChange={e => setDashed(e.target.checked)} />Dashed line</label>
        <button className="bg-primary text-primary-foreground px-4 py-2 w-full" onClick={download}>Download SVG</button>
      </div>
    </div>
    <pre className="bg-muted p-4 text-sm whitespace-pre-wrap break-words">{'import { TkArrow } from "thinkube-style"\n\n'}{snippet}</pre>
  </TkPageWrapper>
}
