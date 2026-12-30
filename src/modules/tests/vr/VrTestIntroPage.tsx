import { useNavigate, useParams } from "react-router-dom"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { useEffect, useState } from "react"
import { Button } from "../../../shared/ui/Button/Button"
import { Icon } from "../../../shared/ui/Icon/Icon"
import api from "../../../shared/api/api"

// По прямой ссылке показываем общее описание VR, а выбранную профессию сохраняем в адресе.
export const VrTestIntroPage = () => {
    const { professionId } = useParams<{ professionId: string }>()
    const navigate = useNavigate()
    const [description, setDescription] = useState<string | null>(null)
    const [error, setError] = useState(false)
    useEffect(() => {
        let isMounted = true
        const loadDescription = async () => {
            try {
                const { data } = await api.get<{ fullDescription?: string }>(
                    "/public/professions_questionnaire/data/description.json"
                )
                if (isMounted) setDescription(data.fullDescription ?? "")
            } catch (err) {
                console.error(err)
                if (isMounted) setError(true)
            }
        }
        loadDescription()
        return () => {
            isMounted = false
        }
    }, [])
    if (error) return (
        <StatusMessage variant="error" message="Не удалось загрузить описание теста" />
    )
    if (description === null) return <StatusMessage variant="loading" message="Загружаем описание…" />
    return (
        <div className="intro-wrapper">
            <div className="intro-container">
                <div className="intro-description">
                    <span>{description}</span>
                </div>
                <div className="intro-options">
                    <Button
                        label="Начать тест"
                        variant="timer"
                        timerSeconds={5}
                        icon={<Icon name="arrow-right" />}
                        onClick={() => navigate(`/tests/vr/${professionId}`)}
                    />
                </div>
            </div>
        </div>
    )
}
