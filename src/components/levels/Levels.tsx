import React from 'react';
import { GameHeader } from '../layout/GameHeader';
import { GameFooter } from '../layout/GameFooter';
import { LevelCard } from './LevelCard';
import { LEVELS } from '../../config/rewards';

interface LevelsProps {
    userId?: string;
}

export function Levels({ userId = '0x7A3F••••91C2' }: LevelsProps) {
    const handleNavigation = (section: 'home' | 'levels') => {
        // Placeholder para navegación futura
        console.log('Navigate to:', section);
    };

    return (
        <div className="levels-layout">
            <GameHeader userId={userId} />
            <div className="levels-content-wrapper">
                <div className="levels">
                    <h2 className="title-neon" data-text="Elige tu nivel">Empieza Tu Racha</h2>
                    <div className="levels-grid">
                        {LEVELS.map(level => (
                            <LevelCard 
                                key={level.level} 
                                level={level}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <GameFooter onNavigate={handleNavigation} />
        </div>
    );
}
