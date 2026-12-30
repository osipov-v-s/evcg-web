import "./css/formSelection.css"

import { ArrowRight } from "lucide-react"

export interface TestFormConfig<T> {
    id: string
    label: string
    data: T[]
}

interface Props<T> {
    forms: TestFormConfig<T>[]
    onSelect: (formId: string, data: T[]) => void
}

export const TestFormSelection = <T,>({ forms, onSelect }: Props<T>) => {
    return (
        <div className="test-form-selection">
            {forms.map((form) => (
                <button type="button" className="test-form-selection-item" key={form.id} onClick={() => onSelect(form.id, form.data)}>
                    <strong>{form.label}</strong>
                    <span className="test-form-selection-decal"><ArrowRight /></span>
                </button>
            ))}
        </div>
    )
}