import { CAREER_TEST_ROLES } from "../routes/roleAccess"
import { useAuth } from "./useAuth"
import { useProfile } from "./useProfile"

export function useTestAccess() {
    const { isTokenExpired, checkRole } = useAuth()
    const { state, restricted } = useProfile()

    if (isTokenExpired()) return "guest"
    if (state.status === "loading") return "loading"
    if (restricted) return "profile"
    return CAREER_TEST_ROLES.some(name => checkRole({ name })) ? "allowed" : "unavailable"
}
