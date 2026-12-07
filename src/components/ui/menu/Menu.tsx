import "./css/menu.css"

import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import { FC, useCallback, useMemo, useRef, useState } from "react"
import { logoutButton, menuButtons, MenuItemProps } from "./optionsData"
import { useInteractiveStore } from "./store"
import { ChevronUp } from "lucide-react"

interface ItemProps {
    item: MenuItemProps
    isActive: (path: string) => boolean
    isInteractive: boolean
    isOpen: boolean
    onOpen: (id: string | null) => void
    onClick: (item: MenuItemProps) => void
}

const MenuItem: FC<ItemProps> = ({
    item,
    isActive,
    onClick,
    isInteractive,
    isOpen,
    onOpen,
}) => {
    const Icon = item.icon
    if (item.isLogout) isInteractive = true
    const hasChildren = !!item.children?.length

    const selfActive =
        isActive(item.path) ||
        (item.children?.some(child => isActive(child.path)) ?? false)

    const handleParentClick = () => {
        onClick(item)
        if (hasChildren) onOpen(null)
    }

    const handleChildClick = (child: MenuItemProps) => {
        onClick(child)
        onOpen(null)
    }

    return (
        <div
            className={`menu-item-wrapper ${hasChildren ? "has-children" : ""} ${isOpen ? "open" : ""}`}
            onMouseEnter={() => hasChildren && onOpen(item.id)}
            onMouseLeave={() => hasChildren && onOpen(null)}>

            <button
                className={`menu-item ${item.className || ""} ${selfActive ? "active" : ""} ${!isInteractive ? "blocked" : ""}`}
                onClick={handleParentClick}>

                <div className="menu-item-icon"><Icon /></div>
                <div className="menu-item-label">{item.label}</div>

                {hasChildren && (
                    <div className="menu-item-icon"><ChevronUp /></div>
                )}
            </button >

            {hasChildren && (
                <div className="menu-submenu">
                    {item.children!.map((child) => {
                        const ChildIcon = child.icon
                        const childActive = isActive(child.path)
                        return (
                            <button
                                key={child.id}
                                className={`menu-submenu-item ${child.className || ""} ${childActive ? "active" : ""} ${!isInteractive ? "blocked" : ""}`}
                                onClick={() => handleChildClick(child)}>

                                <div className="menu-item-icon"><ChildIcon /></div>
                                <div className="menu-item-label">{child.label}</div>
                            </button>
                        )
                    })}
                </div>
            )}
        </div >
    )
}

export const Menu = () => {
    const navigate = useNavigate()
    const { pathname, search } = useLocation()
    const { logout, checkRole } = useAuth()
    const scrollRef = useRef<HTMLDivElement>(null)
    const isInteractive = useInteractiveStore((state) => state.isInteractive)
    const [openId, setOpenId] = useState<string | null>(null)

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
    }, [logout, navigate])

    const menuItems = useMemo(() => {
        return [...menuButtons, logoutButton]
            .filter(
                (btn) =>
                    !btn.allowedRoles?.length ||
                    btn.allowedRoles.some(r => checkRole({ name: r }))
            )
            .sort((a, b) => (a.order || 0) - (b.order || 0))
    }, [checkRole])

    return (
        <>
            <div className="menu-fade" />

            <div className="menu-bar">
                <nav className="menu-nav" ref={scrollRef}>
                    {menuItems.map(item => (
                        <MenuItem
                            key={item.id}
                            item={item}
                            isActive={isActive}
                            isInteractive={isInteractive}
                            isOpen={openId === item.id}
                            onOpen={setOpenId}
                            onClick={handleAction} />
                    ))}
                </nav>
            </div>
        </>
    )
}