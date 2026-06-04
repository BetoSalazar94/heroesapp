import { environmentManager } from "@tanstack/react-query";
import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/hero.interface";

interface Options {
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: string;
}

export const searchHerosAction = async (options: Options = {}) => {

    const VITE_API_URL = import.meta.env.VITE_API_URL;
    const { name, team, category, universe, status, strength } = options;
    const { data } = await heroApi.get<Hero[]>(`/search`, {
        params: {
            name,
            team,
            category,
            universe,
            status,
            strength
        }
    });
    return data.map(hero => ({
        ...hero,
        image: `${VITE_API_URL}/images/${hero.image}`
    }));



}