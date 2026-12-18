import "./css/mainLayout.css"

import { FC, useEffect, useState } from "react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import { routeTitles } from "./routeMap"
import { useAuth } from "../../contexts/AuthContext"
import { Menu } from "../ui/menu/Menu"
import { BurgerMenu } from "../ui/menu/BurgerMenu"
import { Button } from "../ui/reusable/button"
import { AppToaster } from "../ui/reusable/appToaster"

const MOBILE_BREAKPOINT = 982

export const MainLayout: FC = () => {
    const { getToken, getEmail } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()
    const hasToken = !!getToken()
    const isAdminPage = location.pathname.startsWith("/admin")
    const isAuthPage = location.pathname === "/login" || location.pathname.startsWith("/register")
    const hideHeader = isAuthPage || isAdminPage
    const showMenu = hasToken && !isAdminPage

    const [isMobile, setIsMobile] = useState<boolean>(
        () => window.innerWidth <= MOBILE_BREAKPOINT
    )

    useEffect(() => {
        const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`)
        const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches)
        setIsMobile(mql.matches)
        mql.addEventListener("change", onChange)
        return () => mql.removeEventListener("change", onChange)
    }, [])

    return (
        <div className="layout">
            <AppToaster />

            <div className="layout-bg">
                {!hideHeader && (
                    <header className="layout-title-bar">
                        <div className="layout-title">
                            <h4>
                                {routeTitles[location.pathname] || "Загрузка..."}
                            </h4>
                            {!isMobile && (
                                getEmail() ?
                                    <span>
                                        Профиль: {getEmail()}
                                    </span> :
                                    <div className="layout-sign-in">
                                        <Button label="Войти" onClick={() => navigate("/login")} />
                                    </div>
                            )}
                        </div>
                    </header>
                )}

                <main className="layout-content">
                    <div className="layout-outlet">
                        <Outlet />
                    </div>
                </main>

                {showMenu && (isMobile ? <BurgerMenu /> : <Menu />)}
            </div>
        </div>
    )
}