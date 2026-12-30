import { useProfile } from "./useProfile"
import type { MenuItemProps } from "../config/navigation/menuItems"

export function useMenuAccess() {
    const { restricted } = useProfile()
    return (item: MenuItemProps) =>
        !restricted || item.path === "/" || item.path === "/profile" || !!item.isLogout
}
