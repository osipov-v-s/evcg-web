import "../../css/form.css";
import { PageHeader } from "../../../ui/common/PageHeader";
import toast, { Toaster } from "react-hot-toast";
import api from "../../../../services/api/api";
import { FormEvent, useEffect, useState } from "react";
import { exportData } from "../../../../utils/convertData/export/exportData";
import { transformVrTests } from "../../../../utils/convertData/transform/transformVrTests";
import { ExportSheet, exportWorkbook } from "../../../../utils/convertData/export/exportWorkbook";
import { transformProfile } from "../../../../utils/convertData/transform/transformProfile";
import { transformSubjects } from "../../../../utils/convertData/transform/transformSubject";
import { transformPsychTests } from "../../../../utils/convertData/transform/transformPsychTests";
interface Profile {
  accountId: number;
  pupilId?: number;
  login: string;
  name?: string;
  surname?: string;
  patronymic?: string;
  birthday?: string;
  school?: string;
  classNumber?: number;
  classLabel?: string;
  gender?: string;
  createdAt: string;
}
type ExportFormat = "xlsx" | "json";
/**
 * TODO
 * 1. finish useState update format
 * 2. get all required data for making api requests for results
 * 3. get API results (check and validate)
 *
 */

export const ResultByAccount = () => {
  const [settings, setSettings] = useState<{ login: string; format: ExportFormat }>({
    login: "",
    format: "xlsx",
  });
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => {
    if (!settings) {
      return;
    }
    /*if profile already found and login doesnt change no need for request*/
    if (profile && profile?.login === settings.login) {
      return;
    }
    if (!settings.login) {
      return;
    }

    const timerId = setTimeout(async () => {
      try {
        const profileRes = await api.get<Profile>(
          `/api/account/profile/${settings.login}`,
        );
        if (!profileRes.data) {
          toast.error("Ошибка при поиске профиля, проверьте написание логина");
          return;
        }
        setProfile(profileRes.data);
        toast.success(`Пользователь с логином ${profileRes.data.login} найден`);
      } catch (err) {
        toast.error(`Ошибка при поиска профиля : ${settings.login}`);
        setProfile(null);
      }
    }, 1500);

    return () => {
      clearTimeout(timerId);
    };
  }, [settings]);

  const collectResultsByAccount = async (event: FormEvent) => {
    event.preventDefault();
    if (!profile || !profile.login) {
      toast.error("Возникла ошибка при загрузке");
      return;
    }
    try {
        const [psychTests, subjects, vrTests] = await Promise.all([
            api.get(`/api/psych-tests/${profile.accountId}`).then(r => r.data),
            api.get(`/api/pupil-subjects/${profile.accountId}`).then(r => r.data),
            api.get(`/api/vr-tests/${profile.accountId}`).then(r => r.data)
        ])

        const filename = `${profile.login.length <= 10 ? profile.login : profile.login.slice(0, 10)}_${profile.accountId}`;
        const sheets: ExportSheet[] = [
            {
                name: "Профиль",
                rows: transformProfile(profile)
            },
            {
                name: "Оценки",
                rows: transformSubjects(Array.isArray(subjects) ? subjects : [])
            },
            {
                name: "Психологические тесты",
                rows: transformPsychTests(Array.isArray(psychTests) ? psychTests : [])
            },
            {
                name: "VR тесты",
                rows: transformVrTests(Array.isArray(vrTests) ? vrTests : [])
            },
        ]
      exportWorkbook(sheets, settings.format, filename)
      toast.success("Файл сформирован")
    } catch (err) {
      toast.error(`Ошибка при выгрузке ${err}`);
    }
  };
  return (
    <>
      <PageHeader
        title="Выгрузка по аккаунту"
        description="Экспорт Профиля, оценок, Психологических тестов, VR тестов в одном документе"
      />
      <form
        className="entity-form export-form"
        onSubmit={collectResultsByAccount}
      >
        <input
          type="text"
          placeholder="Логин"
          onChange={(e) =>
            setSettings((prev) => ({ ...prev, login: e.target.value }))
          }
        />
        <label>
          Формат
          <select
            value={settings.format}
            onChange={(e) =>
              setSettings((prev) => ({ ...prev, format: e.target.value as ExportFormat}))
            }
          >
            <option value="xlsx">XLSX (Exceel)</option>
            <option value="json">JSON (Прог. Обработк)</option>
          </select>
        </label>
        <button
          className="primary-action"
          disabled={!profile ? true : false}
          type="submit"
        >
          Выгрузить
        </button>
      </form>
      <Toaster />
    </>
  );
};
