import { specialistsAPI } from "../../../shared/api/specialistApi"
import type { TestResultResponse } from "../../../shared/types/test.types"
import { testApi } from "../api/psychologicalTestApi"
import { vrTestApi } from "../api/vrTestApi"
import { testsList, type TestItem } from "../config/testCatalog"
import { getVrStage } from "../vr/getVrStage"
import engineer from "../../../assets/images/home/engineer-image.webp"
import master from "../../../assets/images/home/master-image.webp"
import rescuer from "../../../assets/images/home/rescuer-image.webp"
import driver from "../../../assets/images/home/driver-image.webp"
import explosives from "../../../assets/images/home/explosives-image.webp"
import placeholder from "../../../assets/images/tests/catalog/vr-tests-ph-image.webp"

export type CatalogView = "common" | "vr"

export interface CatalogEntry {
    item: TestItem
    result?: TestResultResponse
}

function professionCover(name: string): Pick<TestItem, "image" | "cover"> {
    if (/инженер/i.test(name)) return { image: engineer, cover: "reverse" }
    if (/мастер/i.test(name)) return { image: master, cover: "reverse" }
    if (/спасател/i.test(name)) return { image: rescuer, cover: "portrait" }
    if (/водител|самосвал/i.test(name)) return { image: driver, cover: "portrait" }
    if (/взрыв/i.test(name)) return { image: explosives, cover: "portrait" }
    return { image: placeholder }
}

export async function loadCatalog(view: CatalogView, token: string): Promise<CatalogEntry[]> {
    if (view === "common") {
        const results = await testApi.getRecentTests(token)
        return testsList.map(item => ({ item, result: results?.[item.name] }))
    }

    const [professions, available, results] = await Promise.all([
        specialistsAPI.getProfessions(),
        vrTestApi.getAvailableTests(token),
        vrTestApi.getMyTests(token),
    ])
    // Список доступных тестов содержит строки, а справочник профессий возвращает числовые id.
    const ids = new Set(available.map(Number))
    return professions.filter(profession => ids.has(profession.id)).map<CatalogEntry>(({ id, name }) => {
        // Каждая профессия проходит этапы независимо. Сначала отделяем её записи от остальных.
        const stage = getVrStage(results.filter(result => result.professionId === id))
        return {
            item: {
                id: `vr-${id}`,
                name: `vr-${id}`,
                label: name,
                ...professionCover(name),
                stage,
                description: stage === 0
                    ? "Пройди этот опрос перед занятием в VR-очках. После симуляции вернись сюда, чтобы пройти второй этап и сравнить результаты."
                    : "Этот опрос проходят после занятия в VR-очках. Ты сможешь сравнить, что узнал о профессии и как изменился твой интерес к ней.",
                instruction: "Сначала расскажи, что тебе интересно. Затем выбери по два верных ответа на каждый вопрос о профессии.",
                icon: "vr",
                time: 3,
                questionscount: 12,
                path: `/tests/vr/${id}/intro`,
                pathResults: `/tests/vr/${id}/results`,
                isAvailable: true,
            },
        }
    })
}
