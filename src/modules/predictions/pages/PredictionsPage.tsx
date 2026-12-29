import { useEffect, useState } from "react"
import { MathPrediction, Prediction } from "../types/prediction.types"
import { useAuth } from "../../../app/providers/AuthProvider"
import toast from "react-hot-toast"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import "./PredictionsPage.css"
import { predictionAPI } from "../api/predictionApi"
import { getApiErrorMessage } from "../../../shared/api/error"
import axios from "axios"
import { MathPredictionCard } from "../components/MathPredictionCard"
import { PredictionCard } from "../components/PredictionCard"


export const PredictionsPage = () => {
    const [prediction, setPrediction] = useState<Prediction | null>(null)
    const [mathPredictions, setMathPredictions] = useState<MathPrediction[] | null>(null)
    const [loading, setLoading] = useState(true)
    const [isPredicting, setIsPredicting] = useState(false)
    const { getToken } = useAuth()

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true)
                const token = getToken()
                const [predictionsTemp, mathPredictionsTemp] = await Promise.all([
                    predictionAPI.getLatestPrediction(token),
                    predictionAPI.getLatestMathPrediction(token)
                ])
                if (!predictionsTemp || !mathPredictionsTemp){
                    toast.error("Не удалось загрузить один из результатов", { position: "top-right" })
                }
                setPrediction(predictionsTemp)
                setMathPredictions(mathPredictionsTemp.sort((f, s) => s.percentage - f.percentage))
            } catch (err) {
                setPrediction(null)
                if (!(axios.isAxiosError(err) && err.response?.status === 404)) {
                    toast.error(getApiErrorMessage(err, "Не удалось загрузить результат"), { position: "top-right" })
                }
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    const predict = async () => {
        if (isPredicting || loading) return
        try {
            setIsPredicting(true)
            const token = getToken()
            const [cluster, math] = await Promise.all([
                predictionAPI.predict(token),
                predictionAPI.mathPredict(token),
            ])
            setPrediction(cluster)
            setMathPredictions(math.sort((f, s) => s.percentage - f.percentage))
            toast.success("Результаты успешно получены!", { position: "top-right" })
        } catch (err) {
            toast.error(getApiErrorMessage(err, "Возникла ошибка при подсчете результатов"), { position: "top-right" })
        } finally {
            setIsPredicting(false)
        }
    }

    if (loading) {
        return <StatusMessage variant="loading" message="Загрузка результатов..." />
    }


    return (
        <div className="prediction-results scroll-y">
            <div className="results-header">
                <p className="results-subtitle">
                    Результат рассчитывается по доступным данным профиля и пройденных этапов диагностики.
                </p>
            </div>
            {!prediction ? <StatusMessage variant="empty" message="Пока нет результатов" />:
            
                <PredictionCard
                    prediction={prediction}
                    isPredicting={isPredicting}
                    onRefresh={predict}
                />}

            {!mathPredictions ? <StatusMessage variant="empty" message="Пока нет результатов" /> : 
            (
                mathPredictions.map(mathPred => (
                    <div className="math-prediction-block">
                        <MathPredictionCard math={mathPred} />
                    </div>
                ))
                
            )}
        </div>
    )
}
