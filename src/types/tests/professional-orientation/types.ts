import { Task } from "../../../modules/tests/questions/single-choice-question/SingleChoiceQuestion";

export type ProfessionalOrientationType = "PP" | "PN" | "PT" | "PS" | "PA"

export const professionalOrientationTypeParam: Record<ProfessionalOrientationType, string> = {
  PP: "human_score",
  PN: "nature_score",
  PT: "tech_score",
  PS: "sign_score",
  PA: "artistic_score"
}

export const professionalOrientationTypeLabels: Record<string, string> = {
  "human_score": "Человек-Человек",
  "nature_score": "Человек-Природа",
  "tech_score": "Человек-Техника",
  "sign_score": "Человек-Знаковая система",
  "artistic_score": "Человек-Художественный образ"
}

export interface ProfessionalOrientationOption {
  id: number;
  text: string;
  type: ProfessionalOrientationType;
  isPicked: boolean;
}

export interface ProfessionalOrientationTask extends Task {
  id: number;
  taskNumber: number;
  options: [ProfessionalOrientationOption, ProfessionalOrientationOption];
  userAnswer: number;
}

export interface ProfessionalOrientationProfession {
  name: string
  description: string
  traits: string
}