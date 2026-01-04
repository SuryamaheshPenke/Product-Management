import { Product } from "@/types/product";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit2, Trash2, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/formatPrice";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const stockStatus = product.stock === 0 
    ? "out" 
    : product.stock < 10 
    ? "low" 
    : "in";

  return (
    <Card className="group overflow-hidden border-border bg-card shadow-card hover:shadow-card-hover transition-all duration-300 animate-scale-in">
      <CardHeader className="p-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-foreground truncate leading-tight">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground">{product.category}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
              onClick={() => onEdit(product)}
            >
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(product.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-3">
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          <Badge 
            variant="secondary"
            className={cn(
              "text-xs font-medium",
              stockStatus === "out" && "bg-destructive/10 text-destructive",
              stockStatus === "low" && "bg-warning/10 text-warning",
              stockStatus === "in" && "bg-success/10 text-success"
            )}
          >
            {product.stock} in stock
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
