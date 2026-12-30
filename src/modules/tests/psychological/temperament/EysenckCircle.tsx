interface EysenckCircleProps {
    extraversion: number
    neuroticism: number
    type: string
}

const quadrants = [
    { label: "Меланхолик", x: 104, y: 93 },
    { label: "Холерик", x: 256, y: 93 },
    { label: "Флегматик", x: 104, y: 277 },
    { label: "Сангвиник", x: 256, y: 277 },
]

export function EysenckCircle({ extraversion, neuroticism, type }: EysenckCircleProps) {
    // Центр соответствует (12, 12). Ось Y в SVG направлена вниз.
    const x = 180 + (extraversion - 12) * 12
    const y = 180 - (neuroticism - 12) * 12
    const right = extraversion >= 12
    const upper = neuroticism >= 12
    const rotation = right ? (upper ? -90 : 0) : (upper ? 180 : 90)

    return (
        <div className="rp-eysenck">
            <svg viewBox="0 0 360 360" role="img" aria-labelledby="rp-circle-title rp-circle-description">
                <title id="rp-circle-title">Круг Айзенка</title>
                <desc id="rp-circle-description">Экстраверсия {extraversion}, нейротизм {neuroticism}. Тип темперамента — {type}.</desc>
                <circle cx="180" cy="180" r="144" fill="var(--segment-track)" />
                <path className="rp-sector" d="M180 180H324A144 144 0 0 1 180 324Z" transform={"rotate(" + rotation + " 180 180)"} />
                <g className="rp-rings">
                    {[48, 96, 144].map(r => <circle key={r} cx="180" cy="180" r={r} />)}
                    <path d="M36 180H324M180 36V324" />
                </g>
                <text x="180" y="21">Нестабильность</text>
                <text x="180" y="350">Стабильность</text>
                <text transform="translate(20 180) rotate(-90)">Интроверсия</text>
                <text transform="translate(340 180) rotate(90)">Экстраверсия</text>
                <g className="rp-types">
                    {quadrants.map(({ label, x, y }) =>
                        <text key={label} x={x} y={y} className={label === type ? "rp-selected" : undefined}>{label}</text>
                    )}
                </g>
                <path className="rp-projections" d={"M180 " + y + "H" + x + "V180"} />
                <g className="rp-coordinates">
                    <text x={x} y={upper ? 202 : 165}>{extraversion}</text>
                    <text x={right ? 161 : 199} y={y + 5}>{neuroticism}</text>
                </g>
                <circle className="rp-point" cx={x} cy={y} r="8" />
            </svg>
        </div>
    )
}
