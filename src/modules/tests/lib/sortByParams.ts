import { PsychParam } from "../../../shared/types/test.types";


export const sortByParam = (params: PsychParam[]) => [...params].sort((a, b) => b.param - a.param) 