import { forwardRef, useId, useState } from "react"
import type { ComponentPropsWithoutRef, CSSProperties, MouseEvent, ReactNode, Ref } from "react"
import { ActionButton } from "../action-button/ActionButton"
import { Icon, type IconName } from "../icon/Icon"
import styles from "./InputField.module.css"

type Native<T extends "input" | "select" | "textarea"> =
    Omit<ComponentPropsWithoutRef<T>, "size" | "width" | "prefix" | "type" | "children">

type Control =
    | (Native<"input"> & {
        as?: "input"
        type?: "text" | "password" | "date" | "email" | "tel" | "url" | "number" | "search" | "time" | "datetime-local" | "month" | "week"
    })
    | (Native<"textarea"> & { as: "textarea" })
    | (Native<"select"> & { as: "select"; placeholder?: string; children: ReactNode; multiple?: false })

export type InputFieldProps = Control & {
    label: string
    hideLabel?: boolean
    hint?: ReactNode
    error?: ReactNode
    size?: "sm" | "md" | "lg"
    variant?: "filled" | "outline" | "underline"
    width?: CSSProperties["width"]
    accentColor?: string
    backgroundColor?: string
    borderColor?: string
    textColor?: string
    startIcon?: IconName
    endIcon?: IconName
    endAction?: ReactNode
    prefix?: string
    suffix?: string
    passwordToggle?: boolean
    isLoading?: boolean
    showCount?: boolean
    onClear?: () => void
    wrapperClassName?: string
}

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

export const InputField = forwardRef<FieldElement, InputFieldProps>(
    function InputField({
        label, hideLabel, hint, error, size = "md", variant = "filled",
        width, accentColor, backgroundColor, borderColor, textColor,
        startIcon, endIcon, endAction, prefix, suffix, passwordToggle = true, isLoading,
        showCount, onClear, wrapperClassName, className, id, disabled,
        "aria-describedby": describedBy, "aria-invalid": invalid, ...control
    }, ref) {
        const generatedId = useId()
        const fieldId = id ?? generatedId
        const [visible, setVisible] = useState(false)
        const password = "type" in control && control.type === "password" && passwordToggle
        const date = "type" in control && control.type === "date"
        const blocked = disabled || isLoading
        const count = showCount && control.as !== "select" && control.value != null
            ? String(control.value).length
            : null
        const message = error || hint
        const description = [
            describedBy, message && fieldId + "-message", count !== null && fieldId + "-count",
        ].filter(Boolean).join(" ") || undefined
        const attrs = {
            id: fieldId,
            className: [styles.control, className].filter(Boolean).join(" "),
            disabled: blocked,
            "aria-busy": isLoading || undefined,
            "aria-invalid": error ? true : invalid,
            "aria-describedby": description,
        }

        function renderControl() {
            if (control.as === "select") {
                const { as, placeholder, children, defaultValue, ...props } = control
                const initial = placeholder && props.value == null ? "" : undefined
                return (
                    <select {...props} {...attrs} defaultValue={defaultValue ?? initial} ref={ref as Ref<HTMLSelectElement>}>
                        {placeholder && <option value="" disabled={control.required}>{placeholder}</option>}
                        {children}
                    </select>
                )
            }
            if (control.as === "textarea") {
                const { as, ...props } = control
                return <textarea {...props} {...attrs} ref={ref as Ref<HTMLTextAreaElement>} />
            }
            const { as, type = "text", ...props } = control
            return <input {...props} {...attrs} type={password && visible ? "text" : type}
                ref={ref as Ref<HTMLInputElement>} />
        }

        const fieldStyle = {
            width,
            "--field-accent": accentColor,
            "--field-surface": backgroundColor,
            "--field-border": borderColor,
            "--field-text": textColor,
        } as CSSProperties

        return (
            <div className={[styles.field, wrapperClassName].filter(Boolean).join(" ")}
                style={fieldStyle} data-size={size} data-variant={variant}>
                <label className={hideLabel ? "sr-only" : styles.label} htmlFor={fieldId}>{label}</label>
                <div className={styles.frame} data-kind={date ? "date" : control.as}>
                    {startIcon && <Icon name={startIcon} className={styles.start} />}
                    {prefix && <span className={styles.start}>{prefix}</span>}
                    <div className={styles.native}>
                        {renderControl()}
                        {control.as === "select" && <Icon name="chevron-down" className={styles.indicator} />}
                        {date && <Icon name="calendar" className={styles.indicator} />}
                    </div>
                    {endAction}
                    {suffix && <span className={styles.end}>{suffix}</span>}
                    {endIcon && <Icon name={endIcon} className={styles.end} />}
                    {control.as !== "select" && !control.readOnly && onClear && !!String(control.value ?? "") && (
                        <ActionButton iconOnly icon="close" size="sm" variant="text"
                            aria-label={"Очистить поле «" + label + "»"} disabled={blocked}
                            onClick={() => {
                                onClear()
                                document.getElementById(fieldId)?.focus()
                            }} />
                    )}
                    {password && (
                        <ActionButton iconOnly icon={visible ? "eye-closed" : "eye"} size="sm" variant="text"
                            aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
                            aria-controls={fieldId} disabled={blocked}
                            onMouseDown={(event: MouseEvent) => event.preventDefault()}
                            onClick={() => setVisible(value => !value)} />
                    )}
                </div>
                {(message || count !== null) && (
                    <div className={styles.feedback}>
                        {message && (
                            <span id={fieldId + "-message"} className={error ? styles.error : undefined}
                                role={error ? "alert" : isLoading ? "status" : undefined}>{message}</span>
                        )}
                        {count !== null && control.as !== "select" && (
                            <span className={styles.count} id={fieldId + "-count"}>
                                {count}{control.maxLength != null && " / " + control.maxLength}
                            </span>
                        )}
                    </div>
                )}
            </div>
        )
    }
)
