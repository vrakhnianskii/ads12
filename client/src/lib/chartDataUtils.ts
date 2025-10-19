import { mockMetricsDataByDate } from "@/data/mockMetricsData";
import type { Report, TabType } from "@/store/slices/reportsSlice";
import type { DateRange } from "react-day-picker";
import { format } from "date-fns";

export interface ChartDataPoint {
  date: string;
  [key: string]: string | number;
}

export interface PieChartDataPoint {
  name: string;
  value: number;
  percentage: number;
}

function filterDatesByPeriod(dates: string[], period?: DateRange): string[] {
  if (!period?.from) return dates;
  
  const fromTime = period.from.getTime();
  const toTime = period.to?.getTime() || period.from.getTime();
  
  return dates.filter(dateStr => {
    // Parse DD.MM.YYYY format (Russian locale from mockMetricsData)
    const [day, month, year] = dateStr.split('.').map(Number);
    const date = new Date(year, month - 1, day);
    const dateTime = date.getTime();
    return dateTime >= fromTime && dateTime <= toTime;
  });
}

export function aggregateMetricsData(
  selections: Record<string, string[]>,
  activeTab: TabType,
  metricIds: string[],
  period?: DateRange
): Record<string, number> {
  const selectedIds = selections[activeTab] || [];
  if (selectedIds.length === 0) return {};

  const allDates = Object.keys(mockMetricsDataByDate);
  const dates = filterDatesByPeriod(allDates, period);
  const aggregated: Record<string, number> = {};

  metricIds.forEach(metricId => {
    aggregated[metricId] = 0;
  });

  dates.forEach(date => {
    const dateData = mockMetricsDataByDate[date];
    selectedIds.forEach(itemId => {
      const itemMetrics = dateData[itemId] || {};
      metricIds.forEach(metricId => {
        if (itemMetrics[metricId] !== undefined) {
          aggregated[metricId] = (aggregated[metricId] || 0) + itemMetrics[metricId];
        }
      });
    });
  });

  return aggregated;
}

export function prepareTimeSeriesData(
  selections: Record<string, string[]>,
  activeTab: TabType,
  metricIds: string[],
  periodA?: DateRange,
  periodB?: DateRange
): ChartDataPoint[] {
  const selectedIds = selections[activeTab] || [];
  if (selectedIds.length === 0 || metricIds.length === 0) return [];

  const allDates = Object.keys(mockMetricsDataByDate).sort();
  const datesA = filterDatesByPeriod(allDates, periodA);
  const datesB = periodB ? filterDatesByPeriod(allDates, periodB) : [];
  
  const maxLength = Math.max(datesA.length, datesB.length);
  const dataPoints: ChartDataPoint[] = [];
  
  for (let i = 0; i < maxLength; i++) {
    const dateA = datesA[i];
    const dateB = datesB[i];
    const dataPoint: ChartDataPoint = { date: dateA || `Day ${i + 1}` };
    
    if (dateA) {
      const dateData = mockMetricsDataByDate[dateA];
      metricIds.forEach(metricId => {
        let total = 0;
        selectedIds.forEach(itemId => {
          const itemMetrics = dateData?.[itemId] || {};
          if (itemMetrics[metricId] !== undefined) {
            total += itemMetrics[metricId];
          }
        });
        dataPoint[metricId] = total;
      });
    } else {
      metricIds.forEach(metricId => {
        dataPoint[metricId] = 0;
      });
    }
    
    if (dateB) {
      const dateData = mockMetricsDataByDate[dateB];
      metricIds.forEach(metricId => {
        let total = 0;
        selectedIds.forEach(itemId => {
          const itemMetrics = dateData?.[itemId] || {};
          if (itemMetrics[metricId] !== undefined) {
            total += itemMetrics[metricId];
          }
        });
        dataPoint[`${metricId}_prev`] = total;
      });
    }
    
    dataPoints.push(dataPoint);
  }

  return dataPoints;
}

export function preparePieChartData(
  selections: Record<string, string[]>,
  activeTab: TabType,
  metricIds: string[],
  metricLabels: Record<string, string>,
  period?: DateRange
): PieChartDataPoint[] {
  const aggregated = aggregateMetricsData(selections, activeTab, metricIds, period);
  
  const total = Object.values(aggregated).reduce((sum, val) => sum + val, 0);
  if (total === 0) return [];

  return metricIds
    .map(metricId => ({
      name: metricLabels[metricId] || metricId,
      value: aggregated[metricId] || 0,
      percentage: ((aggregated[metricId] || 0) / total) * 100,
    }))
    .filter(item => item.value > 0)
    .sort((a, b) => b.value - a.value);
}

export function prepareMixedChartData(
  selections: Record<string, string[]>,
  activeTab: TabType,
  lineMetrics: string[],
  barMetrics: string[],
  period?: DateRange
): { data: ChartDataPoint[]; lineKeys: string[]; barKeys: string[] } {
  const allMetrics = [...lineMetrics, ...barMetrics];
  const data = prepareTimeSeriesData(selections, activeTab, allMetrics, period);
  
  return {
    data,
    lineKeys: lineMetrics,
    barKeys: barMetrics,
  };
}

export function calculateMetricChange(
  selections: Record<string, string[]>,
  activeTab: TabType,
  metricId: string,
  periodA?: DateRange,
  periodB?: DateRange
): { current: number; previous: number; percentChange: number } {
  const selectedIds = selections[activeTab] || [];
  if (selectedIds.length === 0) {
    return { current: 0, previous: 0, percentChange: 0 };
  }

  const allDates = Object.keys(mockMetricsDataByDate).sort();
  
  const currentDates = periodA ? filterDatesByPeriod(allDates, periodA) : allDates;
  const previousDates = periodB ? filterDatesByPeriod(allDates, periodB) : [];

  const calculateTotal = (datesToUse: string[]) => {
    let total = 0;
    datesToUse.forEach(date => {
      const dateData = mockMetricsDataByDate[date];
      selectedIds.forEach(itemId => {
        const itemMetrics = dateData[itemId] || {};
        if (itemMetrics[metricId] !== undefined) {
          total += itemMetrics[metricId];
        }
      });
    });
    return total;
  };

  const current = calculateTotal(currentDates);
  const previous = previousDates.length > 0 ? calculateTotal(previousDates) : 0;
  
  const percentChange = previous === 0 
    ? (current > 0 ? 100 : 0)
    : ((current - previous) / previous) * 100;

  return { current, previous, percentChange };
}

export function getTopMetrics(
  selections: Record<string, string[]>,
  activeTab: TabType,
  metricIds: string[],
  topN: number = 6,
  period?: DateRange
): Array<{ metricId: string; value: number }> {
  const aggregated = aggregateMetricsData(selections, activeTab, metricIds, period);
  
  return Object.entries(aggregated)
    .map(([metricId, value]) => ({ metricId, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, topN);
}
