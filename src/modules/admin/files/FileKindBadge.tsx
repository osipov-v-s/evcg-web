import { Icon } from "../../ui/icon/Icon"
import { FileKind } from "../../../types/file.types";
import { FILE_KIND_META } from "../../../config/admin/fileKindMeta";
import "../FilesPage.css"
interface FileKindBadgeProps {
    kind?: FileKind
    size?: "sm" | "md"
}
export const FileKindBadge = ({kind, size = "sm"}: FileKindBadgeProps) => {
    if (!kind) return null
    const {label, description, icon} = FILE_KIND_META[kind]

    return (
        <span
            className={`file-kind-badge file-kind-badge--${size}`}
            data-kind={kind}
            title={description}>
                <Icon name={icon} aria-hidden="true" />
                {label}
        </span>
    )
}