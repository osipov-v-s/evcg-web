// src/services/api/authApi.ts
import { AccountApiRegisterDTO } from '../../pupils/types/pupilAccount.types'
import { PupilResponse } from '../../pupils/types/pupil.types'
import api from '../../../shared/api/api'
import { Role } from '../../../shared/types/role.types'
import { SpecialistRegisterRequest } from '../../../shared/types/specialist.types'
import { AuthCredentials, toAccountPayload } from '../types/authCredentials.types'

export const authApi = {
    autoRegister: async (data: AccountApiRegisterDTO): Promise<PupilResponse> => {
        try {
            const response = await api.post<PupilResponse>('/api/auth/auto-register', data)
            return response.data
        } catch (err) {
            console.error('Error registering pupil:', err)
            throw err
        }
    },

    autoRegisterAll: async (data: AccountApiRegisterDTO[], token: string): Promise<string> => {
        try {
            const response = await api.post<string>('/api/auth/auto-register-all', data, {
                headers: { Authorization: token }
            })
            return response.data
        } catch (err) {
            console.error('Error registering pupils batch:', err)
            throw err
        }
    },
    register: async (credentials: AuthCredentials) => {
        try {
            const response = await api.post('/api/auth/register', toAccountPayload(credentials))
            return response.data
        } catch (err) {
            console.error(err)
            throw err
        }

    },

    login: async (credentials: AuthCredentials) => {
        try {
            const response = await api.post('/api/auth/login', toAccountPayload(credentials))
            return response.data
        } catch (err) {
            console.error(err)
            throw err
        }
    },
    getRoles: async (token: string) => {
        try {
            const response = await api.get<Role[]>('/api/auth/account-roles', { headers: { Authorization: token } })
            return response.data
        } catch (err) {
            console.log(err)
            throw err
        }
    },
    updatePassword: async (token: string, password: string) => {
        const response = await api.post('/api/auth/update-password', { password: password }, {
            headers: { Authorization: token }
        })
        return response.data
    },
    resetPasswordByPupilId: async (token: string, pupilId: number) => {
        const response = await api.post("/api/auth/pupil/reset-password", { id: pupilId }, {
            headers: { Authorization: token }
        })
        return response
    }
}
