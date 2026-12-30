import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { specialistsAPI } from "../../../../shared/api/specialistApi"
import { profession } from "../../../../shared/types/specialist.types"
import "./LegacyVrTestsPage.css"
import { LegacyVrTestCard } from "./LegacyVrTestCard"
import { Icon } from "../../../../shared/ui/Icon/Icon"
import { useNavigate } from "react-router-dom"
import { vrTestApi } from "../../api/vrTestApi"
import { useAuth } from "../../../../app/providers/AuthProvider"
import { ProfessionWithStatus, VRTestStatus } from "../../types/vrTest.types"
import { StatusMessage } from "../../../../shared/ui/StatusMessage/StatusMessage"

export type Status = "not started" | "first stage" | "second stage"

// Прежний отдельный список профессий. Теперь вкладкой VR управляет pages/TestCatalogPage.tsx.
export const LegacyVrTestsPage = () => {
    const [professions, setProfessions] = useState<ProfessionWithStatus[]>([]);
    const [professionsOriginal, setProfessionsOriginal] = useState<ProfessionWithStatus[]>([]);
    const [search, setSearch] = useState<string>()

    const [isLoading, setIsLoading] = useState<boolean>(true)
    const {getToken} = useAuth()

    const navigate = useNavigate()
    useEffect(() => {
        const loadData = async () => {
            try {
                setIsLoading(true);
                
                // Load professions and tests in parallel
                const [professionsTemp, testsTemp] = await Promise.all([
                    specialistsAPI.getProfessions(),
                    vrTestApi.getMyTests(getToken())
                ]);

                // Map professions with status
                const professionsWithStatus = professionsTemp.map((prof: profession) => {
                    // Count tests for this profession
                    const tests = testsTemp.filter(test => test.professionId === prof.id);
                    const testsCount = tests.length;
                    
                    let status: VRTestStatus = 'not_started';
                    if (testsCount === 0) {
                        status = 'not_started';
                    } else if (testsCount === 1) {
                        status = 'first_stage';
                    } else if (testsCount >= 2) {
                        status = 'completed';
                    }

                    return {
                        id: prof.id,
                        name: prof.name,
                        status: status,
                        testsCount: testsCount,
                        remainingAttempts: Math.max(0, 2 - testsCount),
                        canTakeTest: testsCount < 2
                    };
                });
                setProfessionsOriginal(professionsWithStatus);
                setProfessions(professionsWithStatus);
                
            } catch (err) {
                console.error('Error loading data:', err);
                toast.error('Ошибка при загрузке данных');
            } finally {
                setIsLoading(false);
            }
        };

        loadData();
    }, []);
    useEffect(() => {
        if (!professionsOriginal) return
        if (!search) {
            setProfessions(professionsOriginal)
            return
        }
        setProfessions(professionsOriginal?.filter(prof => prof.name.toLocaleLowerCase().includes(search?.toLocaleLowerCase())))
    }, [search, professionsOriginal])

    const handleStartTest = (profession: ProfessionWithStatus) => {
        if (!profession.canTakeTest) {
            toast.error('Вы уже прошли максимальное количество тестов для этой профессии. Сбросьте результаты, чтобы пройти заново.');
            return;
        }
        
        const professionName = profession.name.toLowerCase().replace(/\s+/g, '-');
        navigate(`/vr-tests/${professionName}/${profession.id}/intro`);
    };
    const handleResetTests = async (profession: ProfessionWithStatus) => {
        try {
            await vrTestApi.resetTests( getToken(), profession.id);
            toast.success(`Тесты для "${profession.name}" сброшены`);
            
            // Update local state
            const updatedProfessions = professions.map(p => {
                if (p.id === profession.id) {
                    return {
                        ...p,
                        status: 'not_started' as VRTestStatus,
                        testsCount: 0,
                        remainingAttempts: 2,
                        canTakeTest: true
                    };
                }
                return p;
            });
            setProfessions(updatedProfessions);
            setProfessionsOriginal(updatedProfessions);
            
        } catch (err) {
            console.error('Error resetting tests:', err);
            toast.error('Ошибка при сбросе тестов');
        }
    };

    if (isLoading) return <StatusMessage variant="loading" message="Загружаем VR-тесты…" />
    return (
        <div className="vr-page">
            <div className="search-container">
                <Icon name="search" />
                <input
                    type="text"
                    placeholder="Поиск профессий..."
                    onChange={e => setSearch(e.target.value)}
                    value={search}
                />
            </div>
            
            <div className="tests-wrapper">
                {professions.map(prof => (
                    <LegacyVrTestCard
                        key={prof.id}
                        item={prof}
                        onStart={handleStartTest}
                        onReset={handleResetTests}
                    />
                ))}
            </div>
            {professions.length === 0 && <StatusMessage variant="empty" title="Ничего не найдено" message="Измените поисковый запрос." />}
        </div>
    );
}
