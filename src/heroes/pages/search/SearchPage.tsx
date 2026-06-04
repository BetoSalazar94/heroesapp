import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import React, { lazy } from 'react'
import { SearchControls } from './ui/SearchControls';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { searchHerosAction } from '@/heroes/actions/search-heros.action';
import { useHeroSearch } from '@/heroes/hooks/useHeroSearch';
import type { Hero } from '@/heroes/types/hero.interface';



export const SearchPage = () => {

    const [searchParams] = useSearchParams();

    const queryName = searchParams.get('name') ?? '';

    const { data: heroes } = useHeroSearch(queryName);

    return (
        <>
            <CustomJumbotron title="Búsqueda de heroes" description="Descubre,explora y administra superheroes y villanos"></CustomJumbotron>
            <CustomBreadcrumbs currentPage="Búsqueda de heroes"
            ></CustomBreadcrumbs>
            <HeroStats />
            <SearchControls />

            <HeroGrid heroes={{
                heroes: heroes ?? [],
                pages: 1,
                total: heroes?.length || 0
            }}></HeroGrid>

        </>
    )
}

export default SearchPage;