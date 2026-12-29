import { DirectoryEditor } from "../DirectoryEditor"

export const ProfessionSpheresPage = () => {
    return (<>
        <>
            <DirectoryEditor  
                getApiUrl="/api/specialists/professions-spheres"
                postApiUrl="/api/specialists/professions-spheres"
                deleteApiUrl="/api/specialists/professions-spheres"
                apiParams={["name"]}
            />
        </>
    </>)
}
