import type { IconName } from "../../../shared/ui/Icon/Icon"

export interface AdminMenuItemProps {
    id: string
    label?: string
    icon: IconName
    path: string
    group?: string
}

export const adminButtons: AdminMenuItemProps[] = [
    {
        id: "back",
        label: "На главную",
        icon: "arrow-left",
        path: "/",
        group: "Назад",
    },
    {
        id: "companies",
        label: "Места работы",
        icon: "coffee",
        path: "/admin/companies",
        group: "Организации"
    },
    {
        id: "schools",
        label: "Школы и кураторы",
        icon: "school",
        path: "/admin/schools",
        group: "Образование"
    },
    {
        id: "pupils-list",
        label: "Ученики",
        icon: "team",
        path: "/admin/pupils",
        group: "Пользователи",
    },
    {
        id: "specialists-list",
        label: "Специалисты",
        icon: "team",
        path: "/admin/specialists",
        group: "Пользователи",
    },
    {
        id: "files",
        label: "Файлы",
        icon: "drive",
        path: "/admin/files",
        group: "API"
    },
    {
        id: "simulations",
        label: "Симуляции",
        icon: "cloud-download",
        path: "/admin/simulations",
        group: "API",
    },
    {   id: "results",
        label: "Выгрузить",
        icon: "download",
        path: "/admin/results",
        group: "Результаты"
    },
    {
        id: "results-by-account",
        label: "По аккаунту",
        icon: "profile",
        path: "/admin/results/account",
        group: "Результаты"
    },

    {
        id: "forms",
        label: "Формы",
        icon: "database",
        path: "/admin/forms",
        group: "Формы"
    }
]

/*
    {
        id: "test-types",
        label: "Активность тестов",
        icon: "database",
        path: "/admin/test-types",
        group: "Тесты"
    },

*/