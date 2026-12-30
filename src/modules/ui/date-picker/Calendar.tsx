import { Temporal } from "@js-temporal/polyfill"
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react"
import { ActionButton } from "../action-button/ActionButton"
import { Icon } from "../icon/Icon"

const months = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
]
const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]
const pageSize = 20

interface CalendarProps {
    selected: Temporal.PlainDate | null
    min?: string
    max?: string
    onSelect: (date: string) => void
}

export function Calendar({ selected, min, max, onSelect }: CalendarProps) {
    const today = Temporal.Now.plainDateISO()
    const first = Temporal.PlainDate.from(min || "0001-01-01")
    const last = Temporal.PlainDate.from(max || "9999-12-31")
    const compare = Temporal.PlainDate.compare
    function clamp(date: Temporal.PlainDate) {
        return compare(date, first) < 0 ? first : compare(date, last) > 0 ? last : date
    }

    const [cursor, setCursor] = useState(() => clamp(selected ?? today))
    const [view, setView] = useState<"days" | "months" | "years">("days")
    const [firstYear, setFirstYear] = useState(first.year)
    const lastYear = Math.min(firstYear + pageSize - 1, last.year)
    const dayButton = useRef<HTMLButtonElement>(null)
    const choiceButton = useRef<HTMLButtonElement>(null)
    const focusDay = useRef(true)

    useLayoutEffect(() => {
        if (view !== "days") choiceButton.current?.focus({ preventScroll: true })
    }, [view])

    useLayoutEffect(() => {
        if (view === "days" && focusDay.current) {
            dayButton.current?.focus({ preventScroll: true })
            focusDay.current = false
        }
    }, [cursor, view])

    function showDays(date: Temporal.PlainDate) {
        focusDay.current = true
        setCursor(clamp(date))
        setView("days")
    }

    function changePage(step: number) {
        if (view === "years") setFirstYear(Math.max(first.year, firstYear + step * pageSize))
        else setCursor(clamp(cursor.add(view === "months" ? { years: step } : { months: step })))
    }

    function handleDayKey(event: KeyboardEvent<HTMLButtonElement>) {
        const offsets: Record<string, number> = {
            ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7,
            Home: 1 - cursor.dayOfWeek, End: 7 - cursor.dayOfWeek,
        }
        if (event.key === "PageUp" || event.key === "PageDown") {
            const step = event.key === "PageUp" ? -1 : 1
            showDays(cursor.add(event.shiftKey ? { years: step } : { months: step }))
        } else if (Object.prototype.hasOwnProperty.call(offsets, event.key)) {
            showDays(cursor.add({ days: offsets[event.key] }))
        } else return
        event.preventDefault()
    }

    const monthStart = cursor.with({ day: 1 })
    const monthEnd = cursor.with({ day: cursor.daysInMonth })
    const atStart = view === "years" ? firstYear <= first.year
        : view === "months" ? cursor.year <= first.year : compare(monthStart, first) <= 0
    const atEnd = view === "years" ? lastYear >= last.year
        : view === "months" ? cursor.year >= last.year : compare(monthEnd, last) >= 0
    const unit = view === "days" ? "месяц" : view === "months" ? "год" : "период"

    return (
        <>
            <div className="pv-calendar-head">
                <ActionButton iconOnly icon="chevron-left" variant="text" size="sm"
                    aria-label={"Предыдущий " + unit} disabled={atStart} onClick={() => changePage(-1)} />
                <div className="pv-calendar-title" aria-live="polite">
                    {view === "years" ? (
                        <button type="button" onClick={() => showDays(cursor)}
                            aria-label={firstYear + " – " + lastYear + ". Вернуться к выбору дня"}>
                            {firstYear} – {lastYear}
                        </button>
                    ) : (
                        <>
                            <button type="button" aria-expanded={view === "months"}
                                onClick={() => view === "days" ? setView("months") : showDays(cursor)}>
                                {months[cursor.month - 1]} <Icon name={view === "days" ? "chevron-down" : "chevron-up"} />
                            </button>
                            <button type="button" aria-label={"Выбрать год, текущий год " + cursor.year}
                                onClick={() => {
                                    setFirstYear(Math.max(first.year, cursor.year - pageSize + 1))
                                    setView("years")
                                }}>
                                {cursor.year} <Icon name="chevron-down" />
                            </button>
                        </>
                    )}
                </div>
                <ActionButton iconOnly icon="chevron-right" variant="text" size="sm"
                    aria-label={"Следующий " + unit} disabled={atEnd} onClick={() => changePage(1)} />
            </div>
            {view === "years" ? (
                <div className="pv-calendar-grid pv-calendar-years" role="group" aria-label="Выбери год">
                    {Array.from({ length: lastYear - firstYear + 1 }, (_, index) => {
                        const year = firstYear + index
                        return (
                            <button type="button" key={year} aria-pressed={year === cursor.year}
                                ref={year === cursor.year ? choiceButton : undefined}
                                onClick={() => showDays(cursor.with({ year }))}>{year}</button>
                        )
                    })}
                </div>
            ) : view === "months" ? (
                <div className="pv-calendar-grid pv-calendar-months" role="group" aria-label="Выбери месяц">
                    {months.map((label, index) => {
                        const month = index + 1
                        const start = monthStart.with({ month })
                        const end = start.with({ day: start.daysInMonth })
                        return (
                            <button type="button" key={month} aria-pressed={month === cursor.month}
                                ref={month === cursor.month ? choiceButton : undefined}
                                disabled={compare(end, first) < 0 || compare(start, last) > 0}
                                onClick={() => showDays(cursor.with({ month }))}>{label}</button>
                        )
                    })}
                </div>
            ) : (
                <div className="pv-calendar-grid" role="group" aria-label="Выбери день">
                    {weekdays.map(day => <span aria-hidden="true" key={day}>{day}</span>)}
                    {Array.from({ length: cursor.daysInMonth }, (_, index) => {
                        const date = cursor.with({ day: index + 1 })
                        const active = cursor.equals(date)
                        return (
                            <button type="button" key={date.toString()}
                                ref={active ? dayButton : undefined}
                                tabIndex={active ? 0 : -1}
                                style={index === 0 ? { gridColumnStart: date.dayOfWeek } : undefined}
                                aria-label={date.toLocaleString("ru-RU", { dateStyle: "full" })}
                                aria-pressed={selected?.equals(date) ?? false}
                                aria-current={date.equals(today) ? "date" : undefined}
                                disabled={compare(date, first) < 0 || compare(date, last) > 0}
                                onKeyDown={handleDayKey}
                                onClick={() => onSelect(date.toString())}>
                                {date.day}
                            </button>
                        )
                    })}
                </div>
            )}
        </>
    )
}
