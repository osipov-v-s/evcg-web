# Каталог и запуск

[К оглавлению](README.md) · [Дальше к экрану задания](session.md)

Карточку теста можно открыть на главной или в каталоге. В обоих местах используется одно окно запуска. Есть и третий путь — прямая ссылка на отдельную страницу инструкции.

## Как найти страницу

| Адрес | Что открывается |
|---|---|
| `/tests` или `/tests?view=common` | Психологические тесты |
| `/tests?view=vr` | Опросы по доступным профессиям |
| `/tests/temperament/intro` | Полное описание по прямой ссылке |
| `/tests/temperament` | Выбор формы или первый вопрос, если форма уже выбрана |
| `/tests/temperament/results` | Страница расчёта или просмотра |
| `/tests/vr/:professionId` | Опрос по идентификатору профессии. Есть свои `/intro` и `/results` |
| `/my-results` и `/my-results/:testType` | [Список психологических результатов](../../src/modules/tests/TestResultsPage.tsx). Сейчас оба адреса выводят один список |

В [App.tsx](../../src/App.tsx) доступ к этим страницам ограничен [ролями](../../src/routes/roleAccess.ts) ученика и специалиста. Для ученика действует также проверка заполненности профиля. [TestRoutes](../../src/routes/TestRoutes.tsx) создаёт три маршрута каждой психологической методики. Ветка VR объявлена в `App.tsx` отдельно.

## Почему есть два списка тестов

[testsList](../../src/config/tests/testCatalog.ts) описывает, что увидит пользователь на карточке. [TEST_CONFIGS](../../src/config/tests/testConfigs.ts) сообщает роутеру, какой компонент открыть. У похожих названий полей разные задачи.

| Поле | Пример для «Темперамента» | Для чего нужно |
|---|---|---|
| `testsList[].id` | `test-temperament` | Устойчивый идентификатор карточки, в том числе на главной |
| `testsList[].label` | Темперамент | Видимое название в карточке и [шапке](../../src/routes/routeTitles.ts) |
| `testsList[].name` | `Temperament` | Ключ поиска последнего результата в ответе сервера |
| `testsList[].path` | `/tests/temperament/intro` | Адрес инструкции. Диалог убирает конечный `/intro` при запуске |
| `testsList[].pathResults` | `/tests/temperament/results` | Куда открывать сохранённый результат |
| `TEST_CONFIGS[].path` | `temperament` | Часть адреса после `/tests/` |
| `TEST_CONFIGS[].testComponent` и `resultsComponent` | `TemperamentTest` и `TemperamentResult` | Экраны прохождения и результата |

Например, при переименовании карточки измените `label`. Если изменить ещё и `name` без согласования с сервером, каталог перестанет находить прежние результаты.

## Из чего собран каталог

[**TestCatalogPage**](../../src/modules/tests/TestCatalogPage.tsx) читает параметр `view` из адреса. [SegmentedControl](../../src/modules/ui/segmented-control/SegmentedControl.tsx) меняет вкладку, [Switch](../../src/modules/ui/switch/Switch.tsx) скрывает завершённые работы. У каждой вкладки своё положение переключателя, пока страница открыта.

[**loadCatalog**](../../src/services/tests/loadCatalog.ts) готовит данные для карточек. На психологической вкладке он подставляет к каждой записи `item` последний `result` по ключу `name`. На вкладке VR он сверяет профессии с доступными идентификаторами, выбирает обложку и вычисляет число завершённых этапов для каждой профессии.

[**ProgressBar**](../../src/modules/ui/progress-bar/ProgressBar.tsx) показывает общий прогресс до фильтрации. У обычного теста одна единица, у профессии две. Если завершены три теста из девяти, после включения фильтра останется шесть карточек, а счётчик по-прежнему покажет «3 из 9».

[**VrTestList**](../../src/modules/tests/catalog/vr-test-list/VrTestList.tsx) добавляет перед карточками инструкцию из трёх шагов. Она не участвует в подсчёте. Доступные кнопки описаны в [разделе о VR](vr.md).

Если не загрузился прогресс психологических тестов, страница всё равно покажет карточки из локального списка. Для VR нужен список доступных профессий, поэтому при ошибке появится [StatusMessage](../../src/modules/ui/status-message/StatusMessage.tsx) с повторной загрузкой.

## Карточка и кнопки

- [TestCard](../../src/modules/tests/catalog/test-card/TestCard.tsx) принимает `item`, необязательный `result`, уровень заголовка `heading` и замену кнопки запуска `startAction`. В каталоге используется `h2`, на главной — `h3`. Внутренний `TestActions` выбирает кнопки по результату и этапу VR.
- [TestMeta](../../src/modules/tests/catalog/test-card/TestMeta.tsx) показывает примерное время `time` в минутах и количество `questionscount`. Поле `unit` позволяет написать «7 групп» или «70 заданий». В остальных случаях форма слова «вопрос» выбирается автоматически.
- [TestStartDialog](../../src/modules/tests/catalog/test-card/TestStartDialog.tsx) открывает [Modal](../../src/modules/ui/modal/Modal.tsx) с описанием. Через пять секунд [ActionButton](../../src/modules/ui/action-button/ActionButton.tsx) разрешает старт. Это время не входит в попытку. Если `isAvailable` отсутствует или равно `false`, кнопка открытия недоступна.
- [TestsSection](../../src/modules/home/sections/tests-section/TestsSection.tsx) на главной берёт порядок карточек из [testPreviews.ts](../../src/config/home/testPreviews.ts). [useTestAccess](../../src/hooks/useTestAccess.ts) проверяет доступ. Через `startAction` компонент `AccessAction` может предложить вход или заполнение профиля, а также показать ожидание или ограничение по роли.

За оформление отвечают [TestCatalogPage.css](../../src/modules/tests/TestCatalogPage.css) и [TestCard.css](../../src/modules/tests/catalog/test-card/TestCard.css). Изменение карточки будет видно и на главной.

## Два пути к выбору формы

В каталоге «Начать тест» открывает выбор формы в том же окне. При переходе в тест идентификатор попадает в `state.testFormId`. Если у теста одна версия, открывается сразу задание.

По прямой ссылке с `/intro` [TestIntroPage](../../src/modules/tests/TestIntroPage.tsx) загружает `fullDescription` из файла по `descriptionPath` и передаёт состояние дальше. Для VR это делает отдельная [VrTestIntroPage](../../src/modules/tests/vr/VrTestIntroPage.tsx). Стили страницы описания лежат в [TestIntroPage.css](../../src/modules/tests/TestIntroPage.css).

Если у методики несколько форм и подходящего `testFormId` нет, [createFormSelectionTest](../../src/modules/tests/engine/createFormSelectionTest.tsx) показывает [TestFormSelector](../../src/modules/tests/questions/test-form-selector/TestFormSelector.tsx). Внутренний `FormItem` рисует один вариант и вызывает `onSelect`. Идентификаторы задаёт [testForms.ts](../../src/config/tests/testForms.ts).

| Тест | Форма A | Форма B |
|---|---|---|
| Темперамент | `A` | `B` |
| Интеллектуальный потенциал | `iqTestFormA` | `iqTestFormB` |

После выбора формы начинается загрузка заданий. Только затем запускается [таймер попытки](session.md).
