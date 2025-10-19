import { ChartType } from './chartValidationRules';

export interface MetricPreset {
  id: string;
  name: string;
  description: string;
  chartType: ChartType;
  metrics: string[];
}

export const METRIC_PRESETS: MetricPreset[] = [
  // ========== PIE CHART PRESETS ==========
  {
    id: 'pie_traffic_distribution',
    name: 'Распределение трафика',
    description: 'Сравнение охвата, показов и кликов',
    chartType: 'pie',
    metrics: ['impressions', 'reach', 'clicks', 'conversions'],
  },
  {
    id: 'pie_engagement_split',
    name: 'Структура вовлечения',
    description: 'Клики, конверсии и вовлечение',
    chartType: 'pie',
    metrics: ['clicks', 'unique_clicks', 'inline_link_clicks', 'conversions'],
  },
  {
    id: 'pie_budget_allocation',
    name: 'Распределение бюджета',
    description: 'Структура расходов',
    chartType: 'pie',
    metrics: ['spend', 'social_spend'],
  },
  {
    id: 'pie_revenue_sources',
    name: 'Источники дохода',
    description: 'Структура выручки',
    chartType: 'pie',
    metrics: ['revenue', 'conversion_values'],
  },
  {
    id: 'pie_video_views',
    name: 'Просмотры видео',
    description: 'Распределение просмотров видео',
    chartType: 'pie',
    metrics: ['video_play_actions', 'video_15_sec_watched_actions', 'video_30_sec_watched_actions', 'video_thruplay_watched_actions'],
  },

  // ========== FUNNEL CHART PRESETS ==========
  {
    id: 'funnel_full_conversion',
    name: 'Полная воронка конверсий',
    description: 'От показов до конверсий',
    chartType: 'funnel',
    metrics: ['impressions', 'reach', 'clicks', 'conversions'],
  },
  {
    id: 'funnel_engagement',
    name: 'Воронка вовлечения',
    description: 'От охвата до кликов',
    chartType: 'funnel',
    metrics: ['reach', 'clicks', 'inline_link_clicks', 'conversions'],
  },
  {
    id: 'funnel_unique_clicks',
    name: 'Воронка уникальных действий',
    description: 'Уникальный охват и клики',
    chartType: 'funnel',
    metrics: ['reach', 'unique_clicks', 'unique_inline_link_clicks', 'unique_conversions'],
  },
  {
    id: 'funnel_video_completion',
    name: 'Воронка просмотра видео',
    description: 'От начала до полного просмотра',
    chartType: 'funnel',
    metrics: ['video_play_actions', 'video_p25_watched_actions', 'video_p50_watched_actions', 'video_p75_watched_actions', 'video_p100_watched_actions'],
  },
  {
    id: 'funnel_video_short',
    name: 'Воронка видео (короткая)',
    description: '0% → 50% → 100%',
    chartType: 'funnel',
    metrics: ['video_play_actions', 'video_p50_watched_actions', 'video_p100_watched_actions'],
  },
  {
    id: 'funnel_link_to_purchase',
    name: 'От клика до покупки',
    description: 'Путь пользователя на сайте',
    chartType: 'funnel',
    metrics: ['inline_link_clicks', 'unique_inline_link_clicks', 'conversions'],
  },

  // ========== LINE CHART PRESETS ==========
  {
    id: 'line_performance_trends',
    name: 'Тренды эффективности',
    description: 'Динамика CTR, CR и ROAS',
    chartType: 'line',
    metrics: ['ctr', 'conversion_rate', 'roas'],
  },
  {
    id: 'line_traffic_growth',
    name: 'Рост трафика',
    description: 'Изменение показов, охвата и кликов',
    chartType: 'line',
    metrics: ['impressions', 'reach', 'clicks'],
  },
  {
    id: 'line_spend_revenue',
    name: 'Расходы и доход',
    description: 'Сравнение затрат и выручки',
    chartType: 'line',
    metrics: ['spend', 'revenue'],
  },
  {
    id: 'line_cost_efficiency',
    name: 'Стоимостная эффективность',
    description: 'Динамика стоимостных метрик',
    chartType: 'line',
    metrics: ['cpc', 'cpm', 'cost_per_conversion'],
  },
  {
    id: 'line_engagement_metrics',
    name: 'Метрики вовлечения',
    description: 'CTR и частота показов',
    chartType: 'line',
    metrics: ['ctr', 'unique_ctr', 'frequency'],
  },
  {
    id: 'line_video_performance',
    name: 'Эффективность видео',
    description: 'Показатели просмотров видео',
    chartType: 'line',
    metrics: ['video_view_per_impression', 'video_avg_time_watched_actions'],
  },
  {
    id: 'line_quality_scores',
    name: 'Показатели качества',
    description: 'Рейтинги и оценки',
    chartType: 'line',
    metrics: ['quality_ranking', 'engagement_rate_ranking', 'conversion_rate_ranking'],
  },

  // ========== BAR CHART PRESETS ==========
  {
    id: 'bar_campaign_performance',
    name: 'Эффективность кампаний',
    description: 'Сравнение показателей',
    chartType: 'bar',
    metrics: ['ctr', 'conversion_rate', 'roas'],
  },
  {
    id: 'bar_volume_comparison',
    name: 'Сравнение объемов',
    description: 'Показы, клики, конверсии',
    chartType: 'bar',
    metrics: ['impressions', 'clicks', 'conversions'],
  },
  {
    id: 'bar_cost_analysis',
    name: 'Анализ стоимости',
    description: 'Стоимостные показатели',
    chartType: 'bar',
    metrics: ['cpc', 'cpm', 'cost_per_conversion'],
  },
  {
    id: 'bar_revenue_vs_spend',
    name: 'Доход vs Расход',
    description: 'Сравнение бюджета и выручки',
    chartType: 'bar',
    metrics: ['spend', 'revenue'],
  },
  {
    id: 'bar_unique_vs_total',
    name: 'Уникальные vs Все',
    description: 'Сравнение уникальных и общих метрик',
    chartType: 'bar',
    metrics: ['clicks', 'unique_clicks', 'inline_link_clicks', 'unique_inline_link_clicks'],
  },
  {
    id: 'bar_video_milestones',
    name: 'Вехи просмотра видео',
    description: 'Достижение этапов просмотра',
    chartType: 'bar',
    metrics: ['video_p25_watched_actions', 'video_p50_watched_actions', 'video_p75_watched_actions', 'video_p100_watched_actions'],
  },

  // ========== AREA CHART PRESETS ==========
  {
    id: 'area_traffic_volume',
    name: 'Объем трафика',
    description: 'Показы, клики, охват и конверсии',
    chartType: 'area',
    metrics: ['impressions', 'reach', 'clicks', 'conversions'],
  },
  {
    id: 'area_budget_burn_rate',
    name: 'Динамика расходов',
    description: 'Скорость расходования бюджета',
    chartType: 'area',
    metrics: ['spend'],
  },
  {
    id: 'area_conversion_flow',
    name: 'Поток конверсий',
    description: 'Объем конверсий во времени',
    chartType: 'area',
    metrics: ['conversions', 'unique_conversions'],
  },
  {
    id: 'area_combined_traffic',
    name: 'Комбинированный трафик',
    description: 'Все метрики трафика',
    chartType: 'area',
    metrics: ['impressions', 'reach', 'clicks'],
  },
  {
    id: 'area_video_engagement',
    name: 'Вовлечение в видео',
    description: 'Просмотры видео во времени',
    chartType: 'area',
    metrics: ['video_play_actions', 'video_15_sec_watched_actions', 'video_thruplay_watched_actions'],
  },

  // ========== MIXED CHART PRESETS ==========
  {
    id: 'mixed_volume_performance',
    name: 'Объем + Эффективность',
    description: 'Показы (столбцы) и CTR (линия)',
    chartType: 'mixed',
    metrics: ['impressions', 'ctr'],
  },
  {
    id: 'mixed_spend_roi',
    name: 'Расходы + ROI',
    description: 'Бюджет (столбцы) и ROAS (линия)',
    chartType: 'mixed',
    metrics: ['spend', 'roas'],
  },
  {
    id: 'mixed_traffic_efficiency',
    name: 'Трафик + Эффективность',
    description: 'Клики (столбцы) и CPC (линия)',
    chartType: 'mixed',
    metrics: ['clicks', 'cpc'],
  },
  {
    id: 'mixed_conversions_cost',
    name: 'Конверсии + Стоимость',
    description: 'Конверсии (столбцы) и цена за конверсию (линия)',
    chartType: 'mixed',
    metrics: ['conversions', 'cost_per_conversion'],
  },
  {
    id: 'mixed_revenue_roas',
    name: 'Доход + ROAS',
    description: 'Выручка (столбцы) и окупаемость (линия)',
    chartType: 'mixed',
    metrics: ['revenue', 'purchase_roas'],
  },

  // ========== SCATTER CHART PRESETS ==========
  {
    id: 'scatter_cost_vs_results',
    name: 'Затраты vs Результаты',
    description: 'Корреляция расходов и конверсий',
    chartType: 'scatter',
    metrics: ['spend', 'conversions'],
  },
  {
    id: 'scatter_efficiency_analysis',
    name: 'Анализ эффективности',
    description: 'Связь CPC и CTR',
    chartType: 'scatter',
    metrics: ['cpc', 'ctr'],
  },
  {
    id: 'scatter_volume_quality',
    name: 'Объем vs Качество',
    description: 'Клики и коэффициент конверсии',
    chartType: 'scatter',
    metrics: ['clicks', 'conversion_rate'],
  },
  {
    id: 'scatter_reach_engagement',
    name: 'Охват vs Вовлечение',
    description: 'Связь охвата и частоты',
    chartType: 'scatter',
    metrics: ['reach', 'frequency'],
  },
  {
    id: 'scatter_impressions_ctr',
    name: 'Показы vs CTR',
    description: 'Зависимость показов и кликабельности',
    chartType: 'scatter',
    metrics: ['impressions', 'ctr'],
  },

  // ========== RADAR CHART PRESETS ==========
  {
    id: 'radar_performance_overview',
    name: 'Общая эффективность',
    description: 'Многомерный анализ показателей',
    chartType: 'radar',
    metrics: ['ctr', 'conversion_rate', 'roas', 'frequency'],
  },
  {
    id: 'radar_cost_efficiency_mix',
    name: 'Стоимостная эффективность',
    description: 'Сравнение стоимостных метрик',
    chartType: 'radar',
    metrics: ['cpc', 'cpm', 'cost_per_conversion'],
  },
  {
    id: 'radar_full_metrics_view',
    name: 'Полный обзор метрик',
    description: 'Все ключевые показатели',
    chartType: 'radar',
    metrics: ['ctr', 'cpc', 'roas', 'conversion_rate', 'frequency'],
  },
  {
    id: 'radar_quality_metrics',
    name: 'Показатели качества',
    description: 'Рейтинги объявлений',
    chartType: 'radar',
    metrics: ['quality_ranking', 'engagement_rate_ranking', 'conversion_rate_ranking'],
  },
  {
    id: 'radar_unique_metrics',
    name: 'Уникальные показатели',
    description: 'CTR уникальных действий',
    chartType: 'radar',
    metrics: ['unique_ctr', 'unique_inline_link_click_ctr', 'unique_outbound_clicks_ctr'],
  },
];

// Helper function to get presets by chart type
export function getPresetsByChartType(chartType: ChartType): MetricPreset[] {
  return METRIC_PRESETS.filter(preset => preset.chartType === chartType);
}

// Helper function to get preset by ID
export function getPresetById(id: string): MetricPreset | undefined {
  return METRIC_PRESETS.find(preset => preset.id === id);
}
