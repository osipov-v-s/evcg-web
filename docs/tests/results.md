# Результаты и история

[К оглавлению](README.md) · [Как считаются баллы](methods.md) · [Результаты VR](vr.md)

Когда ученик нажимает «Завершить», экран вопроса передаёт ответы и время на страницу результатов. **Запись на сервер создаёт страница результата.** Поэтому у двух переходов на один и тот же адрес может быть разный смысл.

## Новая попытка или просмотр

| Сценарий | Что передаёт предыдущий экран | Что делает страница |
|---|---|---|
| Ученик только что завершил тест | Массив ответов под [ключом методики](methods.md), `completionTimeSeconds` и при необходимости форма | Рассчитывает показатели и вызывает `testApi.createTest` |
| Ученик открыл «Результат» из каталога или списка работ | `isViewMode: true` и `psychTest` с готовыми баллами | Показывает сохранённую работу без повторного создания |
| Открыт только адрес психологического результата | Данных перехода может не быть | Автоматическая загрузка последней работы по адресу не предусмотрена. В зависимости от страницы появится сообщение или останется индикатор загрузки |

Так выглядит переход к **уже сохранённой** работе из [TestCard](../../src/modules/tests/catalog/test-card/TestCard.tsx). Здесь `result` — объект, полученный с сервера.

```tsx
navigate(item.pathResults, {
    state: { isViewMode: true, psychTest: result },
})
```

Для повторного просмотра нужны оба поля. Если снова передать массив ответов как новую попытку, страница может повторно вызвать сохранение. Защита от двойного нажатия в `TestRunner` действует только в рамках текущего прохождения.

## Как обрабатываются ответы

Семь методик используют [useTestResult](../../src/hooks/useTestResult.ts). У него три места, где подключается логика конкретного теста.

1. `extractInputData(state)` находит ответы в состоянии маршрута. Например, для групповых ролей это `state.groupQuestionsResult`.
2. `calculateResult(answers, time)` превращает ответы в набор показателей. Время приходит в секундах. Сетевой запрос получает объект, который вернула эта функция.
3. `transformResponse(result)` готовит данные к показу после сохранения или при просмотре. Частый пример — [sortByParam](../../src/utils/data/sortByParams.ts), который сортирует копию массива показателей по убыванию.

Хук возвращает `result`, `loading` и `isViewMode`. Когда запрос завершился с ошибкой, `loading` может уже быть ложным, а `result` оставаться пустым. Сообщение об ошибке и отсутствие результата стоит проверять отдельно.

Две методики сохраняют попытку самостоятельно. [TemperamentResult](../../src/modules/tests/psychological/temperament/TemperamentResult.tsx) сверяет ответы с ключом выбранной формы. [IntellectualPotentialResult](../../src/modules/tests/psychological/intellectual-potential/IntellectualPotentialResult.tsx) использует профиль и таблицу перевода баллов, а по кнопке загружает историю. У [VR](vr.md) отдельный способ сохранения.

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

- [TestResultsPage](../../src/modules/tests/TestResultsPage.tsx) строит список «Мои результаты» из последних психологических работ. Порядок карточек задаёт каталог. При выборе открывается соответствующая страница `…Result.tsx`. Здесь [стили списка](../../src/modules/tests/TestResultsPage.css).
- [TestResultLayout](../../src/modules/tests/results/test-result-layout/TestResultLayout.tsx) выводит необязательный заголовок, переданное содержимое и кнопку «Назад» в `/tests`. Эту обёртку используют групповые роли, инженерное мышление, интеллектуальный потенциал и тип личности.
- [ResultCard](../../src/modules/tests/results/result-card/ResultCard.tsx) собирает отдельный блок из `title` и `children`. Внутри может быть итог, список ролей, пояснение или совет. Компонент также используется в VR. При `highlight={true}` текущая реализация добавляет CSS-класс `true`. Это важно при настройке выделения карточки.
- [ResultMetadata](../../src/modules/tests/results/result-metadata/ResultMetadata.tsx) выводит дату и длительность. [formatTime](../../src/utils/data/format/formatTime.ts) дополняет минуту или секунду ведущим нулём. За общие стили отвечает [testResults.css](../../src/modules/tests/results/testResults.css).

У «Темперамента» собственные диаграммы. «Профориентация», «Карта интересов», «Профессиональные предпочтения» и «Якоря карьеры» собирают разбор непосредственно в своих компонентах. Если изменение общей карточки там не видно, откройте нужную [страницу методики](methods.md).

## Если результат выглядит неправильно

| Симптом | С чего начать |
|---|---|
| Прохождение завершилось, но в каталоге нет «Результата» | Сверить ключ в `getRecentTests`, `testTypeName` в расчёте и `name` в каталоге |
| После завершения нет данных для обработки | Сравнить `stateKey` из `…Test.tsx` с полем, которое читает `extractInputData` |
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
