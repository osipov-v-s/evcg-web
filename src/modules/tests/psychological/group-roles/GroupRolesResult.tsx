import { calculateGroupRolesParams } from "../../../../services/tests/group-roles/scoring"
import { PsychResultRoute } from "../../results/ResultRoute"

export function GroupRolesResult() {
    return <PsychResultRoute stateKey="groupQuestionsResult" calculate={(tasks: Parameters<typeof calculateGroupRolesParams>[0], completionTimeSeconds) => ({
        ...calculateGroupRolesParams(tasks), completionTimeSeconds,
    })} />
}
