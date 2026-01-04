import { useState } from "react";
import { Plus, Package } from "lucide-react";
import { Product, ProductFormData } from "@/types/product";
import { useProducts } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/products/SearchInput";
import { ViewToggle, ViewMode } from "@/components/products/ViewToggle";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductTable } from "@/components/products/ProductTable";
import { ProductForm } from "@/components/products/ProductForm";
import { Pagination } from "@/components/products/Pagination";
import { EmptyState } from "@/components/products/EmptyState";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [view, setView] = useState<ViewMode>("list");
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { toast } = useToast();

  const {
    products,
    totalProducts,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
    addProduct,
    updateProduct,
    deleteProduct,
    itemsPerPage,
  } = useProducts();

  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormOpen(true);
  };

  const handleDeleteProduct = (id: string) => {
    deleteProduct(id);
    toast({
      title: "Product deleted",
      description: "The product has been removed successfully.",
    });
  };

  const handleFormSubmit = (data: ProductFormData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
      toast({
        title: "Product updated",
        description: "The product has been updated successfully.",
      });
    } else {
      addProduct(data);
      toast({
        title: "Product added",
        description: "The new product has been added successfully.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
 
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Package className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Product Manager</h1>
              <p className="text-sm text-muted-foreground">
                {totalProducts} products
              </p>
            </div>
          </div>
        </div>
      </header>

     
      <main className="container py-6">
       
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search products..."
          />
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <ViewToggle view={view} onViewChange={setView} />
            <Button onClick={handleAddProduct} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Product</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        </div>

       
        {products.length === 0 ? (
          <EmptyState isSearching={searchQuery.length > 0} />
        ) : view === "list" ? (
          <ProductTable
            products={products}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            ))}
          </div>
        )}

       
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          totalItems={totalProducts}
          itemsPerPage={itemsPerPage}
        />
      </main>

    
      <ProductForm
        open={formOpen}
        onOpenChange={setFormOpen}
        product={editingProduct}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
};

export default Index;
