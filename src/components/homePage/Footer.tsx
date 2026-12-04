import { ArrowRight, Cake } from "lucide-react"
import { Button } from "../ui/reusable/button"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext"

export const Footer = () => {
    const { getEmail } = useAuth()
    const navigate = useNavigate()

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id)
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
    }

    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-bg" />

                <div className="footer-top-content">
                    <div className="footer-text">
                        <h2 className="footer-title">Сделай первый шаг <br /> к инженерной профессии</h2>
                        <p className="footer-description">Узнай свои возможности уже сегодня!</p>
                    </div>

                    <div className="footer-actions">
                        {!getEmail() ?
                            <Button label="Пройти бесплатно" icon={<ArrowRight />} onClick={() => navigate("/login")} /> :
                            <Button label="К тестам" icon={<ArrowRight />} onClick={() => navigate("/tests")} />
                        }
                        <Button label="Углубленная диагностика" variant="ghost" icon={<ArrowRight />} disabled={true} />
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <div className="footer-logo">
                        <h2>ПрофиВектор</h2>
                    </div>

                    <div className="footer-nav">
                        <ul>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("banner")}>О проекте</Button></li>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("achivements")}>Наши победы</Button></li>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("diagnostics")}>Форматы</Button></li>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("how-it-works")}>Как это работает</Button></li>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("professions")}>Профессии</Button></li>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("practice")}>Где используется</Button></li>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("crew")}>Команда</Button></li>
                            <li><Button variant="tertiary" onClick={() => scrollToSection("science-base")}>Наука</Button></li>
                        </ul>
                    </div>

                    <div className="footer-org-data">
                        <p>
                            ООО "Цифровые образовательные решения" <br /> Абакан, Республика Хакасия
                        </p>

                        <div className="org-data-item">
                            <p>ИНН 1900012716</p>
                            <p>КПП 190001001</p>
                            <p>ОГРН 1241900000011</p>
                        </div>

                        <div className="org-data-item">
                            <p>р/c 40702810371000007103</p>
                            <p>к/c 30101810500000000608</p>
                            <p>БИК банка 049514608</p>
                            <p>Абаканское отделение №8602 ПАО СБЕРБАНК г. Абакан</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}