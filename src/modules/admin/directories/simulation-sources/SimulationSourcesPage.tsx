import { DirectoryEditor } from "../DirectoryEditor"

export const SimulationSourcesPage = () => {

    return (<>
        <DirectoryEditor
            getApiUrl="/api/simulations/simulation-data-sources"
            apiParams={["name"]}
        />
    </>)
}
