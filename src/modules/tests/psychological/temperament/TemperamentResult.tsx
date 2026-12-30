import { TemperamentFormA, TemperamentFormB, type TemperamentOption } from "../../../../assets/data/tests/temperament/questions"
import { calculateParams } from "../../../../services/tests/temperament/scoring"
import { PsychResultRoute } from "../../results/ResultRoute"

export function TemperamentResult() {
    return <PsychResultRoute<TemperamentOption> stateKey="options" calculate={(tasks, time, form) =>
        calculateParams(tasks, time, form === "A" ? TemperamentFormA : TemperamentFormB)
    } />
}
