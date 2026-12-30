import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useAuth } from "./AuthProvider"
import { authApi } from "../../modules/auth/api/authApi"
import { pupilApi } from "../../modules/pupils/api/pupilApi"
import type { PupilDTO } from "../../modules/pupils/types/pupil.types"
import { createDraft, validateProfile } from "../../modules/profile/model/pupilProfile"
import { ROLES } from "../../shared/types/role.types"

type ProfileState =
    | { status: "loading" | "error" | "unrestricted" }
    | { status: "required" | "complete"; pupil: PupilDTO | null }

interface ProfileContextValue {
    state: ProfileState
    restricted: boolean
    retry: () => void
    save: (data: PupilDTO) => Promise<PupilDTO>
}

const ProfileContext = createContext<ProfileContextValue | null>(null)

export function useProfile() {
    const context = useContext(ProfileContext)
    if (!context) throw new Error("useProfile requires ProfileProvider")
    return context
}

function savedProfile(pupil: PupilDTO | null): ProfileState {
    const complete = "data" in validateProfile(createDraft(pupil))
    return { status: complete ? "complete" : "required", pupil }
}

export function ProfileProvider({ children }: { children: ReactNode }) {
    const { getToken, isTokenExpired } = useAuth()
    const token = isTokenExpired() ? "" : getToken()
    return <ProfileSession key={token} token={token}>{children}</ProfileSession>
}

function ProfileSession({ token, children }: { token: string; children: ReactNode }) {
    const { getRoles, setRoles } = useAuth()
    const roles = getRoles()
    const [state, setState] = useState<ProfileState>({ status: token ? "loading" : "unrestricted" })
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        if (!token) return
        let current = true
        async function load() {
            try {
                if (!roles) {
                    const restored = await authApi.getRoles(token)
                    if (current) setRoles(restored)
                    return
                }
                if (!roles.some(role => role.name === ROLES.PUPIL)) {
                    setState({ status: "unrestricted" })
                    return
                }
                const response = await pupilApi.getPupilData(token)
                if (current) setState(savedProfile(response.pupilDTO ?? null))
            } catch {
                if (current) setState({ status: "error" })
            }
        }
        load()
        return () => { current = false }
    }, [token, roles, setRoles, attempt])

    function retry() {
        setState({ status: "loading" })
        setAttempt(n => n + 1)
    }

    async function save(data: PupilDTO) {
        const updated = await pupilApi.updatePupilData(data, token)
        const saved = { ...data, ...updated }
        const next = savedProfile(saved)
        setState(next)
        if (next.status !== "complete") throw new Error("Incomplete profile")
        return saved
    }

    const restricted = state.status !== "unrestricted" && state.status !== "complete"
    return (
        <ProfileContext.Provider value={{ state, restricted, retry, save }}>
            {children}
        </ProfileContext.Provider>
    )
}
