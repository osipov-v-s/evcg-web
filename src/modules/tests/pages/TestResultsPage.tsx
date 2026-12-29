import { FC, useEffect, useState } from "react";
import { TestItem, testsList } from "../config/testCatalog";
import { useAuth } from "../../../app/providers/AuthProvider";
import "./TestResultsPage.css";
import { TestResultResponse, TestTypeName } from "../../../shared/types/test.types";
import { testApi } from "../api/psychologicalTestApi";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage";
import { PageHeader } from "../../../shared/ui/PageHeader/PageHeader";

export const TestResultsPage: FC = () => {
	// Сервер отдаёт по одной последней работе на методику. Порядок карточек задаёт каталог.
	const { getToken } = useAuth()
	const navigate = useNavigate()
	const [completedTests, setCompletedTests] = useState<TestItem[]>([])
	const [recentTests, setRecentTests] = useState<Record<string, TestResultResponse>>({})
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		const getAvailableTests = async () => {
			try {
				const token = getToken()
				const recentTestsTemp = await testApi.getRecentTests(token)
				setRecentTests(recentTestsTemp)
				setCompletedTests(testsList.filter((testItem => testItem.name in recentTestsTemp)))
			} catch (err) {
				toast.error("Не удалось загрузить пройденные тесты")
			} finally {
				setIsLoading(false)
			}
		}
		getAvailableTests()
	}, [])

	const handleSelectTest = async (selectedTest: TestItem) => {
		try {
			if (!selectedTest.pathResults) {
				console.error(`Путь к тесту ${selectedTest.name} не найден`)
				toast.error(`Путь к тесту ${selectedTest.name} не найден`)
				return
			}
			// Для просмотра нужны оба поля. По ним страница результата узнаёт уже сохранённую попытку.
			navigate(selectedTest.pathResults, {
				state: {
					isViewMode: true,
					psychTest: recentTests[selectedTest.name],
				},
			});
		} catch (err) {
			console.error(err)
			toast.error("Возникла ошибка при загрузке теста")
		}
	}

	if (isLoading) return <StatusMessage variant="loading" message="Загружаем результаты…" />
	if (completedTests.length === 0) return <StatusMessage variant="empty" title="Результатов пока нет" message="Сначала пройдите один из доступных психологических тестов." />

	return (
		<div className="results-wrapper">
			<div className="tests-container">

				{completedTests.map((test) => (
					<button type="button" className="test-result-card" key={test.id} onClick={() => handleSelectTest(test)}>

						<div className="test-result-title">
							<h3>{test.label}</h3>
						</div>
					</button>
				))}
			</div>

			<Toaster />
		</div>
	);
};
