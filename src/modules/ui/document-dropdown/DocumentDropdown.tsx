import { Icon } from "../icon/Icon"
import styles from "./DocumentDropdown.module.css"

export interface DocumentItem {
    title: string
    href: string
    format: string
    type?: string
    hint?: string
}

export interface DocumentDropdownProps {
    documents: readonly DocumentItem[]
    label?: string
    context?: string
    className?: string
}

export function DocumentDropdown({
    documents, label = "Документы", context, className,
}: DocumentDropdownProps) {
    if (!documents.length) return null

    const format = documents[0].format
    const sameFormat = documents.every(document => document.format === format)

    return (
        <details className={[styles.root, className].filter(Boolean).join(" ")}>
            <summary className={styles.summary}>
                <span>
                    {label}
                    {context && <span className="sr-only"> {context}</span>}
                </span>
                <span className={styles.count}>
                    {documents.length}{sameFormat && ` ${format}`}
                </span>
                <Icon name="chevron-down" className={styles.chevron} />
            </summary>
            <ul className={styles.list}>
                {documents.map(({ title, href, format, type, hint }) => (
                    <li key={href}>
                        <a className={styles.link} href={href} type={type}
                            target="_blank" rel="noopener noreferrer">
                            <span className={styles.format}>{format}</span>
                            <span>{title}</span>
                            <Icon name="arrow-diagonal" size={19} className={styles.arrow} />
                            <span className="sr-only">
                                {hint && `${hint} `}Откроется в новой вкладке.
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </details>
    )
}
