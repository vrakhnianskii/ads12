import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type TabType = 'campaigns' | 'adsets' | 'ads' | 'creatives';
export type ChartType = 'line' | 'bar' | 'area' | 'pie' | 'mixed' | 'scatter' | 'radar' | 'funnel';

export interface ChartSlotConfig {
  slotIndex: number;
  metrics: string[];
  title: string;
  showLegend: boolean;
  showGrid: boolean;
  chartType?: ChartType;
}

export interface MetricCardConfig {
  metricId: string;
  order: number;
}

export interface Report {
  id: string;
  name: string;
  projectId: string;
  selections: {
    accounts: string[];
    campaigns: string[];
    adsets: string[];
    ads: string[];
    creatives: string[];
  };
  activeTab: TabType;
  selectedMetrics: string[];
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
  tags: string[];
  chartSlots?: ChartSlotConfig[];
  metricCards?: MetricCardConfig[];
  visibleChartSlots?: number[]; // Индексы видимых графиков [0, 1, 2]
}

interface ReportsState {
  reports: Record<string, Report[]>; // projectId -> reports[]
  currentReportId: string | null;
}

const initialState: ReportsState = {
  reports: {
    'test-project-1': [
      {
        id: 'test-report-1',
        name: 'Test Report',
        projectId: 'test-project-1',
        selections: {
          accounts: ['acc1'],
          campaigns: ['camp1', 'camp2', 'camp3'],
          adsets: [],
          ads: [],
          creatives: [],
        },
        activeTab: 'campaigns' as TabType,
        selectedMetrics: ['impressions', 'clicks', 'spend', 'conversions', 'ctr', 'cpc'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        pinned: false,
        tags: [],
        chartSlots: [
          {
            slotIndex: 0,
            metrics: ['impressions', 'clicks'],
            title: 'Impressions and Clicks',
            showLegend: true,
            showGrid: true,
          },
          {
            slotIndex: 1,
            metrics: ['spend', 'conversions'],
            title: 'Spend and Conversions',
            showLegend: true,
            showGrid: true,
          },
        ],
      },
    ],
  },
  currentReportId: 'test-report-1',
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    setReports: (state, action: PayloadAction<{ projectId: string; reports: Report[] }>) => {
      state.reports[action.payload.projectId] = action.payload.reports;
    },
    addReport: (state, action: PayloadAction<Report>) => {
      const projectId = action.payload.projectId;
      if (!state.reports[projectId]) {
        state.reports[projectId] = [];
      }
      state.reports[projectId].unshift(action.payload);
      state.currentReportId = action.payload.id;
    },
    updateReport: (state, action: PayloadAction<{ projectId: string; reportId: string; updates: Partial<Report> }>) => {
      const reports = state.reports[action.payload.projectId];
      if (reports) {
        const index = reports.findIndex(r => r.id === action.payload.reportId);
        if (index !== -1) {
          reports[index] = {
            ...reports[index],
            ...action.payload.updates,
            updatedAt: new Date().toISOString(),
          };
        }
      }
    },
    deleteReport: (state, action: PayloadAction<{ projectId: string; reportId: string }>) => {
      const reports = state.reports[action.payload.projectId];
      if (reports) {
        state.reports[action.payload.projectId] = reports.filter(r => r.id !== action.payload.reportId);
        if (state.currentReportId === action.payload.reportId) {
          const remaining = state.reports[action.payload.projectId];
          state.currentReportId = remaining.length > 0 ? remaining[0].id : null;
        }
      }
    },
    setCurrentReport: (state, action: PayloadAction<string | null>) => {
      state.currentReportId = action.payload;
    },
    updateSelections: (state, action: PayloadAction<{ projectId: string; reportId: string; selections: Report['selections'] }>) => {
      const reports = state.reports[action.payload.projectId];
      if (reports) {
        const index = reports.findIndex(r => r.id === action.payload.reportId);
        if (index !== -1) {
          reports[index].selections = action.payload.selections;
          reports[index].updatedAt = new Date().toISOString();
        }
      }
    },
    clearProjectReports: (state, action: PayloadAction<string>) => {
      delete state.reports[action.payload];
      state.currentReportId = null;
    },
    updateChartSlot: (state, action: PayloadAction<{
      projectId: string;
      reportId: string;
      slotConfig: ChartSlotConfig;
    }>) => {
      const { projectId, reportId, slotConfig } = action.payload;
      const report = state.reports[projectId]?.find(r => r.id === reportId);
      if (report) {
        if (!report.chartSlots) {
          report.chartSlots = [];
        }
        const existingIndex = report.chartSlots.findIndex(
          slot => slot.slotIndex === slotConfig.slotIndex
        );
        if (existingIndex >= 0) {
          report.chartSlots[existingIndex] = slotConfig;
        } else {
          report.chartSlots.push(slotConfig);
        }
        report.updatedAt = new Date().toISOString();
      }
    },
    removeChartSlot: (state, action: PayloadAction<{
      projectId: string;
      reportId: string;
      slotIndex: number;
    }>) => {
      const { projectId, reportId, slotIndex } = action.payload;
      const report = state.reports[projectId]?.find(r => r.id === reportId);
      if (report && report.chartSlots) {
        report.chartSlots = report.chartSlots.filter(
          slot => slot.slotIndex !== slotIndex
        );
        report.updatedAt = new Date().toISOString();
      }
    },
    updateMetricCards: (state, action: PayloadAction<{
      projectId: string;
      reportId: string;
      metricCards: MetricCardConfig[];
    }>) => {
      const { projectId, reportId, metricCards } = action.payload;
      const report = state.reports[projectId]?.find(r => r.id === reportId);
      if (report) {
        report.metricCards = metricCards;
        report.updatedAt = new Date().toISOString();
      }
    },
    updateVisibleChartSlots: (state, action: PayloadAction<{
      projectId: string;
      reportId: string;
      visibleChartSlots: number[];
    }>) => {
      const { projectId, reportId, visibleChartSlots } = action.payload;
      const report = state.reports[projectId]?.find(r => r.id === reportId);
      if (report) {
        report.visibleChartSlots = visibleChartSlots;
        report.updatedAt = new Date().toISOString();
      }
    },
  },
});

export const {
  setReports,
  addReport,
  updateReport,
  deleteReport,
  setCurrentReport,
  updateSelections,
  clearProjectReports,
  updateChartSlot,
  removeChartSlot,
  updateMetricCards,
  updateVisibleChartSlots,
} = reportsSlice.actions;

export default reportsSlice.reducer;
