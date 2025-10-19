import { useState, useEffect, useRef } from "react";
import { LayoutDashboard, Users, Megaphone, Layers, Image, FileText, Pin, ChevronRight, ChevronDown, MoreVertical, FilePlus, X, BarChart3, DollarSign, Video, Target, Heart, Link, MousePointerClick, ShoppingCart, UserPlus, Sparkles, Gauge, ChevronLeft, MessageSquare, Share2, SquareFunction, Plus } from "lucide-react";
import { useLocation } from "wouter";
import ReportSelector from "./ReportSelector";
import MetricPresetToolbar from "./MetricPresetToolbar";
import CalculatedMetricDialog from "./CalculatedMetricDialog";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  setCurrentProject,
  toggleProjectPin as toggleProjectPinAction,
  deleteProject as deleteProjectAction,
  cloneProject as cloneProjectAction,
  updateProject,
  updateProjectTags as updateProjectTagsAction,
} from "@/store/slices/projectsSlice";
import { updateReport } from "@/store/slices/reportsSlice";
import {
  selectCurrentProjectId,
  selectProjects,
  selectCurrentProject,
  selectCurrentProjectReports,
  selectCurrentReportId,
  selectCurrentReport,
} from "@/store/selectors";
import { metricCategories } from "@/data/metrics";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface Report {
  id: string;
  name: string;
  updated: string;
  pinned: boolean;
  tags?: string[];
}

interface SidebarProps {
  selectedProject?: string;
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
  isHidden?: boolean;
}

export default function Sidebar({ 
  selectedProject, 
  onNavItemClick,
  accountsCount = 0,
  campaignsCount = 0,
  adsetsCount = 0,
  adsCount = 0,
  creativesCount = 0,
  hideProjects = false,
  showMetricCategories = false,
  selectedMetricCategory,
  onMetricCategorySelect,
  selectedMetrics = [],
  onToggleMetric,
  isHidden = false
}: SidebarProps) {
  const [location, setLocation] = useLocation();
  const dispatch = useAppDispatch();
  const currentProjectId = useAppSelector(selectCurrentProjectId);
  const projects = useAppSelector(selectProjects);
  const currentProject = useAppSelector(selectCurrentProject);
  const reportsFromRedux = useAppSelector(selectCurrentProjectReports);
  const currentReportId = useAppSelector(selectCurrentReportId);
  const currentReport = useAppSelector(selectCurrentReport);
  const calculatedMetrics = useAppSelector((state) => 
    currentProjectId ? state.calculatedMetrics.metrics[currentProjectId] || [] : []
  );
  const displayProjectName = selectedProject || currentProject?.name || "Assets";
  
  const handleToggleMetric = (metricId: string) => {
    if (!currentProjectId || !currentReport) return;

    const newMetrics = currentReport.selectedMetrics.includes(metricId)
      ? currentReport.selectedMetrics.filter(id => id !== metricId)
      : [...currentReport.selectedMetrics, metricId];

    dispatch(updateReport({
      projectId: currentProjectId,
      reportId: currentReport.id,
      updates: { selectedMetrics: newMetrics },
    }));
  };
  
  const getActiveSection = () => {
    if (location === '/' || location === '/projects') return 'projects';
    if (location === '/selection') return 'selection';
    if (location === '/analytics') return 'analytics';
    if (location === '/settings') return 'settings';
    return 'projects';
  };
  
  const [activeSection, setActiveSection] = useState(getActiveSection());
  
  useEffect(() => {
    setActiveSection(getActiveSection());
  }, [location]);
  
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    accounts: false,
    campaigns: false,
    adsets: false,
    ads: false,
    creatives: false,
    reports: true,
  });

  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState("");
  const isCancelledRef = useRef(false);
  const [isTagDialogOpen, setIsTagDialogOpen] = useState(false);
  const [selectedReportForTags, setSelectedReportForTags] = useState<string | null>(null);
  const [editingTags, setEditingTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const { toast } = useToast();
  const [editingReportId, setEditingReportId] = useState<string>("");
  const [editedReportName, setEditedReportName] = useState("");
  const [editingProjectId, setEditingProjectId] = useState<string>("");
  const [editedProjectName, setEditedProjectName] = useState("");
  const [isProjectTagDialogOpen, setIsProjectTagDialogOpen] = useState(false);
  const [selectedProjectForTags, setSelectedProjectForTags] = useState<string | null>(null);
  const [editingProjectTags, setEditingProjectTags] = useState<string[]>([]);
  const [projectTagInput, setProjectTagInput] = useState("");
  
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

  const shouldBeCollapsed = isHidden || isCollapsed;

  const getDefaultReports = () => [
    { id: '1', name: 'Report Name 1', updated: '5 minutes ago', pinned: true, tags: ['Q1', 'Sales'] },
    { id: '2', name: 'Report Name 2', updated: '1 hour ago', pinned: true, tags: ['Marketing'] },
    { id: '3', name: 'Report Name 3', updated: '3 hours ago', pinned: false, tags: ['Analytics'] },
    { id: '4', name: 'Q1 Campaign Report', updated: '5 hours ago', pinned: false, tags: ['Q1', 'Campaign'] },
    { id: '5', name: 'Conversion Analysis', updated: '1 day ago', pinned: false, tags: ['Conversion', 'Analytics'] },
    { id: '6', name: 'ROI Report March 2024', updated: '2 days ago', pinned: false, tags: ['ROI', 'Finance'] },
    { id: '7', name: 'Audience Summary', updated: '3 days ago', pinned: false, tags: ['Audience', 'Demographics'] },
    { id: '8', name: 'Creative Performance', updated: '4 days ago', pinned: false, tags: ['Creative', 'Performance'] },
    { id: '9', name: 'Geographic Analysis', updated: '5 days ago', pinned: false, tags: ['Geography', 'Analytics'] },
    { id: '10', name: 'Budget & Forecast', updated: '1 week ago', pinned: false, tags: ['Budget', 'Finance'] },
  ];

  //todo: remove mock functionality
  const [reports, setReports] = useState<Report[]>(() => {
    if (!currentProjectId) return getDefaultReports();
    
    const savedReports = localStorage.getItem(`reports-${currentProjectId}`);
    if (savedReports) {
      try {
        return JSON.parse(savedReports);
      } catch {
        return getDefaultReports();
      }
    }
    return getDefaultReports();
  });

  useEffect(() => {
    if (currentProjectId) {
      const savedReports = localStorage.getItem(`reports-${currentProjectId}`);
      if (savedReports) {
        try {
          setReports(JSON.parse(savedReports));
        } catch {
          setReports(getDefaultReports());
        }
      } else {
        setReports(getDefaultReports());
      }
    }
  }, [currentProjectId]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleTogglePin = (reportId: string) => {
    setReports((prev: Report[]) => {
      const updated = prev.map((r: Report) => 
        r.id === reportId ? { ...r, pinned: !r.pinned } : r
      );
      if (currentProjectId) {
        localStorage.setItem(`reports-${currentProjectId}`, JSON.stringify(updated));
      }
      return updated;
    });
    console.log('Toggled pin for report:', reportId);
  };

  const handleCloneReport = (reportId: string) => {
    const reportToClone = reports.find((r: Report) => r.id === reportId);
    if (reportToClone) {
      const newReport: Report = {
        ...reportToClone,
        id: Date.now().toString(),
        name: `${reportToClone.name} (Clone)`,
        updated: 'just now',
        pinned: false,
      };
      setReports((prev: Report[]) => {
        const updated = [newReport, ...prev];
        if (currentProjectId) {
          localStorage.setItem(`reports-${currentProjectId}`, JSON.stringify(updated));
        }
        return updated;
      });
    }
  };

  const handleDeleteReport = (reportId: string) => {
    setReports((prev: Report[]) => {
      const updated = prev.filter((r: Report) => r.id !== reportId);
      if (currentProjectId) {
        localStorage.setItem(`reports-${currentProjectId}`, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleRenameReport = (reportId: string, newName: string) => {
    setReports((prev: Report[]) => {
      const updated = prev.map((r: Report) => 
        r.id === reportId ? { ...r, name: newName } : r
      );
      if (currentProjectId) {
        localStorage.setItem(`reports-${currentProjectId}`, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleUpdateTags = (reportId: string, tags: string[]) => {
    setReports((prev: Report[]) => {
      const updated = prev.map((r: Report) => 
        r.id === reportId ? { ...r, tags } : r
      );
      if (currentProjectId) {
        localStorage.setItem(`reports-${currentProjectId}`, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleAddTag = () => {
    const tag = tagInput.trim();
    if (tag && !editingTags.includes(tag)) {
      setEditingTags([...editingTags, tag]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setEditingTags(editingTags.filter(tag => tag !== tagToRemove));
  };

  const handleTagsSubmit = () => {
    if (selectedReportForTags) {
      handleUpdateTags(selectedReportForTags, editingTags);
      setIsTagDialogOpen(false);
      setSelectedReportForTags(null);
      setEditingTags([]);
      setTagInput("");
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleOpenTagDialog = (reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    if (report) {
      setSelectedReportForTags(reportId);
      setEditingTags(report.tags || []);
      setTagInput("");
      setIsTagDialogOpen(true);
    }
  };

  const handleAddProjectTag = () => {
    const tag = projectTagInput.trim();
    if (tag && !editingProjectTags.includes(tag)) {
      setEditingProjectTags([...editingProjectTags, tag]);
      setProjectTagInput("");
    }
  };

  const handleRemoveProjectTag = (tagToRemove: string) => {
    setEditingProjectTags(editingProjectTags.filter(tag => tag !== tagToRemove));
  };

  const handleProjectTagsSubmit = () => {
    if (selectedProjectForTags) {
      dispatch(updateProjectTagsAction({ id: selectedProjectForTags, tags: editingProjectTags }));
      setIsProjectTagDialogOpen(false);
      setSelectedProjectForTags(null);
      setEditingProjectTags([]);
      setProjectTagInput("");
      
      toast({
        title: "Success",
        description: "Project tags updated",
      });
    }
  };

  const handleProjectTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddProjectTag();
    }
  };

  const handleOpenProjectTagDialog = (projectId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const project = projects.find(p => p.id === projectId);
    if (project) {
      setSelectedProjectForTags(projectId);
      setEditingProjectTags(project.tags || []);
      setProjectTagInput("");
      setIsProjectTagDialogOpen(true);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Assets', badge: null, subLabel: '' },
    { id: 'accounts', icon: Users, label: 'Ad Accounts', badge: accountsCount, subLabel: 'Advertising account' },
    { id: 'campaigns', icon: Megaphone, label: 'Campaigns', badge: campaignsCount, subLabel: 'Campaigns' },
    { id: 'adsets', icon: Layers, label: 'Ad Sets', badge: adsetsCount, subLabel: 'Ad groups' },
    { id: 'ads', icon: FileText, label: 'Ads', badge: adsCount, subLabel: 'Advertisements' },
    { id: 'creatives', icon: Image, label: 'Ad Creatives', badge: creativesCount, subLabel: 'Creatives' },
  ];

  // Show up to 3 reports: pinned first, then most recent
  const pinnedReports = reports.filter((r: Report) => r.pinned);
  const unpinnedReports = reports.filter((r: Report) => !r.pinned);
  const recentReports = [...pinnedReports, ...unpinnedReports].slice(0, 3);

  const handleStartEditing = () => {
    if (currentProject && !selectedProject) {
      setEditedName(currentProject.name);
      setIsEditingName(true);
      isCancelledRef.current = false;
    }
  };

  const handleSaveName = () => {
    if (isCancelledRef.current) {
      isCancelledRef.current = false;
      return;
    }
    
    if (currentProjectId && editedName.trim() && editedName.trim() !== currentProject?.name) {
      dispatch(updateProject({ id: currentProjectId, updates: { name: editedName.trim() } }));
    }
    setIsEditingName(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.currentTarget.blur();
    } else if (e.key === 'Escape') {
      isCancelledRef.current = true;
      setIsEditingName(false);
    }
  };

  const handleStartEditingReportName = (reportId: string, reportName: string) => {
    setEditingReportId(reportId);
    setEditedReportName(reportName);
  };

  const handleSaveReportName = () => {
    if (!editingReportId || !editedReportName.trim()) {
      setEditingReportId("");
      return;
    }

    const trimmedName = editedReportName.trim();
    
    // Update in reports list
    setReports((prev) => {
      const updated = prev.map((r: Report) =>
        r.id === editingReportId ? { ...r, name: trimmedName } : r
      );
      if (currentProjectId) {
        localStorage.setItem(`reports-${currentProjectId}`, JSON.stringify(updated));
      }
      return updated;
    });

    // Update in fullReports if exists
    if (currentProjectId) {
      const fullReportsKey = `fullReports-${currentProjectId}`;
      const fullReportsData = localStorage.getItem(fullReportsKey);
      if (fullReportsData) {
        try {
          const fullReports = JSON.parse(fullReportsData);
          if (fullReports[editingReportId]) {
            fullReports[editingReportId].name = trimmedName;
            localStorage.setItem(fullReportsKey, JSON.stringify(fullReports));
          }
        } catch {}
      }

      // Update in currentReport if this is the current one
      const currentReportData = localStorage.getItem(`currentReport-${currentProjectId}`);
      if (currentReportData) {
        try {
          const currentReport = JSON.parse(currentReportData);
          if (currentReport.id === editingReportId) {
            currentReport.name = trimmedName;
            localStorage.setItem(`currentReport-${currentProjectId}`, JSON.stringify(currentReport));
          }
        } catch {}
      }
    }

    toast({
      title: "Success",
      description: "Report name updated",
    });

    setEditingReportId("");
  };

  const handleReportNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSaveReportName();
    } else if (e.key === 'Escape') {
      setEditingReportId("");
    }
  };

  const handleStartEditingProjectName = (projectId: string, projectName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProjectId(projectId);
    setEditedProjectName(projectName);
  };

  const handleSaveProjectName = () => {
    if (!editingProjectId || !editedProjectName.trim()) {
      setEditingProjectId("");
      return;
    }

    const trimmedName = editedProjectName.trim();
    dispatch(updateProject({ id: editingProjectId, updates: { name: trimmedName } }));
    
    toast({
      title: "Success",
      description: "Project name updated",
    });
    
    setEditingProjectId("");
  };

  const handleProjectNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSaveProjectName();
    } else if (e.key === 'Escape') {
      setEditingProjectId("");
    }
  };

  const recentProjects = projects.slice(0, 3);
  
  const handleSectionClick = (section: string) => {
    if (section === 'projects') {
      setLocation('/projects');
    } else if (section === 'selection') {
      setLocation('/selection');
    } else if (section === 'settings') {
      setLocation('/settings');
    }
  };
  
  const pinnedProjects = projects.filter(p => p.pinned).slice(0, 3);
  const recentProjectsFiltered = pinnedProjects.length > 0 
    ? pinnedProjects 
    : projects.slice(0, 3);

  const generateUniqueReportName = () => {
    const baseName = "New Report";
    const existingNames = reports.map(r => r.name);
    
    if (!existingNames.includes(baseName)) {
      return baseName;
    }
    
    let counter = 1;
    while (existingNames.includes(`${baseName} ${counter}`)) {
      counter++;
    }
    
    return `${baseName} ${counter}`;
  };

  const handleCreateReport = () => {
    if (!currentProjectId) {
      toast({
        title: "Error",
        description: "Please select a project first.",
        variant: "destructive",
      });
      return;
    }

    // Проверяем текущий отчет из Redux
    if (!currentReport || !currentReport.selections) {
      toast({
        title: "Error",
        description: "No selections found. Please go to Selection page first.",
        variant: "destructive",
      });
      return;
    }

    // Проверяем что есть хотя бы accounts
    const { selections } = currentReport;
    if (selections.accounts.length === 0) {
      toast({
        title: "Error",
        description: "No selections found. Please select at least one account.",
        variant: "destructive",
      });
      return;
    }

    // Отчет уже создан и хранится в Redux, просто переходим к аналитике
    toast({
      title: "Success",
      description: "Report ready for analytics",
    });

    setLocation('/analytics');
  };

  const handleOpenReport = (reportId: string) => {
    if (!currentProjectId) {
      toast({
        title: "Error",
        description: "No project selected.",
        variant: "destructive",
      });
      return;
    }

    // Get report metadata
    const reportMeta = reports.find(r => r.id === reportId);
    if (!reportMeta) {
      toast({
        title: "Error",
        description: "Report not found.",
        variant: "destructive",
      });
      return;
    }

    // Get full report data
    const fullReportsKey = `fullReports-${currentProjectId}`;
    const fullReportsData = localStorage.getItem(fullReportsKey);
    
    let fullReports: Record<string, any> = {};
    if (fullReportsData) {
      try {
        fullReports = JSON.parse(fullReportsData);
      } catch {}
    }

    // Get or create report with empty selections for old reports
    let report = fullReports[reportId];
    if (!report) {
      // Create report structure for old reports without full data
      report = {
        id: reportId,
        name: reportMeta.name,
        projectId: currentProjectId,
        selections: {
          accounts: [],
          campaigns: [],
          adsets: [],
          ads: [],
          creatives: [],
        },
        createdAt: new Date().toISOString(),
      };
      // Save it for future use
      fullReports[reportId] = report;
      localStorage.setItem(fullReportsKey, JSON.stringify(fullReports));
    }

    // Set as current report
    localStorage.setItem(`currentReport-${currentProjectId}`, JSON.stringify(report));
    
    // Navigate to analytics
    setLocation('/analytics');
    
    toast({
      title: "Success",
      description: "Report opened successfully",
    });
  };


  const renderProjectsSection = () => (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {recentProjectsFiltered.map((project) => (
          <div
            key={project.id}
            className="w-full flex items-start justify-between gap-2 px-3 py-2 rounded-md hover-elevate active-elevate-2 cursor-pointer"
            onClick={() => {
              dispatch(setCurrentProject(project.id));
              setLocation('/selection');
            }}
            data-testid={`project-item-${project.id}`}
          >
            <div className="flex-1 min-w-0">
              {editingProjectId === project.id ? (
                <Input
                  type="text"
                  value={editedProjectName}
                  onChange={(e) => setEditedProjectName(e.target.value)}
                  onBlur={handleSaveProjectName}
                  onKeyDown={handleProjectNameKeyDown}
                  autoFocus
                  className="text-body font-medium border-0 p-0 h-auto focus-visible:ring-0 bg-transparent"
                  data-testid={`input-project-name-sidebar-${project.id}`}
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <p 
                  className="text-body text-sidebar-foreground truncate cursor-pointer hover:text-sidebar-foreground/80"
                  onClick={(e) => handleStartEditingProjectName(project.id, project.name, e)}
                  data-testid={`text-project-name-sidebar-${project.id}`}
                >
                  {project.name}
                </p>
              )}
              {project.description && (
                <p className="text-body-sm text-muted-foreground truncate mt-1">{project.description}</p>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(toggleProjectPinAction(project.id));
                }}
                className="p-1 rounded hover-elevate active-elevate-2"
                data-testid={`button-pin-project-${project.id}`}
              >
                <Pin className={`w-4 h-4 flex-shrink-0 ${project.pinned ? 'text-primary' : 'text-muted-foreground'}`} />
              </button>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1 rounded hover-elevate active-elevate-2"
                    data-testid={`button-more-project-${project.id}`}
                  >
                    <MoreVertical className="w-4 h-4 text-sidebar-foreground flex-shrink-0" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-48 p-2" align="end">
                  <div className="space-y-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(setCurrentProject(project.id));
                        setLocation('/selection');
                      }}
                      className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                      data-testid={`button-open-project-${project.id}`}
                    >
                      <span className="text-foreground">Open</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(cloneProjectAction(project.id));
                      }}
                      className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                      data-testid={`button-clone-project-${project.id}`}
                    >
                      <span className="text-foreground">Clone</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const newName = prompt('Enter new name:', project.name);
                        if (newName && newName.trim()) {
                          dispatch(updateProject({ id: project.id, updates: { name: newName.trim() } }));
                        }
                      }}
                      className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                      data-testid={`button-rename-project-${project.id}`}
                    >
                      <span className="text-foreground">Rename</span>
                    </button>
                    <button
                      onClick={(e) => handleOpenProjectTagDialog(project.id, e)}
                      className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                      data-testid={`button-assign-tags-project-${project.id}`}
                    >
                      <span className="text-foreground">Assign tags</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Are you sure you want to delete "${project.name}"?`)) {
                          dispatch(deleteProjectAction(project.id));
                        }
                      }}
                      className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                      data-testid={`button-delete-project-${project.id}`}
                    >
                      <span className="text-destructive">Delete</span>
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
          ))}
        </div>
      </div>
    </div>
  );

  const getMetricIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      BarChart3,
      DollarSign,
      Video,
      Target,
      Heart,
      Link,
      MousePointerClick,
      ShoppingCart,
      UserPlus,
      Sparkles,
      Gauge,
      MessageSquare,
      Share2,
      SquareFunction
    };
    return icons[iconName] || BarChart3;
  };

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [isMenuHovered, setIsMenuHovered] = useState(false);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [isCalculatedMetricDialogOpen, setIsCalculatedMetricDialogOpen] = useState(false);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const renderMetricCategoriesSection = () => {
    return (
      <div className="flex flex-col h-full relative">
        <div 
          className="flex-1 overflow-y-auto p-2"
        >
          <h3 className="text-h2 font-medium text-sidebar-foreground px-3 py-2" data-testid="text-metrics-header">
            Metrics
          </h3>
          <div className="space-y-1">
            {metricCategories.map((category) => {
              const IconComponent = getMetricIcon(category.icon);
              
              return (
                <button
                  key={category.id}
                  onMouseEnter={() => {
                    if (hideTimerRef.current) {
                      clearTimeout(hideTimerRef.current);
                      hideTimerRef.current = null;
                    }
                    setHoveredCategory(category.id);
                    setIsMenuHovered(true);
                  }}
                  onMouseLeave={() => {
                    if (hideTimerRef.current) {
                      clearTimeout(hideTimerRef.current);
                    }
                    hideTimerRef.current = setTimeout(() => {
                      setIsMenuHovered(false);
                    }, 400);
                  }}
                  className="w-full flex items-start justify-between gap-2 px-3 py-2 rounded-md hover-elevate active-elevate-2 text-left cursor-pointer"
                  data-testid={`metric-category-${category.id}`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <IconComponent className="w-5 h-5 flex-shrink-0 text-sidebar-foreground" />
                    <span className="text-body text-sidebar-foreground">{category.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        
        {isMenuHovered && (
          <div
            className="fixed top-0 h-screen w-[600px] z-50 border-l flex flex-col"
            style={{ backgroundColor: '#eaecf0', left: '304px', borderLeftColor: '#d1d5db' }}
            onMouseEnter={() => {
              if (hideTimerRef.current) {
                clearTimeout(hideTimerRef.current);
                hideTimerRef.current = null;
              }
              setIsMenuHovered(true);
            }}
            onMouseLeave={() => {
              setIsMenuHovered(false);
            }}
            data-testid="metric-hover-panel"
          >
            <div 
              className="absolute top-[88px] left-0 right-0 h-px"
              style={{ backgroundColor: '#d1d5db' }}
            />
            <div className="px-4 pt-4 pb-6">
              <MetricPresetToolbar />
            </div>
            <div className="px-4 pb-4 pt-4 overflow-y-auto flex-1">
              {hoveredCategory && (() => {
                const category = metricCategories.find((cat) => cat.id === hoveredCategory);
                if (!category) return null;

                // Special handling for calculated metrics category
                if (category.id === 'calculated') {
                  if (calculatedMetrics.length === 0) {
                    return (
                      <div className="flex flex-col items-center justify-center py-12 px-6">
                        <SquareFunction className="w-16 h-16 text-muted-foreground mb-4" />
                        <h3 className="text-h3 font-medium text-sidebar-foreground mb-2">
                          Создайте свой показатель
                        </h3>
                        <p className="text-body-sm text-muted-foreground text-center mb-6">
                          Используйте стандартные метрики и математические операции для создания собственных вычисляемых показателей
                        </p>
                        <Button
                          onClick={() => {
                            setIsCalculatedMetricDialogOpen(true);
                            setIsMenuHovered(false);
                            setHoveredCategory(null);
                          }}
                          data-testid="button-create-calculated-metric"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Создать показатель
                        </Button>
                      </div>
                    );
                  }

                  return (
                    <div>
                      <div className="flex items-center justify-between mb-4 px-3">
                        <h3 className="text-h3 font-medium text-sidebar-foreground">
                          Вычисляемые показатели
                        </h3>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setIsCalculatedMetricDialogOpen(true);
                          }}
                          data-testid="button-add-calculated-metric"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {calculatedMetrics.map((metric) => (
                          <div key={metric.id} className="flex items-center space-x-2 px-3 py-2">
                            <Checkbox
                              id={`calc-metric-${metric.id}`}
                              checked={currentReport?.selectedMetrics?.includes(metric.id) || false}
                              onCheckedChange={() => handleToggleMetric(metric.id)}
                              data-testid={`checkbox-metric-${metric.id}`}
                            />
                            <label
                              htmlFor={`calc-metric-${metric.id}`}
                              className="text-body cursor-pointer select-none"
                              style={{ color: '#1c1b1f' }}
                              data-testid={`label-metric-${metric.id}`}
                            >
                              {metric.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                // Check if category has subcategories
                if (category.subcategories) {
                  return category.subcategories.map((subcategory, index) => (
                    <div key={`${hoveredCategory}-subcategory-${index}`} className="mb-6 last:mb-0">
                      <h3 className="text-h3 font-medium text-sidebar-foreground mb-3 px-3">
                        {subcategory.name}
                      </h3>
                      <div className="grid grid-cols-2 gap-1">
                        {subcategory.metrics.map((metric) => (
                          <div key={metric.id} className="flex items-center space-x-2 px-3 py-2">
                            <Checkbox
                              id={`${hoveredCategory}-${metric.id}`}
                              checked={currentReport?.selectedMetrics?.includes(metric.id) || false}
                              onCheckedChange={() => handleToggleMetric(metric.id)}
                              data-testid={`checkbox-metric-${metric.id}`}
                            />
                            <label
                              htmlFor={`${hoveredCategory}-${metric.id}`}
                              className="text-body cursor-pointer select-none"
                              style={{ color: '#1c1b1f' }}
                              data-testid={`label-metric-${metric.id}`}
                            >
                              {metric.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ));
                } else if (category.metrics) {
                  // Render metrics directly if no subcategories
                  return (
                    <div className="grid grid-cols-2 gap-1">
                      {category.metrics.map((metric) => (
                        <div key={metric.id} className="flex items-center space-x-2 px-3 py-2">
                          <Checkbox
                            id={`${hoveredCategory}-${metric.id}`}
                            checked={currentReport?.selectedMetrics?.includes(metric.id) || false}
                            onCheckedChange={() => handleToggleMetric(metric.id)}
                            data-testid={`checkbox-metric-${metric.id}`}
                          />
                          <label
                            htmlFor={`${hoveredCategory}-${metric.id}`}
                            className="text-body cursor-pointer select-none"
                            style={{ color: '#1c1b1f' }}
                            data-testid={`label-metric-${metric.id}`}
                          >
                            {metric.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  );
                }
                return null;
              })()}
            </div>
          </div>
        )}
      </div>
    );
  };
  
  const renderSelectionSection = () => (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        <nav className="p-2">
          {navItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => onNavItemClick?.(item.id)}
                className="w-full flex items-center px-3 py-2 rounded-md hover-elevate active-elevate-2 text-sidebar-foreground"
                data-testid={`nav-${item.id}`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {'icon' in item && item.icon && <item.icon className="w-5 h-5 flex-shrink-0" />}
                  <div className="flex flex-col items-start min-w-0">
                    <span className={`${item.id === 'dashboard' ? 'text-h2' : 'text-body'} font-medium whitespace-nowrap`}>{item.label}</span>
                    {item.subLabel && <span className="text-body-sm text-muted-foreground whitespace-nowrap truncate">{item.subLabel}</span>}
                  </div>
                </div>
                {item.badge !== null && (
                  <div className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-body-sm font-medium min-w-[2.5rem] text-center ml-6 flex-shrink-0">
                    {item.badge}
                  </div>
                )}
              </button>
            </div>
          ))}
        </nav>
        
        <div className="mt-6 px-2 flex flex-col min-h-0">
          <div className="flex items-center justify-between px-3 py-2 flex-shrink-0">
            <h3 className="text-h2 font-medium text-sidebar-foreground">Recent Reports</h3>
            <button
              onClick={() => setIsSelectorOpen(true)}
              className="text-primary text-body-sm font-medium hover-elevate active-elevate-2 px-2 py-1 rounded"
              data-testid="button-select-reports"
            >
              Select
            </button>
          </div>
          
          <div className="space-y-1 overflow-y-auto flex-1 min-h-0">
            {recentReports.map((report: Report) => (
              <div
                key={report.id}
                className="w-full flex items-start justify-between gap-2 px-3 py-2 rounded-md hover-elevate active-elevate-2 cursor-pointer"
                data-testid={`report-${report.id}`}
              >
                <div className="flex-1 min-w-0">
                  {editingReportId === report.id ? (
                    <Input
                      type="text"
                      value={editedReportName}
                      onChange={(e) => setEditedReportName(e.target.value)}
                      onBlur={handleSaveReportName}
                      onKeyDown={handleReportNameKeyDown}
                      autoFocus
                      className="text-body font-medium border-0 p-0 h-auto focus-visible:ring-0 bg-transparent mb-1"
                      data-testid={`input-report-name-${report.id}`}
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <p 
                      className="text-body text-sidebar-foreground truncate cursor-pointer hover:text-sidebar-foreground/80"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStartEditingReportName(report.id, report.name);
                      }}
                      data-testid={`text-report-name-${report.id}`}
                    >
                      {report.name}
                    </p>
                  )}
                  <p className="text-body-sm text-muted-foreground">Updated {report.updated}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTogglePin(report.id);
                    }}
                    className="p-1 rounded hover-elevate active-elevate-2"
                    data-testid={`button-pin-${report.id}`}
                  >
                    <Pin className={`w-4 h-4 flex-shrink-0 ${report.pinned ? 'text-primary' : 'text-muted-foreground'}`} />
                  </button>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 rounded hover-elevate active-elevate-2"
                        data-testid={`button-more-${report.id}`}
                      >
                        <MoreVertical className="w-4 h-4 text-sidebar-foreground flex-shrink-0" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-48 p-2" align="end">
                      <div className="space-y-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenReport(report.id);
                          }}
                          className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                          data-testid={`button-open-${report.id}`}
                        >
                          <span className="text-foreground">Open</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenTagDialog(report.id);
                          }}
                          className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                          data-testid={`button-assign-tags-${report.id}`}
                        >
                          <span className="text-foreground">Assign tags</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCloneReport(report.id);
                          }}
                          className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                          data-testid={`button-clone-${report.id}`}
                        >
                          <span className="text-foreground">Clone</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const newName = prompt('Enter new name:', report.name);
                            if (newName && newName.trim()) {
                              handleRenameReport(report.id, newName.trim());
                            }
                          }}
                          className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                          data-testid={`button-rename-${report.id}`}
                        >
                          <span className="text-foreground">Rename</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteReport(report.id);
                          }}
                          className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                          data-testid={`button-delete-${report.id}`}
                        >
                          <span className="text-destructive">Delete</span>
                        </button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-sidebar-border">
        <Button
          className="w-full"
          onClick={handleCreateReport}
          data-testid="button-create-report"
        >
          <FilePlus className="w-4 h-4 mr-2" />
          Create Report
        </Button>
      </div>
    </div>
  );
  
  const sections = [
    { id: 'projects', label: 'Projects' },
    { id: 'selection', label: 'New Report' },
    { id: 'settings', label: 'Settings' },
  ];
  
  const collapsedSections = sections.filter(s => s.id !== activeSection);

  return (
    <>
    {!isHidden && shouldBeCollapsed && (
      <button
        onClick={toggleCollapse}
        className="hidden md:flex absolute left-16 top-4 z-20 p-2 rounded-md bg-sidebar border border-sidebar-border hover:bg-sidebar-accent text-sidebar-foreground transition-all duration-200"
        data-testid="button-expand-sidebar"
        aria-label="Expand sidebar"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    )}
    <div className={`hidden md:flex bg-sidebar border-r border-sidebar-border h-screen flex-col flex-shrink-0 transition-all duration-300 ease-in-out overflow-hidden ${shouldBeCollapsed ? 'w-0' : 'w-60'}`}>
      <div className="px-6 py-4 border-b border-sidebar-border flex items-center justify-between">
        <div className="flex-1 min-w-0">
          {isEditingName && currentProject ? (
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              onBlur={handleSaveName}
              onKeyDown={handleKeyDown}
              autoFocus
              className="text-display-lg text-sidebar-foreground font-medium bg-transparent border-b border-sidebar-foreground outline-none w-full"
              data-testid="input-project-name-edit"
            />
          ) : (
            <>
              <h1 
                onClick={handleStartEditing}
                className={`text-sidebar-foreground whitespace-nowrap overflow-hidden text-display-lg ${currentProject && !selectedProject ? 'cursor-pointer hover:opacity-80' : ''}`}
                data-testid="text-project-name"
              >
                {displayProjectName}
              </h1>
              <p className="text-body-sm text-muted-foreground" data-testid="text-your-project">Your Project</p>
            </>
          )}
        </div>
        {!isHidden && (
          <button
            onClick={toggleCollapse}
            className="ml-2 p-1.5 rounded-md hover:bg-sidebar-accent text-sidebar-foreground opacity-70 hover:opacity-100 transition-opacity"
            data-testid="button-toggle-sidebar"
            aria-label="Toggle sidebar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto relative">
        <div className={`absolute inset-0 sidebar-content-transition ${activeSection === 'analytics' ? 'sidebar-content-visible' : 'sidebar-content-hidden'}`}>
          {renderMetricCategoriesSection()}
        </div>
        <div className={`absolute inset-0 sidebar-content-transition ${activeSection === 'projects' && !hideProjects ? 'sidebar-content-visible' : 'sidebar-content-hidden'}`}>
          {renderProjectsSection()}
        </div>
        <div className={`absolute inset-0 sidebar-content-transition ${activeSection === 'selection' ? 'sidebar-content-visible' : 'sidebar-content-hidden'}`}>
          {renderSelectionSection()}
        </div>
        <div className={`absolute inset-0 sidebar-content-transition ${activeSection === 'settings' ? 'sidebar-content-visible' : 'sidebar-content-hidden'}`}>
          <div className="p-2">
            <h3 className="text-h2 font-medium text-sidebar-foreground px-3 py-2">Choose Permissions</h3>
          </div>
        </div>
      </div>
    </div>
      
    <ReportSelector
      isOpen={isSelectorOpen}
      onClose={() => setIsSelectorOpen(false)}
      reports={reports}
      onTogglePin={handleTogglePin}
      onClone={handleCloneReport}
      onDelete={handleDeleteReport}
      onRename={handleRenameReport}
      onUpdateTags={handleUpdateTags}
      onOpenReport={handleOpenReport}
    />

    <Dialog open={isTagDialogOpen} onOpenChange={setIsTagDialogOpen}>
      <DialogContent data-testid="dialog-edit-tags">
        <DialogHeader>
          <DialogTitle>Edit Tags</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Add tag and press Enter"
            data-testid="input-tag"
          />
          {editingTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {editingTags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="gap-1" data-testid={`tag-${index}`}>
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-1 hover:text-destructive"
                    data-testid={`button-remove-tag-${index}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setIsTagDialogOpen(false)}
            data-testid="button-cancel-tags"
          >
            Cancel
          </Button>
          <Button
            onClick={handleTagsSubmit}
            data-testid="button-submit-tags"
          >
            Save Tags
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <Dialog open={isProjectTagDialogOpen} onOpenChange={setIsProjectTagDialogOpen}>
      <DialogContent data-testid="dialog-edit-project-tags">
        <DialogHeader>
          <DialogTitle>Edit Project Tags</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <Input
            value={projectTagInput}
            onChange={(e) => setProjectTagInput(e.target.value)}
            onKeyDown={handleProjectTagKeyDown}
            placeholder="Add tag and press Enter"
            data-testid="input-project-tag"
          />
          {editingProjectTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {editingProjectTags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="gap-1" data-testid={`project-tag-${index}`}>
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveProjectTag(tag)}
                    className="ml-1 hover:text-destructive"
                    data-testid={`button-remove-project-tag-${index}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setIsProjectTagDialogOpen(false)}
            data-testid="button-cancel-project-tags"
          >
            Cancel
          </Button>
          <Button
            onClick={handleProjectTagsSubmit}
            data-testid="button-submit-project-tags"
          >
            Save Tags
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <CalculatedMetricDialog
      open={isCalculatedMetricDialogOpen}
      onOpenChange={setIsCalculatedMetricDialogOpen}
    />
    </>
  );
}
