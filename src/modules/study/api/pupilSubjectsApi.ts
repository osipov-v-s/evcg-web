import { PupilSubject } from "../types/pupilSubject.types";
import api from "../../../shared/api/api";

export const pupilSubjectsApi = {
    /** Отправляет оценки и ответы по всем предметам ученика одним запросом. */
    addGradesToPupil: async (data: PupilSubject[], token: string): Promise<any> => {
        try {
            const response = await api.post("/api/pupil-subjects/add-subjects-info", data, {
                headers: {Authorization: token}
            })
            return response.data
        } catch(err) {
            console.error('Error while adding grades to pupil', err)
            throw err
        }
    },
    /** Загружает список предметов текущего ученика вместе с сохранёнными оценками и ответами. */
    getPupilSubjects: async (token: string): Promise<PupilSubject[]> => {
        try {
            const response = await api.get("/api/pupil-subjects", {
                headers: {Authorization: token}
            })
            return response.data
        } catch(err) {
            console.error(err)
            throw err
        }
    }
}