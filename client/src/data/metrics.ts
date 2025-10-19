export interface Metric {
  id: string;
  name: string;
  description?: string;
}

export interface MetricSubcategory {
  name: string;
  metrics: Metric[];
}

export interface MetricCategory {
  id: string;
  name: string;
  icon: string;
  subcategories?: MetricSubcategory[];
  metrics?: Metric[];
}

export const metricCategories: MetricCategory[] = [
  {
    id: 'core',
    name: 'Performance',
    icon: 'BarChart3',
    subcategories: [
      {
        name: 'Delivery',
        metrics: [
          { id: 'impressions', name: 'Impressions' },
          { id: 'reach', name: 'Reach' },
          { id: 'frequency', name: 'Frequency' },
          { id: 'full_view_impressions', name: 'Full View Impressions' },
          { id: 'full_view_reach', name: 'Full View Reach' },
        ],
      },
      {
        name: 'Spend & Costs',
        metrics: [
          { id: 'spend', name: 'Spend' },
          { id: 'social_spend', name: 'Social Spend' },
          { id: 'cpm', name: 'CPM' },
          { id: 'cpp', name: 'CPP' },
          { id: 'cpc', name: 'CPC' },
        ],
      },
      {
        name: 'Results',
        metrics: [
          { id: 'results', name: 'Results' },
          { id: 'objective_results', name: 'Objective Results' },
          { id: 'result_rate', name: 'Result Rate' },
          { id: 'objective_result_rate', name: 'Objective Result Rate' },
          { id: 'cost_per_result', name: 'Cost per Result' },
          { id: 'cost_per_objective_result', name: 'Cost per Objective Result' },
        ],
      },
    ],
  },
  {
    id: 'clicks',
    name: 'Clicks & Traffic',
    icon: 'MousePointerClick',
    subcategories: [
      {
        name: 'All Clicks',
        metrics: [
          { id: 'clicks', name: 'Clicks' },
          { id: 'unique_clicks', name: 'Unique Clicks' },
          { id: 'ctr', name: 'CTR' },
          { id: 'unique_ctr', name: 'Unique CTR' },
          { id: 'cost_per_unique_click', name: 'Cost per Unique Click' },
          { id: 'ad_click_actions', name: 'Ad Click Actions' },
          { id: 'cost_per_ad_click', name: 'Cost per Ad Click' },
        ],
      },
      {
        name: 'Link Clicks',
        metrics: [
          { id: 'inline_link_clicks', name: 'Inline Link Clicks' },
          { id: 'unique_inline_link_clicks', name: 'Unique Inline Link Clicks' },
          { id: 'inline_link_click_ctr', name: 'Inline Link Click CTR' },
          { id: 'unique_inline_link_click_ctr', name: 'Unique Inline Link Click CTR' },
          { id: 'cost_per_inline_link_click', name: 'Cost per Inline Link Click' },
          { id: 'cost_per_unique_inline_link_click', name: 'Cost per Unique Inline Link Click' },
          { id: 'unique_link_clicks_ctr', name: 'Unique Link Clicks CTR' },
          { id: 'link_clicks_per_results', name: 'Link Clicks per Results' },
        ],
      },
      {
        name: 'Outbound Clicks',
        metrics: [
          { id: 'outbound_clicks', name: 'Outbound Clicks' },
          { id: 'unique_outbound_clicks', name: 'Unique Outbound Clicks' },
          { id: 'outbound_clicks_ctr', name: 'Outbound Clicks CTR' },
          { id: 'unique_outbound_clicks_ctr', name: 'Unique Outbound Clicks CTR' },
          { id: 'cost_per_outbound_click', name: 'Cost per Outbound Click' },
          { id: 'cost_per_unique_outbound_click', name: 'Cost per Unique Outbound Click' },
        ],
      },
      {
        name: 'Landing Pages',
        metrics: [
          { id: 'landing_page_view_actions_per_link_click', name: 'Landing Page Views per Link Click' },
          { id: 'landing_page_view_per_link_click', name: 'Landing Page View Rate' },
          { id: 'cost_per_landing_page_view', name: 'Cost per Landing Page View' },
          { id: 'landing_page_view_per_purchase_rate', name: 'LPV to Purchase Rate' },
          { id: 'purchase_per_landing_page_view', name: 'Purchases per Landing Page View' },
        ],
      },
      {
        name: 'Website',
        metrics: [
          { id: 'website_ctr', name: 'Website CTR' },
        ],
      },
    ],
  },
  {
    id: 'conversions',
    name: 'Conversions',
    icon: 'Target',
    subcategories: [
      {
        name: 'General',
        metrics: [
          { id: 'conversions', name: 'Conversions' },
          { id: 'unique_conversions', name: 'Unique Conversions' },
          { id: 'conversion_values', name: 'Conversion Values' },
          { id: 'cost_per_conversion', name: 'Cost per Conversion' },
          { id: 'cost_per_unique_conversion', name: 'Cost per Unique Conversion' },
          { id: 'conversion_rate_ranking', name: 'Conversion Rate Ranking' },
        ],
      },
      {
        name: 'Actions',
        metrics: [
          { id: 'actions', name: 'Actions' },
          { id: 'unique_actions', name: 'Unique Actions' },
          { id: 'action_values', name: 'Action Values' },
          { id: 'cost_per_action_type', name: 'Cost per Action Type' },
          { id: 'cost_per_unique_action_type', name: 'Cost per Unique Action Type' },
        ],
      },
      {
        name: 'Leads',
        metrics: [
          { id: 'conversion_leads', name: 'Conversion Leads' },
          { id: 'conversion_lead_rate', name: 'Conversion Lead Rate' },
          { id: 'cost_per_conversion_lead', name: 'Cost per Conversion Lead' },
        ],
      },
      {
        name: 'DDA (Data-Driven Attribution)',
        metrics: [
          { id: 'dda_countby_convs', name: 'DDA Conversions Count' },
          { id: 'cost_per_dda_countby_convs', name: 'Cost per DDA Conversion' },
          { id: 'dda_results', name: 'DDA Results' },
        ],
      },
    ],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    icon: 'ShoppingCart',
    subcategories: [
      {
        name: 'Purchases',
        metrics: [
          { id: 'purchase_roas', name: 'Purchase ROAS' },
          { id: 'mobile_app_purchase_roas', name: 'Mobile App Purchase ROAS' },
          { id: 'website_purchase_roas', name: 'Website Purchase ROAS' },
          { id: 'purchases_per_link_click', name: 'Purchases per Link Click' },
          { id: 'average_purchases_conversion_value', name: 'Avg Purchase Conversion Value' },
        ],
      },
      {
        name: 'Catalog',
        metrics: [
          { id: 'catalog_segment_actions', name: 'Catalog Segment Actions' },
          { id: 'catalog_segment_value', name: 'Catalog Segment Value' },
          { id: 'catalog_segment_value_mobile_purchase_roas', name: 'Catalog Mobile ROAS' },
          { id: 'catalog_segment_value_omni_purchase_roas', name: 'Catalog Omni ROAS' },
          { id: 'catalog_segment_value_website_purchase_roas', name: 'Catalog Website ROAS' },
        ],
      },
      {
        name: 'Product Performance',
        metrics: [
          { id: 'product_views', name: 'Product Views' },
          { id: 'converted_product_quantity', name: 'Converted Product Quantity' },
          { id: 'converted_product_value', name: 'Converted Product Value' },
        ],
      },
      {
        name: 'Converted Products - Mobile',
        metrics: [
          { id: 'converted_product_app_custom_event_fb_mobile_purchase', name: 'Mobile Purchases' },
          { id: 'converted_product_app_custom_event_fb_mobile_purchase_value', name: 'Mobile Purchase Value' },
        ],
      },
      {
        name: 'Converted Products - Website',
        metrics: [
          { id: 'converted_product_website_pixel_purchase', name: 'Website Purchases' },
          { id: 'converted_product_website_pixel_purchase_value', name: 'Website Purchase Value' },
        ],
      },
      {
        name: 'Converted Products - Offline',
        metrics: [
          { id: 'converted_product_offline_purchase', name: 'Offline Purchases' },
          { id: 'converted_product_offline_purchase_value', name: 'Offline Purchase Value' },
        ],
      },
      {
        name: 'Converted Products - Omni',
        metrics: [
          { id: 'converted_product_omni_purchase', name: 'Omni Purchases' },
          { id: 'converted_product_omni_purchase_values', name: 'Omni Purchase Values' },
        ],
      },
      {
        name: 'Promoted Products - Mobile',
        metrics: [
          { id: 'converted_promoted_product_app_custom_event_fb_mobile_purchase', name: 'Mobile Purchases' },
          { id: 'converted_promoted_product_app_custom_event_fb_mobile_purchase_value', name: 'Mobile Purchase Value' },
        ],
      },
      {
        name: 'Promoted Products - Website',
        metrics: [
          { id: 'converted_promoted_product_website_pixel_purchase', name: 'Website Purchases' },
          { id: 'converted_promoted_product_website_pixel_purchase_value', name: 'Website Purchase Value' },
        ],
      },
      {
        name: 'Promoted Products - Offline',
        metrics: [
          { id: 'converted_promoted_product_offline_purchase', name: 'Offline Purchases' },
          { id: 'converted_promoted_product_offline_purchase_value', name: 'Offline Purchase Value' },
        ],
      },
      {
        name: 'Promoted Products - Omni',
        metrics: [
          { id: 'converted_promoted_product_omni_purchase', name: 'Omni Purchases' },
          { id: 'converted_promoted_product_omni_purchase_values', name: 'Omni Purchase Values' },
        ],
      },
      {
        name: 'Promoted Products - General',
        metrics: [
          { id: 'converted_promoted_product_quantity', name: 'Promoted Product Quantity' },
          { id: 'converted_promoted_product_value', name: 'Promoted Product Value' },
        ],
      },
      {
        name: 'Shops',
        metrics: [
          { id: 'shops_assisted_purchases', name: 'Shops Assisted Purchases' },
        ],
      },
    ],
  },
  {
    id: 'engagement',
    name: 'Engagement',
    icon: 'Heart',
    subcategories: [
      {
        name: 'Post Engagement',
        metrics: [
          { id: 'inline_post_engagement', name: 'Inline Post Engagement' },
          { id: 'cost_per_inline_post_engagement', name: 'Cost per Inline Post Engagement' },
        ],
      },
      {
        name: 'Interactive',
        metrics: [
          { id: 'interactive_component_tap', name: 'Interactive Component Taps' },
        ],
      },
      {
        name: 'Instagram',
        metrics: [
          { id: 'instagram_upcoming_event_reminders_set', name: 'Instagram Event Reminders' },
        ],
      },
    ],
  },
  {
    id: 'video',
    name: 'Video',
    icon: 'Video',
    subcategories: [
      {
        name: 'Video Views',
        metrics: [
          { id: 'video_play_actions', name: 'Video Plays' },
          { id: 'video_view_per_impression', name: 'Video Views per Impression' },
        ],
      },
      {
        name: 'Watch Time',
        metrics: [
          { id: 'video_avg_time_watched_actions', name: 'Avg Time Watched' },
          { id: 'video_time_watched_actions', name: 'Total Time Watched' },
        ],
      },
      {
        name: 'Video Completion',
        metrics: [
          { id: 'video_p25_watched_actions', name: 'Watched to 25%' },
          { id: 'video_p50_watched_actions', name: 'Watched to 50%' },
          { id: 'video_p75_watched_actions', name: 'Watched to 75%' },
          { id: 'video_p95_watched_actions', name: 'Watched to 95%' },
          { id: 'video_p100_watched_actions', name: 'Watched to 100%' },
        ],
      },
      {
        name: 'Video Engagement',
        metrics: [
          { id: 'video_15_sec_watched_actions', name: '15 Sec Watched' },
          { id: 'unique_video_view_15_sec', name: 'Unique 15 Sec Views' },
          { id: 'cost_per_15_sec_video_view', name: 'Cost per 15 Sec View' },
          { id: 'video_30_sec_watched_actions', name: '30 Sec Watched' },
        ],
      },
      {
        name: 'Continuous Views',
        metrics: [
          { id: 'video_continuous_2_sec_watched_actions', name: '2 Sec Continuous Views' },
          { id: 'unique_video_continuous_2_sec_watched_actions', name: 'Unique 2 Sec Continuous Views' },
          { id: 'cost_per_2_sec_continuous_video_view', name: 'Cost per 2 Sec View' },
        ],
      },
      {
        name: 'ThruPlay',
        metrics: [
          { id: 'video_thruplay_watched_actions', name: 'ThruPlays' },
          { id: 'cost_per_thruplay', name: 'Cost per ThruPlay' },
        ],
      },
      {
        name: 'Retention Analytics',
        metrics: [
          { id: 'video_play_curve_actions', name: 'Video Play Curve' },
          { id: 'video_play_retention_graph_actions', name: 'Retention Graph' },
          { id: 'video_play_retention_0_to_15s_actions', name: 'Retention 0-15s' },
          { id: 'video_play_retention_20_to_60s_actions', name: 'Retention 20-60s' },
        ],
      },
    ],
  },
  {
    id: 'creatives',
    name: 'Creative Formats',
    icon: 'Sparkles',
    subcategories: [
      {
        name: 'Instant Experience',
        metrics: [
          { id: 'instant_experience_clicks_to_open', name: 'Clicks to Open' },
          { id: 'instant_experience_clicks_to_start', name: 'Clicks to Start' },
          { id: 'instant_experience_outbound_clicks', name: 'Outbound Clicks' },
        ],
      },
      {
        name: 'Canvas',
        metrics: [
          { id: 'canvas_avg_view_time', name: 'Avg View Time' },
          { id: 'canvas_avg_view_percent', name: 'Avg View Percent' },
        ],
      },
      {
        name: 'Other',
        metrics: [
          { id: 'total_card_view', name: 'Total Card Views' },
        ],
      },
    ],
  },
  {
    id: 'messaging',
    name: 'Messaging',
    icon: 'MessageSquare',
    subcategories: [
      {
        name: 'Delivery',
        metrics: [
          { id: 'marketing_messages_sent', name: 'Messages Sent' },
          { id: 'marketing_messages_delivered', name: 'Messages Delivered' },
          { id: 'marketing_messages_delivery_rate', name: 'Delivery Rate' },
          { id: 'marketing_messages_cost_per_delivered', name: 'Cost per Delivered' },
        ],
      },
      {
        name: 'Engagement',
        metrics: [
          { id: 'marketing_messages_read', name: 'Messages Read' },
          { id: 'marketing_messages_read_rate', name: 'Read Rate' },
          { id: 'marketing_messages_read_rate_benchmark', name: 'Read Rate Benchmark' },
          { id: 'marketing_messages_media_view_rate', name: 'Media View Rate' },
        ],
      },
      {
        name: 'Link Clicks',
        metrics: [
          { id: 'marketing_messages_link_btn_click', name: 'Link Button Clicks' },
          { id: 'marketing_messages_link_btn_click_rate', name: 'Link Click Rate' },
          { id: 'marketing_messages_click_rate_benchmark', name: 'Click Rate Benchmark' },
          { id: 'marketing_messages_cost_per_link_btn_click', name: 'Cost per Link Click' },
        ],
      },
      {
        name: 'Quick Replies',
        metrics: [
          { id: 'marketing_messages_quick_reply_btn_click', name: 'Quick Reply Clicks' },
          { id: 'marketing_messages_quick_reply_btn_click_rate', name: 'Quick Reply Rate' },
          { id: 'marketing_messages_phone_call_btn_click_rate', name: 'Phone Call Button Rate' },
        ],
      },
      {
        name: 'Conversions',
        metrics: [
          { id: 'marketing_messages_website_add_to_cart', name: 'Add to Cart' },
          { id: 'marketing_messages_website_initiate_checkout', name: 'Initiate Checkout' },
          { id: 'marketing_messages_website_purchase', name: 'Purchases' },
          { id: 'marketing_messages_website_purchase_values', name: 'Purchase Values' },
        ],
      },
      {
        name: 'Spend',
        metrics: [
          { id: 'marketing_messages_spend', name: 'Messaging Spend' },
          { id: 'marketing_messages_spend_currency', name: 'Spend Currency' },
        ],
      },
      {
        name: 'On-Site Messaging',
        metrics: [
          { id: 'onsite_conversion_messaging_detected_purchase_deduped', name: 'On-Site Purchases (Deduped)' },
        ],
      },
    ],
  },
  {
    id: 'quality',
    name: 'Quality & Rankings',
    icon: 'Gauge',
    subcategories: [
      {
        name: 'Quality Scores',
        metrics: [
          { id: 'quality_ranking', name: 'Quality Ranking' },
          { id: 'engagement_rate_ranking', name: 'Engagement Rate Ranking' },
        ],
      },
      {
        name: 'Ad Recall',
        metrics: [
          { id: 'estimated_ad_recallers', name: 'Estimated Ad Recallers' },
          { id: 'estimated_ad_recallers_lower_bound', name: 'Est. Recallers (Lower)' },
          { id: 'estimated_ad_recallers_upper_bound', name: 'Est. Recallers (Upper)' },
          { id: 'cost_per_estimated_ad_recallers', name: 'Cost per Ad Recaller' },
          { id: 'estimated_ad_recall_rate', name: 'Est. Ad Recall Rate' },
          { id: 'estimated_ad_recall_rate_lower_bound', name: 'Est. Recall Rate (Lower)' },
          { id: 'estimated_ad_recall_rate_upper_bound', name: 'Est. Recall Rate (Upper)' },
        ],
      },
      {
        name: 'Performance Indicators',
        metrics: [
          { id: 'result_values_performance_indicator', name: 'Result Values Indicator' },
        ],
      },
    ],
  },
  {
    id: 'attribution',
    name: 'Attribution',
    icon: 'Share2',
    subcategories: [
      {
        name: 'Impressions',
        metrics: [
          { id: 'ad_impression_actions', name: 'Ad Impression Actions' },
          { id: 'cost_per_one_thousand_ad_impression', name: 'Cost per 1000 Ad Impressions' },
        ],
      },
      {
        name: 'Postbacks',
        metrics: [
          { id: 'total_postbacks', name: 'Total Postbacks' },
          { id: 'total_postbacks_detailed', name: 'Total Postbacks (Detailed)' },
          { id: 'total_postbacks_detailed_v4', name: 'Total Postbacks V4' },
        ],
      },
    ],
  },
  {
    id: 'calculated',
    name: 'Calculate Metric',
    icon: 'SquareFunction',
    subcategories: [
      {
        name: 'Create',
        metrics: [],
      },
    ],
  },
];
