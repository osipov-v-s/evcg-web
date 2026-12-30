import engineer from "../../../../assets/images/home/engineer-image.webp"
import master from "../../../../assets/images/home/master-image.webp"
import rescuer from "../../../../assets/images/home/rescuer-image.webp"
import driver from "../../../../assets/images/home/driver-image.webp"
import explosives from "../../../../assets/images/home/explosives-image.webp"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import "./ProfessionsSection.css"

const professions = [
    { image: engineer, title: "Горный инженер", description: "Планирует добычу и выбирает технику для работы в карьере." },
    { image: master, title: "Горный мастер", description: "Распределяет задачи в смене и следит за безопасностью команды." },
    { image: rescuer, title: "Горноспасатель", description: "Приходит на помощь людям во время аварий на шахтах и в карьерах." },
    { image: driver, title: "Водитель карьерного самосвала", description: "Перевозит горную породу на огромном грузовике." },
    { image: explosives, title: "Специалист буровзрывных работ", description: "Планирует, как безопасно раздробить твёрдую породу перед выемкой." },
]

export function ProfessionsSection() {
    return (
        <section id="jobs">
            <div className="pv-heading">
                <h2>Профессии в горном деле</h2>
                <p>Кто работает в карьере и чем занимается?</p>
            </div>
            <div className="pv-jobs">
                {professions.map(({ title, image, description }) => (
                    <article key={title}>
                        <img src={image} alt="" loading="lazy" />
                        <div>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </div>
                    </article>
                ))}
            </div>
            <details className="pv-more">
                <summary>Как знакомятся с профессиями в VR? <Icon name="plus" /></summary>
                <div>
                    <p>В очках виртуальной реальности можно оказаться на рабочем месте специалиста и увидеть технику в действии. Такая симуляция проходит отдельно от сайта.</p>
                    <p>До и после погружения ты отвечаешь на вопросы. Затем можешь сравнить, что узнал и как изменился твой интерес к профессии.</p>
                </div>
            </details>
        </section>
    )
}
