import { EmblaCarousel } from "../ui/reusable/EmblaCarousel"

import school33Image from "../../res/home-imgs/school33-image.webp"
import sstcImage from "../../res/home-imgs/sstc-image.webp"

const PRACTICE_SLIDES = [
    {
        id: 1,
        title: 'МБОУ "СОШ №33" города Абакана',
        content: "Профориентация для школьников. Помогаем ребятам узнать больше об инженерных профессиях",
        imgUrl: school33Image,
    },
    {
        id: 2,
        title: 'ЧОУ ДПО "Южно-Сибирский учебный центр"',
        content: "Профессиональное обучение и дополнительное образование с использованием нашей системы",
        imgUrl: sstcImage,
    },
]


export const Practice = () => {
    return (
        <section id="practice" className="practice">
            <div className="container">
                <header>
                    <strong>Практика</strong>
                    <h1>Где уже используется</h1>
                    <span>Нашей системой пользуеются в образовательных организациях</span>
                </header>

                <EmblaCarousel slides={PRACTICE_SLIDES} slidesToShow={3} />
            </div>
        </section>
    )
}