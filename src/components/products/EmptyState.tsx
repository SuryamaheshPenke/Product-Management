import { Package, SearchX } from "lucide-react";

interface EmptyStateProps {
  isSearching: boolean;
}

export function EmptyState({ isSearching }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
        {isSearching ? (
          <SearchX className="h-8 w-8 text-muted-foreground" />
        ) : (
          <Package className="h-8 w-8 text-muted-foreground" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">
        {isSearching ? "No products found" : "No products yet"}
      </h3>
      <p className="text-muted-foreground max-w-sm">
        {isSearching
          ? "Try adjusting your search query or clear the search to see all products."
          : "Get started by adding your first product using the button above."}
      </p>
    </div>
  );
}
