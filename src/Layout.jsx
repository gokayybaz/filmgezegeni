import React from 'react'
import { Outlet } from 'react-router'

const Layout = () => {
    return (
        <div className="relative min-h-screen overflow-hidden bg-black text-white">

            <div className="pointer-events-none absolute inset-0 bg-stars-xs opacity-80 animate-drift-slow animate-twinkle"></div>
            <div className="pointer-events-none absolute inset-0 bg-stars-md opacity-60 animate-drift-slower"></div>

            <div className="pointer-events-none absolute inset-0 mix-blend-screen blur-3xl opacity-70 
              bg-gradient-to-br from-indigo-900/40 via-fuchsia-900/30 to-cyan-900/25">
            </div>

            <main className="relative z-10 flex min-h-screen items-center justify-center w-screen md:p-8">
                <div className="backdrop-blur-x items-center justify-center flex flex-col gap-4 bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-4 md:p-8 max-w-7xl text-center">
                    <img className='w-46 h-46 rounded-full' src="/src/assets/logo.jpeg" alt="Logo" />
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default Layout