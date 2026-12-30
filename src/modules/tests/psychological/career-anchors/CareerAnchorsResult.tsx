import { calculateOrientationScores } from "../../../../services/tests/career-anchors/scoring"
import { PsychResultRoute } from "../../results/ResultRoute"

export function CareerAnchorsResult() {
    return <PsychResultRoute stateKey="careerAnchorsTasks" calculate={calculateOrientationScores} />
}
