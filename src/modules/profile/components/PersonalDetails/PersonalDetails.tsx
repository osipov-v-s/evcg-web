import { DatePicker } from "../../../../shared/ui/DatePicker/DatePicker"
import { InputField } from "../../../../shared/ui/InputField/InputField"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { latestBirthday, type ProfileFieldsProps } from "../../model/pupilProfile"
import styles from "../../styles/pupilProfile.module.css"

const names = [
    { field: "surname", label: "Фамилия", placeholder: "Введи фамилию", autoComplete: "family-name" },
    { field: "name", label: "Имя", placeholder: "Введи имя", autoComplete: "given-name" },
    { field: "patronymic", label: "Отчество", placeholder: "Введи отчество", autoComplete: "additional-name" },
] as const

export function PersonalDetails({ draft, update, disabled }: ProfileFieldsProps) {
    return (
        <section className={styles.data} aria-labelledby="data-title">
            <h2 id="data-title"><Icon name="profile" />Личные данные</h2>
            <fieldset className={styles.fields} disabled={disabled}>
                {names.map(({ field, label, placeholder, autoComplete }) => (
                    <InputField key={field} name={field} label={label} required minLength={2}
                        placeholder={placeholder} autoComplete={autoComplete} value={draft[field]}
                        onChange={event => update({ [field]: event.target.value })} />
                ))}
                <DatePicker
                    name="birthday"
                    label="Дата рождения"
                    autoComplete="bday"
                    required
                    disabled={disabled}
                    max={latestBirthday()}
                    value={draft.birthday}
                    onChange={birthday => update({ birthday })}
                />
            </fieldset>
        </section>
    )
}
