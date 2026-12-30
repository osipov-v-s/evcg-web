import { Icon } from "../../../ui/icon/Icon"
import { questionUnit } from "../../../../utils/data/format/questionUnit"
import type { TestItem } from "../../../../config/tests/testCatalog"

export function TestMeta({ item }: { item: TestItem }) {
    return (
        <div className="pv-catalog-meta">
            <span><Icon name="clock" />{item.time} мин</span>
            <span><Icon name="file-question" />{item.questionscount} {item.unit ?? questionUnit(item.questionscount)}</span>
        </div>
    )
}
