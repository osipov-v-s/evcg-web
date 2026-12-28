import React from "react"
import {
    Palette,
    UsersRound,
    Settings,
    BriefcaseBusiness,
    Brain,
    Compass,
    Map,
    Target,
    Anchor,
} from "lucide-react"
export type Stage = 0 | 1 | 2
export interface TestItem {
    id: string
    author?: string
    label: string
    time: number
    questionscount: number
    icon: React.ElementType
    path?: string
    pathResults?: string
    isAvailable?: boolean
    name: string
    stage?: Stage
}

export const testsList: TestItem[] = [
    {
        id: "test-temperament",
        author: "Ганс Юрген Айзенк",
        label: "Темперамент",
        time: 10,
        questionscount: 57,
        icon: Palette,
        path: "/tests/temperament/intro",
        pathResults: "/tests/temperament/results",
        isAvailable: true,
        name: "Temperament",
    },
    {
        id: "test-group-roles",
        author: "Реймонд Мередит Белбин",
        label: "Групповые роли",
        time: 10,
        questionscount: 7,
        icon: UsersRound,
        path: "/tests/group-roles/intro",
        pathResults: "/tests/group-roles/results",
        isAvailable: true,
        name: "Group-Roles",
    },
    {
        id: "test-engineering-thinking",
        author: "Джордж Кеттнер Беннет",
        label: "Инженерное мышление",
        time: 25,
        questionscount: 70,
        icon: Settings,
        path: "/tests/engineering-thinking/intro",
        pathResults: "/tests/engineering-thinking/results",
        isAvailable: true,
        name: "Engineering-Thinking",
    },
    {
        id: "test-professional-orientation-klimov",
        author: "Евгений Александрович Климов",
        label: "Профориентация",
        time: 10,
        questionscount: 20,
        icon: BriefcaseBusiness,
        path: "/tests/professional-orientation-klimov/intro",
        pathResults: "/tests/professional-orientation-klimov/results",
        isAvailable: true,
        name: "Professional-Orientation-Klimov",
    },
    {
        id: "test-intellectual-potential",
        author: "Диагностический центр",
        label: "Интеллектуальный потенциал",
        time: 12,
        questionscount: 29,
        icon: Brain,
        path: "/tests/iq-potential/intro",
        pathResults: "/tests/iq-potential/results",
        isAvailable: true,
        name: "Intellectual-Potential",
    },
    {
        id: "test-professional-orientation-holland",
        author: "Джон Льюис Холланд",
        label: "Тип личности",
        time: 10,
        questionscount: 42,
        icon: Compass,
        path: "/tests/prof-holland/intro",
        pathResults: "/tests/prof-holland/results",
        isAvailable: true,
        name: "Professional-Orientation-Holland",
    },
    {
        id: "test-professional-orientation-glomshtok",
        author: "Александр Ефимович Голомшток",
        label: "Карта интересов",
        time: 10,
        questionscount: 50,
        icon: Map,
        path: "/tests/interests-map/intro",
        pathResults: "/tests/interests-map/results",
        isAvailable: true,
        name: "Interests-Map",
    },
    {
        id: "test-professional-orientation-yovayshi",
        author: "Леонардас Адамович Йовайша",
        label: "Профессиональные предпочтения",
        time: 10,
        questionscount: 24,
        icon: Target,
        path: "/tests/professional-preferences/intro",
        pathResults: "/tests/professional-preferences/results",
        isAvailable: true,
        name: "Professional-Preferences",
    },
    {
        id: "test-professional-orientation-sheyn",
        author: "Эдгар Генри Шейн",
        label: "Якоря карьеры",
        time: 10,
        questionscount: 41,
        icon: Anchor,
        path: "/tests/career-anchors/intro",
        pathResults: "/tests/career-anchors/results",
        isAvailable: true,
        name: "Career-Anchors",
    },
]