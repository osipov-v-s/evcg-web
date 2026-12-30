import { createContext } from "react"
import type { Role } from "../../types/role.types"

interface AuthContextType {
	token: string | null
	isLoading: boolean
	login: (token: string) => void
	logout: () => void
	getToken: () => string
	setRoles: (roles: Role[]) => void
	getRoles: () => Role[] | undefined
	checkRole: (role: Role) => boolean | undefined
	isFirstLogin: () => boolean
	getEmail: () => string
	isTokenExpired: () => boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)
