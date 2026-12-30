import { Component, ComponentType, FC, JSX, ReactNode } from "react"
import { ProfessionsPage } from "../directories/professions/ProfessionsPage"
import { ProfessionSpheresPage} from "../directories/profession-spheres/ProfessionSpheresPage"
import { SimulationSourcesPage } from "../directories/simulation-sources/SimulationSourcesPage"
import { ScenariosPage } from "../directories/scenarios/ScenariosPage"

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
