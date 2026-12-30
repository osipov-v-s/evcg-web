import { useState } from "react"
import { ActionButton } from "../../../ui/action-button/ActionButton"
import { Icon } from "../../../ui/icon/Icon"
import { Modal } from "../../../ui/modal/Modal"

interface Props {
    image: string
    number: number
    logic: boolean
}

export function Diagram({ image, number, logic }: Props) {
    const [failed, setFailed] = useState(false)
    const label = (logic ? "Ряд фигур и шесть вариантов" : "Схема механизма") + ", задание " + number
    // В заданиях на закономерности ряд и варианты находятся на одной картинке.
    // На узком экране CSS показывает её части в две строки, в том числе при увеличении.
    const drawing = <>
        <span className="ts-figure-strip">
            <img src={image} alt={label} onError={() => setFailed(true)} />
        </span>
        {logic && <span className="ts-figure-strip ts-figures" aria-hidden="true"><img src={image} alt="" /></span>}
    </>

    if (failed) return <ActionButton className="ts-diagram" tone="soft" onClick={() => setFailed(false)}>
        Загрузить рисунок ещё раз
    </ActionButton>

    return (
        <Modal title={label} className={"ts-zoom " + (logic ? "ts-logic" : "ts-mechanics")}
            trigger={<ActionButton className="ts-diagram" aria-label={label + ". Увеличить"}>
                {drawing}
                <Icon name="search" className="ts-magnify" />
            </ActionButton>}>
            <div className="ts-zoom-canvas">{drawing}</div>
        </Modal>
    )
}
