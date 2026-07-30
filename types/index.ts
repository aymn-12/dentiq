export interface ProductImage {
  url: string;
}

// Type guard for ProductImage
export function isProductImage(obj: unknown): obj is ProductImage {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'url' in obj &&
    typeof (obj as ProductImage).url === 'string'
  );
}

// Type guard for string image URLs
export function isImageUrl(obj: unknown): obj is string {
  return typeof obj === 'string' && obj.trim().length > 0;
}

// Unified type for all image representations
export type ImageRepresentation = ProductImage | string;

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number; // sellingPrice returned as price from GET /api/products
  images: ProductImage[];
  categoryId: string;
  stock: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  _id: string;
  name: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface OrderItemState {
  product: Product;
  quantity: number;
}

export interface CustomerInfo {
  customerName: string;
  phoneNumber: string;
  city: string;
  area: string;
  deliveryAddress: string;
  notes?: string;
}

// Payload sent to POST /api/orders
// STRICT RULE: No financial fields (price, totalAmount, subtotal, total, etc.)
export interface OrderPayloadItem {
  productId: string;
  quantity: number;
}

export interface OrderPayload extends CustomerInfo {
  items: OrderPayloadItem[];
}

export interface CreatedOrderResponse {
  order: {
    _id: string;
    customerName: string;
    phoneNumber: string;
    city: string;
    area: string;
    deliveryAddress: string;
    notes?: string;
    status: string;
    totalAmount: number;
    createdAt: string;
  };
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface ProductQueryParams {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: 'price' | 'name' | 'createdAt';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}
