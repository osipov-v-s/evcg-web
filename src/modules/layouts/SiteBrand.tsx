import { useContext } from "react"
import { ConfirmLeaveContext } from "../../store/contexts/ActiveTestContext"
import { Link, useLocation, useNavigate } from "react-router-dom"

export function SiteBrand() {
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const confirmLeave = useContext(ConfirmLeaveContext)
    const name = <>Профи<span>Вектор</span></>
    return pathname === "/"
        ? <a className="pv-brand" href="#top">{name}</a>
        : <Link className="pv-brand" to="/" onClick={event => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            confirmLeave(() => navigate("/"))
        }}>{name}</Link>
}
