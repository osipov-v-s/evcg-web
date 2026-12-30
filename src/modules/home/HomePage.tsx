import { HeroSection } from "./sections/HeroSection/HeroSection"
import { AchievementsSection } from "./sections/AchievementsSection/AchievementsSection"
import { DiagnosticsSection } from "./sections/DiagnosticsSection/DiagnosticsSection"
import { HowItWorksSection } from "./sections/HowItWorksSection/HowItWorksSection"
import { TestsSection } from "./sections/TestsSection/TestsSection"
import { SampleTaskSection } from "./sections/SampleTaskSection/SampleTaskSection"
import { ResultsSection } from "./sections/ResultsSection/ResultsSection"
import { ProfessionsSection } from "./sections/ProfessionsSection/ProfessionsSection"
import { FaqSection } from "./sections/FaqSection/FaqSection"
import { ResearchSection } from "./sections/ResearchSection/ResearchSection"
import { StartSection } from "./sections/StartSection/StartSection"
import { HomeFooter } from "./sections/HomeFooter/HomeFooter"
import "./HomePage.css"

export function HomePage() {
    return (
        <div className="pv-home">
            <div className="pv-sections">
                <HeroSection />
                <AchievementsSection />
                <DiagnosticsSection />
                <HowItWorksSection />
                <TestsSection />
                <SampleTaskSection />
                <ResultsSection />
                <ProfessionsSection />
                <FaqSection />
                <ResearchSection />
                <StartSection />
            </div>
            <HomeFooter />
        </div>
    )
}
