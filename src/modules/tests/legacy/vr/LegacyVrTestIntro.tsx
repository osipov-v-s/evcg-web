import { useParams } from "react-router-dom"
import { TestIntroPage } from "../../TestIntroPage"

// В прежней ссылке было название профессии. В текущем маршруте src/modules/tests/vr/VrTestIntroPage.tsx достаточно professionId.
export const LegacyVrTestIntro = () => {
    const {profession, professionId} = useParams<{profession: string, professionId:string}>()
    console.log("loading...")
    return (
        <TestIntroPage 
            testDescriptionPath="public/professions_questionnaire/data/description.json"
            testNavigation={`/vr-tests/${profession}/${professionId}/questionnaire`}

        />
    )
}
