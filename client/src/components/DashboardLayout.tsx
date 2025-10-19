import { ReactNode, useState, useEffect } from "react";
import IconSidebar from "./IconSidebar";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
  onNavItemClick?: (itemId: string) => void;
  accountsCount?: number;
  campaignsCount?: number;
  adsetsCount?: number;
  adsCount?: number;
  creativesCount?: number;
  hideProjects?: boolean;
  showMetricCategories?: boolean;
  selectedMetricCategory?: string;
  onMetricCategorySelect?: (categoryId: string) => void;
  selectedMetrics?: string[];
  onToggleMetric?: (metricId: string) => void;
  hideSidebar?: boolean;
}

export default function DashboardLayout({ 
  children, 
  onNavItemClick,
  accountsCount,
  campaignsCount,
  adsetsCount,
  adsCount,
  creativesCount,
  hideProjects = false,
  showMetricCategories = false,
  selectedMetricCategory,
  onMetricCategorySelect,
  selectedMetrics,
  onToggleMetric,
  hideSidebar = false
}: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    const saved = localStorage.getItem('sidebar-collapsed');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', String(isCollapsed));
  }, [isCollapsed]);

  const toggleCollapse = () => {
    setIsCollapsed(prev => !prev);
  };

  return (
    <div className="flex h-screen bg-background">
      <IconSidebar 
        onToggleSidebar={toggleCollapse}
        isSidebarCollapsed={isCollapsed}
        isSidebarHidden={hideSidebar}
      />
      <Sidebar 
        onNavItemClick={onNavItemClick}
        accountsCount={accountsCount}
        campaignsCount={campaignsCount}
        adsetsCount={adsetsCount}
        adsCount={adsCount}
        creativesCount={creativesCount}
        hideProjects={hideProjects}
        showMetricCategories={showMetricCategories}
        selectedMetricCategory={selectedMetricCategory}
        onMetricCategorySelect={onMetricCategorySelect}
        selectedMetrics={selectedMetrics}
        onToggleMetric={onToggleMetric}
        isHidden={hideSidebar}
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
      />
      <div className="flex-1 flex flex-col overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
