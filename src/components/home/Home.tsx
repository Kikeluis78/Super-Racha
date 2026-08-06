import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { GamePanel } from '../ui/GamePanel';
import { APP_NAME, APP_TAGLINE } from '../../config/app';

interface HomeProps {
    onStart: () => void;
}

export function Home({ onStart }: HomeProps) {
    return (
        <Container>
            <div className="home">
                <GamePanel className="home-panel">
                    <h1 className="title title-neon" data-text={APP_NAME}>{APP_NAME}</h1>
                    <p className="subtitle">{APP_TAGLINE}</p>
                    <div className="home-input-container">
                        <input 
                            type="text" 
                            className="home-input" 
                            placeholder="Conectar wallet..."
                            disabled
                        />
                    </div>
                    <Button onClick={onStart}>
                        Entrar
                    </Button>
                </GamePanel>
            </div>
        </Container>
    );
}
