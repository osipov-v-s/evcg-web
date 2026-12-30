import { type ReactNode, useState } from "react"
import { TestContext } from "../../contexts/legacy/TestContext"

// Отдельный контекст счётчика. В текущих маршрутах TestSession получает номер и ответы через свойства.
export const TestProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentNumber, setCurrentNumber] = useState(0)
    const [totalNumber, setTotalNumber] = useState(0)

    return (
        <TestContext.Provider
            value={{
                currentNumber,
                totalNumber,
                setCurrentNumber,
                setTotalNumber
            }}>

            {children}
        </TestContext.Provider>
    )
}
