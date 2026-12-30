import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { useProfile } from "../hooks/useProfile"

export function GuestRoute() {
    const { isTokenExpired } = useAuth()
    const { restricted } = useProfile()
    if (!isTokenExpired()) return <Navigate to={restricted ? "/profile" : "/"} replace />
    return <Outlet />
}
