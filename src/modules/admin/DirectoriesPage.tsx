import { Link, useNavigate } from "react-router-dom"
import {crudRoutes} from "../../config/admin/directoryRoutes.ts"
import "./styles/forms.css"
export const DirectoriesPage = () => {
    const navigate = useNavigate()
    return (<>
        <div className="content-wrapper">
            <div className="data-table">
                {crudRoutes.map(route => (
                    <div className="row" key={route.path} onClick={() => navigate(`/admin/${route.path}`)}>
                        <p className="param-cell">{route.name}</p>
                    </div>
                ))}
            </div>
        </div>
    </>)
}
