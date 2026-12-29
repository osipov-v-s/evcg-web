import { Icon } from "../../../../shared/ui/Icon/Icon"
import type { TestItem } from "../../config/testCatalog"

const plural = new Intl.PluralRules("ru")

// Для групп и заданий карточка задаёт unit явно. Здесь склоняем только слово «вопрос».
function questionUnit(count: number) {
    switch (plural.select(count)) {
        case "one": return "вопрос"
        case "few": return "вопроса"
        default: return "вопросов"
    }
}

export function TestMeta({ item }: { item: TestItem }) {
    return (
        <div className="pv-catalog-meta">
            <span><Icon name="clock" />{item.time} мин</span>
            <span><Icon name="file-question" />{item.questionscount} {item.unit ?? questionUnit(item.questionscount)}</span>
        </div>
    )
}
