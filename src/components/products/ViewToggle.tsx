import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ViewMode = "list" | "card";

interface ViewToggleProps {
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-lg bg-muted">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewChange("list")}
        className={cn(
          "h-8 px-3 gap-2 rounded-md transition-all",
          view === "list" 
            ? "bg-card shadow-sm text-foreground" 
            : "text-muted-foreground hover:text-foreground hover:bg-transparent"
        )}
      >
        <List className="h-4 w-4" />
        <span className="hidden sm:inline text-sm font-medium">List</span>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewChange("card")}
        className={cn(
          "h-8 px-3 gap-2 rounded-md transition-all",
          view === "card" 
            ? "bg-card shadow-sm text-foreground" 
            : "text-muted-foreground hover:text-foreground hover:bg-transparent"
        )}
      >
        <LayoutGrid className="h-4 w-4" />
        <span className="hidden sm:inline text-sm font-medium">Grid</span>
      </Button>
    </div>
  );
}
