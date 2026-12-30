import { useState } from "react"
import gears from "../../../../assets/images/home/gears.svg"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import "./SampleTaskSection.css"

export function SampleTaskSection() {
    const [clockwise, setClockwise] = useState<boolean | null>(null)

    return (
        <section id="sample" className="pv-try">
            <div className="pv-try-art">
                <img src={gears} width="410" height="294"
                    alt="Две сцепленные шестерёнки. Стрелка над левой направлена вправо." />
            </div>
            <div className="pv-try-body">
                <div className="pv-eyebrow"><Icon name="engineering" />Пример задания</div>
                <h2>Попробуй решить</h2>
                <p id="gear-question">Левая шестерёнка вращается по часовой стрелке. Куда повернётся правая?</p>
                <fieldset aria-labelledby="gear-question">
                    <label>
                        <input type="radio" name="answer" checked={clockwise === true} onChange={() => setClockwise(true)} />
                        По часовой стрелке
                    </label>
                    <label>
                        <input type="radio" name="answer" checked={clockwise === false} onChange={() => setClockwise(false)} />
                        Против часовой стрелки
                    </label>
                    <p className="pv-feedback" aria-live="polite">
                        {clockwise === null && "Выбери ответ, чтобы увидеть объяснение."}
                        {clockwise === true && (
                            <span className="pv-wrong"><b>Попробуй ещё раз.</b> Проследи за зубцами в точке, где они соприкасаются.</span>
                        )}
                        {clockwise === false && (
                            <span className="pv-correct"><b>Верно!</b> Зубцы первой шестерёнки толкают зубцы второй. Поэтому колёса вращаются в разные стороны.</span>
                        )}
                    </p>
                </fieldset>
            </div>
        </section>
    )
}
