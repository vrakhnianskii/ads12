export type MetricType = 'absolute' | 'ratio' | 'percentage' | 'currency';
export type MetricCategory = 'traffic' | 'money' | 'performance';

export interface MetricDefinition {
  key: string;
  type: MetricType;
  category: MetricCategory;
  isSequential?: boolean;
}

export const METRIC_DEFINITIONS: Record<string, MetricDefinition> = {
  // Traffic & Delivery
  impressions: { key: 'impressions', type: 'absolute', category: 'traffic', isSequential: true },
  reach: { key: 'reach', type: 'absolute', category: 'traffic', isSequential: true },
  frequency: { key: 'frequency', type: 'ratio', category: 'performance' },
  full_view_impressions: { key: 'full_view_impressions', type: 'absolute', category: 'traffic' },
  full_view_reach: { key: 'full_view_reach', type: 'absolute', category: 'traffic' },
  
  // Spend & Costs
  spend: { key: 'spend', type: 'currency', category: 'money' },
  social_spend: { key: 'social_spend', type: 'currency', category: 'money' },
  cpm: { key: 'cpm', type: 'currency', category: 'performance' },
  cpp: { key: 'cpp', type: 'currency', category: 'performance' },
  cpc: { key: 'cpc', type: 'currency', category: 'performance' },
  
  // Results
  results: { key: 'results', type: 'absolute', category: 'traffic' },
  objective_results: { key: 'objective_results', type: 'absolute', category: 'traffic' },
  result_rate: { key: 'result_rate', type: 'percentage', category: 'performance' },
  objective_result_rate: { key: 'objective_result_rate', type: 'percentage', category: 'performance' },
  cost_per_result: { key: 'cost_per_result', type: 'currency', category: 'performance' },
  cost_per_objective_result: { key: 'cost_per_objective_result', type: 'currency', category: 'performance' },
  
  // All Clicks
  clicks: { key: 'clicks', type: 'absolute', category: 'traffic', isSequential: true },
  unique_clicks: { key: 'unique_clicks', type: 'absolute', category: 'traffic', isSequential: true },
  ctr: { key: 'ctr', type: 'percentage', category: 'performance' },
  unique_ctr: { key: 'unique_ctr', type: 'percentage', category: 'performance' },
  cost_per_unique_click: { key: 'cost_per_unique_click', type: 'currency', category: 'performance' },
  ad_click_actions: { key: 'ad_click_actions', type: 'absolute', category: 'traffic' },
  cost_per_ad_click: { key: 'cost_per_ad_click', type: 'currency', category: 'performance' },
  
  // Link Clicks
  inline_link_clicks: { key: 'inline_link_clicks', type: 'absolute', category: 'traffic', isSequential: true },
  unique_inline_link_clicks: { key: 'unique_inline_link_clicks', type: 'absolute', category: 'traffic', isSequential: true },
  inline_link_click_ctr: { key: 'inline_link_click_ctr', type: 'percentage', category: 'performance' },
  unique_inline_link_click_ctr: { key: 'unique_inline_link_click_ctr', type: 'percentage', category: 'performance' },
  cost_per_inline_link_click: { key: 'cost_per_inline_link_click', type: 'currency', category: 'performance' },
  cost_per_unique_inline_link_click: { key: 'cost_per_unique_inline_link_click', type: 'currency', category: 'performance' },
  unique_link_clicks_ctr: { key: 'unique_link_clicks_ctr', type: 'percentage', category: 'performance' },
  link_clicks_per_results: { key: 'link_clicks_per_results', type: 'ratio', category: 'performance' },
  
  // Outbound Clicks
  outbound_clicks: { key: 'outbound_clicks', type: 'absolute', category: 'traffic' },
  unique_outbound_clicks: { key: 'unique_outbound_clicks', type: 'absolute', category: 'traffic' },
  outbound_clicks_ctr: { key: 'outbound_clicks_ctr', type: 'percentage', category: 'performance' },
  unique_outbound_clicks_ctr: { key: 'unique_outbound_clicks_ctr', type: 'percentage', category: 'performance' },
  cost_per_outbound_click: { key: 'cost_per_outbound_click', type: 'currency', category: 'performance' },
  cost_per_unique_outbound_click: { key: 'cost_per_unique_outbound_click', type: 'currency', category: 'performance' },
  
  // Landing Pages
  landing_page_view_actions_per_link_click: { key: 'landing_page_view_actions_per_link_click', type: 'ratio', category: 'performance' },
  landing_page_view_per_link_click: { key: 'landing_page_view_per_link_click', type: 'percentage', category: 'performance' },
  cost_per_landing_page_view: { key: 'cost_per_landing_page_view', type: 'currency', category: 'performance' },
  landing_page_view_per_purchase_rate: { key: 'landing_page_view_per_purchase_rate', type: 'percentage', category: 'performance' },
  purchase_per_landing_page_view: { key: 'purchase_per_landing_page_view', type: 'ratio', category: 'performance' },
  
  // Website
  website_ctr: { key: 'website_ctr', type: 'percentage', category: 'performance' },
  
  // Conversions
  conversions: { key: 'conversions', type: 'absolute', category: 'traffic', isSequential: true },
  unique_conversions: { key: 'unique_conversions', type: 'absolute', category: 'traffic', isSequential: true },
  conversion_values: { key: 'conversion_values', type: 'currency', category: 'money' },
  cost_per_conversion: { key: 'cost_per_conversion', type: 'currency', category: 'performance' },
  cost_per_unique_conversion: { key: 'cost_per_unique_conversion', type: 'currency', category: 'performance' },
  conversion_rate_ranking: { key: 'conversion_rate_ranking', type: 'percentage', category: 'performance' },
  conversion_rate: { key: 'conversion_rate', type: 'percentage', category: 'performance' },
  
  // Actions
  actions: { key: 'actions', type: 'absolute', category: 'traffic' },
  unique_actions: { key: 'unique_actions', type: 'absolute', category: 'traffic' },
  action_values: { key: 'action_values', type: 'currency', category: 'money' },
  cost_per_action_type: { key: 'cost_per_action_type', type: 'currency', category: 'performance' },
  cost_per_unique_action_type: { key: 'cost_per_unique_action_type', type: 'currency', category: 'performance' },
  
  // Leads
  conversion_leads: { key: 'conversion_leads', type: 'absolute', category: 'traffic' },
  conversion_lead_rate: { key: 'conversion_lead_rate', type: 'percentage', category: 'performance' },
  cost_per_conversion_lead: { key: 'cost_per_conversion_lead', type: 'currency', category: 'performance' },
  
  // DDA
  dda_countby_convs: { key: 'dda_countby_convs', type: 'absolute', category: 'traffic' },
  cost_per_dda_countby_convs: { key: 'cost_per_dda_countby_convs', type: 'currency', category: 'performance' },
  dda_results: { key: 'dda_results', type: 'absolute', category: 'traffic' },
  
  // E-commerce & Revenue
  revenue: { key: 'revenue', type: 'currency', category: 'money' },
  purchase_roas: { key: 'purchase_roas', type: 'ratio', category: 'performance' },
  roas: { key: 'roas', type: 'ratio', category: 'performance' },
  mobile_app_purchase_roas: { key: 'mobile_app_purchase_roas', type: 'ratio', category: 'performance' },
  website_purchase_roas: { key: 'website_purchase_roas', type: 'ratio', category: 'performance' },
  purchases_per_link_click: { key: 'purchases_per_link_click', type: 'ratio', category: 'performance' },
  average_purchases_conversion_value: { key: 'average_purchases_conversion_value', type: 'currency', category: 'money' },
  
  // Products
  product_views: { key: 'product_views', type: 'absolute', category: 'traffic' },
  converted_product_quantity: { key: 'converted_product_quantity', type: 'absolute', category: 'traffic' },
  converted_product_value: { key: 'converted_product_value', type: 'currency', category: 'money' },
  
  // Video Metrics - ВОРОНКА!
  video_play_actions: { key: 'video_play_actions', type: 'absolute', category: 'traffic', isSequential: true },
  video_p25_watched_actions: { key: 'video_p25_watched_actions', type: 'absolute', category: 'traffic', isSequential: true },
  video_p50_watched_actions: { key: 'video_p50_watched_actions', type: 'absolute', category: 'traffic', isSequential: true },
  video_p75_watched_actions: { key: 'video_p75_watched_actions', type: 'absolute', category: 'traffic', isSequential: true },
  video_p95_watched_actions: { key: 'video_p95_watched_actions', type: 'absolute', category: 'traffic', isSequential: true },
  video_p100_watched_actions: { key: 'video_p100_watched_actions', type: 'absolute', category: 'traffic', isSequential: true },
  video_view_per_impression: { key: 'video_view_per_impression', type: 'percentage', category: 'performance' },
  video_avg_time_watched_actions: { key: 'video_avg_time_watched_actions', type: 'ratio', category: 'performance' },
  video_time_watched_actions: { key: 'video_time_watched_actions', type: 'absolute', category: 'traffic' },
  video_15_sec_watched_actions: { key: 'video_15_sec_watched_actions', type: 'absolute', category: 'traffic' },
  unique_video_view_15_sec: { key: 'unique_video_view_15_sec', type: 'absolute', category: 'traffic' },
  cost_per_15_sec_video_view: { key: 'cost_per_15_sec_video_view', type: 'currency', category: 'performance' },
  video_30_sec_watched_actions: { key: 'video_30_sec_watched_actions', type: 'absolute', category: 'traffic' },
  video_continuous_2_sec_watched_actions: { key: 'video_continuous_2_sec_watched_actions', type: 'absolute', category: 'traffic' },
  unique_video_continuous_2_sec_watched_actions: { key: 'unique_video_continuous_2_sec_watched_actions', type: 'absolute', category: 'traffic' },
  cost_per_2_sec_continuous_video_view: { key: 'cost_per_2_sec_continuous_video_view', type: 'currency', category: 'performance' },
  video_thruplay_watched_actions: { key: 'video_thruplay_watched_actions', type: 'absolute', category: 'traffic' },
  cost_per_thruplay: { key: 'cost_per_thruplay', type: 'currency', category: 'performance' },
  
  // Engagement
  inline_post_engagement: { key: 'inline_post_engagement', type: 'absolute', category: 'traffic' },
  cost_per_inline_post_engagement: { key: 'cost_per_inline_post_engagement', type: 'currency', category: 'performance' },
  
  // Quality
  quality_ranking: { key: 'quality_ranking', type: 'percentage', category: 'performance' },
  engagement_rate_ranking: { key: 'engagement_rate_ranking', type: 'percentage', category: 'performance' },
  estimated_ad_recallers: { key: 'estimated_ad_recallers', type: 'absolute', category: 'traffic' },
  cost_per_estimated_ad_recallers: { key: 'cost_per_estimated_ad_recallers', type: 'currency', category: 'performance' },
  estimated_ad_recall_rate: { key: 'estimated_ad_recall_rate', type: 'percentage', category: 'performance' },
};

export type ChartType = 'line' | 'bar' | 'area' | 'pie' | 'mixed' | 'scatter' | 'radar' | 'funnel';

export interface ChartValidationRule {
  allowedMetricTypes?: MetricType[];
  allowedCategories?: MetricCategory[];
  requireSameCategory?: boolean;
  maxMetrics?: number;
  minMetrics?: number;
  requireSequential?: boolean;
  warningMessage?: string;
}

export const CHART_VALIDATION_RULES: Record<ChartType, ChartValidationRule> = {
  line: {
    warningMessage: 'Рекомендуется использовать не более 4-5 метрик для читаемости графика',
  },
  bar: {
    warningMessage: 'Рекомендуется использовать не более 4-5 метрик для читаемости графика',
  },
  area: {
    warningMessage: 'Рекомендуется использовать не более 3-4 метрик для читаемости графика',
  },
  pie: {
    allowedMetricTypes: ['absolute', 'currency'],
    requireSameCategory: true,
    maxMetrics: 6,
    warningMessage: 'Круговая диаграмма требует метрики ОДНОЙ категории (трафик ИЛИ деньги, но не вместе). Коэффициенты (CTR, CPC, Frequency) нельзя суммировать. Отображаются только метрики доминирующей категории (макс. 6).',
  },
  mixed: {
    maxMetrics: 4,
    warningMessage: 'Комбинированный график рекомендуется использовать для 2-4 метрик разных типов',
  },
  scatter: {
    minMetrics: 2,
    maxMetrics: 3,
    warningMessage: 'Диаграмма рассеяния требует 2 метрики (X, Y) или 3 метрики (X, Y, размер точки). Используется для анализа корреляции между показателями.',
  },
  radar: {
    minMetrics: 3,
    maxMetrics: 6,
    warningMessage: 'Лепестковая диаграмма оптимальна для сравнения 3-6 метрик одновременно. Слишком много метрик снижают читаемость.',
  },
  funnel: {
    allowedMetricTypes: ['absolute', 'currency'],
    requireSequential: true,
    minMetrics: 3,
    maxMetrics: 6,
    warningMessage: 'Воронка подходит только для последовательных этапов конверсии (Impressions → Reach → Clicks → Conversions). Выбраны неподходящие или недостаточно метрик.',
  },
};

export interface ValidationResult {
  isValid: boolean;
  filteredMetrics: string[];
  warning?: string;
  reason?: string;
}

export function validateMetricsForChart(
  chartType: ChartType,
  selectedMetrics: string[]
): ValidationResult {
  const rule = CHART_VALIDATION_RULES[chartType];
  const result: ValidationResult = {
    isValid: true,
    filteredMetrics: [...selectedMetrics],
  };

  const unknownMetrics = selectedMetrics.filter(m => !METRIC_DEFINITIONS[m]);
  if (unknownMetrics.length > 0) {
    console.warn('[Chart Validation] Unknown metrics detected:', unknownMetrics);
    result.filteredMetrics = selectedMetrics.filter(m => METRIC_DEFINITIONS[m]);
    if (result.filteredMetrics.length === 0) {
      result.isValid = false;
      result.warning = 'Выбранные метрики не определены в системе';
      result.reason = `Неизвестные метрики: ${unknownMetrics.join(', ')}`;
      return result;
    }
    result.warning = `Некоторые метрики пропущены: ${unknownMetrics.join(', ')}`;
    result.reason = 'Метрики не найдены в системе валидации';
  }

  if (rule.minMetrics && selectedMetrics.length < rule.minMetrics) {
    result.isValid = false;
    result.warning = rule.warningMessage;
    result.reason = `Минимум ${rule.minMetrics} метрик требуется для ${getChartTypeName(chartType)}`;
    result.filteredMetrics = [];
    return result;
  }

  if (rule.allowedMetricTypes) {
    result.filteredMetrics = selectedMetrics.filter(metric => {
      const def = METRIC_DEFINITIONS[metric];
      return def && rule.allowedMetricTypes!.includes(def.type);
    });

    if (result.filteredMetrics.length === 0) {
      result.isValid = false;
      result.warning = rule.warningMessage;
      result.reason = `Нет подходящих метрик для ${getChartTypeName(chartType)}`;
      return result;
    }

    if (result.filteredMetrics.length !== selectedMetrics.length) {
      result.warning = rule.warningMessage;
      result.reason = `Некоторые метрики не подходят для ${getChartTypeName(chartType)}`;
    }
  }

  if (rule.requireSameCategory && result.filteredMetrics.length > 0) {
    const categoryCounts: Record<MetricCategory, number> = { traffic: 0, money: 0, performance: 0 };
    result.filteredMetrics.forEach(metric => {
      const def = METRIC_DEFINITIONS[metric];
      if (def) {
        categoryCounts[def.category]++;
      }
    });

    const dominantCategory = (Object.entries(categoryCounts)
      .sort(([, a], [, b]) => b - a)[0]?.[0]) as MetricCategory;

    const sameCategory = result.filteredMetrics.filter(metric => {
      const def = METRIC_DEFINITIONS[metric];
      return def && def.category === dominantCategory;
    });

    if (sameCategory.length !== result.filteredMetrics.length) {
      result.warning = rule.warningMessage;
      result.reason = `Отфильтрованы метрики других категорий. Показаны только: ${getCategoryName(dominantCategory)}`;
      result.filteredMetrics = sameCategory;
    }
  }

  if (rule.requireSequential) {
    const sequentialMetrics = result.filteredMetrics.filter(metric => {
      const def = METRIC_DEFINITIONS[metric];
      return def?.isSequential;
    });

    if (sequentialMetrics.length < (rule.minMetrics || 0)) {
      result.isValid = false;
      result.warning = rule.warningMessage;
      result.reason = `Воронка требует последовательные этапы конверсии`;
      result.filteredMetrics = [];
      return result;
    }

    result.filteredMetrics = sequentialMetrics;
    if (sequentialMetrics.length !== selectedMetrics.length) {
      result.warning = rule.warningMessage;
      result.reason = 'Отфильтрованы метрики, не являющиеся этапами воронки';
    }
  }

  if (rule.maxMetrics && result.filteredMetrics.length > rule.maxMetrics) {
    result.filteredMetrics = result.filteredMetrics.slice(0, rule.maxMetrics);
    result.warning = rule.warningMessage;
    result.reason = `Отображаются только первые ${rule.maxMetrics} метрик`;
  }

  return result;
}

function getChartTypeName(chartType: ChartType): string {
  const names: Record<ChartType, string> = {
    line: 'линейного графика',
    bar: 'столбчатого графика',
    area: 'графика с областью',
    pie: 'круговой диаграммы',
    mixed: 'комбинированного графика',
    scatter: 'диаграммы рассеяния',
    radar: 'лепестковой диаграммы',
    funnel: 'воронки конверсии',
  };
  return names[chartType] || chartType;
}

function getCategoryName(category: MetricCategory): string {
  const names: Record<MetricCategory, string> = {
    traffic: 'Трафик (Impressions, Clicks, Reach, Conversions)',
    money: 'Деньги (Spend, Revenue)',
    performance: 'Эффективность (CTR, CPC, ROAS, Frequency)',
  };
  return names[category] || category;
}

export function getMetricType(metricKey: string): MetricType | undefined {
  return METRIC_DEFINITIONS[metricKey]?.type;
}

export function isAbsoluteMetric(metricKey: string): boolean {
  const type = getMetricType(metricKey);
  return type === 'absolute' || type === 'currency';
}

export function isSequentialMetric(metricKey: string): boolean {
  return METRIC_DEFINITIONS[metricKey]?.isSequential || false;
}
