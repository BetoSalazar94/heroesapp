import React from 'react'
import { getHero } from '../actions/get-hero'
import { useQuery } from "@tanstack/react-query"

export const useHeroBySlug = (idSlug: string) => {

    return useQuery({
        queryKey: ['hero-by-slug', { idSlug }],
        queryFn: () => getHero(idSlug),
        staleTime: 1000 * 60 * 5, // 5 minutos
    })


}
