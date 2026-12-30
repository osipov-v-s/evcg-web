import { createContext } from "react"

export interface ActiveTest {
    title?: string
    compact: boolean
    dirty: boolean
}

export const ActiveTestContext = createContext<(test: ActiveTest | null) => void>(() => {})
export const ConfirmLeaveContext = createContext<(action: () => void) => void>(action => action())
