import { forwardRef, type SVGProps } from "react"

export type SketchProps = Omit<SVGProps<SVGSVGElement>, "ref"> & { size?: number | string }

export function drawIcon(name: string, d: string) {
  const Drawing = forwardRef<SVGSVGElement, SketchProps>(function Drawing(
    { size = 24, children, ...props }, ref
  ) {
    const labelled = props["aria-label"] || props["aria-labelledby"]
    return (
      <svg ref={ref} width={size} height={size} viewBox="0 0 24 24"
        role={labelled ? "img" : undefined} aria-hidden={labelled ? undefined : true}
        fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round"
        strokeLinejoin="round" {...props}>
        <path d={d} />
        {children}
      </svg>
    )
  })
  Drawing.displayName = name
  return Drawing
}

export type SketchIcon = ReturnType<typeof drawIcon>
