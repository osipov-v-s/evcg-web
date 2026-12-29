import { ComponentType } from "react"

import { TemperamentTest } from "../psychological/temperament/TemperamentTest"
import { TemperamentResult } from "../psychological/temperament/TemperamentResult"

import { GroupRolesTest } from "../psychological/group-roles/GroupRolesTest"
import { GroupRolesResult } from "../psychological/group-roles/GroupRolesResult"

import { EngineeringThinkingTest } from "../psychological/engineering-thinking/EngineeringThinkingTest"
import { EngineeringThinkingResult } from "../psychological/engineering-thinking/EngineeringThinkingResult"

import { ProfessionalOrientationTest } from "../psychological/professional-orientation/ProfessionalOrientationTest"
import { ProfessionalOrientationResult } from "../psychological/professional-orientation/ProfessionalOrientationResult"

import { IntellectualPotentialTest } from "../psychological/intellectual-potential/IntellectualPotentialTest"
import { IntellectualPotentialResult } from "../psychological/intellectual-potential/IntellectualPotentialResult"

import { PersonalityTypeTest } from "../psychological/personality-type/PersonalityTypeTest"
import { PersonalityTypeResult } from "../psychological/personality-type/PersonalityTypeResult"

import { InterestsMapTest } from "../psychological/interests-map/InterestsMapTest"
import { InterestsMapResult } from "../psychological/interests-map/InterestsMapResult"

import { ProfessionalPreferencesTest } from "../psychological/professional-preferences/ProfessionalPreferencesTest"
import { ProfessionalPreferencesResult } from "../psychological/professional-preferences/ProfessionalPreferencesResult"

import { CareerAnchorsTest } from "../psychological/career-anchors/CareerAnchorsTest"
import { CareerAnchorsResult } from "../psychological/career-anchors/CareerAnchorsResult"


export interface TestConfig {
    id: string
    path: string
    name: string
    testComponent: ComponentType
    resultsComponent: ComponentType
    descriptionPath: string
}

// Из каждой записи TestRoutes создаёт маршруты задания, инструкции и результата.
// Поле path хранит только часть адреса после /tests/.
export const TEST_CONFIGS: TestConfig[] = [
    {
        id: "temperament",
        path: "temperament",
        name: "Темперамент",
        testComponent: TemperamentTest,
        resultsComponent: TemperamentResult,
        descriptionPath: "public/temperament/data/description.json"
    },
    {
        id: "group-roles",
        path: "group-roles",
        name: "Групповые роли",
        testComponent: GroupRolesTest,
        resultsComponent: GroupRolesResult,
        descriptionPath: "public/group_roles/data/description.json"
    },
    {
        id: "engineering-thinking",
        path: "engineering-thinking",
        name: "Инженерное мышление",
        testComponent: EngineeringThinkingTest,
        resultsComponent: EngineeringThinkingResult,
        descriptionPath: "public/engineering_thinking/data/description.json"
    },
    {
        id: "professional-orientation-klimov",
        path: "professional-orientation-klimov",
        name: "Профориентация",
        testComponent: ProfessionalOrientationTest,
        resultsComponent: ProfessionalOrientationResult,
        descriptionPath: "public/prof_klimov/data/description.json"
    },
    {
        id: "iq-potential",
        path: "iq-potential",
        name: "IQ Потенциал",
        testComponent: IntellectualPotentialTest,
        resultsComponent: IntellectualPotentialResult,
        descriptionPath: "public/iq_potential/data/description.json"
    },
    {
        id: "prof-holland",
        path: "prof-holland",
        name: "Тип личности",
        testComponent: PersonalityTypeTest,
        resultsComponent: PersonalityTypeResult,
        descriptionPath: "public/prof_holland/data/description.json"
    },
    {
        id: "interests-map",
        path: "interests-map",
        name: "Карта интересов",
        testComponent: InterestsMapTest,
        resultsComponent: InterestsMapResult,
        descriptionPath: "public/interests_map/data/description.json"
    },
    {
        id: "professional-preferences",
        path: "professional-preferences",
        name: "Профессиональные предпочтения",
        testComponent: ProfessionalPreferencesTest,
        resultsComponent: ProfessionalPreferencesResult,
        descriptionPath: "public/professional_preferences/data/description.json"
    },
    {
        id: "career-anchors",
        path: "career-anchors",
        name: "Якоря карьеры",
        testComponent: CareerAnchorsTest,
        resultsComponent: CareerAnchorsResult,
        descriptionPath: "public/career_anchors/data/description.json"
    },
]
