// Configuración de recompensas por nivel
// Valores de prueba - pueden cambiarse desde aquí centralmente

export interface LevelConfig {
    level: number;
    days: number;
    sushisMin: number;
    sushisMax: number;
}

export const LEVELS: LevelConfig[] = [
    { level: 1, days: 7, sushisMin: 50, sushisMax: 60 },
    { level: 2, days: 15, sushisMin: 100, sushisMax: 120 },
    { level: 3, days: 25, sushisMin: 700, sushisMax: 700 },
    { level: 4, days: 31, sushisMin: 2000, sushisMax: 2000 },
];

export const getLevelReward = (level: number): string => {
    const config = LEVELS.find(l => l.level === level);
    if (!config) return '0';
    if (config.sushisMin === config.sushisMax) {
        return config.sushisMin.toLocaleString();
    }
    return `${config.sushisMin} - ${config.sushisMax}`;
};
