import { useCallback, useState, type ReactNode } from 'react'
import { AuthContext } from "../contexts/AuthContext"
import Cookies from "js-cookie"
import type { Role } from '../../types/role.types'
import { jwtDecode } from "jwt-decode"

interface TokenClaims {
	email: string
	firstLogin: boolean
	sub: string
	exp: number
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [token, setToken] = useState<string | null>(() => Cookies.get("token") ?? null)
	const [roles, updateRoles] = useState<Role[]>()
	const isLoading = !!token && !roles

	const logout = () => {
		Cookies.remove("token")
		Cookies.remove("roles")
		updateRoles(undefined)
		setToken(null)
	}

	const login = (token: string) => {
		// Убираем префикс "Bearer " если он есть
		const cleanToken = token.startsWith('Bearer ') ? token.substring(7) : token
		Cookies.set("token", cleanToken, {
			expires: 1,
			secure: false,
			sameSite: "strict"
		})
		updateRoles(undefined)
		setToken(cleanToken)
	}

	const getToken = (): string => {
		const token = Cookies.get("token")
		//if (!token) throw new Error("Auth token is empty")
		return token || ""
	}

	const getTokenClaims = () => {
		try {
			return jwtDecode(getToken().replace("Bearer ", "")) as TokenClaims
		} catch (err) {
			return null
		}
	}

	// При восстановлении сессии роли заново запрашивает ProfileProvider.
	const setRoles = useCallback((roles: Role[]) => {
		updateRoles(roles)
		Cookies.set("roles", JSON.stringify(roles), {
			expires: 12,
			secure: false,
			sameSite: "strict"
		})
	}, [])

	const getRoles = () => roles

	const checkRole = (role: Role): boolean => {
		const roles = getRoles()
		return !!roles?.some(r => r.name === role.name)
	}

	const isFirstLogin = () => getTokenClaims()?.firstLogin || false

	const getEmail = () => getTokenClaims()?.email || ""

	const isTokenExpired = (): boolean => {
		const token = Cookies.get("token")
		if (!token) return true
		try {
			const expireDate = getTokenClaims()?.exp
			if (!expireDate) return true
			const currentTime = Date.now() / 1000
			return expireDate < currentTime
		} catch (err) {
			return true
		}
	}

	return (
		<AuthContext.Provider value={{ token, isLoading, login, logout, getToken, getRoles, setRoles, checkRole, isFirstLogin, getEmail, isTokenExpired }}>
			{children}
		</AuthContext.Provider>
	)
}
