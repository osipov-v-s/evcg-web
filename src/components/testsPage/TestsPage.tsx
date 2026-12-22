import "./css/testsLayout.css"

import { FC, useCallback, useEffect, useState } from "react"
import { TestItem, testsList } from "./TestsData"
import { TestCard } from "./TestCard"
import { useNavigate, useSearchParams } from "react-router-dom"
import { testApi } from "../../services/api/testApi"
import { useAuth } from "../../contexts/AuthContext"
import { TestResultResponse } from "../../types/testTypes"
import toast from "react-hot-toast"
import { VrTestsPage } from "./VRTests/VrTestsPage"
import { FileCheckCorner, RectangleGoggles } from "lucide-react"

export const TestsPage: FC = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate()
    const { getToken } = useAuth()
    const [recentTests, setRecentTests] = useState<Record<string, TestResultResponse>>({})

    const view = searchParams.get("view") ?? "common"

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
        <>
            <section className="tests">
                <div className="tests-type-switch">
                    <div className={`switch-option ${view === "common" ? "active" : ""}`} onClick={() => setSearchParams({ view: "common" })}>
                        <FileCheckCorner /> Психологические тесты
                    </div>
                    <div className={`switch-option ${view === "vr" ? "active" : ""}`} onClick={() => setSearchParams({ view: "vr" })}>
                        <RectangleGoggles /> VR тесты
                    </div>
                </div>

                <div className={`tests-grid ${view === "common" ? "tests-grid--common" : ""}`}>
                    {searchParams.get("view") === "vr" ?
                        (<VrTestsPage />) :

                        (<>
                            {testsList.map((item, index) => (
                                <TestCard
                                    dataId={item.id}
                                    isAvailable={item.isAvailable}
                                    item={item}
                                    onClick={handleClick}
                                    resultOnClick={showResultClick}
                                    isComplete={recentTests ? recentTests[item.name] != null : false} />))}
                        </>)}
                </div>
            </section>
        </>
    )
}