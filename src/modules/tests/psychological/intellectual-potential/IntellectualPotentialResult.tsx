import api from "../../../../api/api"
import { pupilApi } from "../../../../api/pupilApi"
import { calcIqTestResult, calcIqTestScore } from "../../../../services/tests/intellectual-potential/scoring"
import type { Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import { PsychResultRoute } from "../../results/ResultRoute"

export function IntellectualPotentialResult() {
    return <PsychResultRoute<Task> stateKey="tasks" calculate={async (tasks, time, _form, token) => {
        const [pupil, { data }] = await Promise.all([
            pupilApi.getPupilData(token),
            api.get<{ iqTable: Record<number, number[]> }>("/public/iq_potential/data/iqData.json"),
        ])
        // Сохраняем прежнее правило выбора строки таблицы до уточнения возрастной шкалы.
        const year = new Date(pupil.pupilDTO.birthday).getFullYear()
        const age = year <= 16 ? new Date().getFullYear() - year : 16
        return calcIqTestResult(data.iqTable[age]?.[calcIqTestScore(tasks)] ?? 0, time)
    }} />
}
