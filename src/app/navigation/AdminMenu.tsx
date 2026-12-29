import { NavLink } from "react-router-dom"
import { adminButtons } from "../../modules/admin/config/adminMenuItems"
import { Icon } from "../../shared/ui/Icon/Icon"
import "./AdminMenu.css"

const groups = Array.from(new Set(adminButtons.map(item => item.group)), group => ({
    name: group,
    items: adminButtons.filter(item => item.group === group),
}))

export function AdminMenu() {
    return (
        <nav className="admin-menu" aria-label="Меню администратора">
            {groups.map(({ name, items }) => (
                <div key={name} className="admin-menu-group-section">
                    <div className="admin-menu-group-title">{name}</div>
                    <div className="admin-menu-group-items">
                        {items.map(item => (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                end={item.path === "/" || item.path === "/admin/results"}
                                className={({ isActive }) => `admin-menu-item-container${isActive ? " active" : ""}`}>
                                <span className="admin-menu-item-icon"><Icon name={item.icon} /></span>
                                <span className="admin-menu-item-label">{item.label}</span>
                            </NavLink>
                        ))}
                    </div>
                </div>
            ))}
        </nav>
    )
}
