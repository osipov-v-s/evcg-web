import online from "../../../res/home-imgs/diag-f-image.webp"
import vr from "../../../res/home-imgs/diag-s-image.webp"

export const HomeDiagnostics = () => (
    <section id="diagnostics">
        <h2>Два формата диагностики</h2>
        <div className="home-formats">
            <article>
                <img src={online} alt="" loading="lazy" />
                <div>
                    <small>На сайте</small>
                    <h3>Бесплатная диагностика</h3>
                    <p>Пройди психологические тесты в своём профиле и узнай, какие занятия подходят твоим интересам.</p>
                    <a href="#tests">Выбрать тест →</a>
                </div>
            </article>
            <article>
                <img src={vr} alt="" loading="lazy" />
                <div>
                    <small>С VR-очками</small>
                    <h3>Углублённая диагностика</h3>
                    <p>Попробуй себя в профессии в виртуальной реальности и сравни свои впечатления до и после занятия.</p>
                    <details>
                        <summary>Как проходит диагностика?</summary>
                        <p>В очках ты осматриваешь рабочее место и выполняешь задание. При наличии оборудования специалисты могут учитывать направление взгляда, мимику и данные ЭЭГ.</p>
                    </details>
                </div>
            </article>
        </div>
    </section>
)
