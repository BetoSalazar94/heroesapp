import React, { createContext, useEffect, useState, type PropsWithChildren } from 'react'
import type { Hero } from '../types/hero.interface'


interface FavoriteHeroContext {
    favorites: Hero[];
    favoriteCount: number;

    toggleFavorite: (hero: Hero) => void;
    isFavorite: (hero: Hero) => boolean;



}

export const FavoriteHeroContext =
    createContext({} as FavoriteHeroContext)

const getFavoritesFromLocalStorage = (): Hero[] => {
    const favorites = localStorage.getItem('favorite');
    return favorites ? JSON.parse(favorites) : [];
}

export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {

    const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage());

    const toggleFavorite = (hero: Hero) => {
        const heroExist = favorites.find(fav => fav.id === hero.id);
        if (heroExist) {
            setFavorites(favorites.filter(fav => fav.id !== hero.id));
            return;
        }

        setFavorites([...favorites, hero]);
    }

    const isFavorite = (hero: Hero) => {

        const heroFind = favorites.find(fav => fav.id === hero.id) !== undefined;

        if (heroFind) return true;

        return false;

    }

    useEffect(() => {
        localStorage.setItem('favorite', JSON.stringify(favorites));
    }, [favorites])

    return (
        <FavoriteHeroContext
            value={
                {
                    favorites: favorites,
                    favoriteCount: favorites.length,

                    isFavorite: isFavorite,
                    toggleFavorite: toggleFavorite

                }
            }>

            {children}

        </FavoriteHeroContext>
    )
}

