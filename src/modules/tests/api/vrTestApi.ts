import { VRTest } from "../types/vrTest.types"
import api from "../../../shared/api/api"

export const vrTestApi = {
    // Один вызов сохраняет одну часть опроса. Для полного этапа нужны записи motivation и knowledge.
    createTest: async (token: string, testData: VRTest) => {
        const response = await api.post(`api/vr-tests`, testData, {
            headers: {
                Authorization: token
            }
        })
        return response.data
    },
    getMyTests: async (token: string): Promise<VRTest[]> => {
        const response = await api.get<VRTest[]>(`api/vr-tests/my-tests`, {
            headers: { Authorization: token }
        })
        return response.data
    },
    getMyTestsByProfessionId: async (token: string, professionId: string | number): Promise<VRTest[]> => {
        const response = await api.get<VRTest[]>(`api/vr-tests/my-tests/profession/${professionId}`, {
            headers: { Authorization: token }
        })
        return response.data
    },
    // Сброс относится ко всей истории этой профессии у текущего пользователя.
    resetTests: async (token: string, professionId: string | number) => {
        const response = await api.delete(`api/vr-tests/my-tests/profession/${professionId}`, {
            headers: { Authorization: token }
        })
    },
    getAvailableTests: async (token: string): Promise<string[]> => {
        const response = await api.get(`api/vr-tests/available`, {
            headers: { Authorization: token }
        })
        return response.data
    },
    getCompletedVRTestsBetweenDates: async (token: string, type: string, startDate: string, endDate: string): Promise<VRTest[]> => {
        const params = new URLSearchParams({
            type: type,
            startDate: startDate,
            endDate: endDate
        })
        const response = await api.get(`/api/vr-tests/completed-tests?${params.toString()}`, {
            headers: { Authorization: token }
        })
        return response.data
    }
}
