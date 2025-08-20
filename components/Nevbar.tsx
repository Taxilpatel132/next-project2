import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { auth, signOut, signIn } from '@/auth'



const Nevbar = async () => {
    const session = await auth();
    return (
        <header className='px-5 py-3 bg-white shadow-sm font-work-sans'>
            <nav className='flex justify-between items-center '>
                <Link href='/' >
                    <Image src="/logo.png" alt="logo" width={100} height={20} />
                </Link>
                <div className='flex items-center gap-5 text-black '>
                    {session && session?.user ? (
                        <><Link href="/startup/create">
                            <span>
                                create startup
                            </span>
                        </Link>

                            <form action={async () => {
                                "use server";
                                await signOut({ redirectTo: '/' });

                            }}>  <button type="submit">
                                    logout
                                </button>
                            </form>
                            <Link href={`/profile/${session?.user?.id}`}>
                                <span>
                                    {session?.user?.name}
                                </span>
                            </Link>
                        </>) : (<>
                            <form action={async () => {
                                'use server';
                                await signIn()
                            }} className='flex items-center gap-2'>
                                <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded-md'>
                                    Sign In
                                </button>
                            </form>
                        </>)
                    }
                </div>
            </nav>
        </header>
    )
}

export default Nevbar