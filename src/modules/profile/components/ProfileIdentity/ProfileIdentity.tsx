import { SegmentedControl } from "../../../../shared/ui/SegmentedControl/SegmentedControl"
import boy from "../../../../assets/images/profile/boy.png"
import girl from "../../../../assets/images/profile/girl.png"
import { Gender } from "../../../../shared/types/gender.types"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import styles from "../../styles/pupilProfile.module.css"

interface Props {
    gender: Gender | ""
    onChange: (gender: Gender) => void
    disabled: boolean
}

export function ProfileIdentity({ gender, onChange, disabled }: Props) {
    return (
        <section className={styles.identity} aria-label="Аватар и пол">
            <div className={styles.portrait} aria-hidden="true">
                {gender ? <img src={gender === Gender.FEMALE ? girl : boy} alt="" draggable={false} />
                    : <Icon name="profile" />}
            </div>
            <SegmentedControl<Gender>
                className={styles.gender}
                name="gender"
                label="Пол"
                options={[
                    { value: Gender.MALE, label: "Мужской", icon: "male" },
                    { value: Gender.FEMALE, label: "Женский", icon: "female" },
                ]}
                value={gender}
                onChange={onChange}
                hint="Аватар зависит от выбранного пола"
                fullWidth
                required
                disabled={disabled}
            />
        </section>
    )
}
