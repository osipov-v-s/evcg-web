import "../../results/testResults.css"
import "./TemperamentResult.css"

import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { calculateParams, calculateTemperament, getScorebyName } from "../../../../services/tests/temperament/scoring"
import { temeperamentParamLabels, TemperamentFormA, TemperamentFormB, TemperamentOption, TemperamentParam, TemperamentType } from "../../../../assets/data/tests/temperament/questions"
import { useAuth } from "../../../../hooks/useAuth"
import { testApi } from "../../../../api/psychologicalTestApi"
import toast from "react-hot-toast"
import { TestResultRequest, TestResultResponse } from "../../../../types/test.types"
import { TestItem } from "../../../../config/tests/testCatalog"
import { formatDateRU } from "../../../../utils/data/format/formatDate"
import { EysenckCircle } from "./EysenckCircle"
import { EysenckScales } from "./EysenckScales"
import { Button } from "../../../ui/button/Button"
import { formatTime } from "../../../../utils/data/format/formatTime"
import { Icon } from "../../../ui/icon/Icon"

interface TemperamentResultProps {
	testInfo?: TestItem
	isViewMode: boolean
}

export const TemperamentResult = () => {
	const location = useLocation()
	const navigate = useNavigate()

	const { getToken } = useAuth()

	const [psychTest, setPsychTest] = useState<TestResultResponse | null>(null)
	const [temperamentType, setTemperamentType] = useState<TemperamentType>()

	const navigationOptions: TemperamentOption[] = location.state?.options || []
	// У форм A и B свои ключи. Для новой попытки берём ключ именно той формы, которую проходил ученик.
	const temperamentFormData: TemperamentOption[] = location.state?.temperamentForm === "A" ? TemperamentFormA : TemperamentFormB

	const isViewMode = location.state?.isViewMode ? location.state?.isViewMode : false

	useEffect(() => {
		if (!isViewMode) return

		const psychTestTemp = location.state?.psychTest
		if (!psychTestTemp) return

		setPsychTest(psychTestTemp)
	}, [])

	useEffect(() => {
		// При повторном просмотре первый эффект уже взял готовые баллы из psychTest.
		if (isViewMode) return

		if (!navigationOptions || navigationOptions.length <= 0) return

		const createTest = async () => {
			const psychTestTemp = { ...calculateParams(navigationOptions, 0, temperamentFormData,), completionTimeSeconds: location.state?.completionTimeSeconds }

			try {
				const token = getToken()
				if (!token || !psychTestTemp) return

				const createdTest = await testApi.createTest(token, psychTestTemp)

				setPsychTest(createdTest)

			} catch (err) {
				console.error(err)
				toast.error("Возникла ошибка при сохранении результатов, вы заполнили профиль ?", {
					duration: 5000
				})
			}
		}

		createTest()
	}, [])

	useEffect(() => {
		if (!psychTest) return

		setTemperamentType(calculateTemperament(psychTest))
	}, [psychTest])

	const ext = psychTest?.psychParams.find(p => p.name === "extrav_introver_score")?.param || 0
	const neu = psychTest?.psychParams.find(p => p.name === "neirotizm_score")?.param || 0

	if (!psychTest || !temperamentType)
		return <p>Загрузка</p>

	return (
		<div className="result-wrapper">
			<div className="test-result-grid">
				<div className="test-result-grid-item result-grid-item-1">
					<EysenckCircle extraversion={ext} neuroticism={neu} />
				</div>

				<div className="test-result-grid-item result-grid-item-2">
					<EysenckScales params={psychTest.psychParams} />
				</div>

				<div className="test-result-grid-item result-grid-item-3">

					<div className="test-result-item-content">
						<div className="item-content-label">
							{temperamentType.name}:
						</div>
						<div className="item-content-description">
							<p>{temperamentType.shortDescription}</p>
							<p>{temperamentType.description}</p>
						</div>
					</div>

					<div className="test-result-item-content">
						<div className="item-content-label">
							Cвойственно проявлять:
						</div>
						<div className="item-content-description">
							{temperamentType.traits.map((trait) => (
								<span>{trait}</span>
							))}
						</div>
					</div>

					<div className="test-result-item-content">
						<div className="item-content-label">
							Подходящие профессии:
						</div>
						<div className="item-content-description">
							{temperamentType.professions.map((profession) => (
								<span>{profession}</span>
							))}
						</div>
					</div>

					<div className="test-result-item-content">
						<span>Дата прохождения: {formatDateRU(psychTest?.createdAt)}</span>
						{psychTest.completionTimeSeconds !== null && psychTest.completionTimeSeconds !== 0 &&
							<span>Пройдено за: {formatTime(Math.floor(psychTest.completionTimeSeconds / 60))} : {formatTime(psychTest.completionTimeSeconds % 60)}</span>}
						<div>
							<Button label="Назад" icon={<Icon name="arrow-left" />} onClick={() => navigate("/tests")} />
						</div>

					</div>
				</div>
			</div>
		</div>
	)
}
