import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchProducts, fetchProductById } from "../lib/api";
import { ProductQueryParams } from "../types";

// GET /products (Infinite Query for Load More)
export function useProductsInfinite(params: ProductQueryParams = {}, options = {}) {
  return useInfiniteQuery({
    queryKey: ["products", "infinite", params],
    queryFn: async ({ pageParam = 1 }) => {
      const data = await fetchProducts({ ...params, page: pageParam });
      return {
        products: data.products || [],
        pagination: data.pagination || { page: 1, limit: 12, total: 0, pages: 1 },
      };
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, pages } = lastPage.pagination;
      if (page < pages) {
        return page + 1;
      }
      return undefined;
    },
    ...options,
  });
}

// GET /products (Simple Query)
export function useProducts(params: ProductQueryParams = {}, options = {}) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => fetchProducts(params),
    ...options,
  });
}

// GET /products/:id
export function useProduct(id: string, options = {}) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
    ...options,
  });
}
