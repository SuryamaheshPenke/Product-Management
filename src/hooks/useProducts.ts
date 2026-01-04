import { useState, useMemo } from "react";
import { Product, ProductFormData } from "@/types/product";
import { sampleProducts } from "@/data/sampleProducts";
import { useDebounce } from "./useDebounce";

const ITEMS_PER_PAGE = 6;

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(searchQuery, 500);

  const filteredProducts = useMemo(() => {
    if (!debouncedSearch.trim()) return products;
    return products.filter((product) =>
      product.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const addProduct = (data: ProductFormData) => {
    const newProduct: Product = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id: string, data: ProductFormData) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, ...data } : product
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  // Reset to page 1 when search changes
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return {
    products: paginatedProducts,
    totalProducts: filteredProducts.length,
    searchQuery,
    setSearchQuery: handleSearchChange,
    currentPage,
    setCurrentPage,
    totalPages,
    addProduct,
    updateProduct,
    deleteProduct,
    itemsPerPage: ITEMS_PER_PAGE,
  };
}
