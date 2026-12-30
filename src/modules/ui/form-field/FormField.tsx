import { ComponentProps, FC } from "react"
import { TextInput } from "../text-input/TextInput"

type FieldInputProps = ComponentProps<typeof TextInput>

export const FieldError: FC<{ message?: string }> = ({ message }) =>
    message ? <p className="field-error" role="alert">{message}</p> : null

type FormFieldProps = FieldInputProps & {
    error?: string
    hint?: string
}

export const FormField: FC<FormFieldProps> = ({ error, hint, ...inputProps }) => (
    <div className="form-field">
        <TextInput {...(inputProps as FieldInputProps)} />
        {error
            ? <FieldError message={error} />
            : hint && <p className="field-hint">{hint}</p>}
    </div>
)
