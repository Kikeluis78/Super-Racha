import React from 'react';
import { LevelConfig } from '../../config/rewards';

interface LevelCardProps {
    level: LevelConfig;
    isLocked?: boolean;
}

export function LevelCard({ level, isLocked = false }: LevelCardProps) {
    const reward = level.sushisMin === level.sushisMax
        ? level.sushisMin.toLocaleString()
        : `${level.sushisMin} - ${level.sushisMax}`;

    return (
        <div className={`level-card ${isLocked ? 'level-card-locked' : ''}`}>
            <div className="level-number">Nivel {level.level}</div>
            <div className="level-days">{level.days} días</div>
            <div className="level-reward">{reward} Sushis</div>
        </div>
    );
}
