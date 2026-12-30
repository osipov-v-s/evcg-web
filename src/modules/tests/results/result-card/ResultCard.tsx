import { ReactNode } from "react"
// Содержимое карточки задаёт методика. Один и тот же блок подходит для баллов, объяснений и рекомендаций.
interface ResultCardProps {
    title?: string
    children: ReactNode
    highlight?: boolean
}

export const ResultCard = ({title, children, highlight}: ResultCardProps) => (
    <div className={`result-card ${highlight ? highlight : ""}`}>
        {title && <h4>{title}</h4>}
        {children}
    </div>
)
