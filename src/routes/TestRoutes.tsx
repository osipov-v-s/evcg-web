import { Route } from "react-router-dom"
import { TestIntroPage } from "../modules/tests/TestIntroPage"
import { TEST_CONFIGS } from "../config/tests/testConfigs"

// Здесь собраны психологические методики. Ветка VR с параметром professionId объявлена отдельно в App.tsx.
export const TestRoutes = () => (<>
    {TEST_CONFIGS.map((config) => (
        <Route key={config.id} path={`${config.path}`}>
            <Route index element={<config.testComponent />} />

            <Route path="results" element={<config.resultsComponent />} />

            <Route path="intro" element={<TestIntroPage testDescriptionPath={config.descriptionPath} testNavigation={`/tests/${config.path}`} />} />
        </Route>
    ))} </>
)
