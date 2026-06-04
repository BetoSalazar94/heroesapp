
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { use, useEffect, useMemo, useState } from "react"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"

import type { HeroesResponse } from "@/heroes/types/get-heroes.response"
import { useSearchParams } from "react-router"

import { useHeroSummary } from "@/heroes/hooks/useHeroSummary"
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"



export const HomePage = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const activeTab = searchParams.get('tab') ?? 'all';
    const page = searchParams.get('page') ?? '1';
    const limit = searchParams.get('limit') ?? '6';
    const category = searchParams.get('category') ?? 'all' as 'all' | 'heroe' | 'villain';

    const selectedTab = useMemo(() => {
        const validTabs = ['all', 'favorites', 'heroes', 'villains'];
        return validTabs.includes(activeTab) ? activeTab : 'all';
    }, [searchParams]);

    const { favoriteCount, favorites } = use(FavoriteHeroContext);
    const { data: summary } = useHeroSummary();
    //const [activetab, setActiveTab] = useState<'all'
    //  | 'favorites' | 'heroes' | 'villains'>('all');

    const { data: heroesResponse }: { data: HeroesResponse | undefined } = usePaginatedHero({ page: +page, limit: +limit, category: category });

    console.log({ heroesResponse })
    /*     useEffect(() => {
    
            getHeroesByPage().then(heroes => {
                console.log({ heroes });
            });
    
        }, []) */

    return (
        <>
            <>
                {/* Header */}

                <CustomJumbotron title="Universo de superheroes" description="Descubre,explora y administra superheroes y villanos"></CustomJumbotron>
                {/* Stats Dashboard */}
                <HeroStats />


                <CustomBreadcrumbs currentPage="Super heroes"></CustomBreadcrumbs>
                {/* Controls */}


                {/* Advanced Filters */}


                {/* Tabs */}
                <Tabs value={selectedTab} className="mb-8">
                    <TabsList className="grid w-full grid-cols-4">

                        <TabsTrigger value="all"
                            onClick={() => setSearchParams((prev) => {
                                prev.set('tab', 'all');
                                prev.set('category', 'all');
                                prev.set('page', '1');
                                return prev;
                            })}>All Characters ({summary?.totalHeroes ?? 0})</TabsTrigger>

                        <TabsTrigger value="favorites" onClick={() => setSearchParams((prev) => {
                            prev.set('tab', 'favorites');
                            return prev;
                        })} className="flex items-center gap-2">

                            Favorites ({favoriteCount})
                        </TabsTrigger>

                        <TabsTrigger value="heroes" onClick={() => setSearchParams((prev) => {
                            prev.set('tab', 'heroes');
                            prev.set('category', 'hero');
                            prev.set('page', '1');
                            return prev;
                        })}>Heroes ({summary?.heroCount ?? 0})</TabsTrigger>

                        <TabsTrigger value="villains" onClick={() => setSearchParams((prev) => {
                            prev.set('tab', 'villains');
                            prev.set('category', 'villain');
                            prev.set('page', '1');
                            return prev;
                        })}>Villains ({summary?.villainCount ?? 0})</TabsTrigger>

                    </TabsList>

                    <TabsContent value="all" >

                        <HeroGrid heroes={heroesResponse} />

                    </TabsContent>


                    <TabsContent value="favorites" >

                        <h1>Favoritos</h1>
                        <HeroGrid heroes={{ heroes: favorites, pages: 1, total: favoriteCount }} />


                    </TabsContent>


                    <TabsContent value="heroes" >

                        <h1>Heroes</h1>
                        <HeroGrid heroes={heroesResponse} />

                    </TabsContent>


                    <TabsContent value="villains" >

                        <h1>Villanos</h1>
                        <HeroGrid heroes={heroesResponse} />

                    </TabsContent>

                </Tabs>





                {/* Pagination */}\
                {
                    selectedTab !== 'favorites' && (<CustomPagination totalPages={heroesResponse?.pages ?? 1} />)
                }

            </>
        </>
    )
}
