import { createContext } from "react"
import type { PupilDTO } from "../../types/pupil.types"

export type ProfileState =
    | { status: "loading" | "error" | "unrestricted" }
    | { status: "required" | "complete"; pupil: PupilDTO | null }

interface ProfileContextValue {
    state: ProfileState
    restricted: boolean
    retry: () => void
    save: (data: PupilDTO) => Promise<PupilDTO>
}

export const ProfileContext = createContext<ProfileContextValue | null>(null)
