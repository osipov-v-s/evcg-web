import { calculatePreferenceScores } from "../../../../services/tests/professional-preferences/scoring"
import { PsychResultRoute } from "../../results/ResultRoute"

export function ProfessionalPreferencesResult() {
    return <PsychResultRoute stateKey="professionalPreferencesTask" calculate={calculatePreferenceScores} />
}
