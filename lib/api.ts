import {
  Product,
  Category,
  ProductsResponse,
  ProductQueryParams,
  OrderPayload,
  CreatedOrderResponse,
} from '../types';

/** Fetch with a timeout — prevents indefinite blocking on slow backend */
async function fetchWithTimeout(url: string, options: RequestInit & { next?: any } = {}, timeoutMs = 45000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    return res;
  } catch (err: any) {
    if (err.name === 'AbortError') {
      throw new Error('انتهت مهلة الاتصال بالخادم. يرجى المحاولة مرة أخرى.');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Get API URL from environment configuration
 * Throws error if API URL is not configured (security: no hardcoded URLs)
 */
function getApiUrl(): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error(
      'API URL not configured. Please set NEXT_PUBLIC_API_URL in your .env.local file.'
    );
  }
  return apiUrl;
}

/**
 * Fetch products from GET /api/products
 */
export async function fetchProducts(params: ProductQueryParams = {}): Promise<ProductsResponse> {
  const query = new URLSearchParams();

  if (params.search) query.set('search', params.search);
  if (params.category) query.set('category', params.category);
  if (params.minPrice !== undefined && params.minPrice > 0) query.set('minPrice', params.minPrice.toString());
  if (params.maxPrice !== undefined && params.maxPrice > 0) query.set('maxPrice', params.maxPrice.toString());
  if (params.inStock) query.set('inStock', 'true');
  if (params.sort) query.set('sort', params.sort);
  if (params.order) query.set('order', params.order);
  if (params.page) query.set('page', params.page.toString());
  if (params.limit) query.set('limit', params.limit.toString());

  const url = `${getApiUrl()}/products?${query.toString()}`;
  const res = await fetchWithTimeout(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || errorData.message || 'فشل في تحميل المنتجات');
  }

  return res.json();
}

/**
 * Fetch single product detail from GET /api/products/:id
 */
export async function fetchProductById(id: string): Promise<Product> {
  const res = await fetchWithTimeout(`${getApiUrl()}/products/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || errorData.message || 'المنتج غير موجود');
  }

  return res.json();
}

/**
 * Fetch categories from GET /api/categories
 */
export async function fetchCategories(): Promise<Category[]> {
  const res = await fetchWithTimeout(`${getApiUrl()}/categories`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || errorData.message || 'فشل في تحميل التصنيفات');
  }

  return res.json();
}

/**
 * Create order POST /api/orders
 * Payload contains strictly customerInfo and items: [{ productId, quantity }]
 * NO FINANCIAL FIELDS SENT!
 */
export async function createOrder(payload: OrderPayload): Promise<CreatedOrderResponse> {
  // Sanitize payload to guarantee no financial fields exist
  const sanitizedPayload: OrderPayload = {
    customerName: payload.customerName.trim(),
    phoneNumber: payload.phoneNumber.trim(),
    city: payload.city.trim(),
    area: payload.area.trim(),
    deliveryAddress: payload.deliveryAddress.trim(),
    notes: payload.notes ? payload.notes.trim() : '',
    items: payload.items.map(item => ({
      productId: item.productId,
      quantity: Number(item.quantity),
    })),
  };

  const res = await fetch(`${getApiUrl()}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(sanitizedPayload),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (data.errors && Array.isArray(data.errors)) {
      throw new Error(data.errors.join(' | '));
    }
    throw new Error(data.error || data.message || 'حدث خطأ أثناء تقديم الطلب. يرجى المحاولة مرة أخرى.');
  }

  return data;
}
