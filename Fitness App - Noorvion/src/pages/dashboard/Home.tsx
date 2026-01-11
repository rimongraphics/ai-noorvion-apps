import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CalendarDays, Plus, ScanLine, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    // Mock Data
    const goal = 2000;
    const consumed = 1200;
    const progress = (consumed / goal) * 100;

    const meals = [
        { name: 'Breakfast', cal: 420, color: 'text-neon-green' },
        { name: 'Lunch', cal: 550, color: 'text-neon-pink' },
        { name: 'Dinner', cal: 230, color: 'text-neon-blue' },
    ];

    return (
        <div className="p-6 space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-green to-neon-blue">Noorvion</h1>
                    <div className="flex items-center text-sm text-gray-400 mt-1">
                        <CalendarDays className="w-4 h-4 mr-1" />
                        {today}
                    </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 overflow-hidden">
                    {/* Abstract avatar */}
                    <div className="w-full h-full bg-gradient-to-tr from-neon-pink to-purple-600" />
                </div>
            </div>

            {/* Daily Summary */}
            <Card className="bg-gradient-to-br from-card to-card/50 border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Flame size={100} />
                </div>
                <CardContent className="pt-6 z-10 relative">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <h2 className="text-lg font-semibold mb-1">Calories Today</h2>
                            <p className="text-3xl font-bold text-white leading-none">
                                {consumed} <span className="text-sm text-gray-500 font-normal">/ {goal} kcal</span>
                            </p>
                        </div>
                        <div className="text-right">
                            <span className="text-neon-green font-bold text-xl">{Math.round(goal - consumed)}</span>
                            <p className="text-xs text-gray-500">Left</p>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-4 w-full bg-gray-800 rounded-full overflow-hidden shadow-inner">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-neon-green to-neon-blue rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                        />
                    </div>

                    <div className="flex justify-between mt-6 gap-4">
                        <Button
                            className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-white/5"
                            onClick={() => navigate('/scan')}
                        >
                            <ScanLine className="w-4 h-4 mr-2" /> Scan Food
                        </Button>
                        <Button
                            className="flex-1 bg-neon-green/20 hover:bg-neon-green/30 text-neon-green border border-neon-green/20"
                            onClick={() => navigate('/tracker')}
                        >
                            <Plus className="w-4 h-4 mr-2" /> Add Meal
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Meals */}
            <div>
                <h3 className="text-lg font-bold mb-4">Today's Meals</h3>
                <div className="space-y-4">
                    {meals.map((meal) => (
                        <Card key={meal.name} className="hover:bg-white/5 transition-colors cursor-pointer border-white/5">
                            <CardContent className="p-4 flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 ${meal.color}`}>
                                        <Flame size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold">{meal.name}</p>
                                        <p className="text-xs text-gray-500">Key meals</p>
                                    </div>
                                </div>
                                <span className="font-bold">{meal.cal} <span className="text-xs font-normal text-gray-500">kcal</span></span>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
