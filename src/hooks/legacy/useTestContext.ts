import { useContext } from "react"
import { TestContext } from "../../store/contexts/legacy/TestContext"

export const useTestContext = () => {
    const context = useContext(TestContext)

    if (!context)
        throw new Error("useTestContext must be used withen TestProvider")

    return context
}
