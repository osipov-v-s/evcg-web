import { Icon } from "../../../ui/icon/Icon"
import type { CatalogEntry } from "../../../../services/tests/loadCatalog"
import { TestCard } from "../test-card/TestCard"

// Инструкция видна и при пустом отфильтрованном списке. В число этапов она не входит.
export function VrTestList({ entries }: { entries: CatalogEntry[] }) {
    return (
        <>
            <article className="pv-catalog-guide">
                <h2><Icon name="vr" />До и после VR</h2>
                <ol>
                    <li><span aria-hidden="true">01</span>Пройди опрос о профессии.</li>
                    <li><span aria-hidden="true">02</span>Выполни задание в VR-очках.</li>
                    <li><span aria-hidden="true">03</span>Повтори опрос и сравни итоги.</li>
                </ol>
            </article>
            {entries.map(({ item }) => <TestCard key={item.id} item={item} />)}
        </>
    )
}
