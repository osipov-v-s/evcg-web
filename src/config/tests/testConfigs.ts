import { ComponentType } from "react"

import { TemperamentTest } from "../../modules/tests/psychological/temperament/TemperamentTest"
import { TemperamentResult } from "../../modules/tests/psychological/temperament/TemperamentResult"

import { GroupRolesTest } from "../../modules/tests/psychological/group-roles/GroupRolesTest"
import { GroupRolesResult } from "../../modules/tests/psychological/group-roles/GroupRolesResult"

import { EngineeringThinkingTest } from "../../modules/tests/psychological/engineering-thinking/EngineeringThinkingTest"
import { EngineeringThinkingResult } from "../../modules/tests/psychological/engineering-thinking/EngineeringThinkingResult"

import { ProfessionalOrientationTest } from "../../modules/tests/psychological/professional-orientation/ProfessionalOrientationTest"
import { ProfessionalOrientationResult } from "../../modules/tests/psychological/professional-orientation/ProfessionalOrientationResult"

import { IntellectualPotentialTest } from "../../modules/tests/psychological/intellectual-potential/IntellectualPotentialTest"
import { IntellectualPotentialResult } from "../../modules/tests/psychological/intellectual-potential/IntellectualPotentialResult"

import { PersonalityTypeTest } from "../../modules/tests/psychological/personality-type/PersonalityTypeTest"
import { PersonalityTypeResult } from "../../modules/tests/psychological/personality-type/PersonalityTypeResult"

import { InterestsMapTest } from "../../modules/tests/psychological/interests-map/InterestsMapTest"
import { InterestsMapResult } from "../../modules/tests/psychological/interests-map/InterestsMapResult"

import { ProfessionalPreferencesTest } from "../../modules/tests/psychological/professional-preferences/ProfessionalPreferencesTest"
import { ProfessionalPreferencesResult } from "../../modules/tests/psychological/professional-preferences/ProfessionalPreferencesResult"

import { CareerAnchorsTest } from "../../modules/tests/psychological/career-anchors/CareerAnchorsTest"
import { CareerAnchorsResult } from "../../modules/tests/psychological/career-anchors/CareerAnchorsResult"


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
