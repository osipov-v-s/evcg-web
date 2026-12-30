import { Link } from "react-router-dom"
import { ArrowDown, ArrowRight, ClipboardList, Clock } from "lucide-react"
import { useAuth } from "../../contexts/AuthContext"
import { testsList } from "../testsPage/TestsData"
import fundLogo from "../../res/home-imgs/banner-logo-fasie.webp"

export function HomeHero() {
    const { getEmail } = useAuth()
    const times = testsList.map(test => test.time)
    return (
        <section className="home-hero" aria-labelledby="home-headline">
            <div className="home-hero-intro">
                <p className="home-kicker">Инженерная профориентация</p>
                <h1 id="home-headline">Найди своё<br /><span>направление</span></h1>
                <p>Узнай, что тебе интересно, в чём твои сильные стороны и какие инженерные профессии стоит изучить поближе.</p>
                <div className="home-actions">
                    <Link className="home-primary-action" to={getEmail() ? "/tests" : "/register"}>
                        {getEmail() ? "Продолжить диагностику" : "Начать бесплатно"} <ArrowRight />
                    </Link>
                    <a className="home-secondary-action" href="#how">Как это работает <ArrowDown /></a>
                </div>
            </div>
            <a className="home-fund" href="https://fasie.ru/" target="_blank" rel="noopener noreferrer">
                <img src={fundLogo} alt="Фонд содействия инновациям" />
            </a>
            <div className="home-stats">
                <span><ClipboardList /> {testsList.length} тестов</span>
                <span><Clock /> {Math.min(...times)}–{Math.max(...times)} минут</span>
            </div>
        </section>
    )
}
