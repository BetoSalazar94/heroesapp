import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { getHeroesByPage } from '../actions/get-heroes-by-page.action';

interface UsePaginatedHeroProps {
    page: number;
    limit: number;
    category: string;
}

export const usePaginatedHero = ({ page, limit, category }: UsePaginatedHeroProps) => {

    return useQuery({
        queryKey: ['heroes', { page, limit, category }],
        queryFn: () => getHeroesByPage(+page, +limit, category),
        staleTime: 1000 * 60 * 5, // 5 minutos
    })

}
