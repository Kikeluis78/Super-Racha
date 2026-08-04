import React from 'react';
import { Container } from '../ui/Container';
import { LevelCard } from './LevelCard';
import { LEVELS } from '../../config/rewards';

export function Levels() {
    return (
        <Container>
            <div className="levels">
                <h2 data-text="Elige tu nivel">Elige tu nivel</h2>
                <div className="levels-grid">
                    {LEVELS.map(level => (
                        <LevelCard 
                            key={level.level} 
                            level={level}
                        />
                    ))}
                </div>
            </div>
        </Container>
    );
}
