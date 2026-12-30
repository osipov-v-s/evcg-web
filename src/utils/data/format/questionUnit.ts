const plural = new Intl.PluralRules("ru")

// Для групп и заданий карточка задаёт unit явно. Здесь склоняем только слово «вопрос».
export function questionUnit(count: number) {
    switch (plural.select(count)) {
        case "one": return "вопрос"
        case "few": return "вопроса"
        default: return "вопросов"
    }
}
