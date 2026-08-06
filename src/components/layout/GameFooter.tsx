import React from 'react';

interface GameFooterProps {
    onNavigate?: (section: 'home' | 'levels') => void;
}

/**
 * GameFooter - Componente de pie de página para navegación y acciones del juego
 * Diseñado para la interfaz 2D de videojuego de Super Racha
 * 
 * Props:
 * - onNavigate: Callback para manejar navegación (opcional)
 * 
 * Proporciona opciones visuales de navegación preparadas para expansión futura
 * Sin lógica real de navegación o autenticación por ahora
 */
export function GameFooter({ onNavigate }: GameFooterProps) {
    return (
        <footer className="game-footer">
            <div className="game-footer-content">
                <nav className="game-footer-nav">
                    <button
                        className="game-footer-nav-item"
                        onClick={() => onNavigate?.('home')}
                        title="Ir a Inicio"
                    >
                        <span className="game-footer-nav-icon">🏠</span>
                        <span className="game-footer-nav-label">Inicio</span>
                    </button>
                    <button
                        className="game-footer-nav-item"
                        onClick={() => onNavigate?.('levels')}
                        title="Ir a Niveles"
                    >
                        <span className="game-footer-nav-icon">🎮</span>
                        <span className="game-footer-nav-label">Niveles</span>
                    </button>
                </nav>
            </div>
        </footer>
    );
}
