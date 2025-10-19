// Generate dates for the last 60 days (for comparing two months)
function getLast60Days(): string[] {
  const dates: string[] = [];
  for (let i = 59; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    dates.push(`${day}.${month}.${year}`);
  }
  return dates;
}

// Mock data by dates: date -> element -> metrics
export const mockMetricsDataByDate: Record<string, Record<string, Record<string, number>>> = {};

// Generate data for the last 60 days
const dates = getLast60Days();
dates.forEach((date, dayIndex) => {
  mockMetricsDataByDate[date] = {
    // Campaigns
    camp1: {
      impressions: 6000 + dayIndex * 500,
      reach: 5200 + dayIndex * 400,
      frequency: 1.15 + dayIndex * 0.01,
      clicks: 250 + dayIndex * 20,
      ctr: 4.15 + dayIndex * 0.1,
      spend: 180 + dayIndex * 15,
      cpc: 0.72 - dayIndex * 0.01,
      conversions: 20 + dayIndex * 2,
      cost_per_conversion: 9.0 - dayIndex * 0.1,
    },
    camp2: {
      impressions: 9500 + dayIndex * 700,
      reach: 7500 + dayIndex * 500,
      frequency: 1.27 + dayIndex * 0.01,
      clicks: 310 + dayIndex * 25,
      ctr: 3.26 + dayIndex * 0.08,
      spend: 260 + dayIndex * 20,
      cpc: 0.84 - dayIndex * 0.01,
      conversions: 27 + dayIndex * 2,
      cost_per_conversion: 9.63 - dayIndex * 0.12,
    },
    camp3: {
      impressions: 4500 + dayIndex * 400,
      reach: 4100 + dayIndex * 350,
      frequency: 1.10 + dayIndex * 0.01,
      clicks: 160 + dayIndex * 15,
      ctr: 3.56 + dayIndex * 0.09,
      spend: 130 + dayIndex * 12,
      cpc: 0.81 - dayIndex * 0.01,
      conversions: 14 + dayIndex * 1,
      cost_per_conversion: 9.29 - dayIndex * 0.11,
    },
    camp4: {
      impressions: 8300 + dayIndex * 600,
      reach: 6700 + dayIndex * 480,
      frequency: 1.24 + dayIndex * 0.01,
      clicks: 275 + dayIndex * 22,
      ctr: 3.31 + dayIndex * 0.08,
      spend: 200 + dayIndex * 18,
      cpc: 0.73 - dayIndex * 0.01,
      conversions: 24 + dayIndex * 2,
      cost_per_conversion: 8.33 - dayIndex * 0.1,
    },
    camp5: {
      impressions: 5900 + dayIndex * 450,
      reach: 5100 + dayIndex * 380,
      frequency: 1.16 + dayIndex * 0.01,
      clicks: 220 + dayIndex * 18,
      ctr: 3.73 + dayIndex * 0.09,
      spend: 160 + dayIndex * 14,
      cpc: 0.73 - dayIndex * 0.01,
      conversions: 19 + dayIndex * 1,
      cost_per_conversion: 8.42 - dayIndex * 0.1,
    },
    
    // Ad Sets
    adset1: {
      impressions: 3200 + dayIndex * 250,
      reach: 2700 + dayIndex * 200,
      frequency: 1.19 + dayIndex * 0.01,
      clicks: 133 + dayIndex * 10,
      ctr: 4.16 + dayIndex * 0.1,
      spend: 89 + dayIndex * 8,
      cpc: 0.67 - dayIndex * 0.01,
      conversions: 10 + dayIndex * 1,
      cost_per_conversion: 8.9 - dayIndex * 0.1,
    },
    adset2: {
      impressions: 3300 + dayIndex * 260,
      reach: 2800 + dayIndex * 210,
      frequency: 1.18 + dayIndex * 0.01,
      clicks: 135 + dayIndex * 11,
      ctr: 4.09 + dayIndex * 0.1,
      spend: 89 + dayIndex * 8,
      cpc: 0.66 - dayIndex * 0.01,
      conversions: 10 + dayIndex * 1,
      cost_per_conversion: 8.9 - dayIndex * 0.1,
    },
    adset3: {
      impressions: 9700 + dayIndex * 700,
      reach: 7500 + dayIndex * 530,
      frequency: 1.29 + dayIndex * 0.01,
      clicks: 319 + dayIndex * 26,
      ctr: 3.29 + dayIndex * 0.08,
      spend: 264 + dayIndex * 21,
      cpc: 0.83 - dayIndex * 0.01,
      conversions: 27 + dayIndex * 2,
      cost_per_conversion: 9.78 - dayIndex * 0.12,
    },
    adset4: {
      impressions: 4600 + dayIndex * 380,
      reach: 4100 + dayIndex * 340,
      frequency: 1.12 + dayIndex * 0.01,
      clicks: 160 + dayIndex * 13,
      ctr: 3.48 + dayIndex * 0.09,
      spend: 131 + dayIndex * 11,
      cpc: 0.82 - dayIndex * 0.01,
      conversions: 14 + dayIndex * 1,
      cost_per_conversion: 9.36 - dayIndex * 0.11,
    },
    adset5: {
      impressions: 8300 + dayIndex * 610,
      reach: 6700 + dayIndex * 490,
      frequency: 1.24 + dayIndex * 0.01,
      clicks: 278 + dayIndex * 23,
      ctr: 3.35 + dayIndex * 0.08,
      spend: 203 + dayIndex * 17,
      cpc: 0.73 - dayIndex * 0.01,
      conversions: 24 + dayIndex * 2,
      cost_per_conversion: 8.46 - dayIndex * 0.1,
    },
    adset6: {
      impressions: 5900 + dayIndex * 440,
      reach: 5100 + dayIndex * 370,
      frequency: 1.16 + dayIndex * 0.01,
      clicks: 219 + dayIndex * 18,
      ctr: 3.71 + dayIndex * 0.09,
      spend: 160 + dayIndex * 13,
      cpc: 0.73 - dayIndex * 0.01,
      conversions: 19 + dayIndex * 1,
      cost_per_conversion: 8.42 - dayIndex * 0.1,
    },
    
    // Ads
    ad1: {
      impressions: 1600 + dayIndex * 125,
      reach: 1340 + dayIndex * 105,
      frequency: 1.19 + dayIndex * 0.01,
      clicks: 67 + dayIndex * 5,
      ctr: 4.19 + dayIndex * 0.1,
      spend: 45 + dayIndex * 4,
      cpc: 0.67 - dayIndex * 0.01,
      conversions: 5 + dayIndex * 0,
      cost_per_conversion: 9.0 - dayIndex * 0.1,
    },
    ad2: {
      impressions: 1600 + dayIndex * 130,
      reach: 1340 + dayIndex * 110,
      frequency: 1.19 + dayIndex * 0.01,
      clicks: 67 + dayIndex * 6,
      ctr: 4.18 + dayIndex * 0.1,
      spend: 45 + dayIndex * 4,
      cpc: 0.67 - dayIndex * 0.01,
      conversions: 5 + dayIndex * 0,
      cost_per_conversion: 9.0 - dayIndex * 0.1,
    },
    ad3: {
      impressions: 3300 + dayIndex * 250,
      reach: 2800 + dayIndex * 210,
      frequency: 1.18 + dayIndex * 0.01,
      clicks: 135 + dayIndex * 11,
      ctr: 4.09 + dayIndex * 0.1,
      spend: 89 + dayIndex * 8,
      cpc: 0.66 - dayIndex * 0.01,
      conversions: 10 + dayIndex * 1,
      cost_per_conversion: 8.9 - dayIndex * 0.1,
    },
    ad4: {
      impressions: 9700 + dayIndex * 700,
      reach: 7500 + dayIndex * 530,
      frequency: 1.30 + dayIndex * 0.01,
      clicks: 319 + dayIndex * 26,
      ctr: 3.29 + dayIndex * 0.08,
      spend: 264 + dayIndex * 21,
      cpc: 0.83 - dayIndex * 0.01,
      conversions: 27 + dayIndex * 2,
      cost_per_conversion: 9.78 - dayIndex * 0.12,
    },
    
    // Creatives
    cr1: {
      impressions: 1600 + dayIndex * 125,
      reach: 1340 + dayIndex * 105,
      frequency: 1.19 + dayIndex * 0.01,
      clicks: 67 + dayIndex * 5,
      ctr: 4.19 + dayIndex * 0.1,
      spend: 45 + dayIndex * 4,
      cpc: 0.67 - dayIndex * 0.01,
      conversions: 5 + dayIndex * 0,
      cost_per_conversion: 9.0 - dayIndex * 0.1,
    },
    cr2: {
      impressions: 1600 + dayIndex * 130,
      reach: 1340 + dayIndex * 110,
      frequency: 1.19 + dayIndex * 0.01,
      clicks: 67 + dayIndex * 6,
      ctr: 4.18 + dayIndex * 0.1,
      spend: 45 + dayIndex * 4,
      cpc: 0.67 - dayIndex * 0.01,
      conversions: 5 + dayIndex * 0,
      cost_per_conversion: 9.0 - dayIndex * 0.1,
    },
    cr3: {
      impressions: 3300 + dayIndex * 250,
      reach: 2800 + dayIndex * 210,
      frequency: 1.18 + dayIndex * 0.01,
      clicks: 135 + dayIndex * 11,
      ctr: 4.09 + dayIndex * 0.1,
      spend: 89 + dayIndex * 8,
      cpc: 0.66 - dayIndex * 0.01,
      conversions: 10 + dayIndex * 1,
      cost_per_conversion: 8.9 - dayIndex * 0.1,
    },
    cr4: {
      impressions: 9700 + dayIndex * 700,
      reach: 7500 + dayIndex * 530,
      frequency: 1.30 + dayIndex * 0.01,
      clicks: 319 + dayIndex * 26,
      ctr: 3.29 + dayIndex * 0.08,
      spend: 264 + dayIndex * 21,
      cpc: 0.83 - dayIndex * 0.01,
      conversions: 27 + dayIndex * 2,
      cost_per_conversion: 9.78 - dayIndex * 0.12,
    },
  };
});

// Old format for compatibility (if still used somewhere)
export const mockMetricsData: Record<string, Record<string, number>> = {
  // Campaigns
  camp1: {
    impressions: 45230,
    reach: 38120,
    frequency: 1.19,
    clicks: 1876,
    ctr: 4.15,
    spend: 1250.45,
    cpc: 0.67,
    conversions: 142,
    cost_per_conversion: 8.80,
  },
  camp2: {
    impressions: 67890,
    reach: 52340,
    frequency: 1.30,
    clicks: 2234,
    ctr: 3.29,
    spend: 1850.30,
    cpc: 0.83,
    conversions: 189,
    cost_per_conversion: 9.79,
  },
  camp3: {
    impressions: 32100,
    reach: 28560,
    frequency: 1.12,
    clicks: 1123,
    ctr: 3.50,
    spend: 920.15,
    cpc: 0.82,
    conversions: 98,
    cost_per_conversion: 9.39,
  },
  camp4: {
    impressions: 58420,
    reach: 47230,
    frequency: 1.24,
    clicks: 1945,
    ctr: 3.33,
    spend: 1420.75,
    cpc: 0.73,
    conversions: 167,
    cost_per_conversion: 8.51,
  },
  camp5: {
    impressions: 41250,
    reach: 35890,
    frequency: 1.15,
    clicks: 1534,
    ctr: 3.72,
    spend: 1120.50,
    cpc: 0.73,
    conversions: 134,
    cost_per_conversion: 8.36,
  },
  
  // Ad Sets
  adset1: {
    impressions: 22340,
    reach: 18760,
    frequency: 1.19,
    clicks: 934,
    ctr: 4.18,
    spend: 625.20,
    cpc: 0.67,
    conversions: 71,
    cost_per_conversion: 8.81,
  },
  adset2: {
    impressions: 22890,
    reach: 19360,
    frequency: 1.18,
    clicks: 942,
    ctr: 4.12,
    spend: 625.25,
    cpc: 0.66,
    conversions: 71,
    cost_per_conversion: 8.81,
  },
  adset3: {
    impressions: 67890,
    reach: 52340,
    frequency: 1.30,
    clicks: 2234,
    ctr: 3.29,
    spend: 1850.30,
    cpc: 0.83,
    conversions: 189,
    cost_per_conversion: 9.79,
  },
  adset4: {
    impressions: 32100,
    reach: 28560,
    frequency: 1.12,
    clicks: 1123,
    ctr: 3.50,
    spend: 920.15,
    cpc: 0.82,
    conversions: 98,
    cost_per_conversion: 9.39,
  },
  adset5: {
    impressions: 58420,
    reach: 47230,
    frequency: 1.24,
    clicks: 1945,
    ctr: 3.33,
    spend: 1420.75,
    cpc: 0.73,
    conversions: 167,
    cost_per_conversion: 8.51,
  },
  adset6: {
    impressions: 41250,
    reach: 35890,
    frequency: 1.15,
    clicks: 1534,
    ctr: 3.72,
    spend: 1120.50,
    cpc: 0.73,
    conversions: 134,
    cost_per_conversion: 8.36,
  },
  
  // Ads
  ad1: {
    impressions: 11170,
    reach: 9380,
    frequency: 1.19,
    clicks: 467,
    ctr: 4.18,
    spend: 312.60,
    cpc: 0.67,
    conversions: 36,
    cost_per_conversion: 8.68,
  },
  ad2: {
    impressions: 11170,
    reach: 9380,
    frequency: 1.19,
    clicks: 467,
    ctr: 4.18,
    spend: 312.60,
    cpc: 0.67,
    conversions: 35,
    cost_per_conversion: 8.93,
  },
  ad3: {
    impressions: 22890,
    reach: 19360,
    frequency: 1.18,
    clicks: 942,
    ctr: 4.12,
    spend: 625.25,
    cpc: 0.66,
    conversions: 71,
    cost_per_conversion: 8.81,
  },
  ad4: {
    impressions: 67890,
    reach: 52340,
    frequency: 1.30,
    clicks: 2234,
    ctr: 3.29,
    spend: 1850.30,
    cpc: 0.83,
    conversions: 189,
    cost_per_conversion: 9.79,
  },
  
  // Creatives
  cr1: {
    impressions: 11170,
    reach: 9380,
    frequency: 1.19,
    clicks: 467,
    ctr: 4.18,
    spend: 312.60,
    cpc: 0.67,
    conversions: 36,
    cost_per_conversion: 8.68,
  },
  cr2: {
    impressions: 11170,
    reach: 9380,
    frequency: 1.19,
    clicks: 467,
    ctr: 4.18,
    spend: 312.60,
    cpc: 0.67,
    conversions: 35,
    cost_per_conversion: 8.93,
  },
  cr3: {
    impressions: 22890,
    reach: 19360,
    frequency: 1.18,
    clicks: 942,
    ctr: 4.12,
    spend: 625.25,
    cpc: 0.66,
    conversions: 71,
    cost_per_conversion: 8.81,
  },
  cr4: {
    impressions: 67890,
    reach: 52340,
    frequency: 1.30,
    clicks: 2234,
    ctr: 3.29,
    spend: 1850.30,
    cpc: 0.83,
    conversions: 189,
    cost_per_conversion: 9.79,
  },
};

// Hierarchy structure for parents
export const itemHierarchy: Record<string, { account?: string; campaign?: string; adset?: string; ad?: string }> = {
  // Campaigns
  camp1: { account: 'Nike Russia' },
  camp2: { account: 'Nike Russia' },
  camp3: { account: 'Adidas Sport' },
  camp4: { account: 'Puma Active' },
  camp5: { account: 'Reebok Fit' },
  
  // Ad Sets
  adset1: { account: 'Nike Russia', campaign: 'Campaign Alpha' },
  adset2: { account: 'Nike Russia', campaign: 'Campaign Alpha' },
  adset3: { account: 'Nike Russia', campaign: 'Campaign Beta' },
  adset4: { account: 'Adidas Sport', campaign: 'Campaign Gamma' },
  adset5: { account: 'Puma Active', campaign: 'Campaign Delta' },
  adset6: { account: 'Reebok Fit', campaign: 'Campaign Epsilon' },
  
  // Ads
  ad1: { account: 'Nike Russia', campaign: 'Campaign Alpha', adset: 'Ad Set - Men 18-24' },
  ad2: { account: 'Nike Russia', campaign: 'Campaign Alpha', adset: 'Ad Set - Women 25-34' },
  ad3: { account: 'Nike Russia', campaign: 'Campaign Beta', adset: 'Ad Set - Lookalike 1%' },
  ad4: { account: 'Adidas Sport', campaign: 'Campaign Gamma', adset: 'Ad Set - Retargeting' },
  
  // Creatives
  cr1: { account: 'Nike Russia', campaign: 'Campaign Alpha', adset: 'Ad Set - Men 18-24', ad: 'Ad - Video A' },
  cr2: { account: 'Nike Russia', campaign: 'Campaign Alpha', adset: 'Ad Set - Women 25-34', ad: 'Ad - Image B' },
  cr3: { account: 'Nike Russia', campaign: 'Campaign Beta', adset: 'Ad Set - Lookalike 1%', ad: 'Ad - Carousel C' },
  cr4: { account: 'Adidas Sport', campaign: 'Campaign Gamma', adset: 'Ad Set - Retargeting', ad: 'Ad - Story D' },
};

// Mock data structure matching SelectionPage
export const mockItemNames: Record<string, any> = {
  campaigns: {
    camp1: { name: 'Campaign Alpha', subtitle: '12345', status: 'Active' },
    camp2: { name: 'Campaign Beta', subtitle: '67890', status: 'Active' },
    camp3: { name: 'Campaign Gamma', subtitle: '11223', status: 'Paused' },
    camp4: { name: 'Campaign Delta', subtitle: '44556', status: 'Active' },
    camp5: { name: 'Campaign Epsilon', subtitle: '77889', status: 'Active' },
  },
  adsets: {
    adset1: { name: 'Ad Set - Men 18-24', subtitle: '44556', status: 'Active' },
    adset2: { name: 'Ad Set - Women 25-34', subtitle: '77889', status: 'Active' },
    adset3: { name: 'Ad Set - Lookalike 1%', subtitle: '99001', status: 'Active' },
    adset4: { name: 'Ad Set - Retargeting', subtitle: '11223', status: 'Paused' },
    adset5: { name: 'Ad Set - Cold Traffic', subtitle: '44667', status: 'Active' },
    adset6: { name: 'Ad Set - Warm Audience', subtitle: '88990', status: 'Paused' },
  },
  ads: {
    ad1: { name: 'Ad - Video A', subtitle: '11122', status: 'Active' },
    ad2: { name: 'Ad - Image B', subtitle: '33344', status: 'Active' },
    ad3: { name: 'Ad - Carousel C', subtitle: '55566', status: 'Paused' },
    ad4: { name: 'Ad - Story D', subtitle: '77788', status: 'Active' },
  },
  creatives: {
    cr1: { name: 'Creative Video 1', subtitle: '55566', status: 'Active', thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop' },
    cr2: { name: 'Creative Image 1', subtitle: '77788', status: 'Active', thumbnail: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=100&h=100&fit=crop' },
    cr3: { name: 'Creative Carousel 1', subtitle: '99900', status: 'Paused', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop' },
    cr4: { name: 'Creative Story 1', subtitle: '11234', status: 'Active', thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=100&h=100&fit=crop' },
  },
};

export function formatMetricValue(value: number, metricId: string): string {
  // Format currency
  if (metricId.includes('spend') || metricId.includes('cost') || metricId.includes('cpc') || metricId.includes('cpm')) {
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  
  // Format percentages (CTR, etc)
  if (metricId.includes('ctr') || metricId.includes('rate')) {
    return `${value.toFixed(2)}%`;
  }
  
  // Format frequency
  if (metricId === 'frequency') {
    return value.toFixed(2);
  }
  
  // Format regular numbers
  return value.toLocaleString('en-US');
}
