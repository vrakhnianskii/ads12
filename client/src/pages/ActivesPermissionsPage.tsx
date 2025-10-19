import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle2, Facebook, Database, Link2, Globe, MessageSquare, ShoppingBag, RefreshCw, Copy, GripVertical, Filter, Check } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import TabNavigation from "@/components/TabNavigation";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectPermissionGroups, selectAccounts, selectPixels, selectAudiences } from "@/store/selectors";
import { togglePermissionGroup, connectPermissionGroup } from "@/store/slices/permissionsSlice";
import { setAccounts } from "@/store/slices/accountsSlice";
import { setPixels } from "@/store/slices/pixelsSlice";
import { setAudiences } from "@/store/slices/audiencesSlice";
import type { PermissionGroup } from "@/store/slices/permissionsSlice";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableHeaderProps {
  id: string;
  children: React.ReactNode;
  columnType?: 'text' | 'numeric' | 'status';
  currentSort?: ColumnSort | null;
  currentCondition?: ColumnCondition | null;
  onApplySort?: (sort: ColumnSort | null) => void;
  onApplyCondition?: (condition: ColumnCondition | null) => void;
}

// Types for column filters
type SortDirection = 'asc' | 'desc';
type TextConditionOperator = 'contains' | 'not-contains' | 'equal';
type NumericConditionOperator = 'greater' | 'less' | 'equal' | 'between';
type StatusConditionOperator = 'status';

type ColumnSort = {
  direction: SortDirection;
};

type TextCondition = {
  type: 'text';
  operator: TextConditionOperator;
  value: string;
};

type NumericCondition = {
  type: 'numeric';
  operator: NumericConditionOperator;
  value: string;
  valueTo?: string;
};

type StatusCondition = {
  type: 'status';
  values: string[];
};

type ColumnCondition = TextCondition | NumericCondition | StatusCondition;

interface FilterMenuProps {
  columnId: string;
  columnType: 'text' | 'numeric' | 'status';
  currentSort: ColumnSort | null;
  currentCondition: ColumnCondition | null;
  onApplySort: (sort: ColumnSort | null) => void;
  onApplyCondition: (condition: ColumnCondition | null) => void;
  onClose?: () => void;
}

function FilterMenu({ columnId, columnType, currentSort, currentCondition, onApplySort, onApplyCondition, onClose }: FilterMenuProps) {
  const [sortDirection, setSortDirection] = useState<SortDirection | null>(currentSort?.direction || null);
  const [conditionOperator, setConditionOperator] = useState<string | null>(
    currentCondition ? (currentCondition.type === 'status' ? 'status' : currentCondition.operator) : null
  );
  const [inputValue, setInputValue] = useState<string>(
    currentCondition && 'value' in currentCondition ? currentCondition.value : ''
  );
  const [selectedStatuses, setSelectedStatuses] = useState<Set<string>>(
    new Set(currentCondition && currentCondition.type === 'status' ? currentCondition.values : [])
  );

  const handleApplySort = () => {
    if (sortDirection) {
      onApplySort({ direction: sortDirection });
    } else {
      onApplySort(null);
    }
  };

  const handleApplyCondition = () => {
    if (columnType === 'status' && selectedStatuses.size > 0) {
      onApplyCondition({ type: 'status', values: Array.from(selectedStatuses) });
    } else if (columnType === 'text' && conditionOperator && inputValue.trim()) {
      onApplyCondition({ type: 'text', operator: conditionOperator as TextConditionOperator, value: inputValue });
    } else if (columnType === 'numeric' && conditionOperator && inputValue.trim()) {
      onApplyCondition({ type: 'numeric', operator: conditionOperator as NumericConditionOperator, value: inputValue });
    } else if (!conditionOperator || !inputValue.trim()) {
      onApplyCondition(null);
    }
  };

  const handleReset = () => {
    setSortDirection(null);
    setConditionOperator(null);
    setInputValue('');
    setSelectedStatuses(new Set());
    onApplySort(null);
    onApplyCondition(null);
    onClose?.();
  };

  const toggleStatus = (status: string) => {
    setSelectedStatuses(prev => {
      const newSet = new Set(prev);
      if (newSet.has(status)) {
        newSet.delete(status);
      } else {
        newSet.add(status);
      }
      return newSet;
    });
  };

  const needsInput = conditionOperator && conditionOperator !== 'status';
  const hasFilter = currentSort || currentCondition;

  return (
    <div className="min-w-[240px] p-3">
      <div className="flex flex-col gap-3">
        <div>
          <div className="text-xs font-medium mb-2">Sort</div>
          <div className="flex gap-1">
            <Button 
              variant={sortDirection === 'asc' ? 'default' : 'outline'} 
              size="sm" 
              onClick={() => setSortDirection(prev => prev === 'asc' ? null : 'asc')}
              className="flex-1"
            >
              A→Z
            </Button>
            <Button 
              variant={sortDirection === 'desc' ? 'default' : 'outline'} 
              size="sm" 
              onClick={() => setSortDirection(prev => prev === 'desc' ? null : 'desc')}
              className="flex-1"
            >
              Z→A
            </Button>
          </div>
        </div>

        <div>
          <div className="text-xs font-medium mb-2">Filter</div>
          {columnType === 'text' && (
            <div className="space-y-2">
              <select 
                className="w-full px-2 py-1.5 text-sm border rounded-md bg-background"
                value={conditionOperator || ''}
                onChange={(e) => setConditionOperator(e.target.value || null)}
              >
                <option value="">No filter</option>
                <option value="contains">Contains</option>
                <option value="not-contains">Does not contain</option>
                <option value="equal">Is equal to</option>
              </select>
              {needsInput && (
                <Input 
                  placeholder="Enter value..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="text-sm"
                />
              )}
            </div>
          )}
          {columnType === 'numeric' && (
            <div className="space-y-2">
              <select 
                className="w-full px-2 py-1.5 text-sm border rounded-md bg-background"
                value={conditionOperator || ''}
                onChange={(e) => setConditionOperator(e.target.value || null)}
              >
                <option value="">No filter</option>
                <option value="greater">Greater than</option>
                <option value="less">Less than</option>
                <option value="equal">Equal to</option>
              </select>
              {needsInput && (
                <Input 
                  type="number"
                  placeholder="Enter value..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="text-sm"
                />
              )}
            </div>
          )}
          {columnType === 'status' && (
            <div className="space-y-1">
              {['active', 'inactive', 'paused'].map((status) => (
                <button
                  key={status}
                  onClick={() => toggleStatus(status)}
                  className="flex items-center gap-2 w-full px-2 py-1.5 text-sm hover:bg-muted rounded-md transition-colors"
                >
                  <div className={`w-4 h-4 border rounded flex items-center justify-center ${selectedStatuses.has(status) ? 'bg-primary border-primary' : 'border-muted-foreground'}`}>
                    {selectedStatuses.has(status) && <Check className="w-3 h-3 text-primary-foreground" />}
                  </div>
                  <span className="capitalize">{status}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2 border-t">
          <Button size="sm" onClick={() => { handleApplySort(); handleApplyCondition(); onClose?.(); }} className="flex-1">
            Apply
          </Button>
          <Button size="sm" variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

function SortableTableHeader({ id, children, columnType, currentSort, currentCondition, onApplySort, onApplyCondition }: SortableHeaderProps) {
  const [open, setOpen] = useState(false);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const hasFilter = currentSort || currentCondition;

  return (
    <th
      ref={setNodeRef}
      style={style}
      className="text-left py-3 px-4 text-xs font-medium text-muted-foreground relative group"
    >
      <div className="flex items-center gap-2 justify-center">
        <button
          className="cursor-grab active:cursor-grabbing opacity-50 hover:opacity-100 transition-opacity"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </button>
        {children}
        {columnType && onApplySort && onApplyCondition && (
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <button className={`ml-auto p-0.5 hover:bg-muted-foreground/10 rounded ${hasFilter ? 'text-primary' : 'text-muted-foreground'} hover:text-foreground transition-colors`}>
                <Filter className="w-3 h-3" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0 w-auto">
              <FilterMenu
                columnId={id}
                columnType={columnType}
                currentSort={currentSort || null}
                currentCondition={currentCondition || null}
                onApplySort={onApplySort}
                onApplyCondition={onApplyCondition}
                onClose={() => setOpen(false)}
              />
            </PopoverContent>
          </Popover>
        )}
      </div>
    </th>
  );
}

export default function ActivesPermissionsPage() {
  const dispatch = useAppDispatch();
  const permissionGroups = useAppSelector(selectPermissionGroups);
  const adAccounts = useAppSelector(selectAccounts);
  const pixels = useAppSelector(selectPixels);
  const audiences = useAppSelector(selectAudiences);
  
  const [activeTab, setActiveTab] = useState('accounts');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [token, setToken] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  
  // Column orders for each table
  const [accountsColumns, setAccountsColumns] = useState(['id', 'name', 'currency', 'status', 'limit', 'balance']);
  const [pixelsColumns, setPixelsColumns] = useState(['id', 'name', 'datasets', 'created']);
  const [eventsColumns, setEventsColumns] = useState(['date', 'type', 'asset', 'description', 'status', 'user', 'details']);
  const [audiencesColumns, setAudiencesColumns] = useState(['id', 'name', 'type', 'size', 'status']);
  const [tokensColumns, setTokensColumns] = useState(['date', 'event', 'scopes', 'status', 'details']);
  
  // Column sorts and filters for each table
  const [accountsColumnSorts, setAccountsColumnSorts] = useState<Record<string, ColumnSort>>({});
  const [accountsColumnConditions, setAccountsColumnConditions] = useState<Record<string, ColumnCondition>>({});
  const [pixelsColumnSorts, setPixelsColumnSorts] = useState<Record<string, ColumnSort>>({});
  const [pixelsColumnConditions, setPixelsColumnConditions] = useState<Record<string, ColumnCondition>>({});
  const [eventsColumnSorts, setEventsColumnSorts] = useState<Record<string, ColumnSort>>({});
  const [eventsColumnConditions, setEventsColumnConditions] = useState<Record<string, ColumnCondition>>({});
  const [audiencesColumnSorts, setAudiencesColumnSorts] = useState<Record<string, ColumnSort>>({});
  const [audiencesColumnConditions, setAudiencesColumnConditions] = useState<Record<string, ColumnCondition>>({});
  const [tokensColumnSorts, setTokensColumnSorts] = useState<Record<string, ColumnSort>>({});
  const [tokensColumnConditions, setTokensColumnConditions] = useState<Record<string, ColumnCondition>>({});
  
  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  
  // Drag end handlers for each table
  const handleAccountsDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setAccountsColumns((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };
  
  const handlePixelsDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setPixelsColumns((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };
  
  const handleEventsDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setEventsColumns((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };
  
  const handleAudiencesDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setAudiencesColumns((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };
  
  const handleTokensDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setTokensColumns((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };
  
  // Helper to get column type
  const getAccountColumnType = (col: string): 'text' | 'numeric' | 'status' => {
    if (col === 'status') return 'status';
    if (col === 'limit' || col === 'balance') return 'numeric';
    return 'text';
  };

  const getPixelColumnType = (col: string): 'text' | 'numeric' | 'status' => {
    if (col === 'datasets') return 'numeric';
    return 'text';
  };

  const getEventColumnType = (col: string): 'text' | 'numeric' | 'status' => {
    if (col === 'status') return 'status';
    return 'text';
  };

  const getAudienceColumnType = (col: string): 'text' | 'numeric' | 'status' => {
    if (col === 'status') return 'status';
    if (col === 'size') return 'numeric';
    return 'text';
  };

  const getTokenColumnType = (col: string): 'text' | 'numeric' | 'status' => {
    if (col === 'status') return 'status';
    return 'text';
  };
  
  // Filter and sort handlers
  const handleAccountsSort = (columnId: string, sort: ColumnSort | null) => {
    setAccountsColumnSorts(prev => {
      const newSorts = { ...prev };
      if (sort) {
        newSorts[columnId] = sort;
      } else {
        delete newSorts[columnId];
      }
      return newSorts;
    });
  };

  const handleAccountsCondition = (columnId: string, condition: ColumnCondition | null) => {
    setAccountsColumnConditions(prev => {
      const newConditions = { ...prev };
      if (condition) {
        newConditions[columnId] = condition;
      } else {
        delete newConditions[columnId];
      }
      return newConditions;
    });
  };

  const handlePixelsSort = (columnId: string, sort: ColumnSort | null) => {
    setPixelsColumnSorts(prev => {
      const newSorts = { ...prev };
      if (sort) {
        newSorts[columnId] = sort;
      } else {
        delete newSorts[columnId];
      }
      return newSorts;
    });
  };

  const handlePixelsCondition = (columnId: string, condition: ColumnCondition | null) => {
    setPixelsColumnConditions(prev => {
      const newConditions = { ...prev };
      if (condition) {
        newConditions[columnId] = condition;
      } else {
        delete newConditions[columnId];
      }
      return newConditions;
    });
  };

  const handleEventsSort = (columnId: string, sort: ColumnSort | null) => {
    setEventsColumnSorts(prev => {
      const newSorts = { ...prev };
      if (sort) {
        newSorts[columnId] = sort;
      } else {
        delete newSorts[columnId];
      }
      return newSorts;
    });
  };

  const handleEventsCondition = (columnId: string, condition: ColumnCondition | null) => {
    setEventsColumnConditions(prev => {
      const newConditions = { ...prev };
      if (condition) {
        newConditions[columnId] = condition;
      } else {
        delete newConditions[columnId];
      }
      return newConditions;
    });
  };

  const handleAudiencesSort = (columnId: string, sort: ColumnSort | null) => {
    setAudiencesColumnSorts(prev => {
      const newSorts = { ...prev };
      if (sort) {
        newSorts[columnId] = sort;
      } else {
        delete newSorts[columnId];
      }
      return newSorts;
    });
  };

  const handleAudiencesCondition = (columnId: string, condition: ColumnCondition | null) => {
    setAudiencesColumnConditions(prev => {
      const newConditions = { ...prev };
      if (condition) {
        newConditions[columnId] = condition;
      } else {
        delete newConditions[columnId];
      }
      return newConditions;
    });
  };

  const handleTokensSort = (columnId: string, sort: ColumnSort | null) => {
    setTokensColumnSorts(prev => {
      const newSorts = { ...prev };
      if (sort) {
        newSorts[columnId] = sort;
      } else {
        delete newSorts[columnId];
      }
      return newSorts;
    });
  };

  const handleTokensCondition = (columnId: string, condition: ColumnCondition | null) => {
    setTokensColumnConditions(prev => {
      const newConditions = { ...prev };
      if (condition) {
        newConditions[columnId] = condition;
      } else {
        delete newConditions[columnId];
      }
      return newConditions;
    });
  };
  
  const handleTogglePermissionGroup = (groupId: string) => {
    dispatch(togglePermissionGroup(groupId));
  };

  const handleConnectClick = (groupId: string) => {
    setSelectedGroupId(groupId);
    setIsDialogOpen(true);
  };

  const handleVerify = () => {
    console.log('Verifying token:', token, 'for group:', selectedGroupId);
    
    // Automatically connect permission group on successful validation
    if (selectedGroupId && token.trim()) {
      dispatch(connectPermissionGroup({ id: selectedGroupId, token }));
    }
    
    setIsDialogOpen(false);
    setToken('');
    setSelectedGroupId(null);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const datasetInfo = [
    { id: 'data-group', icon: Database, label: 'Data Group ID', value: '1674329973450794', status: null },
    { id: 'integrations', icon: Link2, label: '3 active integrations', value: 'Manage integrations', isLink: true, status: 'active' },
    { id: 'sites', icon: Globe, label: 'Sites', value: 'example.com, shop.example.com', status: 'active' },
    { id: 'whatsapp', icon: MessageSquare, label: 'WhatsApp Business Account ID', value: '639771769064308', status: null },
    { id: 'catalog', icon: ShoppingBag, label: '1 connected catalog', value: 'Manage status', isLink: true, status: 'active' },
  ];

  const datasetEvents = [
    { event: 'PageView', tz: '12', status: 'active', inUse: true, integration: 'Facebook Pixel', quality: 85, total: 12450 },
    { event: 'Purchase', tz: '24', status: 'active', inUse: true, integration: 'CAPI', quality: 92, total: 3280 },
    { event: 'AddToCart', tz: '8', status: 'inactive', inUse: false, integration: 'Facebook Pixel', quality: 78, total: 8920 },
  ];


  const events = [
    { 
      createdAt: 'Oct 10, 2025, 15:30', 
      event_type: 'sync_completed', 
      asset: 'Ad Account #123456789',
      description: 'Ad account sync completed successfully',
      status: 'success',
      initiator: 'System',
      details: '{"duration": "2.3s", "campaigns": 12, "ads": 45}'
    },
    { 
      createdAt: 'Oct 10, 2025, 14:15', 
      event_type: 'token_refreshed', 
      asset: 'System User',
      description: 'Access token successfully refreshed',
      status: 'success',
      initiator: 'System',
      details: '{"token_type": "user", "expires_in": 5184000}'
    },
    { 
      createdAt: 'Oct 10, 2025, 12:45', 
      event_type: 'sync_failed', 
      asset: 'Pixel #987654321',
      description: 'Sync error: insufficient permissions',
      status: 'error',
      initiator: 'System',
      details: '{"error_code": 190, "error_message": "Invalid OAuth access token"}'
    },
    { 
      createdAt: 'Oct 10, 2025, 11:20', 
      event_type: 'asset_created', 
      asset: 'Dataset #789',
      description: 'New dataset created for CAPI integration',
      status: 'success',
      initiator: 'admin@example.com',
      details: '{"dataset_id": "789", "name": "CAPI Dataset"}'
    },
    { 
      createdAt: 'Oct 10, 2025, 10:05', 
      event_type: 'permission_granted', 
      asset: 'Ad Account #123456789',
      description: 'ads_management permissions granted',
      status: 'warning',
      initiator: 'admin@example.com',
      details: '{"permissions": ["ads_read", "ads_management"]}'
    },
  ];

  const systemUser = {
    id: '1234567890123456',
    name: 'Flowise System User',
    role: 'ADMIN',
    permissions: 'Finance Editor, Ads Reviewer',
    created: '15.09.2025 14:30',
    token: {
      type: 'System User Token',
      status: 'active',
      expires: 'Never (Permanent)',
      scopes: 'ads_management, ads_read, read_insights',
      issued: '15.09.2025 14:32',
      updated: '10.10.2025 10:45'
    },
    audit: {
      lastUsed: '10.10.2025 10:45',
      operations24h: 142,
      errors24h: 0
    }
  };

  const tokenEvents = [
    {
      createdAt: '15.09.2025 14:32',
      event_type: 'system_user_token_generated',
      scopes: 'ads_management, ads_read, read_insights',
      status: 'success',
      details: '{"user_id": "1234567890123456", "token_type": "permanent"}'
    },
    {
      createdAt: '10.10.2025 10:45',
      event_type: 'token_refresh_requested',
      scopes: 'ads_management, ads_read',
      status: 'success',
      details: '{"refreshed": true, "expires_in": "never"}'
    },
    {
      createdAt: '09.10.2025 08:20',
      event_type: 'token_validation_failed',
      scopes: 'ads_management',
      status: 'error',
      details: '{"error": "Invalid signature", "code": 190}'
    },
    {
      createdAt: '05.10.2025 16:15',
      event_type: 'system_user_created',
      scopes: 'ads_management, ads_read, read_insights, finance_editor',
      status: 'success',
      details: '{"user_id": "1234567890123456", "role": "ADMIN"}'
    },
  ];

  const tabs = [
    { id: 'accounts', label: 'Ad Accounts', count: 2 },
    { id: 'datasets', label: 'Datasets (CAPI)', count: 0 },
    { id: 'pixels', label: 'Pixels', count: 3 },
    { id: 'events', label: 'Events', count: 5 },
    { id: 'audiences', label: 'Audiences', count: 4 },
    { id: 'system-users', label: 'System Users', count: 1 },
    { id: 'tokens', label: 'Tokens', count: 4 },
  ];

  return (
    <div className="min-h-full">
      <div className="border-b border-border">
        <div className="px-6 py-4 flex items-center justify-between">
          <h1 className="text-display-lg text-foreground" data-testid="text-actives-permissions-title">
            Actives & Permissions
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
              <span data-testid="text-last-check">Last check: 10:45</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="h-8"
              data-testid="button-refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div>
        <div className="p-6">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded bg-[#FF6B6B] flex items-center justify-center text-white font-semibold">
                      V
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground" data-testid="text-business-name">
                        villa.caz
                      </h4>
                      <p className="text-xs text-muted-foreground" data-testid="text-business-id">
                        Business Portfolio ID: 2275245372/2057
                      </p>
                      <p className="text-xs text-muted-foreground" data-testid="text-business-page">
                        Primary page: none
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-medium text-foreground" data-testid="text-confirmed">
                        Verified
                      </h4>
                      <p className="text-xs text-muted-foreground" data-testid="text-confirmation-status">
                        Company verification status
                      </p>
                      <p className="text-xs text-muted-foreground" data-testid="text-confirmation-date">
                        Apr 18, 2025
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {permissionGroups.map((group) => (
              <Card key={group.id} data-testid={`card-permission-${group.id}`} className={group.id === 'ecommerce' ? 'opacity-50' : ''}>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground" data-testid={`text-title-${group.id}`}>
                          {group.title}
                        </h3>
                        {group.beta && (
                          <Badge variant="secondary" className="text-xs" data-testid={`badge-beta-${group.id}`}>
                            Soon
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Switch
                      id={group.id}
                      checked={group.enabled}
                      onCheckedChange={() => togglePermissionGroup(group.id)}
                      data-testid={`switch-${group.id}`}
                      disabled={group.id === 'ecommerce'}
                      className={group.enabled ? 'data-[state=checked]:bg-green-500' : ''}
                    />
                  </div>

                  <div>
                    <h4 className="text-xs font-medium text-foreground mb-2" data-testid={`text-selected-permissions-${group.id}`}>
                      Selected Permissions
                    </h4>
                    <div className="p-3 rounded bg-muted overflow-x-auto">
                      <p className="text-xs font-mono text-muted-foreground whitespace-nowrap" data-testid={`text-permissions-${group.id}`}>
                        {group.permissions.join(', ')}
                      </p>
                    </div>
                  </div>

                  <Button 
                    className="w-full" 
                    size="lg"
                    variant={group.id === 'ecommerce' ? 'outline' : 'default'}
                    data-testid={`button-connect-${group.id}`}
                    disabled={group.id === 'ecommerce'}
                    onClick={() => handleConnectClick(group.id)}
                  >
                    <Facebook className="w-4 h-4 mr-2" />
                    Connect Facebook Account
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {activeTab === 'accounts' && (
          <div className="overflow-auto">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleAccountsDragEnd}
            >
              <table className="w-full">
                <thead className="bg-muted sticky top-0 z-20">
                  <tr>
                      <SortableContext items={accountsColumns} strategy={horizontalListSortingStrategy}>
                        {accountsColumns.map((col) => (
                          <SortableTableHeader 
                            key={col} 
                            id={col}
                            columnType={getAccountColumnType(col)}
                            currentSort={accountsColumnSorts[col] || null}
                            currentCondition={accountsColumnConditions[col] || null}
                            onApplySort={(sort) => handleAccountsSort(col, sort)}
                            onApplyCondition={(condition) => handleAccountsCondition(col, condition)}
                          >
                            {col === 'id' && 'Account ID'}
                            {col === 'name' && 'Name'}
                            {col === 'currency' && 'Currency'}
                            {col === 'status' && 'Status'}
                            {col === 'limit' && 'Limit'}
                            {col === 'balance' && 'Balance'}
                          </SortableTableHeader>
                        ))}
                      </SortableContext>
                    </tr>
                  </thead>
                  <tbody>
                    {adAccounts.map((account, index) => (
                      <tr key={account.id} className="group border-b border-border last:border-b-0 hover:bg-muted/50" data-testid={`row-account-${index}`}>
                        {accountsColumns.map((col) => (
                          <td key={col} className="py-3 px-4 text-sm text-foreground">
                            {col === 'id' && (
                              <div className="flex items-center gap-2 font-mono">
                                <span>{account.id}</span>
                                <button
                                  onClick={() => copyToClipboard(account.id)}
                                  className="opacity-50 hover:opacity-100 group-hover:opacity-100 transition-opacity"
                                  data-testid={`button-copy-account-${index}`}
                                >
                                  <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                                </button>
                              </div>
                            )}
                            {col === 'name' && account.name}
                            {col === 'currency' && account.currency}
                            {col === 'status' && (
                              <span className={`inline-block w-2 h-2 rounded-full ${account.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            )}
                            {col === 'limit' && account.spendCap}
                            {col === 'balance' && account.balance}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </DndContext>
            </div>
        )}

        {activeTab === 'pixels' && (
          <div className="overflow-auto">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handlePixelsDragEnd}
            >
              <table className="w-full">
                <thead className="bg-muted sticky top-0 z-20">
                  <tr>
                        <SortableContext items={pixelsColumns} strategy={horizontalListSortingStrategy}>
                          {pixelsColumns.map((col) => (
                            <SortableTableHeader 
                              key={col} 
                              id={col}
                              columnType={getPixelColumnType(col)}
                              currentSort={pixelsColumnSorts[col] || null}
                              currentCondition={pixelsColumnConditions[col] || null}
                              onApplySort={(sort) => handlePixelsSort(col, sort)}
                              onApplyCondition={(condition) => handlePixelsCondition(col, condition)}
                            >
                              {col === 'id' && 'Pixel ID'}
                              {col === 'name' && 'Name'}
                              {col === 'datasets' && 'Datasets'}
                              {col === 'created' && 'Created'}
                            </SortableTableHeader>
                          ))}
                        </SortableContext>
                      </tr>
                    </thead>
                    <tbody>
                      {pixels.map((pixel, index) => (
                        <tr key={index} className="group border-b border-border last:border-b-0 hover:bg-muted/50" data-testid={`row-pixel-${index}`}>
                          {pixelsColumns.map((col) => (
                            <td key={col} className="py-3 px-4 text-sm text-foreground">
                              {col === 'id' && (
                                <div className="flex items-center gap-2 font-mono">
                                  <span>{pixel.pixel_id}</span>
                                  <button
                                    onClick={() => copyToClipboard(pixel.pixel_id)}
                                    className="opacity-50 hover:opacity-100 group-hover:opacity-100 transition-opacity"
                                    data-testid={`button-copy-pixel-${index}`}
                                  >
                                    <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                                  </button>
                                </div>
                              )}
                              {col === 'name' && pixel.name}
                              {col === 'datasets' && pixel.datasets}
                              {col === 'created' && pixel.created_time}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </DndContext>
              </div>
        )}

        {activeTab === 'events' && (
          <div className="overflow-auto">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleEventsDragEnd}
            >
              <table className="w-full">
                <thead className="bg-muted sticky top-0 z-20">
                  <tr>
                        <SortableContext items={eventsColumns} strategy={horizontalListSortingStrategy}>
                          {eventsColumns.map((col) => (
                            <SortableTableHeader 
                              key={col} 
                              id={col}
                              columnType={getEventColumnType(col)}
                              currentSort={eventsColumnSorts[col] || null}
                              currentCondition={eventsColumnConditions[col] || null}
                              onApplySort={(sort) => handleEventsSort(col, sort)}
                              onApplyCondition={(condition) => handleEventsCondition(col, condition)}
                            >
                              {col === 'date' && 'Date/Time'}
                              {col === 'type' && 'Event Type'}
                              {col === 'asset' && 'Asset'}
                              {col === 'description' && 'Description'}
                              {col === 'status' && 'Status'}
                              {col === 'user' && 'User'}
                              {col === 'details' && 'Details'}
                            </SortableTableHeader>
                          ))}
                        </SortableContext>
                      </tr>
                    </thead>
                    <tbody>
                      {events.map((event, index) => (
                        <tr key={index} className="border-b border-border last:border-b-0 hover:bg-muted/50" data-testid={`row-event-${index}`}>
                          {eventsColumns.map((col) => (
                            <td key={col} className="py-3 px-4 text-sm text-foreground">
                              {col === 'date' && <span className="whitespace-nowrap">{event.createdAt}</span>}
                              {col === 'type' && <span className="font-mono">{event.event_type}</span>}
                              {col === 'asset' && event.asset}
                              {col === 'description' && <span className="max-w-xs truncate block">{event.description}</span>}
                              {col === 'status' && (
                                <span className={`inline-flex items-center gap-1 ${
                                  event.status === 'success' ? 'text-green-600' :
                                  event.status === 'error' ? 'text-red-600' :
                                  event.status === 'warning' ? 'text-yellow-600' :
                                  'text-muted-foreground'
                                }`}>
                                  {event.status === 'success' && '🟢'}
                                  {event.status === 'error' && '🔴'}
                                  {event.status === 'warning' && '⚠️'}
                                  {event.status === 'pending' && '⏳'}
                                  <span className="capitalize">{event.status === 'success' ? 'Success' : event.status === 'error' ? 'Error' : event.status === 'warning' ? 'Warning' : 'In Progress'}</span>
                                </span>
                              )}
                              {col === 'user' && <span className="text-muted-foreground">{event.initiator}</span>}
                              {col === 'details' && (
                                <button className="text-primary hover:underline text-xs font-mono" data-testid={`button-details-${index}`}>
                                  JSON
                                </button>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </DndContext>
              </div>
        )}

        {activeTab === 'datasets' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {datasetInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.id} data-testid={`card-dataset-${item.id}`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Icon className="w-5 h-5 text-muted-foreground mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-medium text-foreground" data-testid={`text-dataset-label-${item.id}`}>
                              {item.label}
                            </h4>
                            {item.status === 'active' && (
                              <span className="inline-block w-2 h-2 rounded-full bg-green-500" data-testid={`status-active-${item.id}`}></span>
                            )}
                          </div>
                          <p 
                            className={`text-sm ${item.isLink ? 'text-primary cursor-pointer hover:underline' : 'text-muted-foreground'}`}
                            data-testid={`text-dataset-value-${item.id}`}
                          >
                            {item.value}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="bg-card rounded-lg border border-border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Event</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">TZ</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Status</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">In Use</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Integration</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Event Match Quality</th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Total Events</th>
                    </tr>
                  </thead>
                  <tbody>
                    {datasetEvents.map((event, index) => (
                      <tr key={index} className="border-b border-border last:border-b-0 hover:bg-muted/50" data-testid={`row-dataset-event-${index}`}>
                        <td className="py-3 px-4 text-sm text-foreground">{event.event}</td>
                        <td className="py-3 px-4 text-sm text-foreground">{event.tz}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-block w-2 h-2 rounded-full ${event.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                        </td>
                        <td className="py-3 px-4 text-sm text-foreground">{event.inUse ? 'Yes' : 'No'}</td>
                        <td className="py-3 px-4 text-sm text-foreground">{event.integration}</td>
                        <td className="py-3 px-4 text-sm text-foreground">{event.quality}%</td>
                        <td className="py-3 px-4 text-sm text-foreground">{event.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'audiences' && (
          <div className="overflow-auto">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleAudiencesDragEnd}
            >
              <table className="w-full">
                <thead className="bg-muted sticky top-0 z-20">
                  <tr>
                        <SortableContext items={audiencesColumns} strategy={horizontalListSortingStrategy}>
                          {audiencesColumns.map((col) => (
                            <SortableTableHeader 
                              key={col} 
                              id={col}
                              columnType={getAudienceColumnType(col)}
                              currentSort={audiencesColumnSorts[col] || null}
                              currentCondition={audiencesColumnConditions[col] || null}
                              onApplySort={(sort) => handleAudiencesSort(col, sort)}
                              onApplyCondition={(condition) => handleAudiencesCondition(col, condition)}
                            >
                              {col === 'id' && 'Audience ID'}
                              {col === 'name' && 'Name'}
                              {col === 'type' && 'Type'}
                              {col === 'size' && 'Size'}
                              {col === 'status' && 'Status'}
                            </SortableTableHeader>
                          ))}
                        </SortableContext>
                      </tr>
                    </thead>
                    <tbody>
                      {audiences.map((audience, index) => (
                        <tr key={index} className="group border-b border-border last:border-b-0 hover:bg-muted/50" data-testid={`row-audience-${index}`}>
                          {audiencesColumns.map((col) => (
                            <td key={col} className="py-3 px-4 text-sm text-foreground">
                              {col === 'id' && (
                                <div className="flex items-center gap-2 font-mono">
                                  <span>{audience.audience_id}</span>
                                  <button
                                    onClick={() => copyToClipboard(audience.audience_id)}
                                    className="opacity-50 hover:opacity-100 group-hover:opacity-100 transition-opacity"
                                    data-testid={`button-copy-audience-${index}`}
                                  >
                                    <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground" />
                                  </button>
                                </div>
                              )}
                              {col === 'name' && audience.name}
                              {col === 'type' && audience.subtype}
                              {col === 'size' && audience.approximate_count}
                              {col === 'status' && (
                                <span className={`inline-block w-2 h-2 rounded-full ${audience.delivery_status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </DndContext>
              </div>
        )}

        {activeTab === 'system-users' && (
          <div className="p-6">
            <Card data-testid="card-system-user">
              <CardContent className="p-6 space-y-6">
                <div className="border-b border-border pb-4">
                  <h3 className="text-lg font-medium text-foreground flex items-center gap-2" data-testid="text-system-user-title">
                    🤖 System User
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">ID:</span>
                    <span className="text-sm font-mono text-foreground" data-testid="text-system-user-id">{systemUser.id}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Name:</span>
                    <span className="text-sm text-foreground" data-testid="text-system-user-name">{systemUser.name}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Role:</span>
                    <span className="text-sm text-foreground" data-testid="text-system-user-role">{systemUser.role}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Permissions:</span>
                    <span className="text-sm text-foreground" data-testid="text-system-user-permissions">{systemUser.permissions}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Created:</span>
                    <span className="text-sm text-foreground" data-testid="text-system-user-created">{systemUser.created}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 space-y-3">
                  <h4 className="text-base font-medium text-foreground flex items-center gap-2" data-testid="text-token-title">
                    🔑 Token
                  </h4>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Type:</span>
                    <span className="text-sm text-foreground" data-testid="text-token-type">{systemUser.token.type}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Status:</span>
                    <span className="text-sm text-foreground flex items-center gap-1" data-testid="text-token-status">
                      <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
                      Active
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Expires:</span>
                    <span className="text-sm text-foreground" data-testid="text-token-expires">{systemUser.token.expires}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Scopes:</span>
                    <span className="text-sm font-mono text-foreground" data-testid="text-token-scopes">{systemUser.token.scopes}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Issued:</span>
                    <span className="text-sm text-foreground" data-testid="text-token-issued">{systemUser.token.issued}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-28">Updated:</span>
                    <span className="text-sm text-foreground" data-testid="text-token-updated">{systemUser.token.updated}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 space-y-3">
                  <h4 className="text-base font-medium text-foreground flex items-center gap-2" data-testid="text-audit-title">
                    📊 Token Audit
                  </h4>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-48">Last used:</span>
                    <span className="text-sm text-foreground" data-testid="text-audit-last-used">{systemUser.audit.lastUsed}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-48">Operations (24h):</span>
                    <span className="text-sm text-foreground" data-testid="text-audit-operations">{systemUser.audit.operations24h}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-sm text-muted-foreground w-48">Errors (24h):</span>
                    <span className="text-sm text-foreground" data-testid="text-audit-errors">{systemUser.audit.errors24h}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'tokens' && (
          <div className="overflow-auto">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleTokensDragEnd}
            >
              <table className="w-full">
                <thead className="bg-muted sticky top-0 z-20">
                  <tr>
                        <SortableContext items={tokensColumns} strategy={horizontalListSortingStrategy}>
                          {tokensColumns.map((col) => (
                            <SortableTableHeader 
                              key={col} 
                              id={col}
                              columnType={getTokenColumnType(col)}
                              currentSort={tokensColumnSorts[col] || null}
                              currentCondition={tokensColumnConditions[col] || null}
                              onApplySort={(sort) => handleTokensSort(col, sort)}
                              onApplyCondition={(condition) => handleTokensCondition(col, condition)}
                            >
                              {col === 'date' && 'Date'}
                              {col === 'event' && 'Event'}
                              {col === 'scopes' && 'Scopes'}
                              {col === 'status' && 'Status'}
                              {col === 'details' && 'Details'}
                            </SortableTableHeader>
                          ))}
                        </SortableContext>
                      </tr>
                    </thead>
                    <tbody>
                      {tokenEvents.map((event, index) => (
                        <tr key={index} className="border-b border-border last:border-b-0 hover:bg-muted/50" data-testid={`row-token-${index}`}>
                          {tokensColumns.map((col) => (
                            <td key={col} className="py-3 px-4 text-sm text-foreground">
                              {col === 'date' && <span className="whitespace-nowrap">{event.createdAt}</span>}
                              {col === 'event' && <span className="font-mono">{event.event_type}</span>}
                              {col === 'scopes' && <span className="font-mono max-w-xs truncate block">{event.scopes}</span>}
                              {col === 'status' && (
                                <span className={`inline-flex items-center gap-1 ${
                                  event.status === 'success' ? 'text-green-600' :
                                  event.status === 'error' ? 'text-red-600' :
                                  'text-muted-foreground'
                                }`}>
                                  {event.status === 'success' ? '✅' : '❌'}
                                </span>
                              )}
                              {col === 'details' && (
                                <button className="text-primary hover:underline text-xs font-mono" data-testid={`button-token-details-${index}`}>
                                  JSON
                                </button>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </DndContext>
              </div>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent data-testid="dialog-token">
          <DialogHeader>
            <DialogTitle>Connect Facebook Account</DialogTitle>
            <DialogDescription>
              Enter your Facebook access token to connect your account
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="token">Access Token</Label>
              <Input
                id="token"
                placeholder="Enter your access token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                data-testid="input-token"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleVerify}
              disabled={!token.trim()}
              data-testid="button-verify"
            >
              Verify
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
