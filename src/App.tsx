import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/loading/LoadingScreen';
import { Home } from './components/home/Home';
import { Levels } from './components/levels/Levels';

type Screen = 'loading' | 'home' | 'levels';

export default function App() {
    const [screen, setScreen] = useState<Screen>('loading');
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [displayedScreen, setDisplayedScreen] = useState<Screen>('loading');

    useEffect(() => {
        if (screen !== displayedScreen) {
            setIsTransitioning(true);
            const timer = setTimeout(() => {
                setDisplayedScreen(screen);
                setIsTransitioning(false);
            }, 150);
            return () => clearTimeout(timer);
        }
    }, [screen, displayedScreen]);

    const handleLoadingComplete = () => {
        setScreen('home');
    };

    const handleStart = () => {
        // Simular conexión de wallet y pasar directamente a Levels
        console.log('Wallet conectada (simulado)');
        setScreen('levels');
    };

    const renderScreen = () => {
        switch (displayedScreen) {
            case 'loading':
                return <LoadingScreen onComplete={handleLoadingComplete} />;
            case 'home':
                return <Home onStart={handleStart} />;
            case 'levels':
                return <Levels />;
            default:
                return <LoadingScreen onComplete={handleLoadingComplete} />;
        }
    };

    return (
        <div className={`app ${isTransitioning ? 'screen-exit' : 'screen-enter'}`}>
            {renderScreen()}
        </div>
    );
}
