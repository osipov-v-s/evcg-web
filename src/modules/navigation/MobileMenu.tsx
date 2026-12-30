import { ConfirmLeaveContext } from "../../store/contexts/ActiveTestContext"
import * as Dialog from "@radix-ui/react-dialog"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { FC, useCallback, useContext, useMemo, useState } from "react"
import { logoutButton, menuButtons, MenuItemProps } from "../../config/navigation/menuItems"
import { useMenuAccess } from "../../hooks/useMenuAccess"
import { Icon } from "../ui/icon/Icon"
import "./MobileMenu.css"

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
    const disabled = !isInteractive
    const hasChildren = !!item.children?.length

    const isAlwaysOpen = item.id === "tests"

    const selfActive =
        isActive(item.path) ||
        (hasChildren && isActive(item.path.split("?")[0])) ||
        (item.children?.some(child => isActive(child.path)) ?? false)

    const handleParentClick = () => {
        if (hasChildren && !isAlwaysOpen) {
            onToggle(isOpen ? null : item.id)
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
                type="button"
                disabled={disabled}
                aria-current={selfActive && !hasChildren ? "page" : undefined}
                aria-expanded={hasChildren && !isAlwaysOpen ? open : undefined}
                className={`burger-menu-item ${item.className || ""} ${selfActive ? "active" : ""}`}
                onClick={handleParentClick}>

                <div className="burger-menu-item-icon">
                    <Icon name={item.icon} />
                </div>
                <div className="burger-menu-item-label">{item.label}</div>

                {hasChildren && !isAlwaysOpen && (
                    <div className="burger-menu-item-chevron"><Icon name="chevron-down" /></div>
                )}
            </button>

            {hasChildren && (
                <div className="burger-menu-submenu">
                    {item.children!.map((child) => {
                        const childActive = isActive(child.path)
                        return (
                            <button
                                key={child.id}
                                type="button"
                                disabled={disabled}
                                aria-current={childActive ? "page" : undefined}
                                className={`burger-menu-submenu-item ${child.className || ""} ${childActive ? "active" : ""}`}
                                onClick={() => handleChildClick(child)}>

                                <div className="burger-menu-item-icon"><Icon name={child.icon} /></div>
                                <div className="burger-menu-item-label">{child.label}</div>
                            </button>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export const MobileMenu = () => {
    const navigate = useNavigate()
    const confirmLeave = useContext(ConfirmLeaveContext)
    const { pathname, search } = useLocation()
    const { logout, checkRole } = useAuth()
    const canOpen = useMenuAccess()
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
        confirmLeave(() => {
            if (item.isLogout) logout?.()
            navigate(item.path)
        })
        setIsMenuOpen(false)
    }, [confirmLeave, logout, navigate])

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

    return (
        <Dialog.Root open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <Dialog.Trigger className="burger-menu-toggle" aria-label="Открыть меню">
                <Icon name="menu" />
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="burger-menu-overlay" />
                <Dialog.Content className="burger-menu-nav" aria-describedby={undefined}>
                    <div className="burger-menu-header">
                        <Dialog.Title>Меню</Dialog.Title>
                        <Dialog.Close className="burger-menu-close" aria-label="Закрыть меню">
                            <Icon name="close" />
                        </Dialog.Close>
                    </div>
                    <nav className="burger-menu-list" aria-label="Основное меню">
                        {regularItems.map(item => (
                            <BurgerMenuItem
                                key={item.id}
                                item={item}
                                isActive={isActive}
                                isInteractive={canOpen(item)}
                                isOpen={openId === item.id}
                                onToggle={setOpenId}
                                onClick={handleAction} />
                        ))}
                    </nav>
                    <div className="burger-menu-footer">
                        {logoutItem && (
                            <BurgerMenuItem
                                item={logoutItem}
                                isActive={isActive}
                                isInteractive={canOpen(logoutItem)}
                                isOpen={false}
                                onToggle={setOpenId}
                                onClick={handleAction} />
                        )}
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
