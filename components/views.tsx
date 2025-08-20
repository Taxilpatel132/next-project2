import React from 'react'
import Ping from './Ping'
import { client } from '@/sanity/lib/client'
import { STARTUP_VIEWS_QUERY } from '@/sanity/lib/queries'
import { useConditionalToast } from 'sanity'
import { unstable_after as after } from 'next/server'
import { writeClient } from '@/sanity/lib/write-client'

const View = async ({ id }: { id?: string }) => {
    const { views: totalwiews } = await client.withConfig({ useCdn: false }).fetch(STARTUP_VIEWS_QUERY, { id });
    after(async () => {
        if (id) {
            await writeClient.patch(id).set({ views: totalwiews + 1 }).commit();
        }
    })
    return (
        <div className="view-container">
            <div className="absolute -top-2 -right-2">
                <Ping />
            </div>

            <p className="view-text">
                <span className="font-black">Views: {totalwiews}</span>
            </p>
        </div>
    )
}

export default View