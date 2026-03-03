import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useSettings() {
  return useQuery({
    queryKey: [api.settings.get.path],
    queryFn: async () => {
      const res = await fetch(api.settings.get.path, { credentials: "include" });
      if (!res.ok) {
        throw new Error('Failed to fetch settings');
      }
      // Assuming the backend returns a JSON matching the AdminSettings schema
      const data = await res.json();
      return data;
    },
    // Radio streams rarely change URLs, but we can cache it indefinitely
    staleTime: Infinity,
  });
}
