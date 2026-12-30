import { PsychParam, TestResultResponse } from "../../../types/test.types"
import { GroupRolesQuestion, groupRolesDataRoleMapping } from "../../../assets/data/tests/group-roles/questions"

export const calculateGroupRolesParams = (groupQuestionsResult: GroupRolesQuestion[][]): TestResultResponse => {
    const rolesOccurs = {
        company_worker: 0,
        chairman: 0,
        shaper: 0,
        plant: 0,
        resource_investigator: 0,
        monitor_evaluation: 0,
        team_worker: 0,
        completer_finisher: 0
    }

    // Одна и та же роль встречается на разных позициях. Складываем баллы по ключу роли во всех семи группах.
    groupQuestionsResult.forEach(questions => {
        questions.forEach(question => {
            if (question.value > 0)
                rolesOccurs[groupRolesDataRoleMapping[question.groupRole]] += question.value
        })
    })

    const testResultRequest: TestResultResponse = {
        completionTimeSeconds: 0,
        testTypeName: "Group-Roles",
        psychParams: Object.entries(rolesOccurs).map(([name, param]) => ({ name, param }))
    }

    return testResultRequest
}
export const calculateGroupRolesDominantRoles = (results: TestResultResponse): PsychParam[] => {
    const maxParam = Math.max(...results.psychParams.map(param => param.param))

    // При равенстве баллов у ученика может оказаться несколько ведущих ролей.
    return results.psychParams.filter(param => param.param === maxParam)
}
