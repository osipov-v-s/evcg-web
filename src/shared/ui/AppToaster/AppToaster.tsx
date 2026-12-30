import { FC } from "react"
import { Toaster } from "react-hot-toast"

// Единственный Toaster монтируется в main.tsx. В react-hot-toast 2.6.0 при удалении
// второго Toaster с тем же id библиотека может отписать первый от уведомлений.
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
