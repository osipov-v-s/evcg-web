import { useContext } from "react"
import { ProfileContext } from "../store/contexts/ProfileContext"

export function useProfile() {
    const context = useContext(ProfileContext)
    if (!context) throw new Error("useProfile requires ProfileProvider")
    return context
}
