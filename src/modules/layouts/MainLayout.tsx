import { useLayoutEffect } from "react"
import { useMobileMenu } from "../../hooks/useMobileMenu"
import { useTestNavigation } from "../../hooks/useTestNavigation"
import { Outlet, useLocation, useMatch } from "react-router-dom"
import { AdminMenu } from "../navigation/AdminMenu"
import { DesktopMenu } from "../navigation/DesktopMenu"
import { MobileMenu } from "../navigation/MobileMenu"
import { useAuth } from "../../hooks/useAuth"
import { useProfile } from "../../hooks/useProfile"
import { getPageTitle } from "../../routes/routeTitles"
import { ROLES } from "../../types/role.types"
import { AppHeader } from "./AppHeader"
import { CookieNotice } from "./CookieNotice"
import { ActiveTestContext, ConfirmLeaveContext } from "../../store/contexts/ActiveTestContext"
import "./MainLayout.css"

const MOBILE_QUERY = "(max-width: 982px)"

export function MainLayout() {
    const { isTokenExpired, checkRole, getRoles } = useAuth()
    const { restricted } = useProfile()
    const { pathname, hash } = useLocation()
    const adminRoute = useMatch("/admin/*")
    const signedIn = !isTokenExpired()
    const { test, setTest, confirmLeave, dialog } = useTestNavigation()
    const mobile = useMobileMenu(!test ? MOBILE_QUERY : test.compact
        ? "(max-width: 1100px), (max-height: 650px)"
        : MOBILE_QUERY + ", (max-height: 520px)")
    const admin = signedIn && adminRoute && !restricted && checkRole({ name: ROLES.ADMIN })
    const mode = !signedIn ? "guest" : admin ? "admin" : mobile ? "mobile" : "desktop"
    const title = test?.title ?? getPageTitle(pathname, getRoles())

    useLayoutEffect(() => {
        if (!hash) window.scrollTo({ top: 0, behavior: "instant" })
    }, [pathname, hash])

    return (
        <ActiveTestContext.Provider value={setTest}>
            <ConfirmLeaveContext.Provider value={confirmLeave}>
                <div id="top" className={"app-layout app-layout--" + mode} data-home={pathname === "/"}
                    data-session={test ? (test.compact ? "compact" : "normal") : undefined}>
                    <a className="app-skip" href="#content">Перейти к содержанию</a>
                    <AppHeader title={title} signedIn={signedIn} mobileMenu={mode === "mobile" ? <MobileMenu /> : null} />
                    <CookieNotice />
                    <main className="app-width app-content" id="content" tabIndex={-1}>
                        <Outlet />
                    </main>
                    {mode === "desktop" && <DesktopMenu />}
                    {mode === "admin" && <AdminMenu />}
                </div>
                {dialog}
            </ConfirmLeaveContext.Provider>
        </ActiveTestContext.Provider>
    )
}
