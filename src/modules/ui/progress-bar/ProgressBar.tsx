import type { AriaAttributes, CSSProperties } from "react"
import "./ProgressBar.css"

export interface ProgressBarProps extends Pick<AriaAttributes, "aria-label" | "aria-labelledby" | "aria-valuetext"> {
    value?: number
    max?: number
    variant?: "continuous" | "segmented"
    segments?: number
    size?: "sm" | "md" | "lg"
    accentColor?: string
    className?: string
}

export function ProgressBar({
    value = 0, max = 100, variant = "continuous", segments,
    size = "md", accentColor, className, ...aria
}: ProgressBarProps) {
    if (!Number.isFinite(max) || max <= 0) return null

    const current = Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : 0
    const count = variant === "continuous" ? 1
        : segments && Number.isSafeInteger(segments) && segments > 0 ? segments : Math.ceil(max)
    const filled = count === max ? current : current / max * count

    return (
        <div
            {...aria}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={max}
            aria-valuenow={current}
            className={["pv-progress", className].filter(Boolean).join(" ")}
            data-size={size}
            style={{ "--progress-accent": accentColor, "--progress-count": count } as CSSProperties}
        >
            {Array.from({ length: count }, (_, index) => {
                const fraction = Math.min(1, Math.max(0, filled - index))
                return (
                    <span className="pv-progress-track" key={index}>
                        <span className="pv-progress-fill" style={{ width: `${fraction * 100}%` }} />
                    </span>
                )
            })}
        </div>
    )
}
