import React from 'react'
import Nevbar from '@/components/Nevbar'

const layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    return (
        <main className='font-work-sans'>
            <Nevbar />
            {children}
        </main>

    )
}

export default layout