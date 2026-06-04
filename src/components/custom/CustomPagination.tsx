import { ChevronLeft, MoreHorizontal, ChevronRight } from 'lucide-react'
import { Button } from '../ui/button'
import React, { useState } from 'react'
import { useSearchParams } from 'react-router';

interface Props {
    totalPages: number;

}


export const CustomPagination = ({ totalPages }: Props) => {

    const [searchParams, setSearchParams] = useSearchParams();

    const queryPage = searchParams.get('page') ?? '1';

    const page = isNaN(+queryPage) ? 1 : +queryPage;

    const handlePageChange = (newPage: number) => {

        if (page < 1 || newPage > totalPages) return;

        searchParams.set('page', newPage.toString());

        setSearchParams(searchParams);

    }

    return (
        <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => handlePageChange(page - 1)} disabled={page === 1}>
                <ChevronLeft className="h-4 w-4" />
                Anteriores
            </Button>

            {
                Array.from({ length: totalPages }, (_, i) => (
                    <Button key={i} onClick={() => { handlePageChange(i + 1) }} variant={page === i + 1 ? 'default' : 'outline'} size="sm">
                        {i + 1}
                    </Button>
                ))
            }


            <Button variant="outline" size="sm" onClick={() => handlePageChange(page + 1)} disabled={page === totalPages}>
                Siguientes
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    )
}
