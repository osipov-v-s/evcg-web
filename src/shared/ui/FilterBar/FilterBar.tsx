import { ReactNode } from "react"
import { Icon } from "../Icon/Icon"
import "../common.css"

interface FilterBarProps {
    children: ReactNode
    onReset: () => void
    label?: string
}

export const FilterBar = ({children, onReset, label = "Фильтры"}: FilterBarProps) => (
    <section className="data-filter" aria-label={label}>
        <div className="data-filter__fields">{children}</div>
        <button className="data-filter__reset" type="button" onClick={onReset}>
            <Icon name="retry" aria-hidden="true" /> Сбросить
        </button>
    </section>
)
