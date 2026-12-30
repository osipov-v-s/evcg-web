import { useLocation } from "react-router-dom"
import { useAuth } from "../../../../hooks/useAuth"
import { useEffect, useState } from "react"
import { GroupRolesQuestion, groupRolesDataRoleEn, groupRolesDataRoleMapping, groupRoles } from "../../../../assets/data/tests/group-roles/questions"
import { calculateGroupRolesDominantRoles, calculateGroupRolesParams } from "../../../../services/tests/group-roles/scoring"
import { TestResultResponse } from "../../../../types/test.types"
import { useTestResult } from "../../../../hooks/useTestResult"
import { ResultCard } from "../../results/result-card/ResultCard"
import { ResultMetadata } from "../../results/result-metadata/ResultMetadata"
import { TestResultLayout } from "../../results/test-result-layout/TestResultLayout"
import { StatusMessage } from "../../../ui/status-message/StatusMessage"
import { sortByParam } from "../../../../utils/data/sortByParams"

export const GroupRolesResult = () => {
    const location = useLocation()
    const isViewMode = location.state?.isViewMode || false
    
    // Время относится ко всему тесту, а функция расчёта получает только семь групп с баллами.
    const { result, loading } = useTestResult({
        testType: "Group-Roles",
        extractInputData: (state) => state?.groupQuestionsResult,
        calculateResult: (groupQuestionsResult, time) => ({
            ...calculateGroupRolesParams(groupQuestionsResult),
            completionTimeSeconds: time || 0
        }),
        transformResponse: (response) => ({
            ...response,
            psychParams: sortByParam(response.psychParams)
        })
    })

    // Для подписи восстанавливаем русское название по серверному ключу роли.
    const getReadableParamName = (paramName: string, paramsMap: Record<string, groupRolesDataRoleEn>) => {
        return Object.keys(paramsMap).find(key => paramsMap[key] === paramName)
    }

    if (loading || !result) return <StatusMessage />

    return (
        <TestResultLayout title="Роли в команде. Ваши результаты:">
            {/* При равном максимуме показываем все ведущие роли. */}
            <ResultCard title="Доминантные роли" highlight={true}>
                {calculateGroupRolesDominantRoles(result).map((param, index) => (
                    <p key={index}>
                        <b>{getReadableParamName(param.name, groupRolesDataRoleMapping)}</b> : {param.param} баллов, 
                        Ваш тип {groupRoles.find(role => role.name === param.name)?.description}
                    </p>
                ))}
            </ResultCard>

            {/* Полный список включает и роли с нулевым баллом. */}
            <ResultCard title="Все результаты">
                {result.psychParams.map((param, index) => (
                    <p key={index}>
                        {getReadableParamName(param.name, groupRolesDataRoleMapping)}: {param.param} баллов{' '}
                        {groupRoles.find(role => role.name === param.name)?.description}
                    </p>
                ))}
            </ResultCard>

            <ResultMetadata 
                createdAt={result.createdAt}
                completionTimeSeconds={result.completionTimeSeconds}
            />
        </TestResultLayout>
    )
}
