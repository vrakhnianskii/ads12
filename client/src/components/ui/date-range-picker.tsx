import { useState, useEffect } from "react";
import { format, subDays, differenceInDays } from "date-fns";
import { enUS } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { DateRangePresets, type DatePreset } from "@/components/ui/date-range-presets";

interface DateRangePickerProps {
  periodA?: DateRange;
  periodB?: DateRange;
  compareEnabled?: boolean;
  showColor?: boolean;
  alignment?: string;
  onChange?: (data: {
    periodA?: DateRange;
    periodB?: DateRange;
    compareEnabled: boolean;
    showColor: boolean;
    alignment: string;
  }) => void;
  className?: string;
}

export function DateRangePicker({
  periodA: initialPeriodA,
  periodB: initialPeriodB,
  compareEnabled: initialCompareEnabled = false,
  showColor: initialShowColor = false,
  alignment: initialAlignment = "previous",
  onChange,
  className,
}: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  
  // Default period - last 7 days
  const getDefaultPeriod = () => {
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    const start = subDays(end, 6);
    start.setHours(0, 0, 0, 0);
    return { from: start, to: end };
  };

  const [mode, setMode] = useState<"single" | "compare">(initialCompareEnabled ? "compare" : "single");
  const [tempPeriodB, setTempPeriodB] = useState<DateRange | undefined>(initialPeriodB || getDefaultPeriod());
  const [tempPeriodA, setTempPeriodA] = useState<DateRange | undefined>(initialPeriodA);
  const [alignmentEnabled, setAlignmentEnabled] = useState(initialAlignment === "by-week");
  const [monthB, setMonthB] = useState<Date>(initialPeriodB?.to || new Date());
  const [monthA, setMonthA] = useState<Date>(initialPeriodA?.from || new Date());

  useEffect(() => {
    if (open) {
      setMode(initialCompareEnabled ? "compare" : "single");
      const defaultPeriod = getDefaultPeriod();
      setTempPeriodB(initialPeriodB || defaultPeriod);
      setTempPeriodA(initialPeriodA);
      setAlignmentEnabled(initialAlignment === "by-week");
      setMonthB(initialPeriodB?.to || new Date());
      setMonthA(initialPeriodA?.from || new Date());
    }
  }, [open, initialPeriodA, initialPeriodB, initialCompareEnabled, initialAlignment]);

  useEffect(() => {
    // Only recalculate period A when alignment toggle changes, not when user manually selects dates
    if (mode === "compare" && tempPeriodB?.from && tempPeriodB?.to && tempPeriodA?.from && tempPeriodA?.to) {
      const periodLength = differenceInDays(tempPeriodB.to, tempPeriodB.from) + 1;
      
      if (alignmentEnabled) {
        // Align by days of week: subtract multiple of full weeks
        const weeks = Math.ceil(periodLength / 7);
        const daysToSubtract = weeks * 7;
        const aStart = subDays(tempPeriodB.from, daysToSubtract);
        const aEnd = subDays(tempPeriodB.to, daysToSubtract);
        setTempPeriodA({ from: aStart, to: aEnd });
        setMonthA(aStart);
      } else {
        // Simply previous period (day before period B starts)
        const aEnd = subDays(tempPeriodB.from, 1);
        const aStart = subDays(aEnd, periodLength - 1);
        setTempPeriodA({ from: aStart, to: aEnd });
        setMonthA(aStart);
      }
    }
  }, [alignmentEnabled]);

  const presets: DatePreset[] = [
    { label: "3d", days: 3 },
    { label: "7d", days: 7 },
    { label: "14d", days: 14 },
    { label: "30d", days: 30 },
    { label: "90d", days: 90 },
    { label: "180d", days: 180 },
    { label: "360d", days: 360 },
  ];

  // Determine active preset
  const getActivePreset = () => {
    if (!tempPeriodB?.from || !tempPeriodB?.to) return null;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const periodEnd = new Date(tempPeriodB.to);
    periodEnd.setHours(0, 0, 0, 0);
    
    // Check if period ends today
    if (periodEnd.getTime() !== today.getTime()) return null;
    
    const periodLength = differenceInDays(tempPeriodB.to, tempPeriodB.from) + 1;
    
    // Find preset with this number of days
    const matchingPreset = presets.find(p => p.days === periodLength);
    return matchingPreset?.days || null;
  };

  const activePreset = getActivePreset();

  const handlePresetClick = (days: number) => {
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    const start = subDays(end, days - 1);
    start.setHours(0, 0, 0, 0);
    const range = { from: start, to: end };
    setTempPeriodB(range);
    setMonthB(end);
    
    if (mode === "compare") {
      if (alignmentEnabled) {
        // Align by days of week
        const weeks = Math.ceil(days / 7);
        const daysToSubtract = weeks * 7;
        const aStart = subDays(start, daysToSubtract);
        const aEnd = subDays(end, daysToSubtract);
        setTempPeriodA({ from: aStart, to: aEnd });
        setMonthA(aStart);
      } else {
        // Simply previous period
        const aEnd = subDays(start, 1);
        const aStart = subDays(aEnd, days - 1);
        setTempPeriodA({ from: aStart, to: aEnd });
        setMonthA(aStart);
      }
    }
  };

  const handlePeriodBChange = (range: DateRange | undefined) => {
    if (!range) {
      setTempPeriodB(undefined);
      return;
    }
    
    // If user clicks on a date that's already selected or within the range,
    // reset and start a new range from that date
    if (tempPeriodB?.from && tempPeriodB?.to && range.from && !range.to) {
      const clickedDate = range.from.getTime();
      const rangeStart = tempPeriodB.from.getTime();
      const rangeEnd = tempPeriodB.to.getTime();
      
      if (clickedDate >= rangeStart && clickedDate <= rangeEnd) {
        // User clicked within existing range, start fresh
        setTempPeriodB({ from: range.from, to: undefined });
        setMonthB(range.from);
        return;
      }
    }
    
    setTempPeriodB(range);
    if (range?.to) {
      setMonthB(range.to);
    }
  };

  const handlePeriodAChange = (range: DateRange | undefined) => {
    if (!range) {
      setTempPeriodA(undefined);
      return;
    }
    
    // If user clicks on a date that's already selected or within the range,
    // reset and start a new range from that date
    if (tempPeriodA?.from && tempPeriodA?.to && range.from && !range.to) {
      const clickedDate = range.from.getTime();
      const rangeStart = tempPeriodA.from.getTime();
      const rangeEnd = tempPeriodA.to.getTime();
      
      if (clickedDate >= rangeStart && clickedDate <= rangeEnd) {
        // User clicked within existing range, start fresh
        setTempPeriodA({ from: range.from, to: undefined });
        setMonthA(range.from);
        return;
      }
    }
    
    setTempPeriodA(range);
    if (range?.from) {
      setMonthA(range.from);
    }
  };

  const handleApply = () => {
    const isComparing = mode === "compare";
    onChange?.({
      periodA: tempPeriodA,
      periodB: isComparing ? tempPeriodB : undefined,
      compareEnabled: isComparing,
      showColor: false,
      alignment: alignmentEnabled ? "by-week" : "previous",
    });
    setOpen(false);
  };

  const handleClear = () => {
    // Clear dates only, keep calendar open and mode unchanged
    setTempPeriodB(undefined);
    setTempPeriodA(undefined);
  };

  const formatDateRange = (range?: DateRange) => {
    if (!range?.from) return "";
    
    if (!range.to || range.from.getTime() === range.to.getTime()) {
      return format(range.from, "d MMM yyyy", { locale: enUS });
    }
    
    if (range.from.getFullYear() === range.to.getFullYear()) {
      return `${format(range.from, "d MMM", { locale: enUS })} — ${format(range.to, "d MMM yyyy", { locale: enUS })}`;
    }
    
    return `${format(range.from, "d MMM yyyy", { locale: enUS })} — ${format(range.to, "d MMM yyyy", { locale: enUS })}`;
  };

  const getButtonText = () => {
    if (!initialPeriodB?.from) {
      return "Period";
    }

    if (!initialCompareEnabled || !initialPeriodA?.from) {
      return formatDateRange(initialPeriodB);
    }

    return (
      <div className="flex items-center gap-2">
        <span>A: {formatDateRange(initialPeriodA)}</span>
        <span className="text-muted-foreground">·</span>
        <span>B: {formatDateRange(initialPeriodB)}</span>
      </div>
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "justify-start text-left font-normal h-10",
            !initialPeriodB && "text-muted-foreground",
            className
          )}
          data-testid="button-date-range-picker"
        >
          <CalendarIcon className="mr-2 h-4 w-4 flex-shrink-0" />
          {getButtonText()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-5 bg-background" align="start" side="bottom">
        <div className="flex flex-col gap-4">
          {/* Mode selection */}
          <RadioGroup value={mode} onValueChange={(v) => setMode(v as "single" | "compare")} className="flex items-center gap-6">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="single" id="mode-single" />
              <Label htmlFor="mode-single" className="font-normal cursor-pointer text-sm">
                Single period
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="compare" id="mode-compare" />
              <Label htmlFor="mode-compare" className="font-normal cursor-pointer text-sm">
                Compare periods
              </Label>
            </div>
          </RadioGroup>

          {/* Calendar and presets */}
          <div className="flex gap-4">
            {/* Calendars */}
            {mode === "single" && (
              <Calendar
                mode="range"
                month={monthB}
                onMonthChange={setMonthB}
                selected={tempPeriodB}
                onSelect={handlePeriodBChange}
                numberOfMonths={1}
                locale={enUS}
                className="p-0 w-[280px]"
                disabled={{ after: new Date() }}
              />
            )}

            {mode === "compare" && (
              <div className="flex gap-4">
                <Calendar
                  mode="range"
                  month={monthA}
                  onMonthChange={setMonthA}
                  selected={tempPeriodA}
                  onSelect={handlePeriodAChange}
                  numberOfMonths={1}
                  locale={enUS}
                  className="p-0 w-[280px] period-a"
                  disabled={{ after: new Date() }}
                />
                <Calendar
                  mode="range"
                  month={monthB}
                  onMonthChange={setMonthB}
                  selected={tempPeriodB}
                  onSelect={handlePeriodBChange}
                  numberOfMonths={1}
                  locale={enUS}
                  className="p-0 w-[280px] period-b"
                  disabled={{ after: new Date() }}
                />
              </div>
            )}

            {/* Presets on right vertically */}
            <div className="flex flex-col justify-between h-[280px]">
              {presets.map((preset) => (
                <Button
                  key={preset.days}
                  variant={activePreset === preset.days ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePresetClick(preset.days)}
                  className={cn(
                    "text-sm h-8 px-3 min-w-[70px]",
                    activePreset === preset.days && "bg-primary text-primary-foreground"
                  )}
                  data-testid={`button-preset-${preset.days}`}
                >
                  {preset.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Alignment and buttons */}
          {mode === "compare" && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Label className="text-sm font-normal">Align periods</Label>
                <Switch
                  checked={alignmentEnabled}
                  onCheckedChange={setAlignmentEnabled}
                  data-testid="switch-alignment"
                />
                <span className="text-sm text-muted-foreground">By day of week</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleClear}
                  size="sm"
                  className="h-9"
                  data-testid="button-clear"
                >
                  Clear
                </Button>
                <Button
                  onClick={handleApply}
                  size="sm"
                  className="h-9"
                  data-testid="button-apply"
                >
                  Apply
                </Button>
              </div>
            </div>
          )}

          {/* Buttons for single mode */}
          {mode === "single" && (
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={handleClear}
                size="sm"
                className="h-9"
                data-testid="button-clear"
              >
                Clear
              </Button>
              <Button
                onClick={handleApply}
                size="sm"
                className="h-9"
                data-testid="button-apply"
              >
                Apply
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
