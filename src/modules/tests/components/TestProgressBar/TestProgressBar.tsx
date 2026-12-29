interface TestProgressBarProps {
    currentTaskNumber: number
    total: number
}

export const TestProgressBar = ({ currentTaskNumber, total }: TestProgressBarProps) => {
    const progress = Math.round((currentTaskNumber / (total - 1)) * 100)

    return (
        <div className="test-progress-bar" style={{ width: `${progress}%` }}/>
    )
}