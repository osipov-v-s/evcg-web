import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "../ui/reusable/button"

import bannerImage from "../../res/home-imgs/banner-image.webp"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"

export const Banner = () => {
    const { getEmail } = useAuth()
    const navigate = useNavigate()

    return (
        <section id="banner" className="banner">
            <div className="banner-bg">
                <img src={bannerImage} alt="" draggable={false} />
            </div>

            <div className="container banner-inner">
                <div className="container banner-content">
                    <div className="banner-badge">
                        <Sparkles />
                        <span>#1 в инженерной профориентации</span>
                    </div>

                    <h1 className="banner-title">
                        Пойми, какая <br />
                        <span>
                            инженерная профессия
                        </span> <br />
                        тебе подходит
                    </h1>

                    <p className="banner-subtitle">
                        Мы сравниваем ваш профиль с профилями инженерных профессий и <br /> показываем, какая из них вам ближе
                    </p>

                    <div className="banner-actions">
                        {!getEmail() ?
                            <Button label="Пройти бесплатно" icon={<ArrowRight />} onClick={() => navigate("/login")} /> :
                            <Button label="К тестам" icon={<ArrowRight />} onClick={() => navigate("/tests")} />
                        }
                        <Button label="Углубленная диагностика" variant="ghost" icon={<ArrowRight />} disabled={true} />
                    </div>
                </div>

                <div className="banner-tags">
                    <div className="banner-tag">
                        <span>Реальные инженерные профессии</span>
                    </div>

                    <div className="banner-tag">
                        <span>Современные технологии диагностики</span>
                    </div>

                    <div className="banner-tag">
                        <span>Помогаем сделать осознанный выбор</span>
                    </div>

                    <div className="banner-tag">
                        <span>Используется в школах и вузах</span>
                    </div>
                </div>
            </div>
        </section>
    )
}