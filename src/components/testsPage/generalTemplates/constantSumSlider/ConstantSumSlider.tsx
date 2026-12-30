import toast, { Toaster } from "react-hot-toast"
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react"
import { Button } from "../../../ui/reusable/button"
import { ProgressBar } from "../progressBar/ProgressBar"
import { ArrowLeft, ArrowRight, CheckCheck } from "lucide-react"
import "./css/constant-sum-slider.css"
export interface SliderData {
    id: number
    text: string
    value: number
    min: number
    max: number
}

interface ConstantSumSliderProps {
    sliders: SliderData[]
    setSliders: Dispatch<SetStateAction<SliderData[]>>
    currentGroupNumber: number
    maxValue: number
    totalQuestions: number
    description?: string
    timerString?: string
    nextPage: (step: number) => void
}

export const ConstantSumSlider = ({
    sliders,
    setSliders,
    currentGroupNumber,
    maxValue,
    totalQuestions,
    description,
    timerString,
    nextPage
}: ConstantSumSliderProps) => {
    const [totalValue, setTotalValue] = useState(0)

    const gridRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (gridRef.current) {
            gridRef.current.scrollTop = 0
        }
    }, [currentGroupNumber])

    //При переходе назад помогает показать заполненные очки (в новых 0)
    useEffect(() => {
        setTotalValue(sliders.reduce((value, slider) => {

            return value + slider.value
        }, 0))
    }, [sliders])

    const handleSliderScroll = (value: number, sliderScrolled: SliderData) => {
        const totalValueCurrent = sliders.reduce((total, slider) => total + slider.value, 0)
        const totalValueNew = totalValueCurrent + value - sliderScrolled.value

        if (totalValueNew > maxValue) {
            //setIsLocked(true)
            //return
        }

        const slidersTemp = sliders.map(slider => {
            if (slider.id === sliderScrolled.id) {
                return { ...sliderScrolled, value: value }
            }

            return slider
        })

        setSliders(slidersTemp)
        //setIsLocked(false)

    }

    const nextPageHandler = () => {
        if (totalValue !== maxValue) {
            toast(`Наберите ровно ${maxValue} баллов`)
            return
        }
        setTotalValue(0)
        nextPage(1)
    }

    const currentTotal = sliders.reduce((sum, s) => sum + s.value, 0)
    return (
        <div className="test-wrapper roles-test" ref={gridRef}>
            <div className="test-card-info">
                <div className="test-card-count">
                    <div className="test-card-count-left">
                        <div className="test-card-questions">
                            Вопрос {currentGroupNumber + 1} из {totalQuestions}
                        </div>

                        <div className={`test-card-questions ${currentTotal > maxValue ? "count-danger" : currentTotal === maxValue ? "count-good" : ""}`}>
                            Распределено {currentTotal} из {maxValue}
                        </div>
                    </div>

                    {timerString && (
                        <div className="test-card-timer">
                            {timerString}
                        </div>
                    )}
                </div>

                {description && (
                    <div className="test-card-description">
                        {description}
                    </div>
                )}
            </div>

            <div className="test-card constant-sum-slider">
                <div className="test-slider-container">
                    {sliders.map((slider, index) => (
                        <div className="role-answer" key={slider.id} data-allocated={slider.value > 0}>
                            <span id={`role-${slider.id}`}>{slider.text}</span>
                            <div className="role-points">
                                <button type="button" aria-label={`Уменьшить баллы за ответ ${index + 1}`}
                                    disabled={slider.value <= slider.min}
                                    onClick={() => handleSliderScroll(slider.value - 1, slider)}>−</button>
                                <select aria-labelledby={`role-${slider.id}`} value={slider.value}
                                    onChange={event => handleSliderScroll(Number(event.target.value), slider)}>
                                    {Array.from({ length: slider.max + 1 }, (_, value) => (
                                        <option key={value} value={value}>{value}</option>
                                    ))}
                                </select>
                                <button type="button" aria-label={`Увеличить баллы за ответ ${index + 1}`}
                                    disabled={slider.value >= slider.max}
                                    onClick={() => handleSliderScroll(slider.value + 1, slider)}>+</button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="test-card-options">
                    <Button label={"Назад"} variant="secondary" icon={<ArrowLeft />} disabled={currentGroupNumber === 0} onClick={() => { nextPage(-1) }} />

                    {currentGroupNumber === 6 ? (
                        <Button label={"Завершить"} 
                            icon={<CheckCheck />} onClick={nextPageHandler} 
                            style={{backgroundColor: `var(${currentTotal > maxValue ? "--error-color-500" : currentTotal === maxValue ? "--scfly-color-500" : "--accent-color-500"})`}} />
                    ) : (
                        <Button label={"Далее"} 
                            style={{backgroundColor: `var(${currentTotal > maxValue ? "--error-color-500" : currentTotal === maxValue ? "--scfly-color-500" : "--accent-color-500"})`}}
                            icon={<ArrowRight />} 
                            onClick={nextPageHandler} />
                    )}
                </div>

                {/* TODO: Вместо 7 здесь надо подсасывать кол-во вопросов */}
                <ProgressBar currentTaskNumber={currentGroupNumber} total={7} />

                <Toaster />
            </div >
        </div>
    )
}