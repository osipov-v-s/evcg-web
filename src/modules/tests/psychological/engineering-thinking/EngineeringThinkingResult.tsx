import type { Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import { PsychResultRoute } from "../../results/ResultRoute"

export function EngineeringThinkingResult() {
    return <PsychResultRoute<Task> stateKey="tasks" calculate={(tasks, completionTimeSeconds) => ({
        completionTimeSeconds,
        testTypeName: "Engineering-Thinking",
        psychParams: [{
            name: "engineering_thinking_level",
            param: tasks.reduce((score, task) => task.answer === task.userAnswer ? score + 1 : score, 0),
        }],
    })} />
}
