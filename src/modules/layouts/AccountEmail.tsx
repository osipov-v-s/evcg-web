import { useAuth } from "../../hooks/useAuth"

export function AccountEmail() {
    const { getEmail } = useAuth()
    const email = getEmail()

    return email ? <span className="account-email" dir="ltr" title={email}>{email}</span> : null
}
