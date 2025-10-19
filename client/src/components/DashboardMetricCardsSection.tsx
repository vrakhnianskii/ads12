import { useState } from "react";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardMetricCards from "@/components/DashboardMetricCards";
import MetricCardsConfigDialog from "@/components/MetricCardsConfigDialog";
import { useAppDispatch } from "@/store/hooks";
import { updateMetricCards, updateVisibleChartSlots } from "@/store/slices/reportsSlice";
import type { Report, MetricCardConfig } from "@/store/slices/reportsSlice";
import type { DateRange } from "react-day-picker";

interface DashboardMetricCardsSectionProps {
  report: Report;
  projectId: string;
  periodA?: DateRange;
  periodB?: DateRange;
}

export default function DashboardMetricCardsSection({ 
  report, 
  projectId, 
  periodA, 
  periodB 
}: DashboardMetricCardsSectionProps) {
  const dispatch = useAppDispatch();
  const [configDialogOpen, setConfigDialogOpen] = useState(false);

  const handleSaveConfig = (config: MetricCardConfig[]) => {
    dispatch(updateMetricCards({
      projectId,
      reportId: report.id,
      metricCards: config,
    }));
  };

  const handleVisibleChartSlotsChange = (slots: number[]) => {
    dispatch(updateVisibleChartSlots({
      projectId,
      reportId: report.id,
      visibleChartSlots: slots,
    }));
  };

  return (
    <>
      <div className="space-y-2">
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfigDialogOpen(true)}
            className="gap-2"
            data-testid="button-configure-metric-cards"
          >
            <Settings className="h-4 w-4" />
            Configure Cards
          </Button>
        </div>
        
        <DashboardMetricCards 
          report={report} 
          periodA={periodA} 
          periodB={periodB} 
        />
      </div>

      <MetricCardsConfigDialog
        open={configDialogOpen}
        onOpenChange={setConfigDialogOpen}
        currentConfig={report.metricCards || []}
        onSave={handleSaveConfig}
        visibleChartSlots={report.visibleChartSlots || [0, 1, 2]}
        onVisibleChartSlotsChange={handleVisibleChartSlotsChange}
        chartSlots={report.chartSlots || []}
      />
    </>
  );
}
