import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

interface ConnectWalletProps {
    onConnect: () => void;
    onSkip: () => void;
}

export function ConnectWallet({ onConnect, onSkip }: ConnectWalletProps) {
    return (
        <Container>
            <div className="wallet">
                <h2>Conecta tu wallet</h2>
                <p>Para recibir tus recompensas necesitas conectar tu wallet</p>
                <div className="wallet-buttons">
                    <Button onClick={onConnect}>
                        Conectar Wallet
                    </Button>
                    <Button variant="secondary" onClick={onSkip}>
                        Más tarde
                    </Button>
                </div>
            </div>
        </Container>
    );
}
