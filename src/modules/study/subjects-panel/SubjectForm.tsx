import { DropdownField, type DropdownOption } from "../../ui/dropdown-field/DropdownField"
import type { Grade, PupilSubject } from "../../../types/pupilSubject.types"
import type { PupilSubjectProfile } from "../../../types/pupilSubjectProfile.types"
import { activities, exam, gradeOptions, participation } from "../../../config/study/subjectOptions"

interface Props {
    data: PupilSubject
    disabled: boolean
    onChange: (value: PupilSubject) => void
}

/** Редактирует годовые оценки и планы в одном черновике выбранного предмета. */
export function SubjectForm({ data, disabled, onChange }: Props) {
    const { grades, pupilSubjectProfileDTO: profile } = data

    /** Заменяет оценку только за выбранный класс, сохраняя остальные оценки и ответы. */
    function changeGrade(classNumber: number, grade: Grade) {
        onChange({
            ...data,
            grades: grades.map(item => item.classNumber === classNumber ? { ...item, grade } : item),
        })
    }

    /** Связывает вопрос с полем анкеты и показывает подсказку вместо серверного дефиса. */
    function question<K extends keyof PupilSubjectProfile>(
        key: K, label: string, options: DropdownOption<PupilSubjectProfile[K]>[],
    ) {
        return (
            <DropdownField<PupilSubjectProfile[K]> label={label} options={options} disabled={disabled}
                placeholder="Выбери" value={profile[key] === "-" ? "" : profile[key]}
                onChange={answer => onChange({ ...data, pupilSubjectProfileDTO: { ...profile, [key]: answer } })} />
        )
    }

    return (
        <>
            <div className="pv-study-block">
                <h3>Годовые оценки</h3>
                <div className="pv-study-grades">
                    {grades.map(({ classNumber, grade }) => (
                        <DropdownField<Grade> key={classNumber} label={classNumber + " класс"}
                            value={grade} placeholder="—" options={gradeOptions} disabled={disabled}
                            onChange={value => changeGrade(classNumber, value)} />
                    ))}
                </div>
            </div>
            <div className="pv-study-block">
                <h3>Занятия и планы</h3>
                <div className="pv-study-questions">
                    {question("selectionProbabilityLevel", "Будешь сдавать экзамен?", exam)}
                    {question("interestLevel", "Дополнительные занятия", activities)}
                    {question("contestParticipationLevel", "Олимпиады", participation)}
                    {question("projectParticipationLevel", "Проекты, конкурсы и конференции", participation)}
                </div>
            </div>
        </>
    )
}
