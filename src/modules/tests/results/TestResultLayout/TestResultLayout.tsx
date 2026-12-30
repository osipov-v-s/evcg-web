import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/ui/Button/Button";
import { Icon } from "../../../../shared/ui/Icon/Icon"

interface TestResultLayoutProps {
    children: ReactNode
    title?: string
}

// Кнопка «Назад» ведёт прямо в каталог. Переход на предыдущий адрес мог бы снова открыть задание.
export const TestResultLayout = ({children, title} : TestResultLayoutProps) => {
    const navigate = useNavigate()
    return(
        <div className="result-wrapper">
            {title && <h3>{title}</h3>}
            {children}
            <div>
                <Button label="Назад" icon={<Icon name="arrow-left" />} onClick={() => navigate("/tests")}/>
            </div>
        </div>
    )
}
