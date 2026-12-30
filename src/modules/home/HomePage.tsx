import { HeroSection } from "./sections/hero-section/HeroSection"
import { AchievementsSection } from "./sections/achievements-section/AchievementsSection"
import { DiagnosticsSection } from "./sections/diagnostics-section/DiagnosticsSection"
import { HowItWorksSection } from "./sections/how-it-works-section/HowItWorksSection"
import { TestsSection } from "./sections/tests-section/TestsSection"
import { SampleTaskSection } from "./sections/sample-task-section/SampleTaskSection"
import { ResultsSection } from "./sections/results-section/ResultsSection"
import { ProfessionsSection } from "./sections/professions-section/ProfessionsSection"
import { FaqSection } from "./sections/faq-section/FaqSection"
import { ResearchSection } from "./sections/research-section/ResearchSection"
import { StartSection } from "./sections/start-section/StartSection"
import { HomeFooter } from "./sections/home-footer/HomeFooter"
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
