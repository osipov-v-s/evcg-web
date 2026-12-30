# Девять психологических тестов

[К оглавлению](README.md) · [Как вводятся ответы](session.md) · [Сохранение и просмотр](results.md)

В первом столбце — ссылка на компонент прохождения. В последнем — имя поля, в котором страница результата ждёт ответы. Количество заданий берётся из [карточек каталога](../../src/config/tests/testCatalog.ts). При запуске счётчик показывает длину фактически загруженного списка.

| Методика | Задания | Вид экрана | Пропуск | Поле с ответами |
|---|---:|---|---|---|
| [Темперамент](../../src/modules/tests/psychological/temperament/TemperamentTest.tsx) | 57 | Да или нет · `binary` | Нет | `options` |
| [Групповые роли](../../src/modules/tests/psychological/group-roles/GroupRolesTest.tsx) | 7 групп по 8 | Баллы · `roles` | Нет | `groupQuestionsResult` |
| [Инженерное мышление](../../src/modules/tests/psychological/engineering-thinking/EngineeringThinkingTest.tsx) | 70 | Схема и 3 варианта · `mechanics` | Да | `tasks` |
| [Профориентация](../../src/modules/tests/psychological/professional-orientation/ProfessionalOrientationTest.tsx) | 20 | Два занятия · `orientation` | Да | `klimovTasks` |
| [Интеллектуальный потенциал](../../src/modules/tests/psychological/intellectual-potential/IntellectualPotentialTest.tsx) | 29 | Ряд фигур · `logic` | Да | `tasks` |
| [Тип личности](../../src/modules/tests/psychological/personality-type/PersonalityTypeTest.tsx) | 42 | Две профессии · `pair` | Да | `hollandTasks` |
| [Карта интересов](../../src/modules/tests/psychological/interests-map/InterestsMapTest.tsx) | 175 | Шкала из 5 вариантов · `rating` | Нет | `interestsMapTasks` |
| [Профессиональные предпочтения](../../src/modules/tests/psychological/professional-preferences/ProfessionalPreferencesTest.tsx) | 24 | Продолжение фразы · `triple` | Нет | `professionalPreferencesTask` |
| [Якоря карьеры](../../src/modules/tests/psychological/career-anchors/CareerAnchorsTest.tsx) | 41 | Число от 1 до 10 · `range` | Нет | `careerAnchorsTasks` |

В столбце «Пропуск» указана доступность кнопки на промежуточных заданиях. Обратный отсчёт включён только для инженерного мышления и интеллектуального потенциала. Остальные методики показывают время с начала попытки.

## Темперамент

`/tests/temperament` · `Temperament`

**Что видит ученик.** Две формы, A и B. На каждое утверждение можно ответить «Да» или «Нет». Выбранную форму хранит поле `temperamentForm`.

**Как считается результат.** В [questions.ts](../../src/assets/data/tests/temperament/questions.ts) у каждой формы собственный ключ. [Расчёт](../../src/services/tests/temperament/scoring.ts) сопоставляет вопросы по `id`. Совпадение с ключом даёт один балл соответствующей шкале. При значении `sincerity_score` выше 4 возвращается описание недостоверного результата. Иначе тип определяется по двум шкалам с границей 12.

[EysenckCircle](../../src/modules/tests/psychological/temperament/EysenckCircle.tsx) ставит точку по экстраверсии и нейротизму. [PsychReport](../../src/modules/tests/results/PsychReport.tsx) выводит три шкалы с максимумами 24, 24 и 9. При искренности выше 4 круг скрыт.

## Групповые роли

`/tests/group-roles` · `Group-Roles`

В [списке утверждений](../../src/assets/data/tests/group-roles/questions.ts) каждому ответу назначена роль `groupRole`. [Расчёт](../../src/services/tests/group-roles/scoring.ts) переводит названия в серверные ключи через `groupRolesDataRoleMapping` и складывает значения `value` по ролям во всех группах.

Например, если в разных группах одной роли отданы 3 и 4 балла, они дают ей 7 баллов. Сумма всех ролей после семи заполненных групп равна 70. При равных максимумах в выводе перечисляются ведущие роли. Полный список можно раскрыть.

## Инженерное мышление

`/tests/engineering-thinking` · `Engineering-Thinking` · 25 минут

Тексты и ключи лежат в [questions.json](../../src/assets/data/tests/engineering-thinking/questions.json). Номер в имени [рисунка](../../src/assets/images/tests/engineering-thinking/) соответствует `task.id`. При замене схемы проверьте, что направление стрелок и правильный вариант по-прежнему совпадают.

[EngineeringThinkingResult](../../src/modules/tests/psychological/engineering-thinking/EngineeringThinkingResult.tsx) считает совпадения `answer` и `userAnswer` прямо в компоненте. Прежняя [функция расчёта](../../src/services/tests/legacy/psychological/engineering-thinking/scoring.ts) хранится в архиве. В разборе видны балл из 70, процент и число задач без верного ответа. Таблицы 18+ не применяются.

## Профориентация

`/tests/professional-orientation-klimov` · `Professional-Orientation-Klimov`

Ученик выбирает одно из двух занятий из [questions.json](../../src/assets/data/tests/professional-orientation/questions.json). [Расчёт по Климову](../../src/services/tests/professional-orientation/scoring.ts) находит вариант с `isPicked: true` и через [таблицу соответствий](../../src/types/tests/professional-orientation/types.ts) добавляет балл одному из пяти направлений. Пропущенная пара балла не даёт.

[ProfessionalOrientationResult](../../src/modules/tests/psychological/professional-orientation/ProfessionalOrientationResult.tsx) передаёт в результат время таймера. У прежних записей с нулевым временем длительность скрыта.

## Интеллектуальный потенциал

`/tests/iq-potential` · `Intellectual-Potential` · 12 минут

Форма задаёт имя файла `/public/iq_potential/data/{formId}.json` и ключ внутри JSON. Для `iqTestFormA` используются [рисунки form1](../../src/assets/images/tests/intellectual-potential/form1/), для `iqTestFormB` — [form2](../../src/assets/images/tests/intellectual-potential/form2/). В результате форма передаётся как `iqTestForm`.

[calcIqTestScore](../../src/services/tests/intellectual-potential/scoring.ts) считает верные ответы. [IntellectualPotentialResult](../../src/modules/tests/psychological/intellectual-potential/IntellectualPotentialResult.tsx) получает дату рождения через [pupilApi](../../src/api/pupilApi.ts), берёт значение из `iqData.json` по возрасту и числу правильных ответов и сохраняет `iq_score`. История по типу теста загружается при открытии результата и используется для среднего балла.

**Особенность текущего кода.** Условие проверяет год рождения через `year <= 16`. Например, для 2012 года проверка даст `false`, и код выберет строку 16. При разборе расхождений в баллах проверьте это условие отдельно от подсчёта верных ответов.

## Тип личности

`/tests/prof-holland` · `Professional-Orientation-Holland`

Пары профессий приходят из `/public/prof_holland/data/profHollandFormA.json`. [PersonalityTypeResult](../../src/modules/tests/psychological/personality-type/PersonalityTypeResult.tsx) ищет выбранный вариант по `userAnswer` и складывает выборы по полю `type`. Описания загружаются из `profHollandTypes.json` в той же папке. Для каждой шкалы нужен совпадающий `name` в справочнике, иначе соответствующая карточка не выводится. [Типы данных](../../src/types/tests/personality-type/types.ts) описывают обе структуры.

## Карта интересов

`/tests/interests-map` · `Interests-Map`

Задания загружаются из `/public/interests_map/data/interestsMap.json`. [Расчёт](../../src/services/tests/interests-map/scoring.ts) группирует их по `direction`. Идентификаторам вариантов от 1 до 5 соответствуют баллы +2, +1, 0, −1 и −2. Например, первый и четвёртый варианты по одному направлению дают в сумме +1.

Подписи из [справочника направлений](../../src/assets/data/tests/interests-map/directions.ts) сопровождаются пояснениями. Полосы идут от нуля вправо для положительных значений и влево для отрицательных.

## Профессиональные предпочтения

`/tests/professional-preferences` · `Professional-Preferences`

Ученик выбирает одно продолжение фразы из `/public/professional_preferences/data/professionalPreferences.json`. [Расчёт](../../src/services/tests/professional-preferences/scoring.ts) находит выбранный вариант по `id` и добавляет один балл направлению из его поля `interpretation`. Обратите внимание на единственное число в имени `professionalPreferencesTask`. Оно обозначает весь массив ответов.

На странице результата показаны шесть видов деятельности с баллами из 12. [Подписи и примеры](../../src/modules/tests/results/guides.ts) привязаны к ключам расчёта.

## Якоря карьеры

`/tests/career-anchors` · `Career-Anchors`

Утверждения и номера направлений приходят из `/public/career_anchors/data/careerAnchors.json`. Шкала от 1 до 10 создаётся в компоненте прохождения. [Расчёт](../../src/services/tests/career-anchors/scoring.ts) группирует задания по `orientation` и считает среднее по каждому направлению с округлением до двух знаков. Например, ответы 8, 7 и 5 дадут 6,67.

Направления отсортированы по убыванию среднего балла. В итоговый массив входят отдельные направления без общего среднего.
