import { useLayoutEffect, useRef } from "react"
import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { hasAnswers, type StudySubject } from "../../model/subjects"

interface Props {
    items: StudySubject[]
    index: number
    choosing: boolean
    onSelect: (index: number) => void
}

/** Показывает галочку «Есть ответы» у предмета с оценкой или ответом. */
function AnswerMark() {
    return (
        <span className="pv-study-mark" title="Есть ответы">
            <Icon name="check" />
            <span className="sr-only">Есть ответы</span>
        </span>
    )
}

/** Собирает позиции предметов в карточки, сохраняя сквозную нумерацию для редактирования и переходов. */
function groupPositions(items: StudySubject[]) {
    const groups = new Map<string, number[]>()
    items.forEach(({ group }, position) => {
        const positions = groups.get(group)
        if (positions) positions.push(position)
        else groups.set(group, [position])
    })
    return Array.from(groups)
}

/** Выводит по одной карточке на группу. На телефоне список временно заменяет форму. */
export function SubjectList({ items, index, choosing, onSelect }: Props) {
    const selected = useRef<HTMLButtonElement>(null)

    // На компьютере следим за выбором при переходе к следующему предмету.
    // На телефоне при открытии списка сразу показываем текущий предмет и переводим на него фокус.
    useLayoutEffect(() => {
        const button = selected.current
        if (!button) return
        if (choosing) {
            button.focus({ preventScroll: true })
            button.scrollIntoView({ block: "center", behavior: "instant" })
        } else if (window.matchMedia("(min-width: 983px)").matches) {
            button.scrollIntoView({ block: "nearest", behavior: "instant" })
        }
    }, [choosing, index])

    return (
        <nav className="pv-study-subjects" aria-label="Выбор предмета" id="study-subjects">
            <div className="pv-study-side-head">
                <h2>Предметы</h2>
                <ActionButton size="sm" tone="soft" iconOnly icon="close"
                    aria-label="Вернуться к предмету" onClick={() => onSelect(index)} />
            </div>
            {groupPositions(items).map(([title, positions]) => (
                <section key={title} className="pv-study-group" aria-labelledby={"study-group-" + positions[0]}>
                    <h2 id={"study-group-" + positions[0]}>{title}</h2>
                    {positions.map(position => {
                        const subject = items[position]
                        return (
                            <ActionButton key={subject.serverIndex} ref={position === index ? selected : undefined}
                                variant="text" fullWidth icon={subject.icon} aria-pressed={position === index}
                                onClick={() => onSelect(position)}>
                                {subject.name}
                                {hasAnswers(subject.data) && <AnswerMark />}
                            </ActionButton>
                        )
                    })}
                </section>
            ))}
        </nav>
    )
}
