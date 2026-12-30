import { DropdownField, type DropdownOption } from "../../../../shared/ui/DropdownField/DropdownField"
import { SegmentedControl } from "../../../../shared/ui/SegmentedControl/SegmentedControl"
import { InputField } from "../../../../shared/ui/InputField/InputField"
import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import { useEffect, useState } from "react"
import { useAuth } from "../../../../app/providers/AuthProvider"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { educationApi } from "../../../pupils/api/educationApi"
import type { School } from "../../../pupils/types/education.types"
import { grades, courses, type ProfileFieldsProps } from "../../model/pupilProfile"
import styles from "../../styles/pupilProfile.module.css"

const collegeDisabled = true
const letters = Array.from("АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ")

function SchoolField({ draft, update, disabled }: ProfileFieldsProps) {
    const { getToken } = useAuth()
    const token = getToken()
    const [schools, setSchools] = useState<School[]>([])
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let current = true
        setStatus("loading")
        educationApi.getSchools(token).then(list => {
            if (!current) return
            setSchools(list.filter(item => item.id != null))
            setStatus("ready")
        }).catch(() => {
            if (current) setStatus("error")
        })
        return () => { current = false }
    }, [token, attempt])

    const selected = schools.find(item => draft.schoolId != null
        ? item.id === draft.schoolId : item.name === draft.school)
    const fallback = !selected && !!draft.school
    const value = draft.school ? selected?.id ?? "saved" : ""

    const hint = status === "loading" ? "Загружаем список школ…"
        : status === "ready" && schools.length === 0 ? "Список школ пуст. Обратись к куратору." : undefined
    const error = status === "error" && (
        <>
            Список школ не загрузился.{" "}
            <ActionButton className={styles.retry} variant="text" size="sm" onClick={() => setAttempt(n => n + 1)}>Повторить</ActionButton>
        </>
    )

    const options: DropdownOption<number | "saved">[] = schools.map(school => ({ value: school.id!, label: school.name }))
    if (fallback) options.unshift({ value: "saved", label: draft.school })

    const unspecifiedIndex = options.findIndex(option => /^не\s+определ[её]но$/i.test(option.label.trim()))
    if (unspecifiedIndex > 0) {
        const [unspecified] = options.splice(unspecifiedIndex, 1)
        options.unshift(unspecified)
    }

    return (
        <DropdownField<number | "saved">
            name="schoolId"
            label="Название школы"
            wrapperClassName={styles.schoolField}
            value={value}
            options={options}
            searchable
            searchPlaceholder="Введи название школы"
            noResultsText="Школа не найдена. Попробуй другое название."
            emptyText="Список школ пуст"
            required
            disabled={disabled}
            isLoading={status === "loading"}
            hint={hint}
            error={error}
            onChange={id => {
                const school = schools.find(item => item.id === id)
                if (school) update({ schoolId: school.id, school: school.name })
            }}
        />
    )
}

export function EducationDetails({ draft, update, disabled }: ProfileFieldsProps) {
    const { college, collegeName, course, classNumber, classLabel } = draft
    // Ранее сохранённый колледж остаётся виден, даже пока его выбор закрыт.
    const fieldsDisabled = disabled || (college && collegeDisabled)

    return (
        <section className={styles.education} aria-labelledby="study-title">
            <div className={styles.studyHead}>
                <h2 id="study-title"><Icon name="education" />Учёба</h2>
                <SegmentedControl
                    className={styles.studySwitch}
                    name="education"
                    label="Где ты учишься"
                    hideLabel
                    size="sm"
                    options={[
                        { value: "school", label: "Школа" },
                        { value: "college", label: "Колледж", disabled: collegeDisabled },
                        { value: "university", label: "Вуз", disabled: true },
                    ]}
                    value={college ? "college" : "school"}
                    onChange={value => {
                        if (value === "school") update({ college: false })
                        if (value === "college" && !collegeDisabled) update({ college: true })
                    }}
                    disabled={disabled}
                />
            </div>
            <fieldset disabled={fieldsDisabled}
                className={[styles.fields, college ? styles.college : styles.school].join(" ")}>
                {college ? (
                    <InputField required name="college" label="Название колледжа" placeholder="Введи название"
                        disabled={fieldsDisabled} value={collegeName} onChange={event => update({ collegeName: event.target.value })} />
                ) : <SchoolField draft={draft} update={update} disabled={disabled} />}
                <DropdownField<number>
                    key={college ? "course" : "grade"}
                    name="classNumber"
                    label={college ? "Курс" : "Класс"}
                    required
                    disabled={fieldsDisabled}
                    value={(college ? course : classNumber) || ""}
                    options={(college ? courses : grades).map(number => ({ value: number, label: String(number) }))}
                    onChange={number => update(college ? { course: number } : { classNumber: number })}
                />
                {!college && (
                    <DropdownField<string>
                        name="classLabel"
                        label="Буква"
                        required
                        disabled={disabled}
                        value={classLabel}
                        options={(classLabel && !letters.includes(classLabel) ? [classLabel, ...letters] : letters)
                            .map(letter => ({ value: letter, label: letter }))}
                        onChange={letter => update({ classLabel: letter })}
                    />
                )}
            </fieldset>
        </section>
    )
}
