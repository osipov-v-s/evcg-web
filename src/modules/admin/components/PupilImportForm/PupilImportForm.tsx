import { ChangeEvent, useEffect, useRef, useState } from "react";
import { useExcelMapper } from "../../hooks/useExcelMapper";
import { PupilDataKeys, PupilDTO} from '../../../pupils/types/pupil.types'
import {type AccountApiRegisterDTO} from '../../../pupils/types/pupilAccount.types'
import { authApi } from "../../../auth/api/legacyAuthApi";
import style from "./PupilImportForm.module.css"
import classNames from "classnames"
import toast from 'react-hot-toast'
import { useAuth } from "../../../../app/providers/AuthProvider";
export const PupilImportForm = () => {
    const {getToken} = useAuth()
    const {rawData, headers, setHeaders, processExcelFile, resetData} = useExcelMapper()
    const [pupilKeys, setPupilKeys] = useState(PupilDataKeys)
    const [headerMappings, setHeaderMappings] = useState<Record<string, string>>({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const fileRef = useRef<HTMLInputElement>(null)
    useEffect(() => {
        if (!headers) return

        const initialMappings: Record<string, string> = {};
        headers.forEach(header => {
            // Try to auto-match or leave empty
            initialMappings[header] = '';
        });
        setHeaderMappings(initialMappings);
        
  }, [headers])

  const pickupFileHander = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    processExcelFile(file as File)
  }

  const handlePupilKeys = (headerName: string, selectedKey: string) => {
    setHeaderMappings(prev => ({...prev, [headerName]: selectedKey}))
  }

  //change fields in rawData to what user picked
  const applyMappings = () => {
    const mappedData = rawData?.map(row => {
      const pupil: any = {}
      const account: any = {}
      Object.entries(headerMappings).forEach(([header, mappedKey]) => {
        if (mappedKey === "email" || mappedKey == "password"){
          account[mappedKey] = row[header]
        }
        else if (mappedKey && row[header] !== undefined)
          pupil[mappedKey] = row[header]
      })
      return {"pupilDTO": pupil, "accountRegisterRequestDTO": account} as AccountApiRegisterDTO
    })
    sendPupils(mappedData)
  }

  const sendPupils = async (data: AccountApiRegisterDTO[]) => {
    if (rawData.length === 0) {
      toast.error("Выберите файл", { position: "top-right", style: { backgroundColor: "#FF7F7F" } })
      return
    }
    try {
      setIsSubmitting(true)
      await authApi.autoRegisterAll(data, getToken())
      toast.success("Данные успешно загружены", { position: "top-right" })
      resetData()
      if (fileRef.current) {
        fileRef.current.value = ""
      }
    } catch(err) {
      toast.error("Ошибка, не удалось загрузить данные", { position: "top-right", style: { backgroundColor: "#FF7F7F" } })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={style["form-wrapper"]}>
      <p>Форма автоматической регистрации учеников</p>
      <div className={style["data-loading-form"]}>

        {headers && 
          <div className={style['mapping-fields']}>
            {headers.map(name => (
              <div className={ classNames(style['field'])}>
                <p>{name}</p>
                <select className={style["default"]} onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                    handlePupilKeys(name, e.target.value)
                  }}>
                    <option value={""}>Выберите поле</option>
                  {pupilKeys.map(key => (
                    <option value={key}>{key}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>}
          <div className = {style["options"]}>
              <input ref={fileRef} className={classNames(style["default"], style["primary"])} type="file" onChange={pickupFileHander} />
              <button disabled={isSubmitting} className={classNames(style["default"], style["success"])} onClick={applyMappings}>
                {isSubmitting ? "Загружаем…" : "Отправить"}
              </button>
          </div>
          
      </div>
    </div>
  )
}
