import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  ScatterChart,
  Scatter,
  ZAxis,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { ChartDataPoint, PieChartDataPoint } from "@/lib/chartDataUtils";
import type { ChartConfig } from "@/components/ui/chart";
import { ChartWarning } from "./ChartWarning";

const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

// Форматирование чисел с разделителями
const formatNumber = (value: number): string => {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  } else if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K`;
  }
  return value.toFixed(0);
};

// Форматирование для tooltip с разделителями тысяч
const formatTooltipNumber = (value: number): string => {
  return new Intl.NumberFormat('ru-RU').format(Math.round(value));
};

interface BaseChartProps {
  data: ChartDataPoint[];
  metricKeys: string[];
  metricLabels: Record<string, string>;
  showLegend?: boolean;
  showGrid?: boolean;
  showComparison?: boolean;
  warning?: string;
  warningReason?: string;
}

interface PieChartProps {
  data: PieChartDataPoint[];
  showLegend?: boolean;
  warning?: string;
  warningReason?: string;
}

export function LineChartWidget({
  data,
  metricKeys,
  metricLabels,
  showLegend = true,
  showGrid = true,
  showComparison = false,
  warning,
  warningReason,
}: BaseChartProps) {
  if (data.length === 0 || metricKeys.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const chartConfig: ChartConfig = metricKeys.reduce((acc, key, idx) => {
    acc[key] = {
      label: metricLabels[key] || key,
      color: CHART_COLORS[idx % CHART_COLORS.length],
    };
    if (showComparison) {
      acc[`${key}_prev`] = {
        label: `${metricLabels[key] || key} (Prev.)`,
        color: CHART_COLORS[idx % CHART_COLORS.length],
      };
    }
    return acc;
  }, {} as ChartConfig);

  return (
    <div className="h-full w-full relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="2 2" stroke="hsl(var(--border))" opacity={0.4} />}
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            minTickGap={30}
          />
          <YAxis 
            tickFormatter={formatNumber}
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            tickCount={15}
            width={50}
          />
          <Tooltip 
            content={({ active, payload }) => {
              if (!active || !payload || payload.length === 0) return null;
              return (
                <div className="rounded-lg border bg-background p-3 shadow-lg">
                  <p className="text-xs text-muted-foreground mb-2">{payload[0].payload.date}</p>
                  {payload.map((entry: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="font-medium">{entry.name}:</span>
                      <span className="font-mono">{formatTooltipNumber(entry.value)}</span>
                    </div>
                  ))}
                </div>
              );
            }}
          />
          {showLegend && <Legend align="left" wrapperStyle={{ fontSize: '12px' }} />}
          {metricKeys.map((key, idx) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={CHART_COLORS[idx % CHART_COLORS.length]}
              strokeWidth={3}
              dot={false}
              name={metricLabels[key] || key}
              isAnimationActive={false}
            />
          ))}
          {showComparison && metricKeys.map((key, idx) => (
            <Line
              key={`${key}_prev`}
              type="monotone"
              dataKey={`${key}_prev`}
              stroke={CHART_COLORS[idx % CHART_COLORS.length]}
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={false}
              name={`${metricLabels[key] || key} (Prev.)`}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarChartWidget({
  data,
  metricKeys,
  metricLabels,
  showLegend = true,
  showGrid = true,
  showComparison = false,
  warning,
  warningReason,
}: BaseChartProps) {
  if (data.length === 0 || metricKeys.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const chartConfig: ChartConfig = metricKeys.reduce((acc, key, idx) => {
    acc[key] = {
      label: metricLabels[key] || key,
      color: CHART_COLORS[idx % CHART_COLORS.length],
    };
    if (showComparison) {
      acc[`${key}_prev`] = {
        label: `${metricLabels[key] || key} (Prev.)`,
        color: CHART_COLORS[idx % CHART_COLORS.length],
      };
    }
    return acc;
  }, {} as ChartConfig);

  return (
    <div className="h-full w-full relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="2 2" stroke="hsl(var(--border))" opacity={0.4} />}
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            minTickGap={30}
          />
          <YAxis 
            tickFormatter={formatNumber}
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            tickCount={15}
            width={50}
          />
          <Tooltip 
            content={({ active, payload }) => {
              if (!active || !payload || payload.length === 0) return null;
              return (
                <div className="rounded-lg border bg-background p-3 shadow-lg">
                  <p className="text-xs text-muted-foreground mb-2">{payload[0].payload.date}</p>
                  {payload.map((entry: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="font-medium">{entry.name}:</span>
                      <span className="font-mono">{formatTooltipNumber(entry.value)}</span>
                    </div>
                  ))}
                </div>
              );
            }}
          />
          {showLegend && <Legend align="left" wrapperStyle={{ fontSize: '12px' }} />}
          {metricKeys.map((key, idx) => (
            <Bar
              key={key}
              dataKey={key}
              fill={CHART_COLORS[idx % CHART_COLORS.length]}
              name={metricLabels[key] || key}
              isAnimationActive={false}
            />
          ))}
          {showComparison && metricKeys.map((key, idx) => (
            <Bar
              key={`${key}_prev`}
              dataKey={`${key}_prev`}
              fill={CHART_COLORS[idx % CHART_COLORS.length]}
              fillOpacity={0.5}
              name={`${metricLabels[key] || key} (Prev.)`}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AreaChartWidget({
  data,
  metricKeys,
  metricLabels,
  showLegend = true,
  showGrid = true,
  showComparison = false,
  warning,
  warningReason,
}: BaseChartProps) {
  if (data.length === 0 || metricKeys.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const chartConfig: ChartConfig = metricKeys.reduce((acc, key, idx) => {
    acc[key] = {
      label: metricLabels[key] || key,
      color: CHART_COLORS[idx % CHART_COLORS.length],
    };
    if (showComparison) {
      acc[`${key}_prev`] = {
        label: `${metricLabels[key] || key} (Prev.)`,
        color: CHART_COLORS[idx % CHART_COLORS.length],
      };
    }
    return acc;
  }, {} as ChartConfig);

  return (
    <div className="h-full w-full relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="2 2" stroke="hsl(var(--border))" opacity={0.4} />}
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            minTickGap={30}
          />
          <YAxis 
            tickFormatter={formatNumber}
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            tickCount={15}
            width={50}
          />
          <Tooltip 
            content={({ active, payload }) => {
              if (!active || !payload || payload.length === 0) return null;
              return (
                <div className="rounded-lg border bg-background p-3 shadow-lg">
                  <p className="text-xs text-muted-foreground mb-2">{payload[0].payload.date}</p>
                  {payload.map((entry: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="font-medium">{entry.name}:</span>
                      <span className="font-mono">{formatTooltipNumber(entry.value)}</span>
                    </div>
                  ))}
                </div>
              );
            }}
          />
          {showLegend && <Legend align="left" wrapperStyle={{ fontSize: '12px' }} />}
          {metricKeys.map((key, idx) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stackId="1"
              stroke={CHART_COLORS[idx % CHART_COLORS.length]}
              strokeWidth={2}
              fill={CHART_COLORS[idx % CHART_COLORS.length]}
              fillOpacity={0.6}
              name={metricLabels[key] || key}
              isAnimationActive={false}
            />
          ))}
          {showComparison && metricKeys.map((key, idx) => (
            <Area
              key={`${key}_prev`}
              type="monotone"
              dataKey={`${key}_prev`}
              stackId="2"
              stroke={CHART_COLORS[idx % CHART_COLORS.length]}
              strokeWidth={2}
              fill={CHART_COLORS[idx % CHART_COLORS.length]}
              fillOpacity={0.3}
              strokeDasharray="5 5"
              name={`${metricLabels[key] || key} (Prev.)`}
              isAnimationActive={false}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PieChartWidget({ data, showLegend = true, warning, warningReason }: PieChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const chartConfig: ChartConfig = data.reduce((acc, item, idx) => {
    acc[item.name] = {
      label: item.name,
      color: CHART_COLORS[idx % CHART_COLORS.length],
    };
    return acc;
  }, {} as ChartConfig);

  return (
    <div className="h-full w-full relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <ChartContainer config={chartConfig} className="h-full w-full">
        <PieChart>
          <ChartTooltip
          content={({ active, payload }) => {
            if (!active || !payload || payload.length === 0) return null;
            const data = payload[0].payload;
            return (
              <div className="rounded-lg border bg-background p-2 shadow-sm">
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-[0.70rem] uppercase text-muted-foreground">
                    {data.name}
                  </span>
                  <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                    {data.value.toFixed(0)} ({data.percentage.toFixed(1)}%)
                  </span>
                </div>
              </div>
            );
          }}
        />
        {showLegend && <Legend align="left" />}
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          label={({ percentage }) => `${percentage.toFixed(1)}%`}
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={CHART_COLORS[index % CHART_COLORS.length]}
            />
          ))}
        </Pie>
      </PieChart>
      </ChartContainer>
    </div>
  );
}

interface MixedChartProps {
  data: ChartDataPoint[];
  lineMetrics: string[];
  barMetrics: string[];
  metricLabels: Record<string, string>;
  showLegend?: boolean;
  showGrid?: boolean;
  showComparison?: boolean;
  warning?: string;
  warningReason?: string;
}

export function MixedChartWidget({
  data,
  lineMetrics,
  barMetrics,
  metricLabels,
  showLegend = true,
  showGrid = true,
  showComparison = false,
  warning,
  warningReason,
}: MixedChartProps) {
  if (data.length === 0 || (lineMetrics.length === 0 && barMetrics.length === 0)) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const chartConfig: ChartConfig = {};
  
  barMetrics.forEach((key, idx) => {
    chartConfig[key] = {
      label: metricLabels[key] || key,
      color: CHART_COLORS[idx % CHART_COLORS.length],
    };
    if (showComparison) {
      chartConfig[`${key}_prev`] = {
        label: `${metricLabels[key] || key} (Prev.)`,
        color: CHART_COLORS[idx % CHART_COLORS.length],
      };
    }
  });
  
  lineMetrics.forEach((key, idx) => {
    const colorIdx = (barMetrics.length + idx) % CHART_COLORS.length;
    chartConfig[key] = {
      label: metricLabels[key] || key,
      color: CHART_COLORS[colorIdx],
    };
    if (showComparison) {
      chartConfig[`${key}_prev`] = {
        label: `${metricLabels[key] || key} (Prev.)`,
        color: CHART_COLORS[colorIdx],
      };
    }
  });

  return (
    <div className="h-full w-full relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
          {showGrid && <CartesianGrid strokeDasharray="2 2" stroke="hsl(var(--border))" opacity={0.4} />}
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            minTickGap={30}
          />
          <YAxis 
            tickFormatter={formatNumber}
            tick={{ fontSize: 11 }}
            stroke="hsl(var(--muted-foreground))"
            tickMargin={8}
            tickCount={15}
            width={50}
          />
          <Tooltip 
            content={({ active, payload }) => {
              if (!active || !payload || payload.length === 0) return null;
              return (
                <div className="rounded-lg border bg-background p-3 shadow-lg">
                  <p className="text-xs text-muted-foreground mb-2">{payload[0].payload.date}</p>
                  {payload.map((entry: any, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="font-medium">{entry.name}:</span>
                      <span className="font-mono">{formatTooltipNumber(entry.value)}</span>
                    </div>
                  ))}
                </div>
              );
            }}
          />
          {showLegend && <Legend align="left" wrapperStyle={{ fontSize: '12px' }} />}
          {barMetrics.map((key, idx) => (
            <Bar
              key={`bar-${key}`}
              dataKey={key}
              fill={CHART_COLORS[idx % CHART_COLORS.length]}
              name={metricLabels[key] || key}
              isAnimationActive={false}
            />
          ))}
          {showComparison && barMetrics.map((key, idx) => (
            <Bar
              key={`bar-${key}_prev`}
              dataKey={`${key}_prev`}
              fill={CHART_COLORS[idx % CHART_COLORS.length]}
              fillOpacity={0.5}
              name={`${metricLabels[key] || key} (Prev.)`}
              isAnimationActive={false}
            />
          ))}
          {lineMetrics.map((key, idx) => (
            <Line
              key={`line-${key}`}
              type="monotone"
              dataKey={key}
              stroke={CHART_COLORS[(barMetrics.length + idx) % CHART_COLORS.length]}
              strokeWidth={3}
              dot={false}
              name={metricLabels[key] || key}
              isAnimationActive={false}
            />
          ))}
          {showComparison && lineMetrics.map((key, idx) => (
            <Line
              key={`line-${key}_prev`}
              type="monotone"
              dataKey={`${key}_prev`}
              stroke={CHART_COLORS[(barMetrics.length + idx) % CHART_COLORS.length]}
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={false}
              name={`${metricLabels[key] || key} (Prev.)`}
              isAnimationActive={false}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

// Scatter Chart (Bubble Chart) Widget
interface ScatterChartProps {
  data: ChartDataPoint[];
  xKey: string;
  yKey: string;
  zKey?: string;
  metricLabels: Record<string, string>;
  showLegend?: boolean;
  showGrid?: boolean;
  showComparison?: boolean;
  warning?: string;
  warningReason?: string;
}

export function ScatterChartWidget({
  data,
  xKey,
  yKey,
  zKey,
  metricLabels,
  showLegend = true,
  showGrid = true,
  showComparison = false,
  warning,
  warningReason,
}: ScatterChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const chartConfig: ChartConfig = {
    [xKey]: {
      label: metricLabels[xKey] || xKey,
      color: CHART_COLORS[0],
    },
    [yKey]: {
      label: metricLabels[yKey] || yKey,
      color: CHART_COLORS[1],
    },
  };

  if (zKey) {
    chartConfig[zKey] = {
      label: metricLabels[zKey] || zKey,
      color: CHART_COLORS[2],
    };
  }

  // Create separate datasets for current and previous periods
  const currentData = data.map(row => ({
    [xKey]: row[xKey],
    [yKey]: row[yKey],
    ...(zKey && { [zKey]: row[zKey] }),
    date: row.date,
  }));

  const prevData = showComparison 
    ? data
        .filter(row => row[`${xKey}_prev`] !== undefined)
        .map(row => ({
          [xKey]: row[`${xKey}_prev`],
          [yKey]: row[`${yKey}_prev`],
          ...(zKey && { [zKey]: row[`${zKey}_prev`] }),
          date: row.date,
        }))
    : [];

  return (
    <div className="h-full w-full relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <ChartContainer config={chartConfig} className="h-full w-full">
        <ScatterChart>
          {showGrid && <CartesianGrid strokeDasharray="3 3" />}
        <XAxis 
          type="number" 
          dataKey={xKey} 
          name={metricLabels[xKey] || xKey}
        />
        <YAxis 
          type="number" 
          dataKey={yKey} 
          name={metricLabels[yKey] || yKey}
        />
        {zKey && <ZAxis type="number" dataKey={zKey} range={[50, 400]} name={metricLabels[zKey] || zKey} />}
        <ChartTooltip content={<ChartTooltipContent />} />
        {showLegend && <Legend align="left" />}
        <Scatter
          name={metricLabels[yKey] || yKey}
          data={currentData}
          fill={CHART_COLORS[0]}
        />
        {showComparison && prevData.length > 0 && (
          <Scatter
            name={`${metricLabels[yKey] || yKey} (Пред.)`}
            data={prevData}
            fill={CHART_COLORS[1]}
            shape="cross"
          />
        )}
      </ScatterChart>
      </ChartContainer>
    </div>
  );
}

// Radar Chart Widget
interface RadarChartProps {
  data: any[];
  metrics: string[];
  metricLabels: Record<string, string>;
  showLegend?: boolean;
  showComparison?: boolean;
  warning?: string;
  warningReason?: string;
}

export function RadarChartWidget({
  data,
  metrics,
  metricLabels,
  showLegend = true,
  showComparison = false,
  warning,
  warningReason,
}: RadarChartProps) {
  if (data.length === 0 || metrics.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const chartConfig: ChartConfig = metrics.reduce((acc, key, idx) => {
    acc[key] = {
      label: metricLabels[key] || key,
      color: CHART_COLORS[idx % CHART_COLORS.length],
    };
    return acc;
  }, {} as ChartConfig);

  return (
    <div className="h-full w-full relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <ChartContainer config={chartConfig} className="h-full w-full">
        <RadarChart data={data}>
          <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        {showLegend && <Legend align="left" />}
        {metrics.map((key, idx) => (
          <Radar
            key={key}
            name={metricLabels[key] || key}
            dataKey={key}
            stroke={CHART_COLORS[idx % CHART_COLORS.length]}
            fill={CHART_COLORS[idx % CHART_COLORS.length]}
            fillOpacity={key.includes('prev') ? 0.3 : 0.6}
            strokeDasharray={key.includes('prev') ? '5 5' : '0'}
          />
        ))}
      </RadarChart>
      </ChartContainer>
    </div>
  );
}

// Funnel Chart Widget (Custom implementation)
interface FunnelChartProps {
  data: { name: string; value: number; valuePrev?: number }[];
  showLegend?: boolean;
  showComparison?: boolean;
  warning?: string;
  warningReason?: string;
}

export function FunnelChartWidget({ data, showLegend = true, showComparison = false, warning, warningReason }: FunnelChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No data available
      </div>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value), ...(showComparison ? data.map(d => d.valuePrev || 0) : []));
  const total = data[0]?.value || 1;
  const totalPrev = data[0]?.valuePrev || 1;

  return (
    <div className="h-full w-full p-8 flex flex-col relative">
      {warning && <ChartWarning message={warning} reason={warningReason} />}
      <div className="flex-1 flex flex-col justify-center">
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const width = (item.value / maxValue) * 100;
          const dropoff = index > 0 ? ((data[index - 1].value - item.value) / data[index - 1].value) * 100 : 0;
          
          const percentagePrev = item.valuePrev ? (item.valuePrev / totalPrev) * 100 : 0;
          const widthPrev = item.valuePrev ? (item.valuePrev / maxValue) * 100 : 0;

          return (
            <div key={item.name} className="mb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground">{item.name}</span>
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <span>
                    {item.value.toLocaleString()} ({percentage.toFixed(1)}%)
                    {index > 0 && ` • -${dropoff.toFixed(1)}%`}
                  </span>
                  {showComparison && item.valuePrev !== undefined && (
                    <span className="opacity-70">
                      Пред: {item.valuePrev.toLocaleString()} ({percentagePrev.toFixed(1)}%)
                    </span>
                  )}
                </div>
              </div>
              <div className="relative h-12 flex items-center gap-1">
                <div
                  className="h-full rounded transition-all"
                  style={{
                    width: `${width}%`,
                    backgroundColor: CHART_COLORS[index % CHART_COLORS.length],
                  }}
                />
                {showComparison && item.valuePrev !== undefined && (
                  <div
                    className="h-full rounded transition-all opacity-50 border-2 border-dashed"
                    style={{
                      width: `${widthPrev}%`,
                      borderColor: CHART_COLORS[index % CHART_COLORS.length],
                      backgroundColor: 'transparent',
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      {showLegend && (
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t">
          {data.map((item, index) => (
            <div key={`legend-${item.name}`} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded"
                style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
              />
              <span className="text-xs text-muted-foreground">{item.name}</span>
            </div>
          ))}
          {showComparison && (
            <div className="flex items-center gap-2 ml-4">
              <div className="w-3 h-3 rounded border-2 border-dashed border-muted-foreground" />
              <span className="text-xs text-muted-foreground">Предыдущий период</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

