import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../providers/AuthProvider"
import { useProfile } from "../providers/ProfileProvider"

export function GuestRoute() {
    const { isTokenExpired } = useAuth()
    const { restricted } = useProfile()
    if (!isTokenExpired()) return <Navigate to={restricted ? "/profile" : "/"} replace />
    return <Outlet />
}
