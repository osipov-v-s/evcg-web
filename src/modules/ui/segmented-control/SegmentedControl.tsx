import { useId, type CSSProperties, type ReactNode } from "react"
import { Icon, type IconName } from "../icon/Icon"
import styles from "./SegmentedControl.module.css"

export type SegmentOption<T extends string = string> = {
    value: T
    label: string
    disabled?: boolean
} & (
    | { iconOnly: true; icon: IconName }
    | { iconOnly?: false; icon?: IconName }
)

export interface SegmentedControlProps<T extends string = string> {
    name?: string
    label: string
    hideLabel?: boolean
    options: readonly SegmentOption<T>[]
    value: T | ""
    onChange: (value: T) => void
    required?: boolean
    disabled?: boolean
    isLoading?: boolean
    hint?: ReactNode
    error?: ReactNode
    size?: "sm" | "md" | "lg"
    fullWidth?: boolean
    accentColor?: string
    activeBackgroundColor?: string
    textColor?: string
    backgroundColor?: string
    className?: string
}

export function SegmentedControl<T extends string>({
    name, label, hideLabel, options, value, onChange,
    required, disabled, isLoading, hint, error, size = "md", fullWidth,
    accentColor, activeBackgroundColor, textColor, backgroundColor, className,
}: SegmentedControlProps<T>) {
    const id = useId()
    const message = isLoading ? "Загрузка…" : error || hint
    const invalid = !!error && !isLoading
    const colors = {
        "--segment-accent": accentColor,
        "--segment-selected": activeBackgroundColor,
        "--segment-text": textColor,
        "--segment-background": backgroundColor,
    } as CSSProperties

    return (
        <fieldset
            className={[styles.group, className].filter(Boolean).join(" ")}
            style={colors}
            data-size={size}
            data-wide={fullWidth || undefined}
            disabled={disabled || isLoading}
            aria-busy={isLoading || undefined}
            aria-invalid={invalid || undefined}
            aria-describedby={message ? id : undefined}
        >
            <legend className={hideLabel ? "sr-only" : styles.label}>{label}</legend>
            <div className={styles.track}>
                {options.map(option => (
                    <label className={styles.option} key={option.value}>
                        <input
                            type="radio"
                            name={name ?? id}
                            value={option.value}
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                            required={required}
                            disabled={option.disabled}
                        />
                        <span className={styles.segment} data-icon-only={option.iconOnly || undefined}
                            title={option.iconOnly ? option.label : undefined}>
                            {option.icon && <Icon name={option.icon} />}
                            <span className={option.iconOnly ? "sr-only" : undefined}>{option.label}</span>
                        </span>
                    </label>
                ))}
            </div>
            {message && (
                <div id={id} className={styles.message} role={invalid ? "alert" : isLoading ? "status" : undefined}>
                    {message}
                </div>
            )}
        </fieldset>
    )
}
