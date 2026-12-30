import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode, type Ref } from "react"
import { Link, type To } from "react-router-dom"
import { Icon, type IconName } from "../icon/Icon"
import { useCountdown } from "../../../hooks/useCountdown"
import "./ActionButton.css"

type Content =
    | { iconOnly: true; icon: IconName; "aria-label": string; children?: never }
    | { iconOnly?: false; icon?: IconName; children: ReactNode }

type Target =
    | (ComponentPropsWithoutRef<"button"> & { href?: never; to?: never })
    | (ComponentPropsWithoutRef<"a"> & { href: string; to?: never })
    | (ComponentPropsWithoutRef<typeof Link> & { href?: never; to: To })

export type ActionButtonProps = Content & Target & {
    variant?: "filled" | "outline" | "text"
    tone?: "primary" | "soft" | "surface"
    color?: string
    textColor?: string
    hoverColor?: string
    size?: "sm" | "md" | "lg"
    fullWidth?: boolean
    iconPosition?: "left" | "right"
    disabled?: boolean
    isLoading?: boolean
    loadingText?: string
    timerSeconds?: number
}

export const ActionButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, ActionButtonProps>(
    function ActionButton({
        variant = "filled", tone = "primary", color, textColor, hoverColor,
        size = "md", fullWidth, icon, iconOnly, iconPosition = "left",
        disabled, isLoading, loadingText, timerSeconds = 0,
        className, children, style, "aria-label": label, ...target
    }, ref) {
        const remaining = useCountdown(timerSeconds)
        const blocked = !!disabled || !!isLoading || remaining > 0
        const countdown = remaining > 0 ? remaining + " с" : null
        const hasCounter = !isLoading && !!countdown
        const common = {
            className: ["pv-button", className].filter(Boolean).join(" "),
            style: {
                ...style,
                "--button-color": color,
                "--button-text": textColor,
                "--button-hover": hoverColor ?? (color && variant === "filled"
                    ? "color-mix(in srgb, var(--button-color) 88%, var(--button-text, var(--button-ink)))"
                    : undefined),
            } as CSSProperties,
            "data-variant": variant,
            "data-tone": tone,
            "data-size": size,
            "data-wide": fullWidth || undefined,
            "data-icon-only": iconOnly || undefined,
            "aria-busy": isLoading || undefined,
            "aria-label": label && hasCounter ? label + ", " + countdown : label,
        }

        const symbol = isLoading
            ? <span className="pv-button-spinner" aria-hidden="true" />
            : icon && <Icon name={icon} />
        const content = iconOnly ? (hasCounter ? remaining : symbol) : (
            <>
                {iconPosition === "left" && symbol}
                {isLoading ? loadingText ?? children : children}
                {iconPosition === "right" && symbol}
                {hasCounter && <span className="pv-button-counter">{countdown}</span>}
            </>
        )

        if (target.to !== undefined || target.href !== undefined) {
            const linkRef = ref as Ref<HTMLAnchorElement>
            // У заблокированной ссылки нет адреса и обработчиков перехода.
            if (blocked) {
                return <a {...common} ref={linkRef} role="link" aria-disabled="true">{content}</a>
            }
            return target.to !== undefined
                ? <Link {...target} {...common} ref={linkRef}>{content}</Link>
                : <a {...target} {...common} ref={linkRef}>{content}</a>
        }

        return (
            <button {...target} {...common} ref={ref as Ref<HTMLButtonElement>}
                type={target.type ?? "button"} disabled={blocked}>
                {content}
            </button>
        )
    }
)
