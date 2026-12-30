import type { CSSProperties } from "react"
import styles from "./Switch.module.css"

export interface SwitchProps {
    checked: boolean
    onChange: (checked: boolean) => void
    label: string
    labelPosition?: "left" | "right"
    hideLabel?: boolean
    disabled?: boolean
    name?: string
    id?: string
    size?: "sm" | "md" | "lg"
    accentColor?: string
    className?: string
}

export function Switch({
    checked, onChange, label, labelPosition = "right", hideLabel, disabled,
    name, id, size = "md", accentColor, className,
}: SwitchProps) {
    return (
        <label
            className={[styles.root, className].filter(Boolean).join(" ")}
            data-position={labelPosition}
            data-size={size}
            data-disabled={disabled || undefined}
            style={{ "--switch-accent": accentColor } as CSSProperties}
        >
            <input
                className={styles.control}
                id={id}
                name={name}
                type="checkbox"
                role="switch"
                checked={checked}
                disabled={disabled}
                onChange={event => onChange(event.currentTarget.checked)}
            />
            <span className={hideLabel ? "sr-only" : undefined}>{label}</span>
        </label>
    )
}
