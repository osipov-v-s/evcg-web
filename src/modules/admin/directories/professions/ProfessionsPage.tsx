import { DirectoryEditor } from "../DirectoryEditor"

export const ProfessionsPage = () => {
    return (
        <>
            <DirectoryEditor  
                postApiUrl="/api/specialists/professions"
                getApiUrl="/api/specialists/professions"
                deleteApiUrl="/api/specialists/professions"
                apiParams={["name"]}
            />
        </>
    )
}
