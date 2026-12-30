import "./css/homePageStyles.css"
import "./css/heroSection.css"
import "./css/homeSections.css"
import "./css/professionsSection.css"
import "./css/footerInfoSection.css"
import { HomeHero } from "./HomeHero"
import { HomeAbout } from "./sections/HomeAbout"
import { HomeDiagnostics } from "./sections/HomeDiagnostics"
import { HomeHowItsWorking } from "./HomeHowItsWorking"
import { HomeTestPreviews } from "./sections/HomeTestPreviews"
import { HomeSampleTask } from "./sections/HomeSampleTask"
import { HomeResultsExample } from "./sections/HomeResultsExample"
import { HomeProfessions } from "./HomeProfessions"
import { HomeFaq } from "./sections/HomeFaq"
import { HomeFooterInfo } from "./HomeFooterInfo"

export const HomePage = () => (
    <main className="home-wrapper">
        <div className="home-grid" id="home-top">
            <HomeHero />
            <HomeAbout />
            <HomeDiagnostics />
            <HomeHowItsWorking />
            <HomeTestPreviews />
            <HomeSampleTask />
            <HomeResultsExample />
            <HomeProfessions />
            <HomeFaq />
            <HomeFooterInfo />
        </div>
    </main>
)
