import "./css/layoutGrid.css"

import { FC, useCallback, useEffect, useState } from "react"
import { TestItem, testsList } from "./TestsData"
import { TestCatalogList } from "./TestCatalogList"
import { Brain, Glasses } from "lucide-react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { testApi } from "../../services/api/testApi"
import { useAuth } from "../../contexts/AuthContext"
import { TestResultResponse } from "../../types/testTypes"
import toast from "react-hot-toast"
import { VrTestsPage } from "./VRTests/VrTestsPage"

export const TestsPage: FC = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const navigate = useNavigate()
    const { getToken } = useAuth()

    const [recentTests, setRecentTests] = useState<Record<string, TestResultResponse>>({})
    const isVr = searchParams.get("view") === "vr"

    useEffect(() => {
        const loadRecentTests = async () => {
            try {
                const tests = await testApi.getRecentTests(getToken())
                setRecentTests(tests || {})
            } catch (error) {
                console.error("Failed to load recent tests:", error)
                toast.error("Не удалось загрузить прогресс тестирования")
            }
        }

        loadRecentTests()
    }, [getToken])

    const handleClick = useCallback((path: string) => {
        navigate(path)
    }, [navigate])

    const showResultClick = async (testItem: TestItem) => {
        if (!testItem.pathResults) {
            toast.error("Результаты не найдены для теста, попробуйте позже")
            return
        }

        try {
            navigate(testItem.pathResults, {
                state: {
                    isViewMode: true,
                    psychTest: recentTests[testItem.name]
                }
            })

        } catch (err) {
            console.error(err)
            toast.error("Ошибка при загрузке результатов")
        }
    }
    return (
        <div className="test-container">
            <div className="test-tabs" role="group" aria-label="Вид тестов">
                <button type="button" aria-pressed={!isVr} onClick={() => setSearchParams({view: "common"})}>
                    <Brain /> Психологические тесты
                </button>
                <button type="button" aria-pressed={isVr} onClick={() => setSearchParams({view: "vr"})}>
                    <Glasses /> VR-тесты
                </button>
            </div>
            {isVr ? <VrTestsPage /> : (
                <TestCatalogList items={testsList} isComplete={item => recentTests[item.name] != null}
                    onStart={handleClick} onResult={showResultClick} />
            )}
        </div>
    )
}
