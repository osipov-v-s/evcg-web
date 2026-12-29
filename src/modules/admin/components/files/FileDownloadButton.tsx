import { useState } from "react";
import { useAuth } from "../../../../app/providers/AuthProvider";
import { StoredFile } from "../../types/file.types";
import toast from "react-hot-toast";
import { storedFileApi } from "../../api/storedFileApi";
import { Button } from "../../../../shared/ui/Button/Button";
import { Icon } from "../../../../shared/ui/Icon/Icon"

interface FileDownloadButtonProps {
    file: StoredFile
    label?: string
    variant?: "primary" | "secondary" | "tertiary" | "ghost",
    disabled?: boolean
}
export const FileDownloadButton = ({
    file,
    label = "Скачать",
    variant = "secondary",
    disabled = false
}: FileDownloadButtonProps) => {
    const { getToken } = useAuth()
    const [isDownloading, setIsDownloading] = useState(false)
    const handleDownload = async () => {
        if (isDownloading) return
        try {
            setIsDownloading(true)
            await storedFileApi.downloadFile(file, getToken())
        } catch (err) {
            console.error(err)
            toast.error("Не удалось скачать файл", { position: "top-right" })
        } finally {
            setIsDownloading(false)
        }
    }
    return (
        <Button
            label={isDownloading ? "Скачиваем…" : label}
            icon={<Icon name="download" />}
            variant={variant}
            onClick={handleDownload}
            disabled={disabled || isDownloading}
        />
    )
}
