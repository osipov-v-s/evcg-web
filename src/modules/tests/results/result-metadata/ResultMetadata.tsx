import { formatDateRU } from "../../../../utils/data/format/formatDate"
import { formatTime } from "../../../../utils/data/format/formatTime"

// createdAt приходит от сервера, а completionTimeSeconds содержит длительность попытки, даже при обратном отсчёте.
interface ResultMetadataProps {
    createdAt?: string
    completionTimeSeconds?: number
}
export const ResultMetadata = ({createdAt, completionTimeSeconds}: ResultMetadataProps) => (
    <>
        {createdAt &&<p>Дата прохождения: {formatDateRU(createdAt)}</p> }
        {completionTimeSeconds && (
            <span>
                Пройдено за: {formatTime(Math.floor(completionTimeSeconds / 60))}:
                    {formatTime(completionTimeSeconds % 60)}
            </span>
        )}
    </>
)
