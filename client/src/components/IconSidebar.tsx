import { Folder, LayoutGrid, BarChart3, Settings, StickyNote } from "lucide-react";
import { useLocation } from "wouter";
import { useAppSelector } from "@/store/hooks";

export default function IconSidebar() {
  const [location, setLocation] = useLocation();
  const currentProjectId = useAppSelector(state => state.projects.currentProjectId);

  const handleSelectionClick = () => {
    setLocation('/selection');
  };

  const isActive = (path: string) => {
    if (path === '/projects') {
      return location === '/' || location === '/projects';
    }
    return location === path;
  };

  return (
    <div className="hidden lg:flex w-16 bg-sidebar border-r border-sidebar-border h-screen flex-col items-center py-4 flex-shrink-0">
      <button
        onClick={() => setLocation('/projects')}
        className={`w-10 h-10 flex items-center justify-center rounded-md mb-2 ${
          isActive('/projects')
            ? 'bg-primary text-primary-foreground'
            : 'hover-elevate active-elevate-2 text-sidebar-foreground'
        }`}
        data-testid="button-nav-folder"
      >
        <Folder className="w-5 h-5" />
      </button>
      
      <button
        onClick={() => currentProjectId && handleSelectionClick()}
        disabled={!currentProjectId}
        className={`w-10 h-10 flex items-center justify-center rounded-md mb-2 ${
          !currentProjectId
            ? 'opacity-50 cursor-not-allowed text-sidebar-foreground'
            : isActive('/selection')
            ? 'bg-primary text-primary-foreground'
            : 'hover-elevate active-elevate-2 text-sidebar-foreground'
        }`}
        data-testid="button-nav-grid"
      >
        <LayoutGrid className="w-5 h-5" />
      </button>
      
      <button
        onClick={() => currentProjectId && setLocation('/analytics')}
        disabled={!currentProjectId}
        className={`w-10 h-10 flex items-center justify-center rounded-md mb-2 ${
          !currentProjectId
            ? 'opacity-50 cursor-not-allowed text-sidebar-foreground'
            : isActive('/analytics')
            ? 'bg-primary text-primary-foreground'
            : 'hover-elevate active-elevate-2 text-sidebar-foreground'
        }`}
        data-testid="button-nav-chart"
      >
        <BarChart3 className="w-5 h-5" />
      </button>
      
      <button
        onClick={() => currentProjectId && setLocation('/notes')}
        disabled={!currentProjectId}
        className={`w-10 h-10 flex items-center justify-center rounded-md mb-2 ${
          !currentProjectId
            ? 'opacity-50 cursor-not-allowed text-sidebar-foreground'
            : isActive('/notes')
            ? 'bg-primary text-primary-foreground'
            : 'hover-elevate active-elevate-2 text-sidebar-foreground'
        }`}
        data-testid="button-nav-notes"
      >
        <StickyNote className="w-5 h-5" />
      </button>
      
      <button
        onClick={() => setLocation('/settings')}
        className={`w-10 h-10 flex items-center justify-center rounded-md mb-2 ${
          isActive('/settings')
            ? 'bg-primary text-primary-foreground'
            : 'hover-elevate active-elevate-2 text-sidebar-foreground'
        }`}
        data-testid="button-nav-settings"
      >
        <Settings className="w-5 h-5" />
      </button>
    </div>
  );
}
