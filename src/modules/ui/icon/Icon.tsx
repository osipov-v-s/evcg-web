import type { ComponentPropsWithoutRef } from "react"
import { icons, type IconName } from "./icons"
import "./Icon.css"

export type { IconName } from "./icons"

export interface IconProps extends Omit<ComponentPropsWithoutRef<"svg">, "name" | "children" | "fill"> {
    name: IconName
    size?: number | string
    strokeWidth?: number | string
}

export function Icon({ name, size = 24, strokeWidth, className = "", ...props }: IconProps) {
    const labelled = props["aria-label"] || props["aria-labelledby"]

    return (
        <svg
            className={`pv-icon ${className}`.trim()}
            viewBox="0 0 32 32"
            width={size}
            height={size}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            role={labelled ? "img" : undefined}
            aria-hidden={labelled ? undefined : true}
            focusable="false"
            {...props}>
            <path d={icons[name]} fill="none" strokeWidth={strokeWidth} />
        </svg>
    )
}
