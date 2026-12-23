import { useId, type SVGProps } from "react"

export interface TkArrowProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height" | "direction"> {
  direction?: "right" | "left" | "down" | "up"
  shape?: "straight" | "curve" | "elbow" | "loop" | "sweep"
  length?: number
  bend?: number
  heads?: "start" | "end" | "both" | "none"
  dashed?: boolean
  weight?: number
}

/** Draw in native units so increasing the span never stretches the nib or tip. */
export function TkArrow({
  direction = "right", shape = "straight", length = 160, bend = 36,
  heads = "end", weight = 2, dashed = false, ...props
}: TkArrowProps) {
  const marker = "tip" + useId().replace(/:/g, "")
  const span = Math.max(48, length)
  const rise = shape === "straight" ? 0 : Math.abs(bend)
  const depth = 28 + rise
  const w = span - 28
  const half = w / 2
  const radius = Math.min(9, rise / 2, w / 4)
  const angle = { right: 0, down: 90, left: 180, up: 270 }[direction]
  const vertical = angle % 180 !== 0
  const [width, height] = vertical ? [depth, span] : [span, depth]
  const paths = {
    straight: `M0 0 Q${half} -1.6 ${w} 0`,
    curve: `M0 ${rise} Q${half} ${-rise} ${w} ${rise}`,
    elbow: `M0 ${rise} H${half-radius} q${radius} 0 ${radius} ${-radius} V${radius} Q${half} 0 ${half+radius} 0 H${w}`,
    sweep: `M0 ${rise} C${w*.65} ${rise} ${w*.48} 0 ${w} 0`,
    loop: `M0 ${rise*.65} C${w*.8} ${rise*1.65} ${w*.72} 0 ${half} 0 S${w*.22} ${rise*1.35} ${w} ${rise*.52}`,
  }
  const tip = `url(#${marker})`
  const labelled = props["aria-label"] || props["aria-labelledby"]
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height}
      viewBox={`0 0 ${width} ${height}`} role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true} fill="none" stroke="currentColor"
      strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <defs>
        <marker id={marker} markerUnits="userSpaceOnUse" orient="auto-start-reverse"
          markerWidth="18" markerHeight="20" refX="15" refY="10">
          <path d="M3 3.2 Q9 7 15 10 Q9 12 3.6 17" stroke="currentColor" fill="none" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      <g transform={`translate(${width/2} ${height/2}) rotate(${angle}) scale(1 ${bend < 0 ? -1 : 1}) translate(${-half} ${-rise/2})`}>
        <path d={rise ? paths[shape] : paths.straight} strokeDasharray={dashed ? "7 5" : undefined}
          markerStart={heads === "start" || heads === "both" ? tip : undefined}
          markerEnd={heads === "end" || heads === "both" ? tip : undefined} />
      </g>
    </svg>
  )
}
