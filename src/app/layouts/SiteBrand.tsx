import { Link, useLocation } from "react-router-dom"

export function SiteBrand() {
    const { pathname } = useLocation()
    const name = <>Профи<span>Вектор</span></>
    return pathname === "/"
        ? <a className="pv-brand" href="#top">{name}</a>
        : <Link className="pv-brand" to="/">{name}</Link>
}
