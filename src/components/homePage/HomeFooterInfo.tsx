import { Link } from "react-router-dom"
import certificate from "../../res/home-imgs/certificate.svg"
import publications from "../../res/home-imgs/publications.svg"

export const HomeFooterInfo = () => (
    <>
        <section>
            <h2>Научная и технологическая база</h2>
            <div className="home-research">
                <article><img src={certificate} alt="" loading="lazy" /><div>
                    <h3>Свидетельства о регистрации</h3>
                    <p>Команда ПрофиВектора зарегистрировала свои разработки и получила свидетельства.</p>
                </div></article>
                <article><img src={publications} alt="" loading="lazy" /><div>
                    <h3>Научные публикации</h3>
                    <p>Команда представляет результаты исследований в научных изданиях и на конференциях.</p>
                </div></article>
            </div>
        </section>
        <section className="home-start">
            <div><h2>Готовы начать?</h2><p>Создайте профиль и проходите диагностику в удобном темпе.</p></div>
            <Link className="home-secondary-action" to="/register">Создать аккаунт →</Link>
        </section>
        <footer className="home-footer">
            <nav aria-label="Разделы главной страницы">
                <strong>ПрофиВектор</strong>
                <a href="#about">О проекте</a><a href="#tests">Тесты</a><a href="#faq">Частые вопросы</a><a href="#home-top">Наверх ↑</a>
            </nav>
            <div className="home-company">
                <div><h3>Организация</h3><p>ООО «Цифровые образовательные решения»</p>
                    <p>655017, РХ, г. Абакан, ул. Богдана-Хмельницкого, д. 155, кв. 159</p></div>
                <div><h3>Регистрационные данные</h3><p>ИНН 1900012716</p><p>КПП 190001001</p><p>ОГРН 1241900000011</p></div>
                <div><h3>Банковские реквизиты</h3><p>Р/с 40702810371000007103</p><p>К/с 30101810500000000608</p>
                    <p>БИК 049514608</p><p>Абаканское отделение № 8602 ПАО СБЕРБАНК г. Абакан</p></div>
            </div>
            <nav aria-label="Документы">
                <a href="/documents/privacy_profivector.docx">Политика конфиденциальности</a>
                <a href="/documents/user_agreement_profivector.docx">Пользовательское соглашение</a>
            </nav>
        </footer>
    </>
)
