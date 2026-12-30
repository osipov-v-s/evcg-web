import * as Popover from "@radix-ui/react-popover"
import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type CSSProperties, type KeyboardEvent } from "react"
import { ActionButton } from "../action-button/ActionButton"
import { InputField, type InputFieldProps } from "../input-field/InputField"
import type { IconName } from "../icon/Icon"
import { Calendar } from "./Calendar"
import { displayDate, maskDate, parseDate } from "../../../utils/data/format/dateValue"
import "./DatePicker.css"

export interface DatePickerProps extends Pick<InputFieldProps,
    "id" | "name" | "label" | "hideLabel" | "autoComplete" | "required" | "disabled" |
    "hint" | "error" | "size" | "width" | "variant" | "wrapperClassName" |
    "accentColor" | "backgroundColor" | "borderColor" | "textColor"
> {
    value: string
    onChange: (iso: string) => void
    min?: string
    max?: string
    icon?: IconName
}

export function DatePicker({
    name, value, onChange, min, max, icon = "calendar", error, disabled, required, ...field
}: DatePickerProps) {
    const input = useRef<HTMLInputElement>(null)
    const [open, setOpen] = useState(false)
    const [touched, setTouched] = useState(false)
    const [draft, setDraft] = useState("")
    const text = value ? displayDate(value) : draft
    const date = parseDate(text)
    const iso = date?.toString() ?? ""
    const issue = !text ? (required ? "Укажи дату" : "")
        : text.length < 10 ? "Введи дату в формате ДД.ММ.ГГГГ"
        : !date ? "Такой даты нет. Проверь день, месяц и год."
        : min && iso < min ? "Выбери дату не раньше " + displayDate(min)
        : max && iso > max ? "Выбери дату не позже " + displayDate(max)
        : ""

    useEffect(() => {
        if (value) setDraft("")
        setTouched(false)
    }, [value])

    useEffect(() => {
        if (disabled) setOpen(false)
    }, [disabled])

    useLayoutEffect(() => {
        input.current?.setCustomValidity(issue)
    }, [issue])

    function selectDate(next: string) {
        setDraft("")
        setTouched(false)
        setOpen(false)
        if (next !== value) onChange(next)
    }

    function typeDate(event: ChangeEvent<HTMLInputElement>) {
        const element = event.currentTarget
        const { text: next, caret } = maskDate(element.value, element.selectionStart ?? element.value.length)
        element.value = next
        element.setSelectionRange(caret, caret)
        setTouched(false)
        const nextValue = parseDate(next)?.toString() ?? ""
        setDraft(nextValue ? "" : next)
        if (nextValue !== value) onChange(nextValue)
    }

    function handleKey(event: KeyboardEvent<HTMLInputElement>) {
        if (event.altKey && event.key === "ArrowDown") {
            event.preventDefault()
            setOpen(true)
            return
        }
        const element = event.currentTarget
        const caret = element.selectionStart
        if (caret === null || caret !== element.selectionEnd) return
        // Удаляем цифру вместе с соседней точкой, иначе маска сразу вернёт разделитель.
        if (event.key === "Backspace" && text[caret - 1] === ".") {
            element.setSelectionRange(caret - 2, caret)
        } else if (event.key === "Delete" && text[caret] === ".") {
            element.setSelectionRange(caret, caret + 2)
        }
    }

    return (
        <Popover.Root open={open && !disabled} onOpenChange={setOpen}>
            <InputField
                {...field}
                ref={input}
                type="text"
                inputMode="numeric"
                placeholder="ДД.ММ.ГГГГ"
                value={text}
                required={required}
                disabled={disabled}
                error={error || ((touched || text.length === 10) && issue)}
                onChange={typeDate}
                onBlur={() => setTouched(true)}
                onInvalid={() => setTouched(true)}
                onKeyDown={handleKey}
                endAction={
                    <Popover.Trigger asChild>
                        <ActionButton
                            iconOnly icon={icon} size="sm" variant="text"
                            aria-label={"Открыть календарь «" + field.label + "»"}
                            disabled={disabled}
                        />
                    </Popover.Trigger>
                }
            />
            {name && <input type="hidden" name={name} value={iso} disabled={disabled} />}
            <Popover.Portal>
                <Popover.Content
                    className="pv-calendar"
                    aria-label={field.label}
                    align="end"
                    sideOffset={8}
                    collisionPadding={12}
                    onOpenAutoFocus={event => event.preventDefault()}
                    style={{ "--calendar-accent": field.accentColor } as CSSProperties}
                >
                    <Calendar selected={date} min={min} max={max} onSelect={selectDate} />
                </Popover.Content>
            </Popover.Portal>
        </Popover.Root>
    )
}
