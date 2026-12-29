import type { ReactNode } from "react"
import { ActionButton } from "../../shared/ui/ActionButton/ActionButton"
import { AccountEmail } from "./AccountEmail"
import { SiteBrand } from "./SiteBrand"
import "./AppHeader.css"

interface AppHeaderProps {
    title?: string
    signedIn: boolean
    mobileMenu: ReactNode
}

export function AppHeader({ title, signedIn, mobileMenu }: AppHeaderProps) {
    return (
        <header className="app-header">
            <div className="app-width app-header-inner">
                <div className="app-header-name">
                    <SiteBrand />
                    {title && (
                        <h1 className="app-page-title">
                            <span aria-hidden="true">//</span>
                            {title}
                        </h1>
                    )}
                </div>
                {signedIn ? <AccountEmail /> : (
                    <ActionButton className="app-login" to="/login" tone="soft" size="sm" icon="login">
                        Войти
                    </ActionButton>
                )}
                {mobileMenu}
            </div>
        </header>
    )
}
