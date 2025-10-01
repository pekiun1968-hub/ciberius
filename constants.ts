import { Day } from './types';

export const PAYMENT_PER_BLOCK = 100;
export const ACCOUNTS_PER_BLOCK = 50;
export const DAILY_GOAL = 150;

export const ROLES = {
  employee: { label: 'Agente', bonus: 100 },
  manager: { label: 'Comandante', bonus: 300 },
};

export const DAYS_OF_WEEK: { key: Day; label: string }[] = [
    { key: 'monday', label: 'Lunes' },
    { key: 'tuesday', label: 'Martes' },
    { key: 'wednesday', label: 'Miércoles' },
    { key: 'thursday', label: 'Jueves' },
    { key: 'friday', label: 'Viernes' },
];

export const POWER_UPS = [
    '¡Kamehameha!',
    '¡Bankai!',
    '¡Plus Ultra!',
    '¡Rasengan!',
    '¡Delaware Smash!',
    '¡Getsuga Tenshō!',
    '¡Shinra Tensei!',
    '¡Amaterasu!',
    '¡Final Flash!'
];