import React from 'react'
import { NavigationMenu, NavigationMenuList, navigationMenuTriggerStyle } from '../ui/navigation-menu'
import { Link, useLocation } from 'react-router'
import { cn } from '@/lib/utils';
import { NavigationMenuItem, NavigationMenuLink } from '@radix-ui/react-navigation-menu';

export const CustomMenu = () => {

    const { pathname } = useLocation();


    const isActive = (path: string) => {
        return pathname === path;
    };




    return (

        <NavigationMenu>

            <NavigationMenuList>

                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={cn(isActive("/") && 'bg-slate-400', 'p-2 rounded-md')}>
                        <Link to="/">Inicio</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                    <NavigationMenuLink asChild className={cn(isActive("/search") && 'bg-slate-400', 'p-2 rounded-md')}>
                        <Link to="/search">Búsqueda de superheroes</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

            </NavigationMenuList >

        </NavigationMenu >


    )
}
