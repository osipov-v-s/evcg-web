# Справочник по фронтенду «ПрофиВектора»

[Контекст](PROJECT_CONTEXT.md) · [Экраны](#как-найти-экран) · [Тесты](#каталог-тестов) · [VR](#опросы-до-и-после-vr) · [Интерфейс](#навигация-и-общие-элементы) · [Роли](#доступ-и-рабочие-разделы) · [API](#данные-и-серверные-запросы)

## Как найти экран

[Карта исходников](README.md#структура-исходников) показывает разделение по типам файлов. Страницы, компоненты и стили каждого раздела находятся вместе в [modules](src/modules/). Общие стили сайта лежат в [styles](src/styles/), логика разделов в [services](src/services/). [Справочник по тестам](docs/tests/README.md) связывает экраны с данными и формулами.

[main.tsx](src/main.tsx) подключает провайдеры, роутер и общий [AppToaster](src/modules/ui/app-toaster/AppToaster.tsx). Маршруты — [App.tsx](src/App.tsx), заголовки по пути и роли — [routeTitles.ts](src/routes/routeTitles.ts), пункты меню — [menuItems.ts](src/config/navigation/menuItems.ts) и [adminMenuItems.ts](src/config/admin/adminMenuItems.ts).

Для уведомлений вызывай `toast.success` или `toast.error` из `react-hot-toast`. Позицию можно задать в параметрах вызова. Второй `Toaster` на странице при уходе с неё может отключить общий показ уведомлений.

| Адрес | Экран и связанные файлы |
|---|---|
| `/` | [HomePage](src/modules/home/HomePage.tsx) · [Секции](#главная-страница) |
| `/login` | [LoginPage](src/modules/auth/LoginPage.tsx) · [authValidation.ts](src/utils/auth/authValidation.ts) · [auth.css](src/modules/auth/styles/auth.css) |
| `/register` | [RegistrationRolePage](src/modules/auth/RegistrationRolePage.tsx) → `/register/pupil` или `/register/specialist` · общая [RegistrationForm](src/modules/auth/registration-form/RegistrationForm.tsx) |
| `/profile` | [ProfilePage](src/modules/profile/ProfilePage.tsx) выбирает [форму по роли](src/modules/profile/) · [Ученик](#профиль-ученика) |
| `/my-grades` | [StudyPage](src/modules/study/StudyPage.tsx) · [Учёба](#учёба) |
| `/tests` | [TestCatalogPage](src/modules/tests/TestCatalogPage.tsx) · [Каталог](#каталог-тестов) · [Методики](#психологические-тесты) |
| `/my-results` и `/my-results/:testType` | [TestResultsPage](src/modules/tests/TestResultsPage.tsx) · [Просмотр работы](#как-сохраняется-работа) |
| `/predictions` | [PredictionsPage](src/modules/predictions/PredictionsPage.tsx) · [Карточки рекомендаций](src/modules/predictions/) |
| `/curator` | [CuratorDashboardPage](src/modules/curator/CuratorDashboardPage.tsx) |
| `/admin` → `/admin/pupils` | [Страницы администратора](src/modules/admin/) · [AdminMenu](src/modules/navigation/AdminMenu.tsx) |

## Главная страница

Порядок блоков задаёт `HomePage`. Стили — [HomePage.css](src/modules/home/HomePage.css) (`.pv-home`) и CSS [секций](src/modules/home/sections/), изображения — [assets/images/home](src/assets/images/home/). [SiteBrand](src/modules/layouts/SiteBrand.tsx) общий для шапки и подвала.

- [HeroSection](src/modules/home/sections/hero-section/HeroSection.tsx) — логотип Фонда содействия инновациям, [AchievementsSection](src/modules/home/sections/achievements-section/AchievementsSection.tsx) — проект и победы без названий школ, [DiagnosticsSection](src/modules/home/sections/diagnostics-section/DiagnosticsSection.tsx) — два формата и пояснение про VR.
- [TestsSection](src/modules/home/sections/tests-section/TestsSection.tsx) «Что ты узнаешь о себе?» использует [карточки и диалог каталога](#каталог-тестов). Сначала видны «Карта интересов», «Групповые роли», «Инженерное мышление». «Все 9 тестов» раскрывает остальные. [testPreviews.ts](src/config/home/testPreviews.ts) задаёт порядок, число тестов и диапазон времени на баннере.
- `startAction` ведёт гостя на вход, ученика с незаполненным профилем — в профиль. Для куратора и администратора открывается только описание. При наличии доступа загружаются результаты. Ошибка загрузки не мешает старту.
- Задание с шестерёнками и образец результата работают без API. В [ProfessionsSection](src/modules/home/sections/professions-section/ProfessionsSection.tsx) пять профессий стоят в ряд при ширине контейнера от 1760 px.
- После FAQ в [ResearchSection](src/modules/home/sections/research-section/ResearchSection.tsx) массив `groups` задаёт «Свидетельства о регистрации» и «Научные публикации». В каждом [списке документов](#список-документов) по три [PDF-шаблона](public/documents/research/). Для новых PDF обновить `groups` и убрать подсказку «Шаблон» в `researchPdf`.
- [HomeFooter](src/modules/home/sections/home-footer/HomeFooter.tsx) — четыре столбца с текстами `companyInfo` и соцсетями без ссылок. Над документами в трёх колонках размещены название организации, регистрационные и банковские реквизиты. Перед публикацией замените шаблоны в `companyDetails`. [Соглашение](public/documents/user-agreement.pdf) и [политика](public/documents/privacy-policy.pdf) открываются в новой вкладке. Оба PDF шаблонные. Регистрация ссылается на DOCX отдельно.

## Каталог тестов

- `?view=common` по умолчанию, `?view=vr` для VR. На всех ширинах используется [SegmentedControl](#переключатель-вариантов). Панель и инструкция — [TestCatalogPage.css](src/modules/tests/TestCatalogPage.css).
- [TestCard](src/modules/tests/catalog/test-card/TestCard.tsx) и [TestCard.css](src/modules/tests/catalog/test-card/TestCard.css) общие для обеих вкладок и главной. Сетка в два столбца, до 760 px в один. Непарная карточка занимает всю строку. Заголовок в одну строку (`h2`, на главной `h3`), справа WebP с градиентом. [TestMeta](src/modules/tests/catalog/test-card/TestMeta.tsx) выводит время и объём. [VrTestList](src/modules/tests/catalog/vr-test-list/VrTestList.tsx) ставит первой инструкцию 01, 02, 03 без фона.
- [loadCatalog.ts](src/services/tests/loadCatalog.ts) находит последние работы по `name`, для VR сопоставляет профессии, доступные идентификаторы и результаты. Обложка по названию профессии, иначе общий шаблон.
- Страница рассчитывает [прогресс](#шкала-прогресса) до фильтрации. Один сегмент на тест или [этап VR](#опросы-до-и-после-vr), инструкция не учитывается. [Switch](#переключатель-switch) «Скрыть пройденное» работает отдельно для каждой вкладки.
- [TestStartDialog](src/modules/tests/catalog/test-card/TestStartDialog.tsx) открывает [Modal](#диалоговые-окна) с описанием без пробного задания. При каждом открытии [ActionButton](#кнопки) отсчитывает 5 секунд. «Начать тест» пропускает `/intro`, прямые ссылки работают.
- Для «Темперамента» и «Интеллектуального потенциала» после нажатия в том же окне выбирают A или B из [testForms.ts](src/config/tests/testForms.ts). [createFormSelectionTest](src/modules/tests/engine/createFormSelectionTest.tsx) проверяет `state.testFormId`, при отсутствии подходящей формы предлагает выбор. Таймер прохождения стартует после загрузки заданий. Завершение учитывает последний ответ.

## Психологические тесты

В [testCatalog.ts](src/config/tests/testCatalog.ts) массив `testsList` задаёт название карточки и шапки (`label`), ключ результата (`name`), ссылки `path` и `pathResults`. Сохранять URL и ключи при переименованиях. [testConfigs.ts](src/config/tests/testConfigs.ts) и [TestRoutes](src/routes/TestRoutes.tsx) связывают базовый адрес с заданием, суффикс `/intro` с [TestIntroPage](src/modules/tests/TestIntroPage.tsx), `/results` с разбором.

| Методика и папка страниц | Базовый адрес | Ключ `name` |
|---|---|---|
| [Темперамент](src/modules/tests/psychological/temperament/) | `/tests/temperament` | `Temperament` |
| [Групповые роли](src/modules/tests/psychological/group-roles/) | `/tests/group-roles` | `Group-Roles` |
| [Инженерное мышление](src/modules/tests/psychological/engineering-thinking/) | `/tests/engineering-thinking` | `Engineering-Thinking` |
| [Профориентация](src/modules/tests/psychological/professional-orientation/) | `/tests/professional-orientation-klimov` | `Professional-Orientation-Klimov` |
| [Интеллектуальный потенциал](src/modules/tests/psychological/intellectual-potential/) | `/tests/iq-potential` | `Intellectual-Potential` |
| [Тип личности](src/modules/tests/psychological/personality-type/) | `/tests/prof-holland` | `Professional-Orientation-Holland` |
| [Карта интересов](src/modules/tests/psychological/interests-map/) | `/tests/interests-map` | `Interests-Map` |
| [Профессиональные предпочтения](src/modules/tests/psychological/professional-preferences/) | `/tests/professional-preferences` | `Professional-Preferences` |
| [Якоря карьеры](src/modules/tests/psychological/career-anchors/) | `/tests/career-anchors` | `Career-Anchors` |

### Общие элементы и стили

- [TestLayout](src/modules/tests/engine/TestLayout.tsx) выводит `Outlet`. Только во время прохождения [useActiveTest](src/hooks/useActiveTest.ts) переключает раскладку [MainLayout](src/modules/layouts/MainLayout.tsx), а [useTestNavigation](src/hooks/useTestNavigation.tsx) запрашивает подтверждение выхода через меню или логотип, если есть ответы.
- [TestRunner](src/modules/tests/engine/TestRunner.tsx) загружает задания, даёт повторить загрузку при ошибке, хранит ответы и передаёт их при завершении. [Таймер](src/hooks/useTestTimer.ts) запускается после загрузки. У «Инженерного мышления» 25 минут, у «Интеллектуального потенциала» 12. По истечении времени на страницу результатов передаются уже принятые ответы.
- [TestSession](src/modules/tests/engine/TestSession.tsx) отвечает за прогресс, [текстовые подсказки](src/config/tests/instructions.ts), клавиши с цифрами и навигацию. [useQuestionFit](src/hooks/useQuestionFit.ts) подбирает отступы и размер текста с учётом шапки и меню при смене задания, загрузке шрифта, рисунка и изменении окна. [Общие стили](src/modules/tests/engine/TestLayout.css) и [сетка для 8–10 вариантов](src/modules/tests/engine/QuestionGrid.css).
- В [modules/tests/questions](src/modules/tests/questions/) находятся `YesNoQuestion`, `SingleChoiceQuestion`, `ConstantSumSlider` и `MultipleChoiceQuestion`. После последнего ответа «Да» или «Нет» сразу открывается результат. В заданиях с одним вариантом последний выбор можно изменить до завершения. [Возврат к пропускам](src/utils/tests/choiceNavigation.ts) доступен в профориентации, типе личности, инженерном мышлении и интеллектуальном потенциале. [Рисунки](src/assets/images/tests/) открываются в [увеличенном виде](src/modules/tests/questions/single-choice-question/Diagram.tsx).
- «Групповые роли» сохраняют черновики семи групп по восемь утверждений в рамках попытки. Баллы меняются кнопками, стрелками и цифрами. Каждому утверждению можно дать от 0 до 10 независимо от остальных. Сумма должна равняться 10 для «Дальше» и «Завершить».

### Как сохраняется работа

[createStandardTest](src/modules/tests/engine/createStandardTest.tsx) передаёт ответы по ключу `stateKey` и время `completionTimeSeconds` в состояние маршрута результата. [createFormSelectionTest](src/modules/tests/engine/createFormSelectionTest.tsx) учитывает `testFormId` из диалога запуска, при прямом входе показывает выбор формы и передаёт её идентификатор вместе с ответами.

Все девять методик передают ответы в [PsychResultRoute](src/modules/tests/results/ResultRoute.tsx). [useTestResult](src/hooks/useTestResult.ts) отделяет запись от просмотра. После сохранения заменяет состояние маршрута на `isViewMode: true` и `psychTest`. При просмотре из каталога передавать эти же поля.

[TestResultsPage](src/modules/tests/TestResultsPage.tsx) объединяет `/my-results`, `/my-results/:testType` и результаты после прохождения. [Список](src/modules/tests/results/library.ts) показывает последние психологические работы и историю VR по профессиям. [Общая шапка и справка](src/modules/tests/results/Report.tsx), [шкалы](src/modules/tests/results/PsychReport.tsx), [сравнение и удаление VR](src/modules/tests/results/VrReport.tsx), [адаптивные стили](src/modules/tests/TestResultsPage.css). [Подробнее о результатах](docs/tests/results.md).

Расчёт групповых ролей — [scoring.ts](src/services/tests/group-roles/scoring.ts). [EngineeringThinkingResult](src/modules/tests/psychological/engineering-thinking/EngineeringThinkingResult.tsx) считает ответы внутри компонента. В разборе показываем долю верных ответов без сравнения со шкалами 18+.

### Опросы до и после VR

Ветка `/tests/vr/:professionId` включает [VrTestIntroPage](src/modules/tests/vr/VrTestIntroPage.tsx), [VrTestPage](src/modules/tests/vr/VrTestPage.tsx) и [VrTestResultPage](src/modules/tests/vr/VrTestResultPage.tsx). Каталог и прохождение используют [getVrStage.ts](src/services/tests/vr/getVrStage.ts). Пара `motivation` и `knowledge` по профессии даёт один этап, максимум два. После первого этапа доступен «Итог до VR». После второго появляется «Сравнить» и фильтр может скрыть профессию.

[createVrTest.ts](src/modules/tests/engine/createVrTest.ts) подключает шесть вопросов об отношении к профессии из `generic_questions.json` и шесть заданий на знания из `before.json` или `after.json`. Во второй части (`?step=1`) нужно отметить два из десяти вариантов. [createChainedTest](src/modules/tests/engine/createChainedTest.tsx) передаёт обе части с отдельным временем в `chainedResults.testFirstStep` и `chainedResults.testSecondStep`. Прямая ссылка на вторую часть без ответов первой возвращает к началу. При ошибке загрузки результатов доступен повтор. Без `chainedResults` открывается сохранённая работа. Формулы — [vr/scoring.ts](src/services/tests/vr/scoring.ts), оформление — [TestResultsPage.css](src/modules/tests/TestResultsPage.css).

## Профиль ученика

Только для `PUPIL` [ProfileProvider](src/store/providers/ProfileProvider.tsx) проверяет сохранённые данные по [правилам профиля](src/services/profile/pupilProfile.ts). До заполнения доступны главная, профиль и выход. Ограничение действует в [useMenuAccess](src/hooks/useMenuAccess.ts) и при прямом переходе через [ProtectedRoute](src/routes/ProtectedRoute.tsx).

- [PupilProfileForm](src/modules/profile/pupil-profile-form/PupilProfileForm.tsx) показывает напоминание `.notice`. В [pupilProfile.module.css](src/modules/profile/styles/pupilProfile.module.css) от 983 px сетка, ниже одна колонка. До 640 px школа над классом и буквой. [ProfileIdentity](src/modules/profile/profile-identity/ProfileIdentity.tsx) выбирает аватар по полу, [PersonalDetails](src/modules/profile/personal-details/PersonalDetails.tsx) содержит ФИО и дату рождения.
- [EducationDetails](src/modules/profile/education-details/EducationDetails.tsx) показывает «Школа», «Колледж» и «Вуз». Пока выбрать можно только школу. Если в профиле уже сохранён колледж, название и курс видны только для чтения. Черновики школы и колледжа хранятся отдельно, при сохранении используются данные выбранного типа.
- Для школы сохраняются `school`, `schoolId`, класс 5–11 и `classLabel`. `SchoolField` добавляет отсутствующую сохранённую школу и ставит «Не определено» первым, если есть. Для колледжа название передаётся в `school`, курсы 1–4 соответствуют `classNumber` 12–15, буква не нужна.
- [PasswordDialog](src/modules/profile/password-dialog/PasswordDialog.tsx) открывает [ChangePasswordForm](src/modules/profile/change-password-form/ChangePasswordForm.tsx) независимо от сохранения профиля.

## Учёба

- [subjects.ts](src/services/study/subjects.ts) группирует только ответ `GET /api/pupil-subjects`. `subjectKey` нужен для группы и иконки, исходное название сохраняется. `groupOrder` задаёт порядок групп, внутри действует порядок сервера. Неизвестные предметы идут в «Другие предметы», пустые группы скрыты.
- [SubjectsPanel](src/modules/study/subjects-panel/SubjectsPanel.tsx) управляет выбором. В [SubjectList](src/modules/study/subjects-panel/SubjectList.tsx) одна карточка на группу, галочка означает хотя бы один ответ. [SubjectForm](src/modules/study/subjects-panel/SubjectForm.tsx) объединяет оценки за 5–11 классы и планы без вкладок. Варианты — [subjectOptions.ts](src/config/study/subjectOptions.ts).
- `StudyPage` хранит черновики при смене предмета и ошибке. «Сохранить изменения» проверяет `pupilDTO.id` и отправляет все предметы через [pupilSubjectsApi.ts](src/api/pupilSubjectsApi.ts) (`POST /api/pupil-subjects/add-subjects-info`). `toPayload` восстанавливает порядок по `serverIndex`, исключает пустые оценки, оставляет «н/а» и заменяет пропуски в планах на `-`. Автосохранения нет.
- [SubjectsPanel.css](src/modules/study/subjects-panel/SubjectsPanel.css). От 983 px прокручивается вся страница, в том числе над формой. Справа `.pv-study-editor` закреплён под шапкой через `sticky`. Под карточкой слева «Следующий предмет» с переходом от последнего к первому, справа «Сохранить изменения».
- До 982 px кнопки идут столбцом. «Выбрать предмет» заменяет форму и действия списком с фокусом на текущем предмете. Escape отменяет выбор, после выбора фокус возвращается к началу формы. До 760 px оценки идут по четыре в ряд, до 390 px — по три. В обоих случаях планы идут в одну колонку.

## Цветовые темы

[ThemeToggle](src/modules/theme/ThemeToggle.tsx) временно слева внизу. По умолчанию тема светлая. Выбор хранится в `localStorage` под ключом `profivector.theme`, без хранилища действует до перезагрузки. Переключение через `html[data-theme]`. Обе палитры — [colors.css](src/styles/colors.css), ссылки — `--accent-text`, основные кнопки — `--action-bg`.

## Навигация и общие элементы

[CookieNotice](src/modules/layouts/CookieNotice.tsx) показывает уведомление о cookie слева внизу, кроме времени прохождения теста. Кнопка «Понятно» сохраняет в `localStorage` ключ `profivector.cookieNoticeDismissed`. Если хранилище недоступно, окно остаётся закрытым до перезагрузки. Ссылка ведёт на тот же PDF политики конфиденциальности, что и в подвале.

[MainLayout](src/modules/layouts/MainLayout.tsx) общий для всех страниц. В закреплённой шапке [AppHeader](src/modules/layouts/AppHeader.tsx) — «ПрофиВектор // Раздел» и [AccountEmail](src/modules/layouts/AccountEmail.tsx) без иконки либо «Войти». На главной `h1` в баннере, на внутренних страницах — в шапке. [PageHeader](src/modules/ui/page-header/PageHeader.tsx) добавляет `h2` через `title`. После входа внизу [DesktopMenu](src/modules/navigation/DesktopMenu.tsx), до 982 px — [MobileMenu](src/modules/navigation/MobileMenu.tsx), в админке своё меню.

| Где менять | Параметры в px |
|---|---|
| [MainLayout.css](src/modules/layouts/MainLayout.css) | `.app-width` и `--page-width` общие для шапки и страницы. `--content-top-gap` 30, до 982 — 24. При прокрутке учитывать `--header-height`, `--top-edge` и `--bottom-space` |
| [AppHeader.css](src/modules/layouts/AppHeader.css) | `.app-header::after` использует `--top-gradient` и `--top-fade-color`. До 982 высота `--top-edge` равна четверти `--edge` |
| [global.css](src/styles/global.css) | `--bento-radius` 26, до 760 — 22. `--bento-gap` 16–24, шире 1920 — 24–32, до 760 — 14. На десктопе при высоте до 830 — 16, при высоте до 610 везде 10 |
| Отступы карточек | `--bento-padding` 24–36, на сверхшироких до 48, до 760 — 20, до 390 — 16. Для плашек `--bento-compact` |

[modules/ui](src/modules/ui/) · [Диалоги](#диалоговые-окна) · [Варианты](#переключатель-вариантов) · [Switch](#переключатель-switch) · [Прогресс](#шкала-прогресса) · [Документы](#список-документов) · [Списки](#выпадающие-списки) · [Дата](#выбор-даты) · [Ввод](#поля-ввода) · [Кнопки](#кнопки) · [Иконки](#иконки)

Стили лежат рядом с компонентами. Обычный CSS действует глобально, CSS Modules изолируют классы. Размеры ниже указаны в px для `size` в порядке `sm / md / lg`. `hideLabel` скрывает подпись визуально, оставляя её экранному диктору.

В [архиве общих компонентов](src/modules/ui/legacy/) лежат `Carousel`, `Scroll`, `Select` и заготовки `FileInput`, `Slider`, `Timer`, `Tooltip`. Приложение их не подключает.

### Диалоговые окна

[Modal](src/modules/ui/modal/Modal.tsx) на Radix Dialog принимает `trigger` или `open` с `onOpenChange`, `title`, необязательные `icon`, `description`, `className` и `initialFocusRef`. `busy` блокирует закрытие крестиком, Escape и кликом по подложке. Внутренние кнопки блокировать отдельно. Для закрытия по ссылке — `ModalClose asChild`. В [Modal.css](src/modules/ui/modal/Modal.css) — `pv-modal-form`, `pv-modal-fields`, `pv-modal-actions` и `--dialog-overlay`.

[ConfirmDialog](src/modules/ui/confirm-dialog/ConfirmDialog.tsx) ставит фокус на кнопку отмены. В [SchoolsPage](src/modules/admin/SchoolsPage.tsx) список кураторов и редактор сменяются в одном окне. Отмена возвращает к списку, при создании из карточки школы закрывает окно. После сохранения список обновляется.

### Переключатель вариантов

[SegmentedControl](src/modules/ui/segmented-control/SegmentedControl.tsx) — радиогруппа с `label`, `options`, `value`, `onChange` и управлением стрелками. Вариант содержит уникальное непустое строковое `value` и `label`, для `iconOnly` нужен `icon`. Пустая строка означает отсутствие выбора. `disabled` действует на группу или вариант. Высота 36/42/48, `fullWidth` делит ширину поровну. Цвета — `accentColor`, `activeBackgroundColor`, `textColor`, `backgroundColor`.

### Переключатель Switch

[Switch](src/modules/ui/switch/Switch.tsx) принимает `label`, `checked` и `onChange` с новым логическим значением. `labelPosition` — `right` по умолчанию или `left`. Доступны `hideLabel`, `disabled`, `id`, `name`, `accentColor` и `className`. Дорожка 36×22 / 40×24 / 48×28. Переключение кликом по подписи или переключателю и пробелом.

### Шкала прогресса

[ProgressBar](src/modules/ui/progress-bar/ProgressBar.tsx) ограничивает `value` диапазоном от 0 до `max` (по умолчанию 100). При неположительном или неконечном максимуме скрыт. `variant` — `continuous` по умолчанию или `segmented`. По умолчанию один сегмент на шаг. `segments` задаёт число сегментов. При 35 из 100 и 10 сегментах заполнено 3½. Высота 6/8/12, `accentColor`, `className`. Родитель задаёт весь текст, `aria-label` или `aria-labelledby` и при необходимости `aria-valuetext`.

### Список документов

[DocumentDropdown](src/modules/ui/document-dropdown/DocumentDropdown.tsx) принимает `documents` из элементов `DocumentItem` с `title`, уникальным `href`, `format` и необязательными `type` (MIME), `hint`. `label` по умолчанию «Документы», `context` уточняет заголовок для экранного диктора, `className` оформляет корень. Каждый `details` независим. Показаны количество и общий формат, при разных форматах только количество. Пустой список скрыт, ссылки открываются в новой вкладке.

### Выпадающие списки

[DropdownField](src/modules/ui/dropdown-field/DropdownField.tsx) принимает `options` с `label`, `value`, при необходимости `disabled` и `icon`. `onChange` передаёт исходный тип значения (строка или число). `searchable` ищет по подписям, закрытие без выбора сохраняет значение. Тексты — `placeholder`, `searchPlaceholder`, `emptyText`, `noResultsText`. В [DropdownField.module.css](src/modules/ui/dropdown-field/DropdownField.module.css) справа от подписи приоритет у ошибки, затем `hint`, затем «Загрузка…».

### Выбор даты

[DatePicker](src/modules/ui/date-picker/DatePicker.tsx) и [dateValue.ts](src/utils/data/format/dateValue.ts) проверяют ДД.ММ.ГГГГ через `Temporal.PlainDate`. `value`, `onChange` и включительные границы `min`, `max` используют ГГГГ-ММ-ДД. Очистка передаёт пустую строку. Неполная или неверная дата блокирует отправку. Для рождения максимум вчера, для выгрузки допустим один день.

Alt+↓ открывает [календарь](src/modules/ui/date-picker/Calendar.tsx), стрелки меняют день, Page Up/Down — месяц, с Shift — год. Enter выбирает, Escape закрывает.

### Поля ввода

[InputField](src/modules/ui/input-field/InputField.tsx) — `label` и поле с `type` либо `as="select"` / `as="textarea"`. Варианты `filled`, `outline`, `underline`, ширина `width`. Для дополнений есть `startIcon`, `endIcon`, `prefix`, `suffix`, `endAction`. Для паролей включён `passwordToggle`. `onClear` и `showCount` требуют управляемого `value`. `className` и `ref` относятся к полю, `wrapperClassName` к обёртке. [Стили](src/modules/ui/input-field/InputField.module.css) общие с закрытым списком.

### Кнопки

[ActionButton](src/modules/ui/action-button/ActionButton.tsx) используется вне меню. По умолчанию `type="button"`, для формы `submit`, для маршрута `to`, для ссылки `href`. `variant` — `filled`, `outline`, `text`. `tone` — `primary`, `soft`, `surface`. Цвета — `color`, `textColor`, `hoverColor`. Высота от 44/52/60, `fullWidth` растягивает кнопку. `iconPosition` — `left` или `right`. Для `iconOnly` нужны `icon` и `aria-label`. `timerSeconds` снимает блокировку без автозапуска. `disabled` и `isLoading` действуют независимо, `loadingText` меняет подпись.

### Иконки

[Icon](src/modules/ui/icon/Icon.tsx) использует набор «Контур» из [icons.ts](src/modules/ui/icon/icons.ts). Сетка 32×32, размер 24×24, цвет текста, без заливки и анимации. Толщина 2, `strokeWidth` приоритетнее `--icon-stroke-width`. Для самостоятельного изображения задать `aria-label`.

## Доступ и рабочие разделы

[AuthProvider](src/store/providers/AuthProvider.tsx) хранит сессию. В [hooks](src/hooks/) находятся [useAuth](src/hooks/useAuth.ts) и [useProfile](src/hooks/useProfile.ts). Они читают данные сессии и профиля из [контекстов React](src/store/contexts/). [GuestRoute](src/routes/GuestRoute.tsx) обслуживает вход и регистрацию, `ProtectedRoute` проверяет сессию, [RoleGuard](src/routes/RoleGuard.tsx) — роли из [role.types.ts](src/types/role.types.ts) и [roleAccess.ts](src/routes/roleAccess.ts). Сервер проверяет права независимо от меню.

| Роль | Доступ |
|---|---|
| `PUPIL` | Профиль, тесты, VR, результаты, «Учёба» и подбор профессий |
| `SPECIALIST` | Тесты, VR, результаты и [профиль](src/modules/profile/specialist-profile-form/SpecialistProfileForm.tsx) с профессией, опытом и удовлетворённостью работой |
| `CURATOR` | Ученики своей школы, фильтры, подтверждаемый сброс пароля, выгрузка JSON/XLSX за период. Школу определяет сервер |
| `ADMIN` | Ученики, специалисты, школы, кураторы, компании, [справочники](src/config/admin/directoryRoutes.ts), симуляции, файлы и экспорт [за период](src/modules/admin/ResultsExportPage.tsx) или [по аккаунту](src/modules/admin/ResultsByAccountPage.tsx) |

[PupilCard](src/modules/pupils/pupil-card/PupilCard.tsx) общий для куратора и администратора. `/admin/test-types` открывает [TestSettingsPage](src/modules/admin/TestSettingsPage.tsx), пункт меню скрыт. Компании — справочник мест работы. Отдельных кабинетов HR и приглашений нет.

## Данные и серверные запросы

[Axios](src/api/api.ts) использует `VITE_API_URL`. [Типы](src/types/) описывают данные API и тестов. Часть страниц обращается к Axios напрямую. Для отмены списочных запросов — `AbortSignal`.

| Область | Источники |
|---|---|
| Сессия | [authApi.ts](src/api/authApi.ts) и [legacyAuthApi.ts](src/api/legacyAuthApi.ts). Второй используют `RoleGuard`, `PupilCard`, `PupilImportForm` и `ChangePasswordForm` |
| Образование | [pupilApi.ts](src/api/pupilApi.ts) · [educationApi.ts](src/api/educationApi.ts) · [Предметы](#учёба) |
| Тесты | [psychologicalTestApi.ts](src/api/psychologicalTestApi.ts) (`testApi`) · [vrTestApi.ts](src/api/vrTestApi.ts) (`vrTestApi`) |
| Подбор профессий | [predictionApi.ts](src/api/predictionApi.ts) запрашивает сохранённые рекомендации и их обновление |
| Специалисты и компании | [specialistApi.ts](src/api/specialistApi.ts) · [companyApi.ts](src/api/companyApi.ts) |
| Симуляции и файлы | [simulationApi.ts](src/api/simulationApi.ts) · [storedFileApi.ts](src/api/storedFileApi.ts) |
| Экспорт | [Выгрузка и подготовка данных](src/utils/data/export/) · [выгрузка в один файл](src/utils/data/export/exportWorkbook.ts) |
| Форматирование | [Даты, время, размер файла и единицы измерения](src/utils/data/format/) |
| Ошибки | [error.ts](src/api/error.ts) · [apiError.ts](src/utils/auth/apiError.ts) |

На странице `/admin/results/account` администратор находит профиль по логину. В XLSX профиль, оценки, психологические тесты и VR-тесты попадают на четыре листа. В JSON им соответствуют четыре раздела.

## Что сохранено отдельно

[Макет результатов](results-preview/index.html) открывается из меню каталога и по ссылке «Подробный разбор». В [report.js](results-preview/report.js) примеры всех девяти тестов. До 982 px тест выбирают из списка над результатом. В каталоге при скрытии пройденных тестов доступна ссылка на результаты. По умолчанию открыт «Темперамент» (`#temperament`) с тремя шкалами и кругом Айзенка. Положение точки задают экстраверсия и нейротизм. Для «Инженерного мышления» (`#engineering-thinking`) время прохождения указано только в шапке. В разборе показаны баллы без сравнения со шкалами 18+. «Интеллектуальный потенциал» (`#intellectual-potential`) показывает последний балл, историю и среднее по всем четырём демонстрационным попыткам. В «Профориентации» (`#professional-orientation`) пять направлений, в «Типе личности» (`#personality-type`) шесть типов Холланда, в «Профессиональных предпочтениях» (`#professional-preferences`) шесть шкал до 12 баллов, в «Якорях карьеры» (`#career-anchors`) девять средних по шкале от 1 до 10. В «Групповых ролях» (`#group-roles`) и «Карте интересов» (`#interests-map`) видны три строки, можно раскрыть все 8 ролей или 25 направлений. [Стили страницы](results-preview/style.css) дополняют стили каталога. Параметр `?empty` показывает страницу до первого теста. Макет не читает и не сохраняет попытки.

Во вкладке [VR-тесты](results-preview/index.html#vr-rescuer) — [примеры по пяти профессиям](results-preview/vr.js). Ссылки `#vr-rescuer`, `#vr-master`, `#vr-driver`, `#vr-explosives` открывают сравнение до и после VR. По ссылке `#vr-engineer` доступен только первый этап и переход к опросу после VR. В каталоге и результатах пройдено 9 из 10 этапов. Знания — из 12, интерес — отдельный показатель. Время в шапке суммирует пройденные опросы. Под таблицей можно раскрыть шесть ответов по каждому этапу.

Из [макета каталога](tests-preview/index.html) можно пройти все девять психологических тестов и обе части VR-опросов. [Стили прохождения](tests-preview/test-session.css) дополняют [стили каталога](tests-preview/style.css). [Общий сценарий](tests-preview/test-session.js) управляет таймером, прогрессом, подсветкой выбранного ответа, клавиатурой и выходом. Ответы остаются в памяти страницы без расчёта и отправки на сервер.

При ширине от 983 px карточка «Как отвечать» видна справа на каждом шаге, включая задания с рисунками и сеткой ответов. Она содержит только текст. На меньших экранах при нехватке места кнопка открывает те же абзацы из `.hint-copy` в окне `#guide`. При появлении боковой карточки окно закрывается. На экране завершения подсказки нет.

- [Темперамент](tests-preview/temperament.html) — [стили](tests-preview/temperament.css) и [выбор формы](tests-preview/temperament.js). По умолчанию открывается A, параметр `?form=B` выбирает B. Последний ответ завершает тест. [Тексты](tests-preview/temperament-questions.js) взяты из [questions.ts](src/assets/data/tests/temperament/questions.ts).
- [Профориентация](tests-preview/professional-orientation.html) — [стили](tests-preview/professional-orientation.css) и [20 пар занятий](tests-preview/professional-orientation.js) из [questions.json](src/assets/data/tests/professional-orientation/questions.json). При `allowSkip: true` можно пропустить вопрос, вернуться по счётчику пропусков и продолжить с прежнего места. На последнем вопросе есть кнопка «Завершить».
- Остальные методики с одним ответом открываются в [single-choice.html](tests-preview/single-choice.html). [Настройки](tests-preview/single-choice.js) выбирают тест по параметру `test`, задают доступность пропусков, время и подсказки. [Стили](tests-preview/single-choice.css) учитывают высоту области между шапкой и меню. На последнем задании ученик нажимает «Завершить» или «К части 2» для VR. При истечении времени переход происходит автоматически.

В [choice-data.js](tests-preview/choice-data.js) хранится локальная копия текстов, вариантов и номеров рисунков без ключей ответов. Для демонстрации нужны также обе папки рисунков в [src/assets/images/tests](src/assets/images/tests/). Пути в таблице для публичных файлов указаны относительно `/public/`. Данные получены 28 декабря с разрешения владельца только на чтение публичных JSON заданий без авторизации.

| Параметр `test` | Содержимое | Источник |
|---|---|---|
| `engineering-thinking` | 70 заданий с рисунками, 3 варианта, 25 минут | [questions.json](src/assets/data/tests/engineering-thinking/questions.json) |
| `intellectual-potential` | По 29 заданий, 6 вариантов, 12 минут. Параметр `form` равен `iqTestFormA` или `iqTestFormB` | `iq_potential/data/iqTestFormA.json`, `iq_potential/data/iqTestFormB.json` |
| `personality-type` | 42 пары профессий | `prof_holland/data/profHollandFormA.json` |
| `professional-preferences` | 24 фразы с 3 продолжениями | `professional_preferences/data/professionalPreferences.json` |
| `interests-map` | 175 вопросов с 5 вариантами ответа, как в [каталоге React](src/config/tests/testCatalog.ts) | `interests_map/data/interestsMap.json` |
| `career-anchors` | 41 утверждение, шкала 1–10 | `career_anchors/data/careerAnchors.json` |
| `vr` | 6 вопросов об отношении к профессии. Параметры `profession` и `stage` выбирают профессию и момент опроса до или после VR | `professions_questionnaire/data/generic_questions.json` |

[Групповые роли](tests-preview/group-roles.html) воспроизводят задание [ConstantSumSlider](src/modules/tests/questions/constant-sum-slider/ConstantSumSlider.tsx). Семь групп по восемь утверждений сохранены в [group-roles-questions.js](tests-preview/group-roles-questions.js) в порядке [исходного списка](src/assets/data/tests/group-roles/questions.ts). В [макете](tests-preview/group-roles.js) баллы меняются кнопками «−» и «+», стрелками и цифрами. Home обнуляет вариант, End добавляет весь остаток. Каждому варианту можно дать от 0 до 10 баллов независимо от общей суммы. Если сумма больше 10, счётчик показывает, сколько баллов убрать. Кнопки «Дальше» и «Завершить» доступны только при сумме ровно 10. Общий сценарий хранит и частично заполненные группы до перезапуска или выхода.

Для «Групповых ролей» и проверки знаний в VR общие [сетка](tests-preview/question-grid.css) и [подбор размера](tests-preview/question-grid.js). После смены задания, загрузки шрифтов и изменения окна `fitGrid` сверяет высоту содержимого с местом между шапкой и меню. В первую очередь уменьшаются отступы. [Стили групп](tests-preview/group-roles.css) задают вид счётчиков и кнопок «−» и «+».

[Вторая часть VR-опроса](tests-preview/multiple-choice.html) повторяет [MultipleChoiceQuestion](src/modules/tests/questions/multiple-choice-question/MultipleChoiceQuestion.tsx). [Настройки](tests-preview/vr-context.js) передают между частями профессию, этап и тему. В каждой части по шесть вопросов и отдельный таймер. [Выбор ответов](tests-preview/multiple-choice.js) и [стили](tests-preview/multiple-choice.css) показывают все десять вариантов. После двух отметок доступны «Дальше» или «Завершить». Можно снять отметку, выбрать другой ответ и вернуться к предыдущему заданию внутри части. Цифра 0 выбирает десятый вариант.

[Задания](tests-preview/vr-questions.js) взяты из публичных `/public/vr_tests/{id}/before.json` и `after.json` без ключей правильности. С разрешения владельца прочитаны публичные задания и справочник `/api/specialists/public/professions` без авторизации. В макете оставлены короткие названия профессий из каталога. Параметр `stage` принимает `before` или `after`. По умолчанию открывается «Горный инженер» до VR.

| Параметр `profession` | Карточка | ID набора |
|---|---|---|
| `engineer` | Горный инженер | 11 |
| `master` | Горный мастер | 10 |
| `driver` | Водитель карьерного самосвала | 7 |
| `explosives` | Специалист буровзрывных работ (горный мастер БВР) | 8 |
| `rescuer` | Горноспасатель | 12 |

HTML-макеты — [главная](home-preview/index.html), [профиль](profile-preview/index.html), [учёба](study-preview/index.html), [тесты](tests-preview/index.html), [результаты](results-preview/index.html). Прежние реализации — [страницы входа и регистрации](src/modules/auth/legacy/) и [архив тестов](docs/tests/results.md#архивные-компоненты). Использование сверять по импортам. В [modules/documents](src/modules/documents/) пустые страницы соглашения и политики без маршрутов.

## Справка по локальной разработке

Команды в [package.json](package.json) — `npm run dev`, `npm run build`, `npm test -- --runInBand`. Запускать только по прямой просьбе владельца. Ограничения и статус проверок — в [контексте](PROJECT_CONTEXT.md).
