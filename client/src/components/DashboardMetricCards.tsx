import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { calculateMetricChange } from "@/lib/chartDataUtils";
import type { Report } from "@/store/slices/reportsSlice";
import { formatMetricValue } from "@/data/mockMetricsData";
import type { DateRange } from "react-day-picker";
import { metricCategories } from "@/data/metrics";

interface DashboardMetricCardsProps {
  report: Report;
  periodA?: DateRange;
  periodB?: DateRange;
}

const DEFAULT_METRICS = [
  { id: 'impressions', name: 'Impressions', format: 'number' },
  { id: 'clicks', name: 'Clicks', format: 'number' },
  { id: 'spend', name: 'Spend', format: 'currency' },
  { id: 'conversions', name: 'Conversions', format: 'number' },
  { id: 'ctr', name: 'CTR', format: 'percentage' },
  { id: 'cpc', name: 'CPC', format: 'currency' },
];

// Helper function to get metric name from ID
const getMetricName = (metricId: string): string => {
  for (const category of metricCategories) {
    if (category.metrics) {
      const metric = category.metrics.find(m => m.id === metricId);
      if (metric) return metric.name;
    }
    if (category.subcategories) {
      for (const subcategory of category.subcategories) {
        const metric = subcategory.metrics.find(m => m.id === metricId);
        if (metric) return metric.name;
      }
    }
  }
  return metricId; // fallback to ID if name not found
};

export default function DashboardMetricCards({ report, periodA, periodB }: DashboardMetricCardsProps) {
  // Use configured metric cards if available, otherwise use defaults
  const metricsToDisplay = report.metricCards && report.metricCards.length > 0
    ? [...report.metricCards]
        .sort((a, b) => a.order - b.order)
        .map(mc => ({
          id: mc.metricId,
          name: getMetricName(mc.metricId),
          format: 'number' // will be determined by formatMetricValue
        }))
    : DEFAULT_METRICS;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {metricsToDisplay.map((metric) => {
        const { current, percentChange } = calculateMetricChange(
          report.selections,
          report.activeTab,
          metric.id,
          periodA,
          periodB
        );

        const isPositive = percentChange > 0;
        const isNegative = percentChange < 0;
        const isNeutral = percentChange === 0;

        const isCostMetric = metric.id.includes('cost') || metric.id.includes('cpc') || metric.id === 'spend';
        const trendColor = isNeutral
          ? 'text-muted-foreground'
          : (isCostMetric ? (isNegative ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500')
            : (isPositive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'));

        return (
          <Card
            key={metric.id}
            className="p-4 hover:shadow-md transition-shadow"
            data-testid={`metric-card-${metric.id}`}
          >
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium" data-testid={`metric-label-${metric.id}`}>
                {metric.name}
              </p>
              <p className="text-2xl font-bold text-foreground" data-testid={`metric-value-${metric.id}`}>
                {formatMetricValue(current, metric.id)}
              </p>
              <div className="flex items-center gap-1" data-testid={`metric-trend-${metric.id}`}>
                {isNeutral ? (
                  <Minus className="w-4 h-4 text-muted-foreground" />
                ) : isPositive ? (
                  <TrendingUp className={`w-4 h-4 ${trendColor}`} />
                ) : (
                  <TrendingDown className={`w-4 h-4 ${trendColor}`} />
                )}
                <span className={`text-sm font-medium ${trendColor}`}>
                  {Math.abs(percentChange).toFixed(1)}%
                </span>
                <span className="text-xs text-muted-foreground ml-1">
                  vs previous period
                </span>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
