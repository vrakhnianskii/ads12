import { Middleware } from '@reduxjs/toolkit';
import * as reportStore from '@/lib/reportStore';
import * as metricPresetStore from '@/lib/metricPresetStore';

const STORAGE_KEY = 'redux-state-v2'; // Changed to force fresh state

// Middleware для автосохранения state в localStorage
export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Сохраняем state после каждого action
  const state = store.getState();
  
  try {
    const serialized = JSON.stringify({
      projects: state.projects,
      reports: state.reports,
      metricPresets: state.metricPresets,
      notes: state.notes,
      calculatedMetrics: state.calculatedMetrics,
      accounts: state.accounts,
      permissions: state.permissions,
      pixels: state.pixels,
      audiences: state.audiences,
      user: state.user,
    });
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error('Error saving state to localStorage:', error);
  }
  
  return result;
};

// Загрузка состояния из localStorage при старте
export function loadStateFromLocalStorage() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (serialized) {
      const parsed = JSON.parse(serialized);
      // Если localStorage существует но пуст (нет проектов), используем initialState из slice
      if (!parsed.projects || (parsed.projects.projects && parsed.projects.projects.length === 0)) {
        return undefined;
      }
      return parsed;
    }
    
    // Миграция старых данных если нет нового формата
    return migrateOldData();
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
    return undefined;
  }
}

// Миграция данных из старого формата (reportStore) в Redux
function migrateOldData() {
  try {
    // Проверяем есть ли старые данные
    const oldProjectsData = localStorage.getItem('projects');
    if (!oldProjectsData) {
      return undefined;
    }
    
    const projects = JSON.parse(oldProjectsData);
    const reports: Record<string, any[]> = {};
    const metricPresets: Record<string, any[]> = {};
    
    // Мигрируем отчёты и метрические пресеты для каждого проекта
    projects.forEach((project: any) => {
      reportStore.migrateOldData(project.id);
      const projectState = reportStore.getProjectState(project.id);
      if (projectState.reports.length > 0) {
        reports[project.id] = projectState.reports;
      }
      
      // Мигрируем метрические пресеты
      const presetState = metricPresetStore.getMetricPresetsState(project.id);
      if (presetState.presets.length > 0) {
        metricPresets[project.id] = presetState.presets;
      }
    });
    
    // Получаем currentProjectId из старого ProjectContext
    let currentProjectId: string | null = null;
    const savedProjectId = localStorage.getItem('currentProjectId');
    if (savedProjectId && projects.some((p: any) => p.id === savedProjectId)) {
      currentProjectId = savedProjectId;
    }
    
    return {
      projects: {
        projects,
        currentProjectId,
      },
      reports: {
        reports,
        currentReportId: null,
      },
      metricPresets: {
        presets: metricPresets,
        currentPresetId: null,
      },
    };
  } catch (error) {
    console.error('Error migrating old data:', error);
    return undefined;
  }
}
