import { crudRoutes } from "../../modules/admin/config/directoryRoutes"
import { testsList } from "../../modules/tests/config/testCatalog"
import { ROLES, type Role } from "../../shared/types/role.types"

export const routeTitles: Record<string, string> = {
    "/login": "Вход",
    "/register": "Регистрация",
    "/register/pupil": "Регистрация школьника",
    "/register/specialist": "Регистрация специалиста",
    "/profile": "Мой профиль",
    "/tests": "Тесты",
    "/my-results": "Результаты тестов",
    "/predictions": "Результаты подбора",
    "/my-grades": "Учёба",
    "/curator": "Ученики моей школы",
    "/admin/pupils": "Ученики",
    "/admin/simulations": "Симуляции и внешние данные",
    "/admin/specialists": "Специалисты",
    "/admin/results": "Выгрузка результатов",
    "/admin/results/account": "Выгрузка по аккаунту",
    "/admin/forms": "Управление формами",
    "/admin/companies": "Организации специалистов",
    "/admin/schools": "Школы и кураторы",
    "/admin/test-types": "Активность тестов",
    "/admin/files": "Файлы",
}

export function getPageTitle(pathname: string, roles?: Role[]): string | undefined {
    const path = pathname.toLowerCase().replace(/\/+$/, "")
    if (!path) return undefined

    if (path === "/profile" && !roles?.some(role => role.name === ROLES.PUPIL)) {
        if (roles?.some(role => role.name === ROLES.SPECIALIST)) return "Профиль специалиста"
        if (roles?.some(role => role.name === ROLES.CURATOR)) return "Профиль куратора"
    }
    if (path.startsWith("/tests/vr/")) {
        return path.endsWith("/results") ? "Результаты VR-теста" : "VR-тест"
    }
    if (path.startsWith("/tests/")) {
        // У инструкции, задания и результата одно название из каталога.
        const intro = path.replace(/\/(intro|results)$/, "") + "/intro"
        return testsList.find(test => test.path === intro)?.label ?? routeTitles["/tests"]
    }
    if (path.startsWith("/my-results/")) return routeTitles["/my-results"]
    if (path.startsWith("/admin/forms/")) {
        return crudRoutes.find(route => "/admin/" + route.path === path)?.name
    }
    return routeTitles[path]
}
