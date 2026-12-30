import "./css/layoutStyle.css"
import { FC, useState } from "react"
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import { Menu } from "../ui/menu/Menu"
import { useAuth } from "../../contexts/AuthContext"
import { routeTitles } from "./routeMap"
import { Compass, MenuIcon } from "lucide-react"
import { Sidebar } from "../ui/menu/Sidebar"
import { Button } from "../ui/reusable/button"

export const Layout: FC = () => {
    const { getToken, getEmail } = useAuth()
    const location = useLocation()

    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    const isAuthPage = location.pathname === "/login" || location.pathname.startsWith("/register")
    const isAdminPage = location.pathname.startsWith("/admin")
    const shouldHideHeader = isAuthPage || isAdminPage
    const hasToken = !!getToken()

    // Оформление относится только к обновлённым страницам.
    const isRedesignedPage = isAuthPage || ["/", "/tests", "/my-grades"].includes(location.pathname)
        || location.pathname.startsWith("/tests/") || location.pathname.startsWith("/my-results")

    const pageTitle = location.pathname.startsWith("/my-results/")
        ? routeTitles["/my-results"]
        : routeTitles[location.pathname] || (isRedesignedPage ? "Тестирование" : "Загрузка...")

    const navigate = useNavigate()
    return (
        <div className={isRedesignedPage ? "layout-wrapper page-layout" : "layout-wrapper"}>
            <div className="background" />

            {!shouldHideHeader && (
                <header className="header">
                    <div className="header-title">
                        {isRedesignedPage && (
                            <Link className="page-brand" to="/" aria-label="ПрофиВектор — на главную">
                                <Compass aria-hidden="true" /> ПрофиВектор
                            </Link>
                        )}
                        {location.pathname !== "/" && <h4>{pageTitle}</h4>}
                        {!getEmail() && 
                            <Button label="Войти" onClick={() => navigate("/login")} />}
                    </div>
                    
                    {getEmail() &&
                        <span>Профиль: {getEmail()} </span>
                    }

                    {hasToken && (
                        <button className="sidebar-button" type="button" aria-label="Открыть меню" onClick={() => setIsSidebarOpen(true)}>
                            <MenuIcon />
                        </button>
                    )}
                </header>
            )}

            <div className="outlet">
                <Outlet />
            </div>

            {hasToken && !isAdminPage && (
                <div className="menu">
                    <Menu />
                </div>
            )}

            {hasToken && (
                <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)}/>
            )}
        </div>
    )
}
