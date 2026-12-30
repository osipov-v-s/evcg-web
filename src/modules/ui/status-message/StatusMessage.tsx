import { Icon } from "../icon/Icon"
import React from 'react';
import './StatusMessage.css';
import { ActionButton } from "../action-button/ActionButton"

export type Status = "loading" | "error" | 'empty' | 'success'

interface StatusMessageProps {
    title?: string;
    message?: string;
    actionText?: string;
    onAction?: () => void;
    variant?: Status;
}

export const StatusMessage: React.FC<StatusMessageProps> = ({
    title = "Нет результатов",
    message = "По вашему запросу ничего не найдено. Попробуйте изменить параметры поиска.",
    actionText,
    onAction,
    variant = "empty"
}) => {
    return (
        <div className={`no-results-container no-results-${variant}`}>
            <div className="no-results-icon-wrapper">
                {variant === "loading" ? (
                    <div className="no-results-spinner" />
                ) : (
                    <Icon name={variant === "error" ? "alert" : "search"} className="no-results-icon" />
                )}
            </div>
            <h3 className="no-results-title">{title}</h3>
            <p className="no-results-message">{message}</p>
            {actionText && onAction && (
                <ActionButton size="sm" onClick={onAction}>
                    {actionText}
                </ActionButton>
            )}

        </div>
    );
};
