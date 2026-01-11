import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Plus, BarChart3, List } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const MealTracker = () => {
    const [view, setView] = useState<'daily' | 'weekly'>('daily');

    // Mock Weekly Data
    const weeklyData = [
        { day: 'M', cal: 1800, max: 2000 },
        { day: 'T', cal: 2100, max: 2000 },
        { day: 'W', cal: 1950, max: 2000 },
        { day: 'T', cal: 1600, max: 2000 },
        { day: 'F', cal: 2000, max: 2000 },
        { day: 'S', cal: 2300, max: 2000 },
        { day: 'S', cal: 1750, max: 2000 },
    ];

    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Meal Tracker</h1>
                <div className="flex bg-card border border-white/5 rounded-lg p-1">
                    <button
                        onClick={() => setView('daily')}
                        className={cn("p-2 rounded-md transition-colors", view === 'daily' ? "bg-white/10 text-neon-green" : "text-gray-500")}
                    >
                        <List size={20} />
                    </button>
                    <button
                        onClick={() => setView('weekly')}
                        className={cn("p-2 rounded-md transition-colors", view === 'weekly' ? "bg-white/10 text-neon-blue" : "text-gray-500")}
                    >
                        <BarChart3 size={20} />
                    </button>
                </div>
            </div>

            {view === 'daily' ? (
                <div className="space-y-4">
                    {['Breakfast', 'Lunch', 'Dinner', 'Snacks'].map((meal) => (
                        <Card key={meal} className="border-white/5">
                            <CardContent className="p-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-semibold text-lg">{meal}</h3>
                                    <button className="text-neon-green hover:text-neon-green/80">
                                        <Plus size={20} />
                                    </button>
                                </div>
                                <div className="text-center py-4 text-gray-500 text-sm">
                                    No food logged yet
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="space-y-6">
                    <Card className="border-white/5">
                        <CardContent className="p-6">
                            <h3 className="font-semibold mb-6">Weekly Calories</h3>
                            <div className="flex items-end justify-between h-48 gap-2">
                                {weeklyData.map((d, i) => {
                                    const heightPercentage = Math.min((d.cal / 2400) * 100, 100);
                                    const isOver = d.cal > d.max;
                                    return (
                                        <div key={i} className="flex flex-col items-center flex-1 gap-2">
                                            <div className="w-full bg-white/5 rounded-t-sm relative flex-1">
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    animate={{ height: `${heightPercentage}%` }}
                                                    transition={{ delay: i * 0.1 }}
                                                    className={cn(
                                                        "absolute bottom-0 left-0 right-0 rounded-t-sm mx-1",
                                                        isOver ? "bg-neon-pink" : "bg-neon-green"
                                                    )}
                                                />
                                            </div>
                                            <span className="text-xs text-gray-500">{d.day}</span>
                                        </div>
                                    )
                                })}
                            </div>
                            <div className="flex justify-center gap-4 mt-6 text-xs text-gray-400">
                                <div className="flex items-center"><div className="w-2 h-2 bg-neon-green rounded-full mr-2" /> On Track</div>
                                <div className="flex items-center"><div className="w-2 h-2 bg-neon-pink rounded-full mr-2" /> Over Goal</div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-white/5 bg-gradient-to-br from-card to-neon-blue/5">
                        <CardContent className="p-6">
                            <h3 className="font-semibold mb-2">Weekly Average</h3>
                            <p className="text-3xl font-bold">1,928 <span className="text-sm font-normal text-gray-400">kcal/day</span></p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};


export default MealTracker;
