import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import plane from "../../../../assets/images/home/plane.svg"
import trophy from "../../../../assets/images/home/trophy.svg"
import cap from "../../../../assets/images/home/cap.svg"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import "./AchievementsSection.css"

export function AchievementsSection() {
    return (
        <section id="about">
            <h2>О проекте и победах</h2>
            <div className="pv-about-grid">
                <article className="pv-about-main">
                    <h3>Что такое <br />ПрофиВектор?</h3>
                    <p>Это место, где можно узнать себя лучше через тесты и задания из мира инженерии.</p>
                    <ActionButton href="#sample" variant="text" color="var(--on-action)" icon="arrow-right" iconPosition="right">
                        Попробовать задание
                    </ActionButton>
                    <img className="pv-flight" src={plane} alt="" />
                </article>
                <article className="pv-award">
                    <img src={trophy} width="124" height="102" alt="" />
                    <h3>Победа в конкурсе</h3>
                    <p>Наш проект получил поддержку Фонда содействия инновациям.</p>
                </article>
                <article className="pv-school">
                    <img src={cap} width="132" height="102" alt="" />
                    <h3>Уже в школах</h3>
                    <p>С ПрофиВектором школьники проходят тесты и узнают, какие профессии им интересны.</p>
                </article>
            </div>
            <details className="pv-more">
                <summary>Ещё о проекте <Icon name="plus" /></summary>
                <div>
                    <p>Команда ПрофиВектора представляет исследования на конференциях и публикует результаты в научных изданиях. Разработки проекта зарегистрированы.</p>
                    <p>ПрофиВектор используют и в учебных центрах. На дополнительных занятиях ребята узнают, чем занимаются инженеры.</p>
                </div>
            </details>
        </section>
    )
}
