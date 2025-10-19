import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Plus, X, ChevronDown, Pin, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import type { ChartSlotConfig, Report, ChartType } from "@/store/slices/reportsSlice";
import { 
  LineChartWidget, 
  BarChartWidget, 
  AreaChartWidget, 
  PieChartWidget,
  MixedChartWidget,
  ScatterChartWidget,
  RadarChartWidget,
  FunnelChartWidget
} from "@/components/ChartWidgets";
import { prepareTimeSeriesData, preparePieChartData } from "@/lib/chartDataUtils";
import { metricCategories } from "@/data/metrics";
import type { DateRange } from "react-day-picker";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { validateMetricsForChart } from "@/lib/chartValidationRules";

const CHART_TYPES: ChartType[] = ['line', 'bar', 'area', 'pie', 'mixed', 'scatter', 'radar', 'funnel'];
const CHART_TYPE_LABELS: Record<ChartType, string> = {
  line: 'Line Chart',
  bar: 'Bar Chart',
  area: 'Area Chart',
  pie: 'Pie Chart',
  mixed: 'Mixed Chart',
  scatter: 'Scatter Plot',
  radar: 'Radar Chart',
  funnel: 'Funnel Chart',
};

interface ChartSlotProps {
  slotIndex: number;
  slotConfig: ChartSlotConfig | null;
  report: Report;
  periodA?: DateRange;
  periodB?: DateRange;
  onConfigure: () => void;
  onRemove: () => void;
  onChartTypeChange: (chartType: ChartType | undefined) => void;
}

export default function ChartSlot({
  slotIndex,
  slotConfig,
  report,
  periodA,
  periodB,
  onConfigure,
  onRemove,
  onChartTypeChange,
}: ChartSlotProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const metricLabels = metricCategories.reduce((acc, category) => {
    if (category.metrics) {
      category.metrics.forEach(metric => {
        acc[metric.id] = metric.name;
      });
    }
    if (category.subcategories) {
      category.subcategories.forEach(subcategory => {
        subcategory.metrics.forEach(metric => {
          acc[metric.id] = metric.name;
        });
      });
    }
    return acc;
  }, {} as Record<string, string>);

  if (!slotConfig) {
    return (
      <Card 
        className="p-4 border-2 border-dashed border-muted-foreground/20 hover:border-muted-foreground/40 transition-colors flex flex-col items-center justify-center min-h-[300px]"
        data-testid={`chart-slot-empty-${slotIndex}`}
      >
        <Plus className="w-12 h-12 text-muted-foreground/40 mb-2" />
        <p className="text-muted-foreground text-sm mb-4">Drag a chart here</p>
        <Button 
          variant="outline" 
          size="sm"
          onClick={onConfigure}
          data-testid={`button-add-chart-${slotIndex}`}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Chart
        </Button>
      </Card>
    );
  }

  const renderSingleChart = (chartType: ChartType) => {
    const { metrics, showLegend = true, showGrid = true } = slotConfig;

    const validation = validateMetricsForChart(chartType, metrics);
    const validatedMetrics = validation.filteredMetrics;

    if (!validation.isValid || validatedMetrics.length === 0) {
      return (
        <div className="flex items-center justify-center h-full text-center p-8">
          <div>
            <p className="text-muted-foreground font-medium mb-2">{validation.reason}</p>
            <p className="text-sm text-muted-foreground/80">{validation.warning}</p>
          </div>
        </div>
      );
    }

    switch (chartType) {
      case 'line': {
        const lineData = prepareTimeSeriesData(report.selections, report.activeTab, validatedMetrics, periodA, periodB);
        return (
          <LineChartWidget
            data={lineData}
            metricKeys={validatedMetrics}
            metricLabels={metricLabels}
            showLegend={showLegend}
            showGrid={showGrid}
            showComparison={!!periodB}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      case 'bar': {
        const barData = prepareTimeSeriesData(report.selections, report.activeTab, validatedMetrics, periodA, periodB);
        return (
          <BarChartWidget
            data={barData}
            metricKeys={validatedMetrics}
            metricLabels={metricLabels}
            showLegend={showLegend}
            showGrid={showGrid}
            showComparison={!!periodB}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      case 'area': {
        const areaData = prepareTimeSeriesData(report.selections, report.activeTab, validatedMetrics, periodA, periodB);
        return (
          <AreaChartWidget
            data={areaData}
            metricKeys={validatedMetrics}
            metricLabels={metricLabels}
            showLegend={showLegend}
            showGrid={showGrid}
            showComparison={!!periodB}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      case 'pie': {
        const pieData = preparePieChartData(report.selections, report.activeTab, validatedMetrics, metricLabels, periodA);
        return (
          <PieChartWidget
            data={pieData}
            showLegend={showLegend}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      case 'mixed': {
        const midPoint = validatedMetrics.length === 1 ? 1 : Math.ceil(validatedMetrics.length / 2);
        const lineMetrics = validatedMetrics.slice(0, midPoint);
        const barMetrics = validatedMetrics.slice(midPoint);
        const mixedData = prepareTimeSeriesData(report.selections, report.activeTab, validatedMetrics, periodA, periodB);
        return (
          <MixedChartWidget
            data={mixedData}
            lineMetrics={lineMetrics}
            barMetrics={barMetrics}
            metricLabels={metricLabels}
            showLegend={showLegend}
            showGrid={showGrid}
            showComparison={!!periodB}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      case 'scatter': {
        const scatterData = prepareTimeSeriesData(report.selections, report.activeTab, validatedMetrics, periodA, periodB);
        const xKey = validatedMetrics[0] || 'impressions';
        const yKey = validatedMetrics[1] || 'clicks';
        const zKey = validatedMetrics[2];
        return (
          <ScatterChartWidget
            data={scatterData}
            xKey={xKey}
            yKey={yKey}
            zKey={zKey}
            metricLabels={metricLabels}
            showLegend={showLegend}
            showGrid={showGrid}
            showComparison={!!periodB}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      case 'radar': {
        const radarData = prepareTimeSeriesData(report.selections, report.activeTab, validatedMetrics, periodA, periodB);
        // Calculate average values for each metric across time period
        const avgValues: Record<string, number> = {};
        const avgValuesPrev: Record<string, number> = {};
        
        validatedMetrics.forEach(metric => {
          const sum = radarData.reduce((acc, row) => acc + ((row[metric] as number) || 0), 0);
          avgValues[metric] = radarData.length > 0 ? sum / radarData.length : 0;
          
          if (periodB) {
            const sumPrev = radarData.reduce((acc, row) => acc + ((row[`${metric}_prev`] as number) || 0), 0);
            avgValuesPrev[metric] = radarData.length > 0 ? sumPrev / radarData.length : 0;
          }
        });
        
        const radarFormattedData = validatedMetrics.map(metric => ({
          subject: metricLabels[metric] || metric,
          value: avgValues[metric],
          ...(periodB && { value_prev: avgValuesPrev[metric] }),
        }));
        
        return (
          <RadarChartWidget
            data={radarFormattedData}
            metrics={periodB ? ['value', 'value_prev'] : ['value']}
            metricLabels={{ value: 'Текущий', value_prev: 'Пред.' }}
            showLegend={showLegend}
            showComparison={!!periodB}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      case 'funnel': {
        // Prepare funnel data: each metric becomes a funnel stage with average value
        const timeData = prepareTimeSeriesData(report.selections, report.activeTab, validatedMetrics, periodA, periodB);
        const funnelData = validatedMetrics.map(metric => {
          const sum = timeData.reduce((acc, row) => acc + ((row[metric] as number) || 0), 0);
          const avg = timeData.length > 0 ? sum / timeData.length : 0;
          
          let valuePrev = 0;
          if (periodB) {
            const sumPrev = timeData.reduce((acc, row) => acc + ((row[`${metric}_prev`] as number) || 0), 0);
            valuePrev = timeData.length > 0 ? sumPrev / timeData.length : 0;
          }
          
          return {
            name: metricLabels[metric] || metric,
            value: avg,
            ...(periodB && { valuePrev }),
          };
        });
        return (
          <FunnelChartWidget
            data={funnelData}
            showLegend={showLegend}
            showComparison={!!periodB}
            warning={validation.warning}
            warningReason={validation.reason}
          />
        );
      }

      default:
        return null;
    }
  };

  const { metrics } = slotConfig;

  if (metrics.length === 0) {
    return (
      <Card 
        className="p-4 min-h-[300px] flex flex-col"
        data-testid={`chart-slot-${slotIndex}`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground" data-testid={`chart-title-${slotIndex}`}>
            {slotConfig.title || `Chart ${slotIndex + 1}`}
          </h3>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onConfigure}
              data-testid={`button-configure-chart-${slotIndex}`}
              className="h-8 w-8"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onRemove}
              data-testid={`button-remove-chart-${slotIndex}`}
              className="h-8 w-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          No metrics selected. Click settings to configure.
        </div>
      </Card>
    );
  }

  const pinnedChartType = slotConfig.chartType;

  return (
    <Card 
      className="p-4 flex flex-col overflow-hidden"
      data-testid={`chart-slot-${slotIndex}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground" data-testid={`chart-title-${slotIndex}`}>
          {slotConfig.title || `Chart ${slotIndex + 1}`}
        </h3>
        <div className="flex items-center gap-2">
          {pinnedChartType && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8"
                  data-testid={`button-chart-type-dropdown-${slotIndex}`}
                >
                  <span className="text-xs">{CHART_TYPE_LABELS[pinnedChartType]}</span>
                  <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {CHART_TYPES.map((type) => (
                  <DropdownMenuItem
                    key={type}
                    onClick={() => onChartTypeChange(type)}
                    data-testid={`menu-item-${type}-${slotIndex}`}
                  >
                    {CHART_TYPE_LABELS[type]}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem
                  onClick={() => onChartTypeChange(undefined)}
                  className="text-muted-foreground"
                  data-testid={`menu-item-unpin-${slotIndex}`}
                >
                  Unpin (show carousel)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onConfigure}
            data-testid={`button-configure-chart-${slotIndex}`}
            className="h-8 w-8"
          >
            <Settings className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            data-testid={`button-remove-chart-${slotIndex}`}
            className="h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {pinnedChartType ? (
        <div className="flex-1 h-[400px] w-full">
          {renderSingleChart(pinnedChartType)}
        </div>
      ) : (
        <Carousel
          setApi={setApi}
          className="w-full"
          opts={{
            align: "start",
            loop: false,
          }}
        >
          <CarouselContent>
            {CHART_TYPES.map((chartType) => (
              <CarouselItem 
                key={chartType}
                data-testid={`chart-slide-${chartType}-${slotIndex}`}
              >
                <div className="mb-3 flex items-center justify-center gap-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {CHART_TYPE_LABELS[chartType]}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => onChartTypeChange(chartType)}
                    title="Pin this chart type"
                    data-testid={`button-pin-${chartType}-${slotIndex}`}
                  >
                    <Pin className="w-3 h-3" />
                  </Button>
                </div>
                <div className="h-[350px] w-full">
                  {renderSingleChart(chartType)}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="flex justify-center gap-2 mt-4">
            {CHART_TYPES.map((chartType, index) => (
              <button
                key={chartType}
                onClick={() => api?.scrollTo(index)}
                className={`h-2 w-2 rounded-full transition-all ${
                  current === index 
                    ? 'bg-primary w-6' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                data-testid={`dot-navigation-${chartType}-${slotIndex}`}
                aria-label={`Go to ${CHART_TYPE_LABELS[chartType]}`}
              />
            ))}
          </div>
        </Carousel>
      )}
    </Card>
  );
}
