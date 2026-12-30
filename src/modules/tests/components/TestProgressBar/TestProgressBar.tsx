interface Props {
    index: number
    answered: boolean[]
    skipped?: ReadonlySet<number>
    position: string
}

export function TestProgressBar({ index, answered, skipped, position }: Props) {
    const total = answered.length
    // В длинных опросниках отдельные деления не помещаются. Ширина полосы показывает позицию в тесте.
    const continuous = total > 100
    return (
        <div id="ts-progress" role="progressbar" aria-label="Прогресс теста"
            aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-valuetext={position}
            className={continuous ? "ts-continuous" : undefined}>
            {continuous ? <span style={{ width: (index + 1) / total * 100 + "%" }} /> :
                answered.map((done, number) => (
                    <span key={number} className={
                        number === index ? "ts-current" : done ? "ts-past" :
                            skipped?.has(number) ? "ts-skipped" : undefined
                    } />
                ))}
        </div>
    )
}
