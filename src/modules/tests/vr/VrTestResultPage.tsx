import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Icon } from "../../ui/icon/Icon"
import { Button } from "../../ui/button/Button";
import { StatusMessage } from "../../ui/status-message/StatusMessage";
import { ResultCard } from "../results/result-card/ResultCard";
import { Toaster } from "react-hot-toast";
import { vrTestApi } from "../../../api/vrTestApi";
import { useAuth } from "../../../hooks/useAuth";
import { VRTest } from "../../../types/vrTest.types";
import { calcResults } from "../../../services/tests/vr/scoring";
import { toSession } from "../../../services/tests/vr/sort";
import { formatDateRU } from "../../../utils/data/format/formatDate";
import { formatTime } from "../../../utils/data/format/formatTime";
import "./VrTestResultPage.css"
import api, { getBaseUrl } from "../../../api/api";

const TYPE_LABELS: Record<string, string> = {
    knowledge: "Знания",
    motivation: "Мотивация"
}
const MAX_LENGTH = 100
const MAX_TEST_SCORE = 12

export interface ChainedResults {
    testFirstStep: { tasks: any[]; completionTimeSeconds: number };
    testSecondStep: { tasks: any[]; completionTimeSeconds: number };
}

export const VrTestResultPage = () => {
    const { professionId } = useParams<{ professionId: string }>();
    const { getToken } = useAuth()
    const location = useLocation();
    const navigate = useNavigate();

    const [vrTestsResults, setVrTestsResults] = useState<VRTest[] | null>(null)

    console.log(location.state);
    const chained = (location.state?.chainedResults ??
        null) as ChainedResults | null;

    // Только после прохождения в состоянии маршрута есть ответы обеих частей.
    useEffect(() => {
        if (!chained || !professionId) return;
        const saveTests = async () => {
            try {
                const results = calcResults(chained, Number(professionId))
                // Мотивация и знания сохраняются отдельными запросами. Один из них может завершиться раньше другого.
                await Promise.all(results.map(result => vrTestApi.createTest(getToken(), result)))
                setVrTestsResults(results)
            } catch (err) {
                console.log(err)
            }
        }
        saveTests()

    }, [chained, professionId]);
    useEffect(() => {
        // При открытии из каталога читаем историю профессии без повторной отправки ответов.
        if (chained || !professionId) return
        const loadResults = async () => {
            try {
                const results = await vrTestApi.getMyTestsByProfessionId(getToken(), professionId)
                setVrTestsResults(results)
            } catch (err) {
                console.log(err)
            }
        }
        loadResults()
    }, [])

    if (!professionId) {
        return (<div>
            <StatusMessage variant="error" title="Тест не найден" message="Проверьте наличие теста" />
        </div>)
    }

    if (!chained && !vrTestsResults) {
        return (
            <div className="result-wrapper">
                <StatusMessage
                    variant="empty"
                    title="Результатов нет"
                    message="Сначала пройдите VR-тест."
                />
                <Button
                    label="Назад к тестам"
                    icon={<Icon name="arrow-left" />}
                    onClick={() => navigate("/tests")}
                />
            </div>
        );
    }
    // Удаляются результаты по профессии, включая оба этапа, если они уже пройдены.
    const resetTestResult = async (professionId: number | string) => {
        try {
            await vrTestApi.resetTests(getToken(), professionId)
            navigate("/tests?view=vr")
        } catch (err) {
            console.log(err)
        }
    }
    const renderScoreColor = (score: number) => {
        if (score >= 9) return "green"
        else if (score >= 5) return "orange"
        else return "red"
    }

    const sessions = toSession(vrTestsResults ?? [])
    return (
        <div className="result-wrapper">
            <div className="page-header-wrapper">
                <button type="button" aria-label="Сбросить результаты VR-теста" onClick={() => resetTestResult(professionId)}>
                    <Icon name="trash" color="red" />
                </button>
            </div>

            {sessions.map((session) => (
                <section className="session" key={session[0]?.id}>
                    <div className="session__grid">
                        {session.map(result => (
                            <ResultCard
                                key={result.id}
                                title={TYPE_LABELS[result.typeName] ?? result.typeName}>
                                <p className="result-score" style={{ color: `${renderScoreColor(result.score || 0)}` }}>
                                    Результат: {result.score} {TYPE_LABELS[result.typeName] === "Знания" ? `/ ${MAX_TEST_SCORE}` : ""}
                                </p>

                                {result.answers?.length > 0 && (
                                    <ul className="answer-list">
                                        {result.answers.map(answer => (
                                            <li className="answer" key={answer.questionText}>
                                                <p className="answer__question">
                                                    {answer.questionText.length < MAX_LENGTH
                                                        ? answer.questionText
                                                        : answer.questionText.substring(0, MAX_LENGTH) + "..."}
                                                </p>
                                                <p className="answer__text">{answer.answerText}</p>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <span className="result-time">
                                    Пройдено за: {formatTime(Math.floor(result.completionTimeSeconds / 60))} : {formatTime(result.completionTimeSeconds % 60)}
                                </span>
                            </ResultCard>
                        ))}
                    </div>
                </section>
            ))}
            <Button label="Назад" onClick={() => navigate('/tests?view=vr')} />
        </div>
    )
};
