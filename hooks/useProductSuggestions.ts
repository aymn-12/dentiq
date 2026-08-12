import { useQuery } from "@tanstack/react-query";

export interface ProductSuggestion {
  id: string;
  name: string;
  price: number;
  stock: number;
  thumbnail: string | null;
}

async function fetchSuggestions(q: string): Promise<ProductSuggestion[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl || !q.trim() || q.trim().length < 2) return [];

  const res = await fetch(
    `${apiUrl}/products/suggestions?q=${encodeURIComponent(q.trim())}`,
    { signal: AbortSignal.timeout(5000) }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return data.suggestions || [];
}

export function useProductSuggestions(q: string, enabled = true) {
  return useQuery({
    queryKey: ["product-suggestions", q],
    queryFn: () => fetchSuggestions(q),
    enabled: enabled && q.trim().length >= 2,
    staleTime: 30 * 1000,      // 30s — suggestions refresh quickly
    gcTime: 2 * 60 * 1000,     // 2 min GC
    placeholderData: [],
  });
}
