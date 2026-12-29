# Девять психологических тестов

[К оглавлению](../README.md) · [Как вводятся ответы](session.md) · [Сохранение и просмотр](results.md)

В первом столбце — ссылка на компонент прохождения. В последнем — имя поля, в котором страница результата ждёт ответы. Количество заданий берётся из [карточек каталога](../config/testCatalog.ts). При запуске счётчик показывает длину фактически загруженного списка.

| Методика | Задания | Вид экрана | Пропуск | Поле с ответами |
|---|---:|---|---|---|
| [Темперамент](../psychological/temperament/TemperamentTest.tsx) | 57 | Да или нет · `binary` | Нет | `options` |
| [Групповые роли](../psychological/group-roles/GroupRolesTest.tsx) | 7 групп по 8 | Баллы · `roles` | Нет | `groupQuestionsResult` |
| [Инженерное мышление](../psychological/engineering-thinking/EngineeringThinkingTest.tsx) | 70 | Схема и 3 варианта · `mechanics` | Да | `tasks` |
| [Профориентация](../psychological/professional-orientation/ProfessionalOrientationTest.tsx) | 20 | Два занятия · `orientation` | Да | `klimovTasks` |
| [Интеллектуальный потенциал](../psychological/intellectual-potential/IntellectualPotentialTest.tsx) | 29 | Ряд фигур · `logic` | Да | `tasks` |
| [Тип личности](../psychological/personality-type/PersonalityTypeTest.tsx) | 42 | Две профессии · `pair` | Да | `hollandTasks` |
| [Карта интересов](../psychological/interests-map/InterestsMapTest.tsx) | 175 | Шкала из 5 вариантов · `rating` | Нет | `interestsMapTasks` |
| [Профессиональные предпочтения](../psychological/professional-preferences/ProfessionalPreferencesTest.tsx) | 24 | Продолжение фразы · `triple` | Нет | `professionalPreferencesTask` |
| [Якоря карьеры](../psychological/career-anchors/CareerAnchorsTest.tsx) | 41 | Число от 1 до 10 · `range` | Нет | `careerAnchorsTasks` |

В столбце «Пропуск» указана доступность кнопки на промежуточных заданиях. Обратный отсчёт включён только для инженерного мышления и интеллектуального потенциала. Остальные методики показывают время с начала попытки.

## Темперамент

`/tests/temperament` · `Temperament`

**Что видит ученик.** Две формы, A и B. На каждое утверждение можно ответить «Да» или «Нет». Выбранную форму хранит поле `temperamentForm`.

**Как считается результат.** В [questions.ts](../psychological/temperament/data/questions.ts) у каждой формы собственный ключ. [Расчёт](../psychological/temperament/scoring.ts) сопоставляет вопросы по `id`. Совпадение с ключом даёт один балл соответствующей шкале. При значении `sincerity_score` выше 4 возвращается описание недостоверного результата. Иначе тип определяется по двум шкалам с границей 12.

[TemperamentResult](../psychological/temperament/TemperamentResult.tsx) самостоятельно сохраняет три показателя. [EysenckCircle](../psychological/temperament/components/EysenckCircle.tsx) ставит точку по экстраверсии и нейротизму. [EysenckScales](../psychological/temperament/components/EysenckScales.tsx) выводит шкалы в фиксированном порядке. Внутренний `ProgressBar` использует максимум 9 для искренности и 24 для остальных шкал. Оформление находится в [TemperamentResult.css](../psychological/temperament/TemperamentResult.css).

## Групповые роли

`/tests/group-roles` · `Group-Roles`

В [списке утверждений](../psychological/group-roles/data/questions.ts) каждому ответу назначена роль `groupRole`. [Расчёт](../psychological/group-roles/scoring.ts) переводит названия в серверные ключи через `groupRolesDataRoleMapping` и складывает значения `value` по ролям во всех группах.

Например, если в разных группах одной роли отданы 3 и 4 балла, они дают ей 7 баллов. Сумма всех ролей после семи заполненных групп равна 70. [GroupRolesResult](../psychological/group-roles/GroupRolesResult.tsx) показывает все роли с максимальным баллом, включая ничью, затем полный список по убыванию.

## Инженерное мышление

`/tests/engineering-thinking` · `Engineering-Thinking` · 25 минут

Тексты и ключи лежат в [questions.json](../psychological/engineering-thinking/data/questions.json). Номер в имени [рисунка](../../../assets/images/tests/engineering-thinking/) соответствует `task.id`. При замене схемы проверьте, что направление стрелок и правильный вариант по-прежнему совпадают.

[EngineeringThinkingResult](../psychological/engineering-thinking/EngineeringThinkingResult.tsx) считает совпадения `answer` и `userAnswer` прямо в компоненте. Отдельный [scoring.ts](../psychological/engineering-thinking/scoring.ts) с похожей функцией на этой странице не вызывается. Для пояснения результата страница подбирает [диапазон баллов](../psychological/engineering-thinking/types.ts) с учётом пола из профиля. В [levels.json](../psychological/engineering-thinking/data/levels.json) обе таблицы помечены «18+», возраст при выборе таблицы не учитывается.

## Профориентация

`/tests/professional-orientation-klimov` · `Professional-Orientation-Klimov`

Ученик выбирает одно из двух занятий из [questions.json](../psychological/professional-orientation/data/questions.json). [Расчёт по Климову](../psychological/professional-orientation/scoring.ts) находит вариант с `isPicked: true` и через [таблицу соответствий](../psychological/professional-orientation/types.ts) добавляет балл одному из пяти направлений. Пропущенная пара балла не даёт.

[ProfessionalOrientationResult](../psychological/professional-orientation/ProfessionalOrientationResult.tsx) выводит направления по убыванию и подставляет [описания и качества](../psychological/professional-orientation/data/professions.json). Сейчас эта страница получает время попытки, но не подставляет его в результат. В запрос уходит значение `0` из функции расчёта.

## Интеллектуальный потенциал

`/tests/iq-potential` · `Intellectual-Potential` · 12 минут

Форма задаёт имя файла `/public/iq_potential/data/{formId}.json` и ключ внутри JSON. Для `iqTestFormA` используются [рисунки form1](../../../assets/images/tests/intellectual-potential/form1/), для `iqTestFormB` — [form2](../../../assets/images/tests/intellectual-potential/form2/). В результате форма передаётся как `iqTestForm`.

[calcIqTestScore](../psychological/intellectual-potential/scoring.ts) считает верные ответы. [IntellectualPotentialResult](../psychological/intellectual-potential/IntellectualPotentialResult.tsx) получает дату рождения через [usePupilData](../hooks/usePupilData.ts), берёт значение из `iqData.json` по возрасту и числу правильных ответов и сохраняет `iq_score`. История по типу теста загружается по запросу пользователя и используется для среднего балла.

**Особенность текущего кода.** Условие проверяет год рождения через `birthday.getFullYear() <= 16`. Например, для 2012 года проверка даст `false`, и код выберет строку 16. При разборе расхождений в баллах проверьте это условие отдельно от подсчёта верных ответов.

## Тип личности

`/tests/prof-holland` · `Professional-Orientation-Holland`

Пары профессий приходят из `/public/prof_holland/data/profHollandFormA.json`. [PersonalityTypeResult](../psychological/personality-type/PersonalityTypeResult.tsx) ищет выбранный вариант по `userAnswer` и складывает выборы по полю `type`. Описания загружаются из `profHollandTypes.json` в той же папке. Для каждой шкалы нужен совпадающий `name` в справочнике, иначе соответствующая карточка не выводится. [Типы данных](../psychological/personality-type/types.ts) описывают обе структуры.

## Карта интересов

`/tests/interests-map` · `Interests-Map`

Задания загружаются из `/public/interests_map/data/interestsMap.json`. [Расчёт](../psychological/interests-map/scoring.ts) группирует их по `direction`. Идентификаторам вариантов от 1 до 5 соответствуют баллы +2, +1, 0, −1 и −2. Например, первый и четвёртый варианты по одному направлению дают в сумме +1.

[InterestsMapResult](../psychological/interests-map/InterestsMapResult.tsx) берёт подписи из [справочника направлений](../psychological/interests-map/data/directions.ts), сортирует показатели и выделяет значения от 5.

## Профессиональные предпочтения

`/tests/professional-preferences` · `Professional-Preferences`

Ученик выбирает одно продолжение фразы из `/public/professional_preferences/data/professionalPreferences.json`. [Расчёт](../psychological/professional-preferences/scoring.ts) находит выбранный вариант по `id` и добавляет один балл направлению из его поля `interpretation`. Обратите внимание на единственное число в имени `professionalPreferencesTask`. Оно обозначает весь массив ответов.

[ProfessionalPreferencesResult](../psychological/professional-preferences/ProfessionalPreferencesResult.tsx) выводит [названия и пояснения](../psychological/professional-preferences/data/interpretations.ts) и выделяет показатели от 6 баллов.

## Якоря карьеры

`/tests/career-anchors` · `Career-Anchors`

Утверждения и номера направлений приходят из `/public/career_anchors/data/careerAnchors.json`. Шкала от 1 до 10 создаётся в компоненте прохождения. [Расчёт](../psychological/career-anchors/scoring.ts) группирует задания по `orientation` и считает среднее по каждому направлению с округлением до двух знаков. Например, ответы 8, 7 и 5 дадут 6,67.

[CareerAnchorsResult](../psychological/career-anchors/CareerAnchorsResult.tsx) показывает направления по убыванию, выделяет средние от 5 и подставляет [описания](../psychological/career-anchors/data/orientations.ts). В итоговый массив входят отдельные направления, общего среднего в нём нет.
