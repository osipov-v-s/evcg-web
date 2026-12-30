import { useState, type ReactElement } from "react"
import { useNavigate } from "react-router-dom"
import { ActionButton } from "../../../../shared/ui/ActionButton/ActionButton"
import { Modal } from "../../../../shared/ui/Modal/Modal"
import type { TestItem } from "../../config/testCatalog"
import { TestMeta } from "./TestMeta"

interface TestStartDialogProps {
    item: TestItem
    startAction?: ReactElement
}

export function TestStartDialog({ item, startAction }: TestStartDialogProps) {
    const navigate = useNavigate()
    const [choosingForm, setChoosingForm] = useState(false)
    const label = item.stage === undefined ? "К тесту" : item.stage === 0 ? "До VR" : "После VR"
    // На главной вместо запуска может быть предложен вход или переход в профиль.
    const showForms = choosingForm && !startAction
    // Описание уже показано в окне. Из него идём сразу к заданию, сохраняя /intro для прямых ссылок.
    const testPath = item.path.replace(/\/intro$/, "")

    const start = () => {
        if (item.forms?.length) setChoosingForm(true)
        else navigate(testPath)
    }

    return (
        <Modal
            title={showForms ? "Выбери форму теста" : item.label}
            icon={item.icon}
            onOpenChange={open => { if (!open) setChoosingForm(false) }}
            trigger={
                <ActionButton
                    size="sm"
                    tone="soft"
                    icon="arrow-right"
                    iconPosition="right"
                    className="pv-catalog-open"
                    aria-label={`${label} «${item.label}»`}
                    disabled={!item.isAvailable}
                >
                    {label}
                </ActionButton>
            }
        >
            {showForms ? (
                <>
                    <p>{item.label}</p>
                    <div className="pv-catalog-forms">
                        {item.forms?.map((form, index) => (
                            <ActionButton
                                key={form.id}
                                autoFocus={index === 0}
                                fullWidth
                                tone="soft"
                                icon="arrow-right"
                                iconPosition="right"
                                onClick={() => navigate(testPath, { state: { testFormId: form.id } })}
                            >
                                {form.label}
                            </ActionButton>
                        ))}
                    </div>
                </>
            ) : (
                <>
                    <div className="pv-catalog-byline">{item.author ?? label}</div>
                    <TestMeta item={item} />
                    <div className="pv-catalog-description">
                        <p>{item.description}</p>
                        <p>{item.instruction}</p>
                    </div>
                    {startAction ?? (
                        <ActionButton
                            className="pv-catalog-start"
                            fullWidth
                            timerSeconds={5}
                            icon="arrow-right"
                            iconPosition="right"
                            onClick={start}
                        >
                            Начать тест
                        </ActionButton>
                    )}
                </>
            )}
        </Modal>
    )
}
