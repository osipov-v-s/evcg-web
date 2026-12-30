# Результаты и история

[К оглавлению](README.md) · [Как считаются баллы](methods.md) · [Результаты VR](vr.md)

Когда ученик нажимает «Завершить», экран вопроса передаёт ответы и время на страницу результатов. **Запись на сервер создаёт страница результата.** Поэтому у двух переходов на один и тот же адрес может быть разный смысл.

## Новая попытка или просмотр

| Сценарий | Что передаёт предыдущий экран | Что делает страница |
|---|---|---|
| Ученик только что завершил тест | Массив ответов под [ключом методики](methods.md), `completionTimeSeconds` и при необходимости форма | Рассчитывает показатели и вызывает `testApi.createTest` |
| Ученик открыл «Результат» из каталога | `isViewMode: true` и `psychTest` с готовыми баллами | Показывает сохранённую работу без повторного создания |
| Прямая ссылка или выбор в списке работ | Адрес результата | Загружает сохранённые результаты. Новая попытка не создаётся |

Так выглядит переход к **уже сохранённой** работе из [TestCard](../../src/modules/tests/catalog/test-card/TestCard.tsx). Здесь `result` — объект, полученный с сервера.

```tsx
navigate(item.pathResults, {
    state: { isViewMode: true, psychTest: result },
})
```

Для перехода с готовой работой передавайте оба поля. В списке результатов достаточно адреса без ответов.

## Как обрабатываются ответы

Все девять методик используют [PsychResultRoute](../../src/modules/tests/results/ResultRoute.tsx). Поле `stateKey` связывает компонент с массивом ответов. Функция `calculate` получает задания, время в секундах, форму темперамента и токен. Например, [TemperamentResult](../../src/modules/tests/psychological/temperament/TemperamentResult.tsx) сверяет ответы с ключом выбранной формы, а [IntellectualPotentialResult](../../src/modules/tests/psychological/intellectual-potential/IntellectualPotentialResult.tsx) запрашивает профиль и таблицу перевода баллов.

[useTestResult](../../src/hooks/useTestResult.ts) запускает отправку только при наличии ответов вне режима просмотра. При повторном запуске эффекта для того же перехода он использует текущий запрос. После успешного сохранения заменяет ответы в истории браузера состоянием просмотра. [VR](vr.md) использует тот же хук для пары отдельных запросов.

## Какие данные уходят на сервер

[Типы запроса и ответа](../../src/types/test.types.ts) описывают итог психологического теста. Пример структуры одной попытки инженерного мышления с условными значениями приведён ниже.

```json
{
  "testTypeName": "Engineering-Thinking",
  "completionTimeSeconds": 483,
  "psychParams": [
    { "name": "engineering_thinking_level", "param": 37 }
  ]
}
```

- `testTypeName` определяет методику. Для поиска работы в каталоге этот ключ должен совпадать с `testsList[].name`. В общем хуке в запрос попадает значение, которое вернул расчёт.
- `psychParams` — массив показателей. У каждого есть имя шкалы `name` и число `param`. По имени страница находит русскую подпись и пояснение.
- `completionTimeSeconds` — время, затраченное на попытку. В ответе сервера может также быть `createdAt`, дата создания записи.

[psychologicalTestApi.ts](../../src/api/psychologicalTestApi.ts) содержит методы для психологических тестов. Все они принимают токен текущего пользователя.

| Метод | Назначение |
|---|---|
| `createTest` | Создать одну запись с рассчитанными показателями |
| `getRecentTests` | Получить последние работы, сгруппированные по типу теста |
| `getTestsByType` | Прочитать историю одной методики, например интеллектуального потенциала |
| `getTestsByPupil` | Получить список работ текущего пользователя |
| `getCompletedTestsByDates` | Получить данные за период для [экспорта](../../src/modules/admin/ResultsExportPage.tsx) |

## Из чего собрана страница

- [TestResultsPage](../../src/modules/tests/TestResultsPage.tsx) показывает список слева и разбор справа. До 982 px вместо списка виден выбор над разбором. [Стили страницы](../../src/modules/tests/TestResultsPage.css).
- [library.ts](../../src/modules/tests/results/library.ts) загружает последние работы в порядке каталога. Для VR объединяет записи по профессии. Выбор сохраняется в адресе, например `/my-results/temperament` или `/my-results/vr-12`. Вкладка VR доступна по `/my-results/vr`, даже если психологических результатов нет.
- [Report](../../src/modules/tests/results/Report.tsx) выводит название теста, длительность, вывод и справку. Дата остаётся в списке. Тексты и обозначения шкал собраны в [guides.ts](../../src/modules/tests/results/guides.ts).
- [PsychReport](../../src/modules/tests/results/PsychReport.tsx) показывает три строки и раскрывает остальные. У темперамента есть круг Айзенка, у карты интересов отсчёт от нуля в обе стороны. История интеллектуального потенциала загружается при открытии работы. По умолчанию видны три попытки, при раскрытии до десяти последних. Средний балл учитывает всю историю.
- [VrReport](../../src/modules/tests/results/VrReport.tsx) сравнивает интерес и знания, показывает ответы и запрашивает подтверждение перед удалением истории профессии.


## Если результат выглядит неправильно

| Симптом | С чего начать |
|---|---|
| Прохождение завершилось, но в каталоге нет «Результата» | Сверить ключ в `getRecentTests`, `testTypeName` в расчёте и `name` в каталоге |
| После завершения нет данных для обработки | Сравнить `stateKey` из `…Test.tsx` с `stateKey` в `…Result.tsx` |
| Баллы есть, а подпись направления пропала | Сравнить `psychParams[].name` с ключами справочника этой методики |
| Длительность в профориентации всегда нулевая | Проверить передачу `time` в [ProfessionalOrientationResult](../../src/modules/tests/psychological/professional-orientation/ProfessionalOrientationResult.tsx) |
| Только одна часть VR видна в истории | Проверить наличие обеих записей по одной профессии и [правила объединения](vr.md) |

## Архивные компоненты

В текущем [дереве маршрутов](../../src/App.tsx) нет компонентов из `legacy/`. Они полезны при чтении старых ссылок и данных.

| Старый код | Где искать действующий вариант |
|---|---|
| [createLegacyStandardTest](../../src/modules/tests/legacy/engine/createLegacyStandardTest.tsx) и [createLegacyFormSelectionTest](../../src/modules/tests/legacy/engine/createLegacyFormSelectionTest.tsx) | [Обычный запуск](../../src/modules/tests/engine/createStandardTest.tsx) и [запуск с формой](../../src/modules/tests/engine/createFormSelectionTest.tsx) |
| [LegacyVrTestsPage](../../src/modules/tests/legacy/vr/LegacyVrTestsPage.tsx) и [LegacyVrTestCard](../../src/modules/tests/legacy/vr/LegacyVrTestCard.tsx) | Вкладка VR в [TestCatalogPage](../../src/modules/tests/TestCatalogPage.tsx) и общая [TestCard](../../src/modules/tests/catalog/test-card/TestCard.tsx) |
| [LegacyVrTestIntro](../../src/modules/tests/legacy/vr/LegacyVrTestIntro.tsx) и [LegacyVrTest](../../src/modules/tests/legacy/vr/LegacyVrTest.tsx) | [VrTestIntroPage](../../src/modules/tests/vr/VrTestIntroPage.tsx) и [VrTestPage](../../src/modules/tests/vr/VrTestPage.tsx) |
| [LegacyVrTestResults](../../src/modules/tests/legacy/vr/LegacyVrTestResults.tsx) | [VrTestResultPage](../../src/modules/tests/vr/VrTestResultPage.tsx) с данными двух частей |
| [TestProvider](../../src/store/providers/legacy/TestProvider.tsx) и [useTestContext](../../src/hooks/legacy/useTestContext.ts) | [TestSession](../../src/modules/tests/engine/TestSession.tsx) получает номер вопроса и ответы через свойства |
| [useClientTestResult](../../src/hooks/legacy/useClientTestResult.ts) | [useTestResult](../../src/hooks/useTestResult.ts) обрабатывает новые попытки и повторный просмотр результатов |
| [getActualTestByDate](../../src/services/tests/legacy/results/testSort.ts) | [Каталог](../../src/services/tests/loadCatalog.ts) получает последние результаты по типу теста с сервера |
| [Расчёт для инженерного мышления](../../src/services/tests/legacy/psychological/engineering-thinking/scoring.ts) | [EngineeringThinkingResult](../../src/modules/tests/psychological/engineering-thinking/EngineeringThinkingResult.tsx) считает верные ответы и учитывает время прохождения |
