import "./css/burgerMenu.css"

import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import { FC, useCallback, useMemo, useState } from "react"
import { logoutButton, menuButtons, MenuItemProps } from "./optionsData"
import { useInteractiveStore } from "./store"
import { ChevronDown, X, Menu as MenuIcon, UserRound } from "lucide-react"

interface ItemProps {
    item: MenuItemProps
    isActive: (path: string) => boolean
    isInteractive: boolean
    isOpen: boolean
    onToggle: (id: string | null) => void
    onClick: (item: MenuItemProps) => void
}

const BurgerMenuItem: FC<ItemProps> = ({
    item,
    isActive,
    onClick,
    isInteractive,
    isOpen,
    onToggle,
}) => {
    const Icon = item.icon
    if (item.isLogout) isInteractive = true
    const hasChildren = !!item.children?.length

    const isAlwaysOpen = item.id === "tests"

    const selfActive =
        isActive(item.path) ||
        (item.children?.some(child => isActive(child.path)) ?? false)

    const handleParentClick = () => {
        if (hasChildren) {
            if (!isAlwaysOpen) onToggle(isOpen ? null : item.id)
        } else {
            onClick(item)
            onToggle(null)
        }
    }

    const handleChildClick = (child: MenuItemProps) => {
        onClick(child)
        onToggle(null)
    }

    const open = isAlwaysOpen || isOpen

    return (
        <div className={`burger-menu-item-wrapper ${hasChildren ? "has-children" : ""} ${open ? "open" : ""} ${isAlwaysOpen ? "always-open" : ""}`}>
            <button
                className={`burger-menu-item ${item.className || ""} ${selfActive ? "active" : ""} ${!isInteractive ? "blocked" : ""}`}
                onClick={handleParentClick}>

                <div className="burger-menu-item-icon"><Icon /></div>
                <div className="burger-menu-item-label">{item.label}</div>

                {hasChildren && !isAlwaysOpen && (
                    <div className="burger-menu-item-chevron"><ChevronDown /></div>
                )}
            </button>

            {hasChildren && (
                <div className="burger-menu-submenu">
                    {item.children!.map((child) => {
                        const ChildIcon = child.icon
                        const childActive = isActive(child.path)
                        return (
                            <button
                                key={child.id}
                                className={`burger-menu-submenu-item ${child.className || ""} ${childActive ? "active" : ""} ${!isInteractive ? "blocked" : ""}`}
                                onClick={() => handleChildClick(child)}>

                                <div className="burger-menu-item-icon"><ChildIcon /></div>
                                <div className="burger-menu-item-label">{child.label}</div>
                            </button>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export const BurgerMenu = () => {
    const navigate = useNavigate()
    const { pathname, search } = useLocation()
    const { logout, checkRole, getEmail } = useAuth()
    const isInteractive = useInteractiveStore((state) => state.isInteractive)
    const [openId, setOpenId] = useState<string | null>(null)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const isActive = useCallback((path: string) => {
        const [targetPath, targetQuery] = path.split("?")
        const currentQuery = search.startsWith("?") ? search.slice(1) : ""
        const pathMatches =
            pathname === targetPath ||
            (targetPath !== "/" && pathname.startsWith(`${targetPath}/`))
        if (targetQuery) {
            return pathname === targetPath && currentQuery === targetQuery
        }
        return pathMatches && (!currentQuery || pathname !== targetPath)
    }, [pathname, search])

    const handleAction = useCallback((item: MenuItemProps) => {
        if (item.isLogout) logout?.()
        navigate(item.path)
        setIsMenuOpen(false)
    }, [logout, navigate])

    const { regularItems, logoutItem } = useMemo(() => {
        const filtered = [...menuButtons, logoutButton]
            .filter(
                (btn) =>
                    !btn.allowedRoles?.length ||
                    btn.allowedRoles.some(r => checkRole({ name: r }))
            )
            .sort((a, b) => (a.order || 0) - (b.order || 0))

        return {
            regularItems: filtered.filter(item => !item.isLogout),
            logoutItem: filtered.find(item => item.isLogout) ?? null,
        }
    }, [checkRole])

    const email = getEmail?.()

    return (
        <>
            <button
                className={`burger-menu-toggle ${isMenuOpen ? "open" : ""}`}
                onClick={() => setIsMenuOpen(prev => !prev)}
                aria-label="Toggle menu">
                {isMenuOpen ? <X /> : <MenuIcon />}
            </button>

            <div className={`burger-menu-overlay ${isMenuOpen ? "open" : ""}`}
                onClick={() => setIsMenuOpen(false)} />

            <nav className={`burger-menu-nav ${isMenuOpen ? "open" : ""}`}>
                <div className="burger-menu-header">
                    Меню
                </div>

                <div className="burger-menu-list">
                    {regularItems.map(item => (
                        <BurgerMenuItem
                            key={item.id}
                            item={item}
                            isActive={isActive}
                            isInteractive={isInteractive}
                            isOpen={openId === item.id}
                            onToggle={setOpenId}
                            onClick={handleAction} />
                    ))}
                </div>

                <div className="burger-menu-footer">
                    {email && (
                        <div className="burger-menu-email">
                            <UserRound className="burger-menu-email-icon" />
                            <span>{email}</span>
                        </div>
                    )}

                    {logoutItem && (
                        <BurgerMenuItem
                            item={logoutItem}
                            isActive={isActive}
                            isInteractive={isInteractive}
                            isOpen={openId === logoutItem.id}
                            onToggle={setOpenId}
                            onClick={handleAction} />
                    )}
                </div>
            </nav>
        </>
    )
}