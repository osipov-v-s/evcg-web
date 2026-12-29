import { FormEvent, useCallback, useEffect, useRef, useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import { Icon } from "../../../shared/ui/Icon/Icon"
import { useAuth } from "../../../app/providers/AuthProvider"
import { educationApi } from "../../pupils/api/educationApi"
import { getApiErrorMessage } from "../../../shared/api/error"
import {
    Curator,
    CuratorCreateRequest,
    CuratorUpdateRequest,
    School
} from "../../pupils/types/education.types"
import { PageHeader } from "../../../shared/ui/PageHeader/PageHeader"
import { StatusMessage } from "../../../shared/ui/StatusMessage/StatusMessage"
import { Modal } from "../../../shared/ui/Modal/Modal"
import { ActionButton } from "../../../shared/ui/ActionButton/ActionButton"
import { InputField } from "../../../shared/ui/InputField/InputField"
import "./SchoolsPage.css"
import "../styles/modal.css"

const emptySchool: School = {name: "", address: "", email: "", phone: ""}
const emptyCurator: CuratorCreateRequest = {
    account: {email: "", password: ""},
    name: "",
    surname: "",
    patronymic: ""
}

export const SchoolsPage = () => {
    const {getToken} = useAuth()
    const [schools, setSchools] = useState<School[]>([])
    const [curators, setCurators] = useState<Curator[] | null>()
    const curatorRequest = useRef(0)
    const [selectedSchool, setSelectedSchool] = useState<School>()
    const [schoolDraft, setSchoolDraft] = useState<School>()
    const [curatorDraft, setCuratorDraft] = useState<CuratorCreateRequest | Curator>()
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    const loadSchools = useCallback(async () => {
        try {
            setSchools(await educationApi.getSchools(getToken()))
        } catch (error) {
            toast.error(getApiErrorMessage(error, "Не удалось загрузить школы"))
        } finally {
            setIsLoading(false)
        }
    }, [getToken])

    useEffect(() => { loadSchools() }, [loadSchools])

    const openSchool = async (school: School) => {
        const request = ++curatorRequest.current
        setSelectedSchool(school)
        setCurators(undefined)
        try {
            const list = await educationApi.getSchoolCurators(getToken(), school.id!)
            if (request === curatorRequest.current) setCurators(list)
        } catch (error) {
            if (request !== curatorRequest.current) return
            setCurators(null)
            toast.error(getApiErrorMessage(error, "Не удалось загрузить кураторов"))
        }
    }

    const saveSchool = async (event: FormEvent) => {
        event.preventDefault()
        if (!schoolDraft || isSaving) return
        try {
            setIsSaving(true)
            if (schoolDraft.id) await educationApi.updateSchool(getToken(), schoolDraft.id, schoolDraft)
            else await educationApi.createSchool(getToken(), schoolDraft)
            setSchoolDraft(undefined)
            await loadSchools()
            toast.success(schoolDraft.id ? "Школа обновлена" : "Школа создана")
        } catch (error) {
            toast.error(getApiErrorMessage(error, "Не удалось сохранить школу"))
        } finally {
            setIsSaving(false)
        }
    }

    const saveCurator = async (event: FormEvent) => {
        event.preventDefault()
        if (!selectedSchool?.id || !curatorDraft || isSaving) return
        try {
            setIsSaving(true)
            if ("id" in curatorDraft) {
                const request: CuratorUpdateRequest = {
                    email: curatorDraft.email,
                    name: curatorDraft.name,
                    surname: curatorDraft.surname,
                    patronymic: curatorDraft.patronymic,
                    schoolId: selectedSchool.id
                }
                await educationApi.updateCurator(getToken(), curatorDraft.id, request)
            } else {
                await educationApi.createCurator(getToken(), selectedSchool.id, curatorDraft)
            }
            setCuratorDraft(undefined)
            await openSchool(selectedSchool)
            toast.success("Данные куратора сохранены")
        } catch (error) {
            toast.error(getApiErrorMessage(error, "Не удалось сохранить куратора"))
        } finally {
            setIsSaving(false)
        }
    }

    const closeCurators = () => {
        // Из редактора возвращаемся к списку. Создание открыто прямо из карточки школы.
        if (!curatorDraft || !("id" in curatorDraft)) {
            curatorRequest.current++
            setSelectedSchool(undefined)
        }
        setCuratorDraft(undefined)
    }

    if (isLoading) return <StatusMessage variant="loading" message="Загружаем школы…" />

    return <div className="admin-list-wrapper school-management">
        <PageHeader
            description="Образовательные организации, ученики которых участвуют в профориентационной диагностике."
            actions={<button className="primary-action" type="button" onClick={() => setSchoolDraft({...emptySchool})}>
                <Icon name="plus" /> Добавить школу
            </button>} />

        {schools.length === 0
            ? <StatusMessage variant="empty" title="Школ пока нет" message="Создайте первую образовательную организацию." />
            : <div className="school-grid">{schools.map(school => 
            <article className="base-card school-card" key={school.id}>
                <div className="school-card__title"><h2>{school.name}</h2><button type="button" onClick={() => setSchoolDraft({...school})} aria-label={`Редактировать ${school.name}`}><Icon name="edit" /></button></div>
                <p>{school.address || "Адрес не указан"}</p>
                <p>{[school.email, school.phone].filter(Boolean).join(" · ") || "Контакты не указаны"}</p>
                <div className="flex flex-row gap-1">
                    <button className="secondary-action" type="button" onClick={() => openSchool(school)}>
                        <Icon name="team" /> Кураторы
                    </button>
                    <button className="secondary-action" type="button" onClick={() => {setCuratorDraft({...emptyCurator, account: {...emptyCurator.account}}); setSelectedSchool(school)}}>
                        Добавить Куратора
                    </button>
                </div>
            </article>)}</div>}

        {schoolDraft && (
            <Modal open icon="school" title={schoolDraft.id ? "Редактировать школу" : "Новая школа"}
                busy={isSaving} onOpenChange={next => { if (!next) setSchoolDraft(undefined) }}>
                <form className="pv-modal-form" onSubmit={saveSchool}>
                    <fieldset className="pv-modal-fields" disabled={isSaving}>
                        <InputField label="Название" required value={schoolDraft.name}
                            onChange={e => setSchoolDraft({...schoolDraft, name: e.target.value})} />
                        <InputField label="Адрес" value={schoolDraft.address || ""}
                            onChange={e => setSchoolDraft({...schoolDraft, address: e.target.value})} />
                        <InputField label="Email" type="email" value={schoolDraft.email || ""}
                            onChange={e => setSchoolDraft({...schoolDraft, email: e.target.value})} />
                        <InputField label="Телефон" type="tel" value={schoolDraft.phone || ""}
                            onChange={e => setSchoolDraft({...schoolDraft, phone: e.target.value})} />
                    </fieldset>
                    <ActionButton type="submit" fullWidth isLoading={isSaving} loadingText="Сохраняем…">
                        Сохранить
                    </ActionButton>
                </form>
            </Modal>
        )}

        {selectedSchool && (
            <Modal open
                icon={!curatorDraft ? "team" : "id" in curatorDraft ? "edit-user" : "add-user"}
                title={!curatorDraft ? "Кураторы " + selectedSchool.name
                    : "id" in curatorDraft ? "Редактировать куратора" : "Новый куратор"}
                busy={isSaving}
                onOpenChange={next => { if (!next) closeCurators() }}
            >
                {curatorDraft ? (
                    <form className="pv-modal-form" onSubmit={saveCurator}>
                        <fieldset className="pv-modal-fields" disabled={isSaving}>
                            <InputField label="Фамилия" required value={curatorDraft.surname} autoFocus={"id" in curatorDraft}
                                onChange={e => setCuratorDraft({...curatorDraft, surname: e.target.value})} />
                            <InputField label="Имя" required value={curatorDraft.name}
                                onChange={e => setCuratorDraft({...curatorDraft, name: e.target.value})} />
                            <InputField label="Отчество" value={curatorDraft.patronymic || ""}
                                onChange={e => setCuratorDraft({...curatorDraft, patronymic: e.target.value})} />
                            {"id" in curatorDraft ? (
                                <InputField label="Email" required type="email" value={curatorDraft.email}
                                    onChange={e => setCuratorDraft({...curatorDraft, email: e.target.value})} />
                            ) : (
                                <>
                                    <InputField label="Email" required type="email" value={curatorDraft.account.email}
                                        onChange={e => setCuratorDraft({
                                            ...curatorDraft, account: {...curatorDraft.account, email: e.target.value},
                                        })} />
                                    <InputField label="Временный пароль" required minLength={8} type="password"
                                        autoComplete="new-password" value={curatorDraft.account.password}
                                        onChange={e => setCuratorDraft({
                                            ...curatorDraft, account: {...curatorDraft.account, password: e.target.value},
                                        })} />
                                </>
                            )}
                        </fieldset>
                        <ActionButton type="submit" fullWidth isLoading={isSaving} loadingText="Сохраняем…">
                            Сохранить
                        </ActionButton>
                    </form>
                ) : curators === undefined ? (
                    <p role="status">Загружаем кураторов…</p>
                ) : curators === null ? (
                    <p className="pv-modal-description">Не удалось загрузить список кураторов.</p>
                ) : curators.length === 0 ? (
                    <p className="pv-modal-description">У школы пока нет кураторов</p>
                ) : (
                    <ul className="school-curators">
                        {curators.map(curator => (
                            <li key={curator.id}>
                                <div>
                                    <strong>{curator.surname} {curator.name} {curator.patronymic}</strong>
                                    <p>{curator.email}</p>
                                </div>
                                <ActionButton iconOnly icon="edit" size="sm" tone="soft"
                                    aria-label={"Редактировать данные куратора " + curator.surname + " " + curator.name}
                                    onClick={() => setCuratorDraft({...curator})} />
                            </li>
                        ))}
                    </ul>
                )}
            </Modal>
        )}
        <Toaster />
    </div>
}
