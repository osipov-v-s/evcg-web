import { useLayoutEffect, useState } from "react"

export function useMobileMenu(media: string) {
    const [mobile, setMobile] = useState(() => window.matchMedia(media).matches)
    useLayoutEffect(() => {
        const query = window.matchMedia(media)
        const update = () => setMobile(query.matches)
        update()
        query.addEventListener("change", update)
        return () => query.removeEventListener("change", update)
    }, [media])
    return mobile
}
