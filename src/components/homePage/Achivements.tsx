import { EmblaCarousel } from "../ui/reusable/EmblaCarousel"

import fasieLogoImage from "../../res/home-imgs/fasie-logo-image.webp"
import patentImage from "../../res/home-imgs/patent-image.webp"
import conferenceImage from "../../res/home-imgs/conference-image.webp"
import lessonImage from "../../res/home-imgs/lesson-image.webp"

const ACHIVEMETS_SLIDES = [
    {
        id: 1,
        title: "Победитель программы Фонда содействия инновациям",
        content: "Получили поддержку для развития проекта",
        imgUrl: fasieLogoImage,
    },
    {
        id: 2,
        title: "Зарегистрированные разработки",
        content: "Программные решения и методики диагностики",
        imgUrl: patentImage,
    },
    {
        id: 3,
        title: "Научные публикации и выступления",
        content: "Представляем результаты на конференциях",
        imgUrl: conferenceImage,
    },
    {
        id: 4,
        title: "Внедрение в образовательных организациях",
        content: "Нашу систему используют в школах и учебных центрах",
        imgUrl: lessonImage,
    }
]

export const Achivements = () => {
    return (
        <section id="achivements" className="achivements">
            <div className="container">
                <header>
                    <strong>Доверие</strong>
                    <h1>Наши победы</h1>
                    <span>Наш проект получает признание и уже дает реальные результаты</span>
                </header>

                <EmblaCarousel slides={ACHIVEMETS_SLIDES} slidesToShow={4} />
            </div>
        </section>
    )
}