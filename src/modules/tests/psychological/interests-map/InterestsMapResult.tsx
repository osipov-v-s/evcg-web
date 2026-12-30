import { calculateInterestScores } from "../../../../services/tests/interests-map/scoring"
import { PsychResultRoute } from "../../results/ResultRoute"

export function InterestsMapResult() {
    return <PsychResultRoute stateKey="interestsMapTasks" calculate={calculateInterestScores} />
}
