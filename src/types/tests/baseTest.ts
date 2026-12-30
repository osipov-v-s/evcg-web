import type { ComponentType } from "react"

export type ChoiceLayout = "orientation" | "pair" | "triple" | "rating" | "range" | "mechanics" | "logic"
export type QuestionLayout = ChoiceLayout | "binary" | "roles" | "knowledge"

export interface QuestionSettings {
    layout?: ChoiceLayout
    edition?: string
    profession?: string
    description?: string
    hideSkipButton?: boolean
    checkRequired?: number
}

// T описывает один шаг. В «Групповых ролях» это сразу восемь утверждений.
export interface BaseTestComponentProps<T> extends QuestionSettings {
    tasks: T[]
    setTasks: (tasks: T[]) => void
    // Можно передать обновлённый список, если последний ответ и завершение происходят в одном обработчике.
    navigateToResults: (answers?: T[]) => void
    timerString?: string
    countdown: boolean
}

export interface TestConfig<T> extends QuestionSettings {
    Component: ComponentType<BaseTestComponentProps<T>>
    // Управляет видимостью счётчика. Фактическое время отслеживается отдельно.
    hasTimer?: boolean
    initialSeconds?: number
    autoStartTimer?: boolean
    autoNavigationOnTimeout?: boolean
}

export interface TestSource<T> extends TestConfig<T> {
    fetchData: () => Promise<T[]>
}
