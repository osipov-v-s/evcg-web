import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import banner from "../../../../assets/images/home/banner-image.webp"
import fundLogo from "../../../../assets/images/home/fasie-logo-image.webp"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { testPreviews, timeRange } from "../../testPreviews"
import "./HeroSection.css"

export function HeroSection() {
    return (
        <section id="banner" className="pv-hero" aria-labelledby="headline">
            <div className="pv-hero-art">
                <img src={banner} width="1280" height="720"
                    alt="Школьник в VR-очках знакомится с работой карьерного самосвала" />
            </div>
            <div className="pv-intro">
                <div className="pv-eyebrow">Инженерная профориентация</div>
                <h1 id="headline">Найди своё<br /><span>направление</span></h1>
                <p>Узнай, что тебе интересно, в чём твои сильные стороны и какие инженерные профессии стоит изучить поближе.</p>
                <div className="pv-actions">
                    <ActionButton href="#tests" icon="arrow-right" iconPosition="right">Начать бесплатно</ActionButton>
                    <ActionButton href="#how" tone="surface" icon="arrow-down" iconPosition="right">Как это работает</ActionButton>
                </div>
            </div>
            <img className="pv-fund-logo" src={fundLogo} width="592" height="359" alt="Фонд содействия инновациям" />
            <div className="pv-stats">
                <span><Icon name="test" />{testPreviews.length} тестов</span>
                <span><Icon name="clock" />{timeRange} минут</span>
            </div>
        </section>
    )
}
