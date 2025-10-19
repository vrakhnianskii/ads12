import { useState, useEffect } from "react";
import { ZoomIn, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ObjectItem {
  id: string;
  name: string;
  subtitle?: string;
  imageUrl?: string;
}

interface ObjectSelectionPanelProps {
  title: string;
  count: number;
  items: ObjectItem[];
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
}

export default function ObjectSelectionPanel({
  title,
  count,
  items,
  selectedIds = [],
  onSelectionChange
}: ObjectSelectionPanelProps) {
  const [localSelectedIds, setLocalSelectedIds] = useState<string[]>(selectedIds);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  // Синхронизация localSelectedIds с props при изменении родительского state
  useEffect(() => {
    setLocalSelectedIds(selectedIds);
  }, [selectedIds]);

  const handleToggle = (id: string) => {
    const newSelection = localSelectedIds.includes(id)
      ? localSelectedIds.filter(i => i !== id)
      : [...localSelectedIds, id];
    setLocalSelectedIds(newSelection);
    onSelectionChange?.(newSelection);
    console.log(`Selection changed for ${title}:`, newSelection);
  };

  const handleSelectAll = () => {
    const newSelection = localSelectedIds.length === items.length ? [] : items.map(i => i.id);
    setLocalSelectedIds(newSelection);
    onSelectionChange?.(newSelection);
    console.log(`Select all toggled for ${title}:`, newSelection);
  };

  const handleUnselectAll = () => {
    setLocalSelectedIds([]);
    onSelectionChange?.([]);
    console.log(`Unselect all for ${title}`);
  };

  return (
    <div className="flex flex-col h-full border-r border-border w-80 flex-shrink-0">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-h2 font-medium text-foreground">{title}</h2>
          <span className="bg-muted text-muted-foreground px-2.5 py-1 rounded-md text-body-sm font-medium">
            {count}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="w-full flex items-start gap-3 p-3 rounded-md hover-elevate active-elevate-2"
            data-testid={`item-${item.id}`}
          >
            <Checkbox
              checked={localSelectedIds.includes(item.id)}
              onCheckedChange={() => handleToggle(item.id)}
              className="mt-0.5 cursor-pointer"
            />
            {item.imageUrl && (
              <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0 bg-muted group">
                <img 
                  src={item.imageUrl} 
                  alt={item.name}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => handleToggle(item.id)}
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomedImage(item.imageUrl || null);
                  }}
                  className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  data-testid={`button-zoom-${item.id}`}
                >
                  <ZoomIn className="w-5 h-5 text-white" />
                </button>
              </div>
            )}
            <div 
              onClick={() => handleToggle(item.id)}
              className="flex-1 min-w-0 cursor-pointer"
            >
              <p className="text-body text-foreground font-medium">{item.name}</p>
              {item.subtitle && (
                <p className="text-body-sm text-muted-foreground">ID: {item.subtitle}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {localSelectedIds.length !== 1 && (
        <div className="p-4 border-t border-border">
          {localSelectedIds.length === 0 ? (
            <Button
              onClick={handleSelectAll}
              variant="outline"
              className="w-full"
              data-testid="button-select-all"
            >
              Select All
            </Button>
          ) : (
            <Button
              onClick={handleUnselectAll}
              variant="outline"
              className="w-full"
              data-testid="button-unselect-all"
            >
              Unselect All
            </Button>
          )}
        </div>
      )}
      
      <Dialog open={!!zoomedImage} onOpenChange={(open) => !open && setZoomedImage(null)}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 bg-transparent border-0">
          <div 
            className="relative w-full h-full flex items-center justify-center"
            onClick={() => setZoomedImage(null)}
          >
            <button
              onClick={() => setZoomedImage(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors z-10"
              data-testid="button-close-zoom"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            {zoomedImage && (
              <img
                src={zoomedImage}
                alt="Preview"
                className="max-w-full max-h-full object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
