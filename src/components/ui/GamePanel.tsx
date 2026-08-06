import React from 'react';

interface GamePanelProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export function GamePanel({
    children,
    className = '',
    onClick
}: GamePanelProps) {
    return (
        <div
            className={`game-panel ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
        >
            {children}
        </div>
    );
}
