import { useQuery } from "@tanstack/react-query";
import { searchHerosAction } from "../actions/search-heros.action";

export const useHeroSearch = (queryName: string) => {
    return useQuery({
        queryKey: ['search', { queryName }],
        queryFn: () => searchHerosAction({ name: queryName }),
        staleTime: 1000 * 60 * 5, // 5 minutos
    });
};