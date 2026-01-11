import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, ScanLine, Utensils, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const AppLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground max-w-md mx-auto relative overflow-hidden border-x border-white/5">

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-20">
                <Outlet />
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-card/80 backdrop-blur-lg border-t border-white/10 h-16 flex items-center justify-around px-4 z-50">
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center justify-center gap-1 transition-colors",
                        isActive ? "text-neon-green" : "text-muted-foreground hover:text-white"
                    )}
                >
                    <Home size={24} />
                    <span className="text-[10px] font-medium">Home</span>
                </NavLink>

                <NavLink
                    to="/scan"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center justify-center gap-1 transition-colors",
                        isActive ? "text-neon-blue" : "text-muted-foreground hover:text-white"
                    )}
                >
                    <div className={cn(
                        "p-2 rounded-full -mt-6 bg-card border border-white/10 shadow-lg",
                        isActive && "border-neon-blue shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                    )}>
                        <ScanLine size={28} className={isActive ? "text-neon-blue" : "text-white"} />
                    </div>
                    <span className="text-[10px] font-medium mt-1">Scan</span>
                </NavLink>

                <NavLink
                    to="/tracker"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center justify-center gap-1 transition-colors",
                        isActive ? "text-neon-green" : "text-muted-foreground hover:text-white"
                    )}
                >
                    <Utensils size={24} />
                    <span className="text-[10px] font-medium">Meals</span>
                </NavLink>

                <NavLink
                    to="/profile"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center justify-center gap-1 transition-colors",
                        isActive ? "text-neon-green" : "text-muted-foreground hover:text-white"
                    )}
                >
                    <User size={24} />
                    <span className="text-[10px] font-medium">Profile</span>
                </NavLink>
            </nav>
        </div>
    );
};

export default AppLayout;
