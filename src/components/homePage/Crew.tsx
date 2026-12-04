import { ArrowRight, UserRound } from "lucide-react"
import { Button } from "../ui/reusable/button"

export const Crew = () => {
    return (
        <section id="crew" className="crew">
            <div className="container">
                <header>
                    <strong>Люди</strong>
                    <h1>Команда проекта</h1>
                </header>

                <div className="crew-grid">
                    <div className="crew-item">
                        <div className="crew-member-photo">
                            <UserRound />
                        </div>
                        <div className="crew-member-info">
                            <h2>В.С. Осипов</h2>
                            <p>Руководитель проекта</p>
                            <span>placeholder@gmail.com</span>
                        </div>
                    </div>

                    <div className="crew-item">
                        <div className="crew-member-photo">
                            <UserRound />
                        </div>
                        <div className="crew-member-info">
                            <h2>А.А. Ступина</h2>
                            <p>Научный руководитель</p>
                            <span>placeholder@gmail.com</span>
                        </div>
                    </div>

                    <div className="crew-item">
                        <div className="crew-member-photo">
                            <UserRound />
                        </div>
                        <div className="crew-member-info">
                            <h2>И.С. Замулин</h2>
                            <p>Инженер-математик</p>
                            <span>placeholder@gmail.com</span>
                        </div>
                    </div>

                    <div className="crew-item">
                        <div className="crew-member-photo">
                            <UserRound />
                        </div>
                        <div className="crew-member-info">
                            <h2>О.В. Бобылева</h2>
                            <p>Инженер-математик</p>
                            <span>placeholder@gmail.com</span>
                        </div>
                    </div>

                    <div className="crew-item">
                        <div className="crew-member-photo">
                            <UserRound />
                        </div>
                        <div className="crew-member-info">
                            <h2>А.В. Печенкина</h2>
                            <p>Инженер-исследователь</p>
                            <span>placeholder@gmail.com</span>
                        </div>
                    </div>

                    <div className="crew-item">
                        <div className="crew-member-photo">
                            <UserRound />
                        </div>
                        <div className="crew-member-info">
                            <h2>П.Д. Большаков</h2>
                            <p>Инженер-программист</p>
                            <span>placeholder@gmail.com</span>
                        </div>
                    </div>

                    <div className="crew-view-all">
                        <Button label="Все участники" variant="tertiary" icon={<ArrowRight />} disabled={true} />
                    </div>
                </div>
            </div>
        </section>
    )
}