import { intellectualPotentialForms, temperamentForms, type TestForm } from "./testForms"
import type { IconName } from "../../../shared/ui/Icon/Icon"

import temperamentImage from "../../../assets/images/tests/catalog/temperament-image.webp"
import groupRolesImage from "../../../assets/images/tests/catalog/group-roles-image.webp"
import engineeringThinkingImage from "../../../assets/images/tests/catalog/engineer-thinking-image.webp"
import professionalOrientationImage from "../../../assets/images/tests/catalog/proforientation-image.webp"
import intellectualPotentialImage from "../../../assets/images/tests/catalog/common-tests-ph-image.webp"
import personalityTypeImage from "../../../assets/images/tests/catalog/common-tests-ph-image.webp"
import professionalOrientationGlomshtokImage from "../../../assets/images/tests/catalog/common-tests-ph-image.webp"
import professionalOrientationYovayshiImage from "../../../assets/images/tests/catalog/common-tests-ph-image.webp"
import professionalOrientationSheynImage from "../../../assets/images/tests/catalog/common-tests-ph-image.webp"

export type Stage = 0 | 1 | 2

// label виден пользователю. По name каталог находит последний результат, а по id главная сопоставляет карточки.
export interface TestItem {
    id: string
    author?: string
    label: string
    // Время на карточке дано в минутах. Лимит попытки задаётся отдельно в initialSeconds.
    time: number
    questionscount: number
    icon: IconName
    image: string
    cover?: "portrait" | "reverse"
    description: string
    instruction: string
    forms?: TestForm[]
    unit?: "групп" | "заданий"
    path: string
    pathResults: string
    isAvailable?: boolean
    name: string
    // Только у VR. Число полностью пройденных этапов по этой профессии.
    stage?: Stage
}

export const testsList: TestItem[] = [
    {
        id: "test-temperament",
        author: "Ганс Юрген Айзенк",
        label: "Темперамент",
        description: "Ты узнаешь, как обычно реагируешь на перемены, насколько легко знакомишься с людьми и как быстро успокаиваешься после волнения.",
        instruction: "Вспомни, как ты обычно ведёшь себя в разных ситуациях, и отвечай «Да» или «Нет». Доверяй первому впечатлению.",
        forms: temperamentForms,
        time: 10,
        questionscount: 57,
        icon: "palette",
        image: temperamentImage,
        path: "/tests/temperament/intro",
        pathResults: "/tests/temperament/results",
        isAvailable: true,
        name: "Temperament",
    },
    {
        id: "test-group-roles",
        author: "Реймонд Мередит Белбин",
        label: "Групповые роли",
        description: "Тест покажет, что ты чаще берёшь на себя в команде. Например, предлагаешь идеи, организуешь работу или проверяешь детали.",
        instruction: "В каждой из семи групп распредели 10 баллов между восемью вариантами поведения. Чем чаще ты так поступаешь, тем больше баллов отдай этому варианту.",
        unit: "групп",
        time: 10,
        questionscount: 7,
        icon: "team",
        image: groupRolesImage,
        path: "/tests/group-roles/intro",
        pathResults: "/tests/group-roles/results",
        isAvailable: true,
        name: "Group-Roles",
    },
    {
        id: "test-engineering-thinking",
        author: "Джордж Кеттнер Беннет",
        label: "Инженерное мышление",
        description: "Ты узнаешь, насколько легко тебе представить движение деталей и понять, как устроен механизм.",
        instruction: "Посмотри на рисунок и представь детали в движении. Выбери один из трёх ответов. На весь тест есть 25 минут.",
        unit: "заданий",
        time: 25,
        questionscount: 70,
        icon: "engineering",
        image: engineeringThinkingImage,
        path: "/tests/engineering-thinking/intro",
        pathResults: "/tests/engineering-thinking/results",
        isAvailable: true,
        name: "Engineering-Thinking",
    },
    {
        id: "test-professional-orientation-klimov",
        author: "Евгений Александрович Климов",
        label: "Профориентация",
        description: "Тест поможет понять, с чем тебе интереснее работать. Это могут быть люди, природа, техника, информация или художественные образы.",
        instruction: "Представь, что оба занятия тебе доступны и ты уже умеешь их выполнять. Выбери то, которое привлекает больше, даже если разница невелика.",
        time: 10,
        questionscount: 20,
        icon: "briefcase",
        image: professionalOrientationImage,
        path: "/tests/professional-orientation-klimov/intro",
        pathResults: "/tests/professional-orientation-klimov/results",
        isAvailable: true,
        name: "Professional-Orientation-Klimov",
    },
    {
        id: "test-intellectual-potential",
        author: "Диагностический центр",
        label: "Интеллектуальный потенциал",
        description: "Тест покажет, насколько легко тебе замечать связи между фигурами и находить общее правило.",
        instruction: "Найди правило, по которому меняются фигуры в таблице. Выбери одну из шести фигур для пустой клетки. На все задания есть 12 минут.",
        forms: intellectualPotentialForms,
        unit: "заданий",
        time: 12,
        questionscount: 29,
        icon: "brain",
        image: intellectualPotentialImage,
        path: "/tests/iq-potential/intro",
        pathResults: "/tests/iq-potential/results",
        isAvailable: true,
        name: "Intellectual-Potential",
    },
    {
        id: "test-professional-orientation-holland",
        author: "Джон Льюис Холланд",
        label: "Тип личности",
        description: "Ты узнаешь, какие занятия тебя увлекают и в какой рабочей обстановке тебе было бы комфортно.",
        instruction: "Выбирай из каждой пары занятие, которое тебе больше по душе. Вспомни, какие задачи ты сам выбираешь на уроках или в свободное время.",
        time: 10,
        questionscount: 42,
        icon: "compass",
        image: personalityTypeImage,
        path: "/tests/prof-holland/intro",
        pathResults: "/tests/prof-holland/results",
        isAvailable: true,
        name: "Professional-Orientation-Holland",
    },
    {
        id: "test-professional-orientation-glomshtok",
        author: "Александр Ефимович Голомшток",
        label: "Карта интересов",
        description: "В результате ты увидишь, какие области тебе особенно интересны и с какими из них стоит познакомиться поближе.",
        instruction: "Оцени, насколько тебе интересно каждое занятие. Если ты ещё его не пробовал, подумай, хочется ли тебе узнать о нём больше.",
        time: 10,
        questionscount: 175,
        icon: "map",
        image: professionalOrientationGlomshtokImage,
        path: "/tests/interests-map/intro",
        pathResults: "/tests/interests-map/results",
        isAvailable: true,
        name: "Interests-Map",
    },
    {
        id: "test-professional-orientation-yovayshi",
        author: "Леонардас Адамович Йовайша",
        label: "Профессиональные предпочтения",
        description: "Ты сможешь сравнить разные виды работы и узнать, что тебе ближе. Например, придумывать новое, исследовать или делать что-то своими руками.",
        instruction: "Выбери занятие, которое охотнее попробуешь. Опирайся на свои интересы, даже если ты ещё не пробовал это делать.",
        time: 10,
        questionscount: 24,
        icon: "target",
        image: professionalOrientationYovayshiImage,
        path: "/tests/professional-preferences/intro",
        pathResults: "/tests/professional-preferences/results",
        isAvailable: true,
        name: "Professional-Preferences",
    },
    {
        id: "test-professional-orientation-sheyn",
        author: "Эдгар Генри Шейн",
        label: "Якоря карьеры",
        description: "Тест поможет разобраться, что для тебя важнее в будущей работе. Это может быть самостоятельность, стабильность или возможность развиваться.",
        instruction: "Оцени каждое утверждение по шкале от 1 до 10. Единица означает «совсем не про меня», десятка — «точно про меня».",
        time: 10,
        questionscount: 41,
        icon: "anchor",
        image: professionalOrientationSheynImage,
        path: "/tests/career-anchors/intro",
        pathResults: "/tests/career-anchors/results",
        isAvailable: true,
        name: "Career-Anchors",
    },
]
