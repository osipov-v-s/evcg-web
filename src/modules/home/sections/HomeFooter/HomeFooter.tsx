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

// Перед публикацией замените шаблоны подтверждёнными реквизитами организации.
const companyDetails = {
    name: 'ООО "Цифровые образовательные решения" Абакан, Республика Хакасия',
    inn: "1900012716",
    kpp: "190001001",
    ogrn: "1241900000011",
    settlementAccount: "40702810371000007103",
    correspondentAccount: "30101810500000000608",
    bik: "049514608",
    bankAddress: "Абаканское отделение №8602 ПАО СБЕРБАНК г. Абакан",
}

export function HomeFooter() {
    return (
        <footer className="pv-footer">
            <div className="pv-footer-columns">
                <div>
                    <h2>Социальные сети</h2>
                    <ul className="pv-footer-socials">
                        <li><Icon name="vk" />ВКонтакте</li>
                        <li><Icon name="send" />Telegram</li>
                        <li><Icon name="max" />MAX</li>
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
            <div className="pv-footer-details">
                <div>
                    <h2>Организация</h2>
                    <p>{companyDetails.name}</p>
                </div>
                <div>
                    <h2>Регистрационные данные</h2>
                    <dl>
                        <dt>ИНН</dt>
                        <dd>{companyDetails.inn}</dd>
                        <dt>КПП</dt>
                        <dd>{companyDetails.kpp}</dd>
                        <dt>ОГРН</dt>
                        <dd>{companyDetails.ogrn}</dd>
                    </dl>
                </div>
                <div>
                    <h2>Банковские реквизиты</h2>
                    <dl>
                        <dt>Р/с</dt>
                        <dd>{companyDetails.settlementAccount}</dd>
                        <dt>К/с</dt>
                        <dd>{companyDetails.correspondentAccount}</dd>
                        <dt>БИК</dt>
                        <dd>{companyDetails.bik}</dd>
                        <dt>Адрес</dt>
                        <dd>{companyDetails.bankAddress}</dd>
                    </dl>
                </div>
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
