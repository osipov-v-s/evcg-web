import { useEffect, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { createStandardTest } from "../../engine/createStandardTest"
import { YesNoQuestion, PositiveNegativeOption } from "../../questions/yes-no-question/YesNoQuestion"
import api, { getBaseUrl } from "../../../../api/api"
import { SingleChoiceQuestion, Task } from "../../questions/single-choice-question/SingleChoiceQuestion"
import { StatusMessage } from "../../../ui/status-message/StatusMessage"

interface VRQuestionnaireData {
    tasks: Task[]
    description?: string
}

// Прежняя анкета об отношении к профессии. Обе части текущего опроса подключены в src/modules/tests/vr/VrTestPage.tsx.
export const LegacyVrTest = () => {
    const [testData, setTestData] = useState<VRQuestionnaireData>()
    const {profession, professionId} = useParams<{profession: string, professionId: string}>()

    // Load data on mount
    useEffect(() => {
        const loadGenericQuestions = async () => {
            try {
                const response = await api.get(
                    `${getBaseUrl()}/public/professions_questionnaire/data/generic_questions.json`
                );
                setTestData(response.data);
            } catch (error) {
                console.error("Failed to load test data:", error);
                // Show error state if needed
            }
        };
        loadGenericQuestions();
    }, []);
    if (!testData || !profession) 
        return (<StatusMessage message="Загружаем тест" variant="loading" />)
    const tasksWithProfession = testData.tasks.map((task: Task) => ({
        ...task,
        text: task.text?.replace(/\{profession\}/g, profession)
    }))
    const DynamicTest = createStandardTest<Task>({
        Component: SingleChoiceQuestion,
        fetchData: async () => tasksWithProfession,
        resultPath: `/vr-tests/${profession}/${professionId}/results`,
        stateKey: "results",
        description: testData.description || "Оцените профессию по различным критериям",
        autoStartTimer: true,
        layout: "rating",
    });

    return <DynamicTest />;
}
