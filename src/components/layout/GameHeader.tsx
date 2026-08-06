import React from 'react';

interface GameHeaderProps {
    userId: string;
}

/**
 * GameHeader - Componente de encabezado para mostrar la identidad del jugador
 * Diseñado para la interfaz 2D de videojuego de Super Racha
 * 
 * Props:
 * - userId: Identificador único del usuario (string)
 * 
 * El userId se muestra abreviado si es demasiado largo (formato 0x...XXXX)
 */
export function GameHeader({ userId }: GameHeaderProps) {
    /**
     * Abrevia el userId mostrando primeros 4 caracteres y últimos 4
     * Ejemplo: 0x7A3F81A2B9C1D5E6F2A3B4C5D6E7F891 → 0x7A3F••••91C2
     */
    const abbreviateUserId = (id: string): string => {
        if (id.length <= 10) {
            return id;
        }
        const start = id.substring(0, 4);
        const end = id.substring(id.length - 4);
        return `${start}••••${end}`;
    };

    const displayId = abbreviateUserId(userId);

    return (
        <header className="game-header">
            <div className="game-header-content">
                <div className="game-header-label">Usuario</div>
                <div className="game-header-id">{displayId}</div>
            </div>
        </header>
    );
}
