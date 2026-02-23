import { DiceRoll, BankrollState } from '../types';
import { STORAGE_KEYS } from './constants';

export const saveHistory = (history: DiceRoll[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save history:', error);
  }
};

export const loadHistory = (): DiceRoll[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load history:', error);
    return [];
  }
};

export const saveBankroll = (bankroll: BankrollState): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.BANKROLL, JSON.stringify(bankroll));
  } catch (error) {
    console.error('Failed to save bankroll:', error);
  }
};

export const loadBankroll = (): BankrollState | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.BANKROLL);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load bankroll:', error);
    return null;
  }
};

export const clearAllData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    localStorage.removeItem(STORAGE_KEYS.BANKROLL);
  } catch (error) {
    console.error('Failed to clear data:', error);
  }
};
