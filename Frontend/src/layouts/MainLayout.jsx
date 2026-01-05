import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-slate-50">

            <nav className="bg-indigo-600 text-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 flex items-center gap-2">
                                <LayoutDashboard className="h-6 w-6" />
                                <span className="font-bold text-lg">Booking Dashboard</span>
                            </div>
                            <div className="hidden md:block">
                                <div className="ml-10 flex items-baseline space-x-4">
                                    <NavLink
                                        to="/"
                                        className={({ isActive }) =>
                                            `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500'}`
                                        }
                                    >
                                        Dashboard
                                    </NavLink>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>


            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
