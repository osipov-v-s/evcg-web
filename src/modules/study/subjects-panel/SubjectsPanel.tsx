import { useRef, useState } from "react"
import { ActionButton } from "../../ui/action-button/ActionButton"
import type { StudySubject } from "../../../services/study/subjects"
import type { PupilSubject } from "../../../types/pupilSubject.types"
import { SubjectList } from "./SubjectList"
import { SubjectForm } from "./SubjectForm"
import "./SubjectsPanel.css"

interface Props {
    items: StudySubject[]
    onChange: (index: number, data: PupilSubject) => void
    onSave: () => void
    saving: boolean
}

/** Управляет выбором предмета и передаёт изменения в общий черновик на StudyPage. */
export function SubjectsPanel({ items, onChange, onSave, saving }: Props) {
    const [index, setIndex] = useState(0)
    const [choosing, setChoosing] = useState(false)
    const panel = useRef<HTMLElement>(null)
    const subject = items[index]
    const { data } = subject
    const next = (index + 1) % items.length

    /** Возвращает фокус форме даже при выборе предмета в конце длинного списка. */
    function selectSubject(position: number) {
        setIndex(position)
        setChoosing(false)
        // Ждём, пока форма снова появится на месте мобильного списка.
        requestAnimationFrame(() => {
            const form = panel.current
            if (!form) return
            form.focus({ preventScroll: true })
            // На компьютере сохраняем позицию групп, на телефоне возвращаемся к началу формы.
            if (window.matchMedia("(max-width: 982px)").matches) {
                form.scrollIntoView({ block: "start", behavior: "instant" })
            }
        })
    }

    return (
        <div className="pv-study" data-choosing={choosing}
            onKeyDown={event => {
                // Escape закрывает список без смены предмета.
                if (choosing && event.key === "Escape") selectSubject(index)
            }}>
            <SubjectList items={items} index={index} choosing={choosing} onSelect={selectSubject} />
            <section className="pv-study-editor" aria-labelledby="study-subject" tabIndex={-1} ref={panel}>
                <div className="pv-study-panel">
                    <div className="pv-study-title">
                        <h2 id="study-subject" aria-live="polite">{subject.name}</h2>
                        <ActionButton className="pv-study-pick" size="sm" icon="chevron-down" iconPosition="right"
                            aria-controls="study-subjects" onClick={() => setChoosing(true)}>
                            Выбрать предмет
                        </ActionButton>
                    </div>
                    <SubjectForm key={subject.serverIndex} data={data} disabled={saving}
                        onChange={value => onChange(index, value)} />
                </div>
                <div className="pv-study-actions">
                    {/* После последнего предмета переходим к первому в порядке отображения. */}
                    {items.length > 1 && (
                        <ActionButton variant="text" icon={next ? "arrow-right" : "repeat"} iconPosition="right"
                            onClick={() => selectSubject(next)}>
                            {next ? "Следующий предмет" : "К первому предмету"}
                        </ActionButton>
                    )}
                    <ActionButton icon="check" isLoading={saving} loadingText="Сохраняем…" onClick={onSave}>
                        Сохранить изменения
                    </ActionButton>
                </div>
            </section>
        </div>
    )
}
