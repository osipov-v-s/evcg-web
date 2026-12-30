import { useState } from "react"
import { Glasses } from "lucide-react"
import { TestItem } from "./TestsData"
import { TestCard } from "./TestCard"

interface CatalogProps {
    items: TestItem[]
    vr?: boolean
    isComplete: (item: TestItem) => boolean
    onStart: (path: string) => void
    onResult: (item: TestItem) => void
}

// Список отвечает за отображение. Доступность профессий и этапы VR приходят из VrTestsPage.
export function TestCatalogList({ items, vr, isComplete, onStart, onResult }: CatalogProps) {
    const [hideCompleted, setHideCompleted] = useState(false)
    const visible = hideCompleted ? items.filter(item => !isComplete(item)) : items
    const completed = items.reduce((sum, item) => sum + (item.stage ?? Number(isComplete(item))), 0)
    const total = items.length * (vr ? 2 : 1)

    return (
        <>
            <div className="catalog-controls">
                <label className="catalog-progress">
                    Пройдено {completed} из {total}
                    <progress value={completed} max={total} />
                </label>
                <label className="catalog-filter">
                    <input type="checkbox" checked={hideCompleted} onChange={event => setHideCompleted(event.target.checked)} />
                    Скрыть пройденное
                </label>
            </div>
            <div className="test-grid">
                {vr && <aside className="catalog-guide">
                    <h2><Glasses /> До и после VR</h2>
                    <ol>
                        <li>Пройди опрос о профессии.</li>
                        <li>Выполни задание в VR-очках.</li>
                        <li>Повтори опрос и сравни итоги.</li>
                    </ol>
                </aside>}
                {visible.map(item => (
                    <TestCard key={item.id} dataId={item.id} item={item} isAvailable={item.isAvailable}
                        isComplete={isComplete(item)} stage={item.stage} onClick={onStart} resultOnClick={onResult} />
                ))}
                {!visible.length && <p className="catalog-message">Все тесты пройдены. Снимите отметку «Скрыть пройденное», чтобы открыть результаты.</p>}
            </div>
        </>
    )
}
