import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { APP_NAME, APP_TAGLINE } from '../../config/app';

interface HomeProps {
    onStart: () => void;
}

export function Home({ onStart }: HomeProps) {
    return (
        <Container>
            <div className="home">
                <h1 className="title" data-text={APP_NAME}>{APP_NAME}</h1>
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
                    Empezar
                </Button>
            </div>
        </Container>
    );
}
