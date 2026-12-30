export interface ChoicePosition {
    index: number
    returnTo?: number
    skipped: ReadonlySet<number>
}

export const firstQuestion: ChoicePosition = { index: 0, skipped: new Set() }

// При разборе пропуска «Назад» и ответ возвращают к исходному вопросу.
export function move(position: ChoicePosition, action: "back" | "skip" | "answer" | "review", total: number): ChoicePosition {
    const { index, returnTo, skipped } = position
    if (action === "review") {
        const missed = Array.from(skipped).find(number => number !== index)
        if (missed === undefined || returnTo !== undefined) return position
        return { index: missed, returnTo: index, skipped }
    }
    // Стартовое состояние общее для всех запусков. Изменяем копию, чтобы пропуски не перешли в новую попытку.
    const updated = new Set(skipped)
    if (action === "skip") updated.add(index)
    if (action === "answer") updated.delete(index)
    const to = returnTo ?? (action === "back" ? index - 1 : index + 1)
    return { index: Math.min(total - 1, Math.max(0, to)), skipped: updated }
}
