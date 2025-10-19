import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';

const EMPTY_ARRAY: never[] = [];

export const selectCurrentProjectId = (state: RootState) => state.projects.currentProjectId;
export const selectProjects = (state: RootState) => state.projects.projects;
export const selectAllReports = (state: RootState) => state.reports.reports;
export const selectCurrentReportId = (state: RootState) => state.reports.currentReportId;
export const selectAllMetricPresets = (state: RootState) => state.metricPresets.presets;

export const selectCurrentProjectReports = createSelector(
  [selectCurrentProjectId, selectAllReports],
  (currentProjectId, allReports) => {
    if (!currentProjectId) return EMPTY_ARRAY;
    return allReports[currentProjectId] || EMPTY_ARRAY;
  }
);

export const selectCurrentProject = createSelector(
  [selectCurrentProjectId, selectProjects],
  (currentProjectId, projects) => {
    if (!currentProjectId) return null;
    return projects.find(p => p.id === currentProjectId) || null;
  }
);

export const selectCurrentReport = createSelector(
  [selectCurrentProjectReports, selectCurrentReportId],
  (reports, currentReportId) => {
    if (!currentReportId) return null;
    return reports.find(r => r.id === currentReportId) || null;
  }
);

export const selectCurrentProjectMetricPresets = createSelector(
  [selectCurrentProjectId, selectAllMetricPresets],
  (currentProjectId, allPresets) => {
    if (!currentProjectId) return EMPTY_ARRAY;
    return allPresets[currentProjectId] || EMPTY_ARRAY;
  }
);

export const selectAllNotes = (state: RootState) => state.notes.notes;

export const selectCurrentProjectNotes = createSelector(
  [selectCurrentProjectId, selectAllNotes],
  (currentProjectId, allNotes) => {
    if (!currentProjectId) return EMPTY_ARRAY;
    return allNotes.filter(n => n.projectId === currentProjectId);
  }
);

export const selectUserNotes = createSelector(
  [selectCurrentProjectNotes],
  (notes) => notes.filter(n => n.type === 'user')
);

export const selectAINotes = createSelector(
  [selectCurrentProjectNotes],
  (notes) => notes.filter(n => n.type === 'ai')
);

export const selectAccounts = (state: RootState) => state.accounts.accounts;
export const selectAccountsConnectionStatus = (state: RootState) => state.accounts.isConnected;
export const selectAccountsLastSync = (state: RootState) => state.accounts.lastSync;

export const selectPermissionGroups = (state: RootState) => state.permissions.groups;
export const selectEnabledPermissionGroups = createSelector(
  [selectPermissionGroups],
  (groups) => groups.filter(g => g.enabled)
);

export const selectPixels = (state: RootState) => state.pixels.pixels;
export const selectDatasetInfo = (state: RootState) => state.pixels.datasetInfo;
export const selectPixelsLastSync = (state: RootState) => state.pixels.lastSync;

export const selectAudiences = (state: RootState) => state.audiences.audiences;
export const selectAudiencesLastSync = (state: RootState) => state.audiences.lastSync;

export const selectCurrentUser = (state: RootState) => state.user.currentUser;
export const selectIsAuthenticated = (state: RootState) => state.user.isAuthenticated;
export const selectUserSettings = (state: RootState) => state.user.currentUser?.settings;
