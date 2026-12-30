import { Component, ComponentType, FC, JSX, ReactNode } from "react"
import { ProfessionsPage } from "../../modules/admin/directories/ProfessionsPage"
import { ProfessionSpheresPage} from "../../modules/admin/directories/ProfessionSpheresPage"
import { SimulationSourcesPage } from "../../modules/admin/directories/SimulationSourcesPage"
import { ScenariosPage } from "../../modules/admin/directories/ScenariosPage"

interface Route {
    path: string
    element: ComponentType
    name: string
    category: string
}

export const crudRoutes: Route[] = [
    {
        path: "forms/professions",
        element: ProfessionsPage ,
        name: "Профессии",
        category: "forms"
    },
    {
        path: "forms/professions-spheres",
        element: ProfessionSpheresPage ,
        name: "Сферы профессий",
        category: "forms"
    },
    {
        path: "forms/simulation-data-sources",
        element: SimulationSourcesPage,
        name: "Источники данных для симуляций",
        category: "forms"
    },
    {
        path: "forms/scenarios",
        element: ScenariosPage,
        name: "Сценарии симуляций",
        category: "forms"
    }
]
