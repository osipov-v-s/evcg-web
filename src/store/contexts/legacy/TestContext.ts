import { createContext } from "react"

interface TestContextType {
    currentNumber: number
    totalNumber: number
    setCurrentNumber: (num: number) => void
    setTotalNumber: (num: number) => void
}

export const TestContext = createContext<TestContextType | undefined>(undefined)
