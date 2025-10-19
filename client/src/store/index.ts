import { configureStore } from '@reduxjs/toolkit';
import projectsReducer from './slices/projectsSlice';
import reportsReducer from './slices/reportsSlice';
import metricPresetsReducer from './slices/metricPresetsSlice';
import notesReducer from './slices/notesSlice';
import calculatedMetricsReducer from './slices/calculatedMetricsSlice';
import accountsReducer from './slices/accountsSlice';
import permissionsReducer from './slices/permissionsSlice';
import pixelsReducer from './slices/pixelsSlice';
import audiencesReducer from './slices/audiencesSlice';
import userReducer from './slices/userSlice';
import { localStorageMiddleware, loadStateFromLocalStorage } from './middleware/localStorageMiddleware';

const preloadedState = loadStateFromLocalStorage();

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    reports: reportsReducer,
    metricPresets: metricPresetsReducer,
    notes: notesReducer,
    calculatedMetrics: calculatedMetricsReducer,
    accounts: accountsReducer,
    permissions: permissionsReducer,
    pixels: pixelsReducer,
    audiences: audiencesReducer,
    user: userReducer,
  },
  preloadedState: preloadedState as any,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
