import { useEffect, useState } from "react"
import { TestResultResponse } from "../../../../types/test.types"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../../../hooks/useAuth"
import { testApi } from "../../../../api/psychologicalTestApi"
import { calculateResults } from "../../../../services/tests/professional-orientation/scoring"
import { ProfessionalOrientationProfession, professionalOrientationTypeLabels } from "../../../../types/tests/professional-orientation/types"
import "../../results/testResults.css"
import { sortByParam } from "../../../../utils/data/sortByParams"
import professionalOrientationProfessionsData from "../../../../assets/data/tests/professional-orientation/professions.json"
import { Button } from "../../../ui/button/Button"
import { formatTime } from "../../../../utils/data/format/formatTime"
import { formatDateRU } from "../../../../utils/data/format/formatDate"
import { Icon } from "../../../ui/icon/Icon"
import { useTestResult } from "../../../../hooks/useTestResult"
export const ProfessionalOrientationResult = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { getToken } = useAuth()
    const {result, loading} = useTestResult({
        testType: "Professional-Orientation-Klimov", 
        extractInputData: (state) => state?.klimovTasks,
        // Сейчас calculateResults возвращает время 0. Полученное от таймера значение time здесь не подставляется.
        calculateResult: (tasks, time) => ({
            ...calculateResults(tasks)
        }),
        transformResponse: (response) => ({
            ...response, 
            psychParams: sortByParam(response.psychParams)
        })
    })
    // Ключ каждого направления связывает полученные баллы с пояснением из локального справочника.
    const professionalOrientationProfessions = professionalOrientationProfessionsData as ProfessionalOrientationProfession[]


    if (!result) return <p>Загрузка...</p>
    return (<>
        <div className="result-wrapper">
            <h3>Склонности к профессиям результат: </h3>

            {result.psychParams.map(param => (
                <div className="result-card">
                    {param.param >= 5 ?
                        <p><b>{`${professionalOrientationTypeLabels[param.name]} : ${param.param}`}</b></p> :
                        <p>{`${professionalOrientationTypeLabels[param.name]} : ${param.param}`}</p>}
                    <p>{professionalOrientationProfessions.find(prof => prof.name === param.name)?.description}</p>
                    <p>{professionalOrientationProfessions.find(prof => prof.name === param.name)?.traits}</p>
                </div>
            ))}

            <p>Дата прохождения: {formatDateRU(result.createdAt)}</p>
            {result.completionTimeSeconds !== null && result.completionTimeSeconds !== 0 &&
                <span>Пройдено за: {formatTime(Math.floor(result.completionTimeSeconds / 60))} : {formatTime(result.completionTimeSeconds % 60)}</span>
            }
            <div>
                <Button label="Назад" icon={<Icon name="arrow-left" />} onClick={() => navigate("/tests")} />
            </div>

        </div>

    </>)
}
