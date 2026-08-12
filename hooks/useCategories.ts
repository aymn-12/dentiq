import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../lib/api";

export function useCategories(options = {}) {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => fetchCategories(),
    staleTime: 24 * 60 * 60 * 1000, // Categories don't change often, cache for 24 hours
    gcTime: 7 * 24 * 60 * 60 * 1000, // Keep in garbage collection for 7 days
    ...options,
  });
}
