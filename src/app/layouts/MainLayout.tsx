import { useEffect, useLayoutEffect, useState } from "react"
import { Outlet, useLocation, useMatch } from "react-router-dom"
import { AdminMenu } from "../navigation/AdminMenu"
import { DesktopMenu } from "../navigation/DesktopMenu"
import { MobileMenu } from "../navigation/MobileMenu"
import { useAuth } from "../providers/AuthProvider"
import { useProfile } from "../providers/ProfileProvider"
import { getPageTitle } from "../router/routeTitles"
import { ROLES } from "../../shared/types/role.types"
import { AppHeader } from "./AppHeader"
import "./MainLayout.css"

const MOBILE_QUERY = "(max-width: 982px)"

function useMobileMenu() {
    const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches)
    useEffect(() => {
        const query = window.matchMedia(MOBILE_QUERY)
        const update = () => setMobile(query.matches)
        update()
        query.addEventListener("change", update)
        return () => query.removeEventListener("change", update)
    }, [])
    return mobile
}

export function MainLayout() {
    const { isTokenExpired, checkRole, getRoles } = useAuth()
    const { restricted } = useProfile()
    const { pathname, hash } = useLocation()
    const adminRoute = useMatch("/admin/*")
    const signedIn = !isTokenExpired()
    const mobile = useMobileMenu()
    const admin = signedIn && adminRoute && !restricted && checkRole({ name: ROLES.ADMIN })
    const mode = !signedIn ? "guest" : admin ? "admin" : mobile ? "mobile" : "desktop"
    const title = getPageTitle(pathname, getRoles())

    useLayoutEffect(() => {
        if (!hash) window.scrollTo({ top: 0, behavior: "instant" })
    }, [pathname, hash])

    return (
        <div id="top" className={"app-layout app-layout--" + mode} data-home={pathname === "/"}>
            <a className="app-skip" href="#content">Перейти к содержанию</a>
            <AppHeader title={title} signedIn={signedIn} mobileMenu={mode === "mobile" ? <MobileMenu /> : null} />
            <main className="app-width app-content" id="content" tabIndex={-1}>
                <Outlet />
            </main>
            {mode === "desktop" && <DesktopMenu />}
            {mode === "admin" && <AdminMenu />}
        </div>
    )
}
