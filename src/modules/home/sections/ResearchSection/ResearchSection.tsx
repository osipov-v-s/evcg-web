import certificate from "../../../../assets/images/home/certificate.svg"
import publications from "../../../../assets/images/home/publications.svg"
import { DocumentDropdown, type DocumentItem } from "../../../../shared/ui/DocumentDropdown/DocumentDropdown"
import "./ResearchSection.css"

// После замены демонстрационных PDF на оригиналы уберите подсказку «Шаблон».
function researchPdf(title: string, file: string): DocumentItem {
    return {
        title,
        href: `/documents/research/${file}`,
        format: "PDF",
        type: "application/pdf",
        hint: "Шаблон.",
    }
}

const groups = [
    {
        title: "Свидетельства о\u00a0регистрации",
        image: certificate,
        description: "Команда ПрофиВектора зарегистрировала свои разработки и получила свидетельства.",
        documents: [
            researchPdf("Платформа «ПрофиВектор»", "registration-platform.pdf"),
            researchPdf("Опросы до и после VR", "registration-vr.pdf"),
            researchPdf("Отчёт о результатах тестов", "registration-reports.pdf"),
        ],
    },
    {
        title: "Научные публикации",
        image: publications,
        description: "Команда рассказывает о результатах исследований в научных статьях и на конференциях.",
        documents: [
            researchPdf("Как меняются интересы школьников", "publication-interests.pdf"),
            researchPdf("Знакомство с профессиями в VR", "publication-vr.pdf"),
            researchPdf("Роли в школьной команде", "publication-teams.pdf"),
        ],
    },
]

export function ResearchSection() {
    return (
        <section id="science-base" aria-labelledby="science-title">
            <h2 id="science-title">Научная и технологическая база</h2>
            <div className="pv-research">
                {groups.map(({ title, image, description, documents }) => (
                    <article key={title}>
                        <div className="pv-research-intro">
                            <img src={image} width="168" height="164" loading="lazy" alt="" />
                            <div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                        </div>
                        <DocumentDropdown documents={documents} context={`раздела «${title}»`} />
                    </article>
                ))}
            </div>
        </section>
    )
}
