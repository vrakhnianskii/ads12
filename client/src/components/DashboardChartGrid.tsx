import { useState, useEffect } from "react";
import ChartSlot from "@/components/ChartSlot";
import ChartConfigDialog from "@/components/ChartConfigDialog";
import { useAppDispatch } from "@/store/hooks";
import { updateChartSlot, removeChartSlot, updateVisibleChartSlots } from "@/store/slices/reportsSlice";
import type { Report, ChartSlotConfig, ChartType } from "@/store/slices/reportsSlice";
import type { DateRange } from "react-day-picker";

interface DashboardChartGridProps {
  report: Report;
  projectId: string;
  periodA?: DateRange;
  periodB?: DateRange;
}

export default function DashboardChartGrid({ report, projectId, periodA, periodB }: DashboardChartGridProps) {
  const dispatch = useAppDispatch();
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [editingSlotIndex, setEditingSlotIndex] = useState<number | null>(null);

  // По умолчанию показываем все 3 графика
  const visibleSlots = report.visibleChartSlots || [0, 1, 2];
  
  const slots = Array.from({ length: 3 }, (_, index) => {
    const slotConfig = report.chartSlots?.find(slot => slot.slotIndex === index) || null;
    return { index, config: slotConfig };
  }).filter(slot => visibleSlots.includes(slot.index));

  const handleConfigure = (slotIndex: number) => {
    setEditingSlotIndex(slotIndex);
    setConfigDialogOpen(true);
  };

  const handleSaveConfig = (config: ChartSlotConfig) => {
    dispatch(updateChartSlot({
      projectId,
      reportId: report.id,
      slotConfig: config,
    }));
    setEditingSlotIndex(null);
  };

  const handleRemove = (slotIndex: number) => {
    dispatch(removeChartSlot({
      projectId,
      reportId: report.id,
      slotIndex,
    }));
  };

  const handleChartTypeChange = (slotIndex: number, chartType: ChartType | undefined) => {
    const existingConfig = report.chartSlots?.find(slot => slot.slotIndex === slotIndex);
    if (existingConfig) {
      dispatch(updateChartSlot({
        projectId,
        reportId: report.id,
        slotConfig: {
          ...existingConfig,
          chartType,
        },
      }));
    }
  };

  const currentConfig = editingSlotIndex !== null
    ? report.chartSlots?.find(slot => slot.slotIndex === editingSlotIndex) || null
    : null;

  useEffect(() => {
    const defaultConfigs: ChartSlotConfig[] = [
      {
        slotIndex: 0,
        metrics: ['impressions', 'clicks'],
        title: 'Impressions and Clicks',
        showLegend: true,
        showGrid: true,
        chartType: 'line',
      },
      {
        slotIndex: 1,
        metrics: ['spend', 'conversions'],
        title: 'Spend and Conversions',
        showLegend: true,
        showGrid: true,
        chartType: 'line',
      },
      {
        slotIndex: 2,
        metrics: ['conversions', 'cost_per_conversion'],
        title: 'Conversions & Cost',
        showLegend: true,
        showGrid: true,
        chartType: 'line',
      },
    ];

    const existingSlots = report.chartSlots || [];
    
    defaultConfigs.forEach(config => {
      const slotExists = existingSlots.some(slot => slot.slotIndex === config.slotIndex);
      if (!slotExists) {
        dispatch(updateChartSlot({
          projectId,
          reportId: report.id,
          slotConfig: config,
        }));
      }
    });

    // Устанавливаем дефолтные видимые слоты если не установлены
    if (!report.visibleChartSlots) {
      dispatch(updateVisibleChartSlots({
        projectId,
        reportId: report.id,
        visibleChartSlots: [0, 1, 2],
      }));
    }
  }, [report.id, report.chartSlots, report.visibleChartSlots, dispatch, projectId]);

  // Динамический grid layout: 1 график = grid-cols-1, 2 графика = grid-cols-2, 3 графика = grid-cols-3
  const gridCols = 
    visibleSlots.length === 1 ? 'md:grid-cols-1' :
    visibleSlots.length === 2 ? 'md:grid-cols-2' : 
    'md:grid-cols-3';

  return (
    <>
      {visibleSlots.length === 0 ? (
        <div 
          className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center mb-6"
          data-testid="dashboard-chart-grid-empty"
        >
          <p className="text-muted-foreground text-sm mb-2">All charts are hidden</p>
          <p className="text-xs text-muted-foreground">
            Click "Configure Cards" to enable chart visibility
          </p>
        </div>
      ) : (
        <div 
          className={`grid grid-cols-1 ${gridCols} gap-4 mb-6`}
          data-testid="dashboard-chart-grid"
        >
          {slots.map(({ index, config }) => (
          <ChartSlot
            key={`${index}-${config?.metrics.join(',') || 'empty'}`}
            slotIndex={index}
            slotConfig={config}
            report={report}
            periodA={periodA}
            periodB={periodB}
            onConfigure={() => handleConfigure(index)}
            onRemove={() => handleRemove(index)}
            onChartTypeChange={(chartType) => handleChartTypeChange(index, chartType)}
          />
        ))}
        </div>
      )}

      {editingSlotIndex !== null && (
        <ChartConfigDialog
          open={configDialogOpen}
          onOpenChange={setConfigDialogOpen}
          slotIndex={editingSlotIndex}
          currentConfig={currentConfig}
          onSave={handleSaveConfig}
        />
      )}
    </>
  );
}
