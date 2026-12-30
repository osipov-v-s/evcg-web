import * as Popover from "@radix-ui/react-popover"
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react"
import { Icon, type IconName } from "../icon/Icon"
import type { InputFieldProps } from "../input-field/InputField"
import field from "../input-field/InputField.module.css"
import styles from "./DropdownField.module.css"

export interface DropdownOption<T extends string | number = string | number> {
    value: T
    label: string
    // Для многострочного варианта. label остаётся текстом для поиска и экранных дикторов.
    content?: ReactNode
    icon?: IconName
    disabled?: boolean
}

export interface DropdownFieldProps<T extends string | number = string | number> extends Pick<InputFieldProps,
    "id" | "name" | "label" | "hideLabel" | "required" | "disabled" | "isLoading" |
    "hint" | "error" | "size" | "width" | "variant" | "wrapperClassName" | "startIcon" |
    "accentColor" | "backgroundColor" | "borderColor" | "textColor"
> {
    options: readonly DropdownOption<T>[]
    value: T | ""
    onChange: (value: T) => void
    searchable?: boolean
    placeholder?: string
    searchPlaceholder?: string
    emptyText?: string
    noResultsText?: string
}

function normalize(text: string) {
    return text.toLowerCase().replace(/ё/g, "е").trim()
}

export function DropdownField<T extends string | number>({
    id, name, label, hideLabel, required, disabled, isLoading, hint, error,
    size = "md", width, variant = "filled", wrapperClassName, startIcon,
    accentColor, backgroundColor, borderColor, textColor,
    options, value, onChange, searchable = false, placeholder = "Выбери",
    searchPlaceholder = "Начни вводить название", emptyText = "Нет доступных вариантов",
    noResultsText = "Ничего не найдено",
}: DropdownFieldProps<T>) {
    const generatedId = useId()
    const fieldId = id ?? generatedId
    const listId = fieldId + "-list"
    const anchor = useRef<HTMLDivElement>(null)
    const input = useRef<HTMLInputElement>(null)
    const [expanded, setExpanded] = useState(false)
    const [query, setQuery] = useState("")
    const [highlight, setHighlight] = useState<T>()
    const [invalid, setInvalid] = useState(false)

    const blocked = disabled || isLoading
    const open = expanded && !blocked
    const selected = value === "" ? undefined : options.find(option => option.value === value)
    const filter = normalize(query)
    const visible = !open ? [] : filter
        ? options.filter(option => normalize(option.label).includes(filter))
        : options
    const enabled = visible.filter(option => !option.disabled)
    const current = enabled.find(option => option.value === highlight) ?? enabled[0]
    const activeId = open && current ? listId + "-" + visible.indexOf(current) : undefined
    const icon = startIcon ?? (searchable && open ? "search" : selected?.icon)
    const issue = error || (invalid && required && !selected && !blocked ? "Выбери вариант из списка" : null)
    const message = issue || hint || (isLoading && "Загрузка…")
    const colors = {
        "--field-accent": accentColor,
        "--field-surface": backgroundColor,
        "--field-border": borderColor,
        "--field-text": textColor,
    } as CSSProperties

    function setOpen(next: boolean) {
        setExpanded(next)
        setQuery("")
        setHighlight(selected?.value)
    }

    useEffect(() => {
        if (blocked) setExpanded(false)
    }, [blocked])

    useEffect(() => {
        setInvalid(false)
    }, [value])

    useEffect(() => {
        if (!activeId) return
        const frame = requestAnimationFrame(() => {
            document.getElementById(activeId)?.scrollIntoView({ block: "nearest" })
        })
        return () => cancelAnimationFrame(frame)
    }, [activeId, query])

    function choose(option: DropdownOption<T>) {
        if (blocked || option.disabled) return
        setOpen(false)
        if (option.value !== value) onChange(option.value)
        input.current?.focus({ preventScroll: true })
    }

    function handleKey(event: KeyboardEvent<HTMLInputElement>) {
        if (event.nativeEvent.isComposing) return
        const key = event.key
        if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
            if (searchable && !open) event.currentTarget.select()
            if (!searchable && key !== " ") {
                const match = options.find(option =>
                    !option.disabled && option.label.toLowerCase().startsWith(key.toLowerCase()))
                if (match) {
                    event.preventDefault()
                    if (open) setHighlight(match.value)
                    else choose(match)
                }
                return
            }
        }
        if (key === "Tab") {
            if (open) setOpen(false)
            return
        }
        if (key === "Enter" || (!searchable && key === " ")) {
            event.preventDefault()
            if (!open) setOpen(true)
            else if (current) choose(current)
            return
        }
        if (key === "ArrowDown" || key === "ArrowUp") {
            event.preventDefault()
            if (!open) {
                setOpen(true)
                if (!selected && key === "ArrowUp") {
                    setHighlight([...options].reverse().find(option => !option.disabled)?.value)
                }
            } else if (current) {
                const index = enabled.indexOf(current) + (key === "ArrowDown" ? 1 : -1)
                setHighlight(enabled[(index + enabled.length) % enabled.length].value)
            }
        } else if (!searchable && open && (key === "Home" || key === "End")) {
            event.preventDefault()
            setHighlight(enabled[key === "Home" ? 0 : enabled.length - 1]?.value)
        }
    }

    const fieldLabel = <label htmlFor={fieldId} className={hideLabel ? "sr-only" : field.label}>{label}</label>

    return (
        <div className={[field.field, styles.root, wrapperClassName].filter(Boolean).join(" ")}
            style={{ ...colors, width }} data-size={size} data-variant={variant}>
            {message ? (
                <div className={styles.heading}>
                    {fieldLabel}
                    <div className={field.feedback}>
                        <span id={fieldId + "-message"} className={issue ? field.error : undefined}
                            role={issue ? "alert" : isLoading ? "status" : undefined}>{message}</span>
                    </div>
                </div>
            ) : fieldLabel}
            <Popover.Root open={open} onOpenChange={setOpen}>
                <Popover.Anchor asChild>
                    <div className={[field.frame, styles.frame].join(" ")} ref={anchor}>
                        {icon && (
                            <label htmlFor={fieldId} className={field.start} aria-hidden="true">
                                <Icon name={icon} />
                            </label>
                        )}
                        {!searchable && selected?.content != null && (
                            <span className={styles.value} aria-hidden="true">{selected.content}</span>
                        )}
                        <input
                            ref={input}
                            id={fieldId}
                            className={[field.control, styles.control].join(" ")}
                            role="combobox"
                            aria-expanded={open}
                            aria-controls={open ? listId : undefined}
                            aria-activedescendant={activeId}
                            aria-autocomplete={searchable ? "list" : "none"}
                            aria-describedby={message ? fieldId + "-message" : undefined}
                            aria-invalid={!!issue || undefined}
                            aria-required={required}
                            aria-busy={isLoading || undefined}
                            autoComplete="off"
                            spellCheck={false}
                            readOnly={!searchable}
                            disabled={blocked}
                            placeholder={open && searchable ? searchPlaceholder : placeholder}
                            value={open && searchable ? query : selected?.label ?? ""}
                            onFocus={event => { if (searchable && !open) event.currentTarget.select() }}
                            onClick={() => { if (!open || !searchable) setOpen(!open) }}
                            onChange={event => {
                                setQuery(event.target.value)
                                setHighlight(undefined)
                                setExpanded(true)
                            }}
                            onKeyDown={handleKey}
                        />
                        <button
                            type="button"
                            className={styles.arrow}
                            tabIndex={-1}
                            disabled={blocked}
                            aria-label={(open ? "Закрыть список «" : "Открыть список «") + label + "»"}
                            onMouseDown={event => event.preventDefault()}
                            onClick={() => {
                                input.current?.focus()
                                setOpen(!open)
                            }}
                        >
                            <Icon name={open ? "chevron-up" : "chevron-down"} />
                        </button>
                        {/* В форму попадает идентификатор варианта, а не текст поискового запроса. */}
                        <select className={styles.proxy} aria-hidden="true" tabIndex={-1}
                            name={name} required={required} disabled={blocked}
                            key={selected?.value ?? ""} defaultValue={selected?.value ?? ""}
                            onInvalid={() => setInvalid(true)} onFocus={() => input.current?.focus()}>
                            <option value="" />
                            {selected && <option value={selected.value}>{selected.label}</option>}
                        </select>
                    </div>
                </Popover.Anchor>
                <Popover.Portal>
                    <Popover.Content
                        id={listId}
                        role="listbox"
                        aria-label={label}
                        className={styles.list}
                        data-size={size}
                        style={colors}
                        align="start"
                        sideOffset={6}
                        collisionPadding={12}
                        onOpenAutoFocus={event => event.preventDefault()}
                        onCloseAutoFocus={event => event.preventDefault()}
                        onInteractOutside={event => {
                            if (anchor.current?.contains(event.target as Node)) event.preventDefault()
                        }}
                    >
                        {visible.length === 0 && (
                            <div className={styles.empty} role="status">{options.length ? noResultsText : emptyText}</div>
                        )}
                        {visible.map((option, index) => (
                            <div key={typeof option.value + "-" + option.value} id={listId + "-" + index} role="option"
                                aria-selected={option.value === value}
                                aria-label={option.content != null ? option.label : undefined}
                                aria-disabled={option.disabled || undefined}
                                data-active={current === option || undefined}
                                className={styles.option}
                                onMouseDown={event => event.preventDefault()}
                                onClick={() => choose(option)}>
                                {option.icon && <Icon name={option.icon} />}
                                {option.content ?? <span>{option.label}</span>}
                                {option.value === value && <Icon name="check" className={styles.check} />}
                            </div>
                        ))}
                    </Popover.Content>
                </Popover.Portal>
            </Popover.Root>
        </div>
    )
}
