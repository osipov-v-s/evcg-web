import { ModalClose } from "../../../../shared/ui/Modal/Modal"
import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import online from "../../../../assets/images/home/diag-f-image.webp"
import vr from "../../../../assets/images/home/diag-s-image.webp"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { HomeDialog } from "../../components/HomeDialog"
import "./DiagnosticsSection.css"

const formats = [
    {
        title: "Бесплатная",
        image: online,
        icon: "screen",
        label: "На сайте",
        points: [
            "Пройди психологические тесты в своём профиле.",
            "Узнай, что тебе интересно и в чём твои сильные стороны.",
            "Получи первые рекомендации по выбору профессии.",
        ],
    },
    {
        title: "Углублённая",
        image: vr,
        icon: "vr",
        label: "С VR-очками",
        points: [
            "Попробуй себя в профессии в виртуальной реальности.",
            "Узнай, на что ты обращаешь внимание во время задания.",
            "Получи подробный разбор и рекомендации.",
        ],
    },
] as const

function VrDetails() {
    return (
        <HomeDialog
            trigger={
                <ActionButton tone="soft" icon="arrow-right" iconPosition="right">
                    Как проходит диагностика
                </ActionButton>
            }
            icon="vr"
            title="Что происходит в VR?"
        >
            <p>Ты надеваешь VR-очки и оказываешься на рабочем месте специалиста. Например, можешь осмотреть карьер и увидеть, как работает техника.</p>
            <p>Пока ты выполняешь задание, оборудование отслеживает твой взгляд (айтрекинг) и мимику (фейстрекинг). Датчики ЭЭГ записывают электрическую активность мозга.</p>
            <p>После занятия ты получаешь разбор своих реакций и рекомендации.</p>
            <small>Это платное занятие со специальным оборудованием. Для бесплатных тестов на сайте VR-очки не нужны.</small>
            <ModalClose asChild>
                <ActionButton fullWidth>Понятно</ActionButton>
            </ModalClose>
        </HomeDialog>
    )
}

export function DiagnosticsSection() {
    return (
        <section id="diagnostics" aria-labelledby="formats-title">
            <h2 id="formats-title">Два формата диагностики</h2>
            <div className="pv-formats">
                {formats.map(format => (
                    <article key={format.icon} className={format.icon === "vr" ? "pv-format pv-immersive" : "pv-format"}>
                        <div className="pv-format-cover">
                            <img src={format.image} width="1280" height="720" alt="" loading="lazy" />
                            <span><Icon name={format.icon} />{format.label}</span>
                            <h3>{format.title}<br />диагностика</h3>
                        </div>
                        <ul>
                            {format.points.map(point => <li key={point}><Icon name="check" />{point}</li>)}
                        </ul>
                        {format.icon === "vr" ? <VrDetails /> : (
                            <ActionButton href="#tests" icon="arrow-right" iconPosition="right">Выбрать тест</ActionButton>
                        )}
                    </article>
                ))}
            </div>
        </section>
    )
}
