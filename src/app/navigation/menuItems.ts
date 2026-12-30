import type { IconName } from "../../shared/ui/Icon/Icon"
import { ROLES } from "../../shared/types/role.types"
import { CAREER_TEST_ROLES, PROFILE_ROLES } from "../router/roleAccess"

export interface MenuItemProps {
    id: string
    label?: string
    icon: IconName
    path: string
    order?: number
    className?: string
    allowedRoles?: string[]
    isLogout?: boolean
    children?: MenuItemProps[]
}

export const menuButtons: MenuItemProps[] = [
    {
        id: "home",
        label: "Домой",
        icon: "home",
        path: "/",
        order: 1,
    },
    {
        id: "grades",
        label: "Учеба",
        icon: "education",
        path: "/my-grades",
        order: 2,
        allowedRoles: [ROLES.PUPIL],
    },
    {
        id: "tests",
        label: "Тесты",
        icon: "test",
        path: "/tests?view=common",
        order: 3,
        allowedRoles: CAREER_TEST_ROLES,
        children: [
            {
                id: "tests-common",
                label: "Психологические тесты",
                icon: "brain",
                path: "/tests?view=common",
                order: 1,
            },
            {
                id: "tests-vr",
                label: "VR тесты",
                icon: "vr",
                path: "/tests?view=vr",
                order: 2,
            },
        ]
    },
    {
        id: "predictions",
        label: "Подбор профессии",
        icon: "share",
        path: "/predictions",
        order: 4,
        allowedRoles: [ROLES.PUPIL]
    },
    {
        id: "test-results",
        label: "Результаты",
        icon: "chart",
        path: "/my-results",
        order: 5,
        allowedRoles: CAREER_TEST_ROLES
    },
    {
        id: "profile",
        label: "Профиль",
        icon: "profile",
        path: "/profile",
        order: 6,
        allowedRoles: PROFILE_ROLES
    },

    {
        id: "admin-panel",
        label: "Адм",
        icon: "shield",
        className: "admin",
        path: "/admin",
        order: 7,
        allowedRoles: [ROLES.ADMIN],
    },
    {
        id: "curator-panel",
        label: "Моя школа",
        icon: "school",
        path: "/curator",
        order: 8,
        allowedRoles: [ROLES.CURATOR]
    }
]

export const logoutButton: MenuItemProps = {
    id: "logout",
    label: "Выход",
    icon: "logout",
    className: "logout",
    path: "/login",
    order: 99,
    isLogout: true,
}
