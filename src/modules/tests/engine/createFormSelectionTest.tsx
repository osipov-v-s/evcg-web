import { useLocation, useNavigate } from "react-router-dom"
import { useCallback, useState } from "react"
import { TestFormSelector, type TestFormConfig } from "../questions/test-form-selector/TestFormSelector"
import type { TestConfig } from "../../../types/tests/baseTest"
import { TestRunner } from "./TestRunner"

interface FormSelectionTestConfig<T> extends TestConfig<T> {
    forms: TestFormConfig<T>[]
    fetchFormData?: (formId: string) => Promise<T[]>
    resultPath: string
    stateKey: string
    stateKeyForm: string
}

export function createFormSelectionTest<T>({
    forms, fetchFormData, resultPath, stateKey, stateKeyForm, ...config
}: FormSelectionTestConfig<T>) {
    return function FormSelectionTest() {
        const navigate = useNavigate()
        const { state } = useLocation()
        // Из каталога приходит id формы. При прямом входе или неизвестном id ниже появится выбор.
        const [form, setForm] = useState(() => forms.find(item => item.id === state?.testFormId))
        // TestRunner следит за ссылкой на загрузчик. Сохраняем её, пока не изменилась форма.
        const fetchData = useCallback(async () => {
            if (!form) return []
            return fetchFormData ? fetchFormData(form.id) : form.data
        }, [form])

        if (!form) return <TestFormSelector forms={forms} onSelect={id => setForm(forms.find(item => item.id === id))} />

        return (
            <TestRunner key={form.id} source={{ ...config, edition: form.label, fetchData }}
                onFinish={(answers, completionTimeSeconds) => navigate(resultPath, {
                    state: { [stateKey]: answers, [stateKeyForm]: form.id, completionTimeSeconds },
                })} />
        )
    }
}
