import { FC } from "react"
import { Toaster } from "react-hot-toast"

// Подключается один раз в main.tsx для всех маршрутов.
export const AppToaster: FC = () => (
    <Toaster
        position="top-center"
        gutter={8}
        toastOptions={{
            duration: 4000,
            style: {
                background: "var(--primary-color)",
                color: "var(--text-primary-color)",
                border: "1px solid var(--border-color)",
            },
            error: { duration: 6000 },
        }}
    />
)
