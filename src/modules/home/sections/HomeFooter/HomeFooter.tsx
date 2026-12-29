import { SiteBrand } from "../../../../app/layouts/SiteBrand"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import "./HomeFooter.css"

// Временные тексты до согласования информации о компании.
const companyInfo = [
    {
        title: "О компании",
        text: "Мы создаём «ПрофиВектор», чтобы школьники могли узнать свои сильные стороны и выбрать направление учёбы.",
    },
    {
        title: "Команда",
        text: "Психологи составляют задания, педагоги подбирают примеры из жизни, а разработчики делают сайт удобным.",
    },
    {
        title: "Сотрудничество",
        text: "Мы приглашаем школы и вузы вместе проводить встречи с инженерами и занятия в виртуальной реальности.",
    },
]

export function HomeFooter() {
    return (
        <footer className="pv-footer">
            <div className="pv-footer-columns">
                <div>
                    <h2>Социальные сети</h2>
                    <ul className="pv-footer-socials">
                        <li><Icon name="vk" />ВКонтакте</li>
                        <li><Icon name="send" />Telegram</li>
                    </ul>
                </div>
                {companyInfo.map(({ title, text }) => (
                    <div key={title}>
                        <h2>{title}</h2>
                        <p>{text}</p>
                    </div>
                ))}
            </div>
            <div className="pv-footer-bar">
                <SiteBrand />
                <nav aria-label="Разделы главной страницы">
                    <a href="#about">О проекте</a>
                    <a href="#how">Как работает</a>
                    <a href="#tests">Тесты</a>
                    <a href="#faq">Частые вопросы</a>
                </nav>
                <a className="pv-up" href="#top">Наверх <Icon name="arrow-up" /></a>
            </div>
            <nav className="pv-footer-documents" aria-label="Документы">
                <a href="/documents/user-agreement.pdf" type="application/pdf" target="_blank" rel="noopener noreferrer">
                    Пользовательское соглашение
                    <span className="pv-footer-format">PDF</span>
                    <span className="sr-only">Откроется в новой вкладке</span>
                </a>
                <a href="/documents/privacy-policy.pdf" type="application/pdf" target="_blank" rel="noopener noreferrer">
                    Политика конфиденциальности
                    <span className="pv-footer-format">PDF</span>
                    <span className="sr-only">Откроется в новой вкладке</span>
                </a>
            </nav>
        </footer>
    )
}
