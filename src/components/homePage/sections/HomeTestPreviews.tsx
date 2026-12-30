import { Link } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import { testsList } from "../../testsPage/TestsData"
import "../../testsPage/css/cardBase.css"

export function HomeTestPreviews() {
    const { getEmail } = useAuth()
    return (
        <section id="tests">
            <h2>Что ты узнаешь о себе?</h2>
            <div className="home-test-previews">
                {testsList.slice(0, 4).map(test => (
                    <Link key={test.id} className="home-test-preview catalog-cover" data-cover={test.id}
                        to={getEmail() && test.path ? test.path : "/register"}>
                        <h3>{test.label}</h3>
                        <p>{test.author}</p>
                        <small>{test.time} мин · {test.questionscount} вопр.</small>
                    </Link>
                ))}
            </div>
            <Link className="home-secondary-action" to={getEmail() ? "/tests" : "/register"}>
                Все тесты ({testsList.length}) →
            </Link>
        </section>
    )
}
