export interface Category {
    id: string;
    name: string;
    icon: string;
    enabled: boolean;
}

export type RuleType = 'url' | 'regex';
export type RuleRole = 'block' | 'exception';

export interface CustomRule {
    id: string;
    name: string;
    description?: string; // Описание правила
    type: RuleType;
    role: RuleRole;
    content: string;
    enabled: boolean;
}

export interface LockPreset {
    label: string;
    minutes: number;
}
