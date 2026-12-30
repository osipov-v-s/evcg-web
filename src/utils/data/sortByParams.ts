import type { PsychParam } from "../../types/test.types"

export const sortByParam = (params: PsychParam[]) => [...params].sort((a, b) => b.param - a.param) 