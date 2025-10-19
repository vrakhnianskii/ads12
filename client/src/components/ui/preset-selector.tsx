import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { cn } from "@/lib/utils";

interface PresetSelectorProps {
  activePresetName: string | null;
  isEditing: boolean;
  editedName: string;
  onEditedNameChange: (value: string) => void;
  onStartEdit: () => void;
  onSaveEdit: () => void;
  onEditKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSelectClick: () => void;
  onSaveClick: () => void;
  disabled?: boolean;
  saveDisabled?: boolean;
  
  // Typography settings
  presetNameSize?: "sm" | "base" | "lg" | "xl";
  selectButtonSize?: "xs" | "sm" | "base";
  saveButtonHeight?: "sm" | "md" | "lg";
  
  className?: string;
}

const presetNameSizeClasses = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
};

const selectButtonSizeClasses = {
  xs: "text-[10px]",
  sm: "text-xs",
  base: "text-sm",
};

const saveButtonHeightClasses = {
  sm: "h-7",
  md: "h-8",
  lg: "h-9",
};

export function PresetSelector({
  activePresetName,
  isEditing,
  editedName,
  onEditedNameChange,
  onStartEdit,
  onSaveEdit,
  onEditKeyDown,
  onSelectClick,
  onSaveClick,
  disabled = false,
  saveDisabled = false,
  presetNameSize = "base",
  selectButtonSize = "xs",
  saveButtonHeight = "md",
  className,
}: PresetSelectorProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {isEditing ? (
        <Input
          value={editedName}
          onChange={(e) => onEditedNameChange(e.target.value)}
          onBlur={onSaveEdit}
          onKeyDown={onEditKeyDown}
          className={cn("h-8 font-medium", presetNameSizeClasses[presetNameSize])}
          autoFocus
          data-testid="input-preset-name"
        />
      ) : (
        <div className="relative inline-flex items-baseline">
          <button
            onClick={onStartEdit}
            disabled={disabled}
            className={cn(
              presetNameSizeClasses[presetNameSize],
              "font-medium text-foreground hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed pr-14"
            )}
            data-testid="button-preset-name"
          >
            {activePresetName || "Default"}
          </button>
          <button
            onClick={onSelectClick}
            className={cn(
              selectButtonSizeClasses[selectButtonSize],
              "absolute -top-1.5 right-0 text-primary hover:underline font-medium leading-none"
            )}
            data-testid="button-select-preset"
          >
            Select
          </button>
        </div>
      )}

      <Button
        variant="outline"
        size="sm"
        className={cn(saveButtonHeightClasses[saveButtonHeight], "px-3 gap-1.5")}
        onClick={onSaveClick}
        disabled={saveDisabled}
        data-testid="button-save-preset"
      >
        <Save className="w-3.5 h-3.5" />
        <span>Save</span>
      </Button>
    </div>
  );
}
