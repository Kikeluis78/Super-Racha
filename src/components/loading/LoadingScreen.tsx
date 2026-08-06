import React, { useEffect, useState } from 'react';
import { Container } from '../ui/Container';
import { APP_NAME } from '../../config/app';

interface LoadingScreenProps {
    onComplete?: () => void;
    duration?: number;
}

export function LoadingScreen({
    onComplete,
    duration = 2000
}: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                const next = prev + Math.random() * 30;
                if (next >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        onComplete?.();
                    }, 300);
                    return 100;
                }
                return next;
            });
        }, 200);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <Container>
            <div className="loading">
                <h1 className="loading-title title-neon" data-text={APP_NAME}>{APP_NAME}</h1>
                <div className="loading-bar">
                    <div 
                        className="loading-bar-fill" 
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="loading-text">Cargando...</p>
            </div>
        </Container>
    );
}
