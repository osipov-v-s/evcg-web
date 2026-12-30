import { Option, Task } from "../../../modules/tests/questions/single-choice-question/SingleChoiceQuestion";

export interface PersonalityTypeTask extends Task {
    id: number
    text: string
    options: PersonalityTypeOption[]
    userAnswer: number
}
export interface PersonalityTypeOption extends Option {
    id: number
    text: string
    isPicked: boolean
    type: string
}
export interface PersonalityTypeProfession {
    name: string,
    title: string,
    short: string,
    description: string,
    suitable_professions: string
    traits: string
}