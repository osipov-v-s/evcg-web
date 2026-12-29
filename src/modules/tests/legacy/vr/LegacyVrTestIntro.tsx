import { useParams } from "react-router-dom"
import { TestIntroPage } from "../../pages/TestIntroPage"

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