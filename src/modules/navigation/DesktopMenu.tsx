import { ConfirmLeaveContext } from "../../store/contexts/ActiveTestContext"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { FC, useCallback, useContext, useMemo, useRef, useState } from "react"
import { logoutButton, menuButtons, MenuItemProps } from "../../config/navigation/menuItems"
import { useMenuAccess } from "../../hooks/useMenuAccess"
import { Icon } from "../ui/icon/Icon"
import "./DesktopMenu.css"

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
    const disabled = !isInteractive
    const hasChildren = !!item.children?.length
    const trigger = useRef<HTMLButtonElement>(null)

    const selfActive =
        isActive(item.path) ||
        (hasChildren && isActive(item.path.split("?")[0])) ||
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
            onMouseEnter={() => hasChildren && !disabled && onOpen(item.id)}
            onMouseLeave={event => {
                if (hasChildren && !event.currentTarget.contains(document.activeElement)) onOpen(null)
            }}
            onFocus={() => hasChildren && !disabled && onOpen(item.id)}
            onBlur={event => {
                if (hasChildren && !event.currentTarget.contains(event.relatedTarget)) onOpen(null)
            }}
            onKeyDown={event => {
                if (isOpen && event.key === "Escape") {
                    trigger.current?.focus()
                    onOpen(null)
                }
            }}>

            <button
                ref={trigger}
                type="button"
                disabled={disabled}
                aria-current={selfActive ? "page" : undefined}
                aria-expanded={hasChildren ? isOpen : undefined}
                className={`menu-item ${item.className || ""} ${selfActive ? "active" : ""}`}
                onClick={handleParentClick}>

                <div className="menu-item-icon">
                    <Icon name={item.icon} />
                </div>
                <div className="menu-item-label">{item.label}</div>

                {hasChildren && (
                    <div className="menu-item-icon"><Icon name="chevron-up" /></div>
                )}
            </button>

            {hasChildren && (
                <div className="menu-submenu">
                    {item.children!.map((child) => {
                        const childActive = isActive(child.path)
                        return (
                            <button
                                key={child.id}
                                type="button"
                                disabled={disabled}
                                aria-current={childActive ? "page" : undefined}
                                className={`menu-submenu-item ${child.className || ""} ${childActive ? "active" : ""}`}
                                onClick={() => handleChildClick(child)}>

                                <div className="menu-item-icon"><Icon name={child.icon} /></div>
                                <div className="menu-item-label">{child.label}</div>
                            </button>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export const DesktopMenu = () => {
    const navigate = useNavigate()
    const confirmLeave = useContext(ConfirmLeaveContext)
    const { pathname, search } = useLocation()
    const { logout, checkRole } = useAuth()
    const canOpen = useMenuAccess()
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
        confirmLeave(() => {
            if (item.isLogout) logout?.()
            navigate(item.path)
        })
    }, [confirmLeave, logout, navigate])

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
        <div className="menu-bar">
            <nav className="menu-nav" aria-label="Основное меню">
                {menuItems.map(item => (
                    <MenuItem
                        key={item.id}
                        item={item}
                        isActive={isActive}
                        isInteractive={canOpen(item)}
                        isOpen={openId === item.id}
                        onOpen={setOpenId}
                        onClick={handleAction} />
                ))}
            </nav>
        </div>
    )
}
