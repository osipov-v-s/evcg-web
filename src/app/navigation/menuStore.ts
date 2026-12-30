import { useProfile } from "../providers/ProfileProvider"
import type { MenuItemProps } from "./menuItems"

export function useMenuAccess() {
    const { restricted } = useProfile()
    return (item: MenuItemProps) =>
        !restricted || item.path === "/" || item.path === "/profile" || !!item.isLogout
}
