export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  description?: string;
  createdAt: Date;
}

export type ProductFormData = Omit<Product, 'id' | 'createdAt'>;
