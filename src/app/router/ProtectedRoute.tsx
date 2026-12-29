import { Navigate, Outlet, useLocation, useMatch } from "react-router-dom"
import { useAuth } from "../providers/AuthProvider"
import { useProfile } from "../providers/ProfileProvider"
import { StatusMessage } from "../../shared/ui/StatusMessage/StatusMessage"

export function ProtectedRoute() {
    const { isTokenExpired } = useAuth()
    const { state, restricted } = useProfile()
    const location = useLocation()
    const profileRoute = useMatch("/profile")

    if (isTokenExpired()) return <Navigate to="/login" state={{ from: location }} replace />
    if (!profileRoute && restricted) {
        if (state.status === "loading") {
            return <StatusMessage variant="loading" title="Проверяем профиль" message="Подожди немного…" />
        }
        return <Navigate to="/profile" replace />
    }
    return <Outlet />
}
