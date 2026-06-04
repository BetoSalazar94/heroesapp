import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart, Trophy, Users, Zap } from 'lucide-react'
import React, { use } from 'react'
import { HeroStatCard } from './HeroStatCard'
import { useHeroSummary } from '../hooks/useHeroSummary'
import { FavoriteHeroContext } from '../context/FavoriteHeroContext'

export const HeroStats = () => {

    const { data: summary } = useHeroSummary();
    const { favoriteCount } = use(FavoriteHeroContext);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

            <HeroStatCard title='Total de personajes' icon={<Users className="h-4 w-4 text-muted-foreground" />} >

                <div className="text-2xl font-bold">{summary?.totalHeroes ?? 0}</div>
                <div className="flex gap-1 mt-2">
                    <Badge variant="secondary" className="text-xs">
                        {summary?.heroCount ?? 0} Heroes
                    </Badge>
                    <Badge variant="destructive" className="text-xs">
                        {summary?.villainCount ?? 0} Villains
                    </Badge>
                </div>

            </HeroStatCard>

            <HeroStatCard title='Favorites' icon={<Heart className="h-4 w-4 text-muted-foreground" />} >

                <div className="text-2xl font-bold text-red-600">{favoriteCount}</div>
                <p className="text-xs text-muted-foreground">{favoriteCount > 0 ? ((favoriteCount / (summary?.totalHeroes ?? 1)) * 100).toFixed(1) : 0}% of total</p>

            </HeroStatCard>

            <HeroStatCard title='Fuerte' icon={<Zap className="h-4 w-4 text-muted-foreground" />} >

                <div className="text-lg font-bold">{summary?.strongestHero.alias}</div>
                <p className="text-xs text-muted-foreground">Strength: {summary?.strongestHero.strength ?? 0}</p>

            </HeroStatCard>

            <HeroStatCard title='Inteligente' icon={<Trophy className="h-4 w-4 text-muted-foreground" />} >

                <div className="text-lg font-bold">{summary?.smartestHero.alias}</div>
                <p className="text-xs text-muted-foreground">Intelligence: {summary?.smartestHero.intelligence ?? 0} /10</p>

            </HeroStatCard>
            {/*  <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Favorites</CardTitle>
                    <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <p className="text-xs text-muted-foreground">18.8% of total</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Strongest</CardTitle>
                    <Zap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">Superman</div>
                    <p className="text-xs text-muted-foreground">Strength: 10/10</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Smartest</CardTitle>
                    <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">Batman</div>
                    <p className="text-xs text-muted-foreground">Intelligence: 10/10</p>
                </CardContent>
            </Card> */}
        </div>
    )
}
