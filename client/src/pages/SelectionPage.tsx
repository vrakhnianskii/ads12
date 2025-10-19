import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import ObjectSelectionPanel from "@/components/ObjectSelectionPanel";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { updateReport, updateSelections, addReport } from "@/store/slices/reportsSlice";
import type { Report } from "@/store/slices/reportsSlice";
import {
  selectCurrentProjectId,
  selectCurrentProject,
  selectCurrentProjectReports,
  selectCurrentReportId,
  selectCurrentReport,
} from "@/store/selectors";

export default function SelectionPage() {
  const dispatch = useAppDispatch();
  const currentProjectId = useAppSelector(selectCurrentProjectId);
  const currentProject = useAppSelector(selectCurrentProject);
  const reports = useAppSelector(selectCurrentProjectReports);
  const currentReportId = useAppSelector(selectCurrentReportId);
  const currentReport = useAppSelector(selectCurrentReport);

  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeColumn, setActiveColumn] = useState<string>('accounts');
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState("");

  useEffect(() => {
    if (!currentProjectId) {
      setActiveColumn('accounts');
      return;
    }
    setActiveColumn('accounts');
  }, [currentProjectId]);

  // Если есть selections, открыть следующий столбец
  useEffect(() => {
    if (!currentReport) return;

    const { selections } = currentReport;
    if (selections.ads.length > 0) {
      setActiveColumn('creatives');
    } else if (selections.adsets.length > 0) {
      setActiveColumn('ads');
    } else if (selections.campaigns.length > 0) {
      setActiveColumn('adsets');
    } else if (selections.accounts.length > 0) {
      setActiveColumn('campaigns');
    } else {
      setActiveColumn('accounts');
    }
  }, [currentReport?.id]); // Только при изменении отчёта

  if (!currentProjectId || !currentProject) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="border-b border-border px-6 py-4">
          <h1 className="text-display-lg text-foreground">Selection</h1>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-body text-muted-foreground mb-4">
              No project selected. Please select a project first.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const selections = currentReport?.selections || {
    accounts: [],
    campaigns: [],
    adsets: [],
    ads: [],
    creatives: [],
  };

  const handleStartEditing = () => {
    if (!currentReport) return;
    setEditedName(currentReport.name);
    setIsEditingName(true);
  };

  const handleSaveName = () => {
    if (!currentProjectId || !currentReport || !editedName.trim()) {
      setIsEditingName(false);
      return;
    }

    if (editedName.trim() !== currentReport.name) {
      dispatch(updateReport({
        projectId: currentProjectId,
        reportId: currentReport.id,
        updates: { name: editedName.trim() },
      }));

      toast({
        title: "Success",
        description: "Report name updated",
      });
    }
    setIsEditingName(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSaveName();
    } else if (e.key === 'Escape') {
      setIsEditingName(false);
    }
  };

  const handleSelectionChange = (tabId: string, ids: string[]) => {
    console.log('🔥 handleSelectionChange called:', { tabId, ids, currentProjectId, currentReportId: currentReport?.id });
    
    if (!currentProjectId) {
      console.log('❌ No currentProjectId, returning');
      return;
    }
    
    // Если нет отчета, создаем новый отчет автоматически при первом выборе
    if (!currentReport) {
      console.log('📝 No currentReport, creating new report');
      const baseName = 'New Report';
      let reportName = baseName;
      let counter = 1;
      
      while (reports.some(r => r.name === reportName)) {
        reportName = `${baseName} ${counter}`;
        counter++;
      }
      
      const defaultMetrics = [
        'impressions',
        'frequency',
        'unique_clicks',
        'unique_ctr',
        'spend',
        'cpc',
        'cpm',
        'conversions',
        'cost_per_conversion',
      ];

      const newReport = {
        id: `report-${Date.now()}`,
        name: reportName,
        projectId: currentProjectId,
        selections: {
          accounts: tabId === 'accounts' ? ids : [],
          campaigns: tabId === 'campaigns' ? ids : [],
          adsets: tabId === 'adsets' ? ids : [],
          ads: tabId === 'ads' ? ids : [],
          creatives: tabId === 'creatives' ? ids : [],
        },
        activeTab: 'campaigns' as const,
        selectedMetrics: defaultMetrics,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        pinned: false,
        tags: [],
      };
      
      dispatch(addReport(newReport));
      
      // Автоматически открыть следующий столбец при выборе элементов
      if (ids.length > 0) {
        const nextColumn: Record<string, string> = {
          'accounts': 'campaigns',
          'campaigns': 'adsets',
          'adsets': 'ads',
          'ads': 'creatives'
        };
        
        if (nextColumn[tabId]) {
          setActiveColumn(nextColumn[tabId]);
        }
      }
      return;
    }

    const selections = currentReport.selections;
    const newSelections = { ...selections, [tabId]: ids };
    
    // Очистка зависимых выборов при изменении родительского
    if (tabId === 'accounts') {
      newSelections.campaigns = [];
      newSelections.adsets = [];
      newSelections.ads = [];
      newSelections.creatives = [];
    } else if (tabId === 'campaigns') {
      newSelections.adsets = [];
      newSelections.ads = [];
      newSelections.creatives = [];
    } else if (tabId === 'adsets') {
      newSelections.ads = [];
      newSelections.creatives = [];
    } else if (tabId === 'ads') {
      newSelections.creatives = [];
    }

    console.log('🚀 Dispatching updateSelections:', {
      projectId: currentProjectId,
      reportId: currentReport.id,
      newSelections,
    });

    dispatch(updateSelections({
      projectId: currentProjectId,
      reportId: currentReport.id,
      selections: newSelections,
    }));

    // Автоматически открыть следующий столбец при выборе элементов
    if (ids.length > 0) {
      const nextColumn: Record<string, string> = {
        'accounts': 'campaigns',
        'campaigns': 'adsets',
        'adsets': 'ads',
        'ads': 'creatives'
      };
      
      if (nextColumn[tabId]) {
        setActiveColumn(nextColumn[tabId]);
      }
    }
  };

  const handleDone = () => {
    if (!currentProjectId || !currentReport) return;

    // Автоматически заполняем все вложенные элементы
    const expandedSelections = { ...selections };
    
    // Если выбраны только аккаунты (campaigns пусто) - выбираем все вложенное
    if (selections.accounts.length > 0 && selections.campaigns.length === 0) {
      const allCampaigns: any[] = [];
      selections.accounts.forEach(accId => {
        if (mockData.campaigns[accId as keyof typeof mockData.campaigns]) {
          allCampaigns.push(...mockData.campaigns[accId as keyof typeof mockData.campaigns]);
        }
      });
      expandedSelections.campaigns = allCampaigns.map(c => c.id);
    }
    
    // Если выбраны кампании (adsets пусто) - выбираем все ad sets
    if (expandedSelections.campaigns.length > 0 && selections.adsets.length === 0) {
      const allAdSets: any[] = [];
      expandedSelections.campaigns.forEach(campId => {
        if (mockData.adsets[campId as keyof typeof mockData.adsets]) {
          allAdSets.push(...mockData.adsets[campId as keyof typeof mockData.adsets]);
        }
      });
      expandedSelections.adsets = allAdSets.map(a => a.id);
    }
    
    // Если выбраны ad sets (ads пусто) - выбираем все ads
    if (expandedSelections.adsets.length > 0 && selections.ads.length === 0) {
      const allAds: any[] = [];
      expandedSelections.adsets.forEach(adsetId => {
        if (mockData.ads[adsetId as keyof typeof mockData.ads]) {
          allAds.push(...mockData.ads[adsetId as keyof typeof mockData.ads]);
        }
      });
      expandedSelections.ads = allAds.map(a => a.id);
    }
    
    // Если выбраны ads (creatives пусто) - выбираем все креативы
    if (expandedSelections.ads.length > 0 && selections.creatives.length === 0) {
      const allCreatives: any[] = [];
      expandedSelections.ads.forEach(adId => {
        if (mockData.creatives[adId as keyof typeof mockData.creatives]) {
          allCreatives.push(...mockData.creatives[adId as keyof typeof mockData.creatives]);
        }
      });
      expandedSelections.creatives = allCreatives.map(c => c.id);
    }
    
    // Сохраняем расширенные selections в отчет
    if (expandedSelections.campaigns.length === 0) {
      toast({
        title: "Warning",
        description: "Please select at least one account",
        variant: "destructive",
      });
      return;
    }
    
    dispatch(updateSelections({
      projectId: currentProjectId,
      reportId: currentReport.id,
      selections: expandedSelections,
    }));

    setLocation('/analytics');
  };

  const handleBackToProjects = () => {
    setLocation('/projects');
  };

  const shouldShowColumn = (columnId: string) => {
    // Accounts всегда показываем
    if (columnId === 'accounts') return true;
    
    // Показываем campaigns если выбраны accounts
    if (columnId === 'campaigns') return selections.accounts.length > 0;
    
    // Показываем adsets если выбраны campaigns
    if (columnId === 'adsets') return selections.campaigns.length > 0;
    
    // Показываем ads если выбраны adsets
    if (columnId === 'ads') return selections.adsets.length > 0;
    
    // Показываем creatives если выбраны ads
    if (columnId === 'creatives') return selections.ads.length > 0;
    
    return false;
  };

  const handleNavItemClick = (itemId: string) => {
    setActiveColumn(itemId);
  };

  const mockData = {
    accounts: [
      { id: 'acc1', name: 'Ad Account', subtitle: '123456789' },
      { id: 'acc2', name: 'Ad Account', subtitle: '987654321' },
      { id: 'acc3', name: 'Ad Account', subtitle: '112233445' },
    ],
    campaigns: {
      acc1: [
        { id: 'camp1', name: 'Campaign Alpha', subtitle: '12345' },
        { id: 'camp2', name: 'Campaign Beta', subtitle: '67890' },
      ],
      acc2: [
        { id: 'camp3', name: 'Campaign Gamma', subtitle: '11223' },
        { id: 'camp4', name: 'Campaign Delta', subtitle: '44556' },
      ],
      acc3: [
        { id: 'camp5', name: 'Campaign Epsilon', subtitle: '77889' },
      ],
    },
    adsets: {
      camp1: [
        { id: 'adset1', name: 'Ad Set - Men 18-24', subtitle: '44556' },
        { id: 'adset2', name: 'Ad Set - Women 25-34', subtitle: '77889' },
      ],
      camp2: [
        { id: 'adset3', name: 'Ad Set - Lookalike 1%', subtitle: '99001' },
      ],
      camp3: [
        { id: 'adset4', name: 'Ad Set - Retargeting', subtitle: '11223' },
      ],
      camp4: [
        { id: 'adset5', name: 'Ad Set - Cold Traffic', subtitle: '44667' },
      ],
      camp5: [
        { id: 'adset6', name: 'Ad Set - Warm Audience', subtitle: '88990' },
      ],
    },
    ads: {
      adset1: [
        { id: 'ad1', name: 'Ad - Video A', subtitle: '11122' },
        { id: 'ad2', name: 'Ad - Image B', subtitle: '33344' },
      ],
      adset2: [
        { id: 'ad3', name: 'Ad - Carousel C', subtitle: '55566' },
      ],
      adset3: [
        { id: 'ad4', name: 'Ad - Story D', subtitle: '77788' },
      ],
    },
    creatives: {
      ad1: [
        { id: 'cr1', name: 'Creative Video 1', subtitle: '55566', imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%3Crect fill="%23FF6B6B" width="150" height="150"/%3E%3Ctext x="50%25" y="50%25" font-size="20" fill="white" text-anchor="middle" dy=".3em"%3EVideo%3C/text%3E%3C/svg%3E' },
      ],
      ad2: [
        { id: 'cr2', name: 'Creative Image 1', subtitle: '77788', imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%3Crect fill="%234ECDC4" width="150" height="150"/%3E%3Ctext x="50%25" y="50%25" font-size="20" fill="white" text-anchor="middle" dy=".3em"%3EImage%3C/text%3E%3C/svg%3E' },
      ],
      ad3: [
        { id: 'cr3', name: 'Creative Carousel 1', subtitle: '99900', imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%3Crect fill="%2345B7D1" width="150" height="150"/%3E%3Ctext x="50%25" y="50%25" font-size="16" fill="white" text-anchor="middle" dy=".3em"%3ECarousel%3C/text%3E%3C/svg%3E' },
      ],
      ad4: [
        { id: 'cr4', name: 'Creative Story 1', subtitle: '11234', imageUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%3Crect fill="%2396CEB4" width="150" height="150"/%3E%3Ctext x="50%25" y="50%25" font-size="20" fill="white" text-anchor="middle" dy=".3em"%3EStory%3C/text%3E%3C/svg%3E' },
      ],
    },
  };


  // Получение элементов для кампаний на основе выбранных аккаунтов
  const getCampaigns = () => {
    // Если ничего не выбрано в accounts, показываем ВСЕ campaigns
    if (selections.accounts.length === 0) {
      const allCampaigns: any[] = [];
      Object.values(mockData.campaigns).forEach(camps => {
        allCampaigns.push(...camps);
      });
      return allCampaigns;
    }
    
    const campaigns: any[] = [];
    selections.accounts.forEach(accId => {
      if (mockData.campaigns[accId as keyof typeof mockData.campaigns]) {
        campaigns.push(...mockData.campaigns[accId as keyof typeof mockData.campaigns]);
      }
    });
    return campaigns;
  };

  // Получение элементов для ad sets на основе выбранных кампаний
  const getAdSets = () => {
    // Если ничего не выбрано в campaigns, показываем ВСЕ adsets
    if (selections.campaigns.length === 0) {
      const allAdSets: any[] = [];
      Object.values(mockData.adsets).forEach(sets => {
        allAdSets.push(...sets);
      });
      return allAdSets;
    }
    
    const adsets: any[] = [];
    selections.campaigns.forEach(campId => {
      if (mockData.adsets[campId as keyof typeof mockData.adsets]) {
        adsets.push(...mockData.adsets[campId as keyof typeof mockData.adsets]);
      }
    });
    return adsets;
  };

  // Получение элементов для ads на основе выбранных ad sets
  const getAds = () => {
    // Если ничего не выбрано в adsets, показываем ВСЕ ads
    if (selections.adsets.length === 0) {
      const allAds: any[] = [];
      Object.values(mockData.ads).forEach(items => {
        allAds.push(...items);
      });
      return allAds;
    }
    
    const ads: any[] = [];
    selections.adsets.forEach(adsetId => {
      if (mockData.ads[adsetId as keyof typeof mockData.ads]) {
        ads.push(...mockData.ads[adsetId as keyof typeof mockData.ads]);
      }
    });
    return ads;
  };

  // Получение элементов для creatives на основе выбранных ads
  const getCreatives = () => {
    // Если ничего не выбрано в ads, показываем ВСЕ creatives
    if (selections.ads.length === 0) {
      const allCreatives: any[] = [];
      Object.values(mockData.creatives).forEach(items => {
        allCreatives.push(...items);
      });
      return allCreatives;
    }
    
    const creatives: any[] = [];
    selections.ads.forEach(adId => {
      if (mockData.creatives[adId as keyof typeof mockData.creatives]) {
        creatives.push(...mockData.creatives[adId as keyof typeof mockData.creatives]);
      }
    });
    return creatives;
  };

  const campaigns = getCampaigns();
  const adsets = getAdSets();
  const ads = getAds();
  const creatives = getCreatives();

  const totalAccountsCount = mockData.accounts.length;
  const totalCampaignsCount = Object.values(mockData.campaigns).reduce((sum, camps) => sum + camps.length, 0);
  const totalAdsetsCount = Object.values(mockData.adsets).reduce((sum, sets) => sum + sets.length, 0);
  const totalAdsCount = Object.values(mockData.ads).reduce((sum, items) => sum + items.length, 0);
  const totalCreativesCount = Object.values(mockData.creatives).reduce((sum, items) => sum + items.length, 0);

  return (
    <div className="flex flex-col h-full">
        <div className="border-b border-border">
          <div className="px-6 py-4 flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setLocation('/projects')}
              data-testid="button-back"
              className="flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex-1 min-w-0">
              <h1 
                className="text-display-lg text-foreground" 
                data-testid="text-report-name"
              >
                Assets
              </h1>
              <p className="text-body-sm text-muted-foreground" data-testid="text-object-selection">Select objects to analyze</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex overflow-x-auto overflow-y-hidden min-w-0">
          {activeColumn === 'dashboard' ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-h2 text-foreground mb-2">Dashboard</h2>
                <p className="text-body text-muted-foreground">
                  Select a category from the sidebar to manage your objects
                </p>
              </div>
            </div>
          ) : (
            <>
              {shouldShowColumn('accounts') && (
                <ObjectSelectionPanel
                  title="Ad Accounts"
                  count={selections.accounts.length}
                  items={mockData.accounts}
                  selectedIds={selections.accounts}
                  onSelectionChange={(ids) => handleSelectionChange('accounts', ids)}
                />
              )}
              
              {shouldShowColumn('campaigns') && (
                <ObjectSelectionPanel
                  title="Campaigns"
                  count={selections.campaigns.length}
                  items={campaigns}
                  selectedIds={selections.campaigns}
                  onSelectionChange={(ids) => handleSelectionChange('campaigns', ids)}
                />
              )}
              
              {shouldShowColumn('adsets') && (
                <ObjectSelectionPanel
                  title="Ad Sets"
                  count={selections.adsets.length}
                  items={adsets}
                  selectedIds={selections.adsets}
                  onSelectionChange={(ids) => handleSelectionChange('adsets', ids)}
                />
              )}
              
              {shouldShowColumn('ads') && (
                <ObjectSelectionPanel
                  title="Ads"
                  count={selections.ads.length}
                  items={ads}
                  selectedIds={selections.ads}
                  onSelectionChange={(ids) => handleSelectionChange('ads', ids)}
                />
              )}
              
              {shouldShowColumn('creatives') && (
                <ObjectSelectionPanel
                  title="Ad Creatives"
                  count={creatives.length}
                  items={creatives}
                  selectedIds={selections.creatives}
                  onSelectionChange={(ids) => handleSelectionChange('creatives', ids)}
                />
              )}
            </>
          )}
        </div>
      </div>
  );
}
