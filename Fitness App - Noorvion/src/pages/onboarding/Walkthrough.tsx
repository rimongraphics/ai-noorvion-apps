import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanLine, Utensils, TrendingUp, ChevronRight } from 'lucide-react';

const slides = [
    {
        id: 1,
        title: "Scan Food Easily",
        description: "Point your camera at any meal to instantly track calories and macronutrients.",
        icon: <ScanLine size={64} className="text-neon-green" />,
        color: "bg-neon-green/10",
    },
    {
        id: 2,
        title: "Track Daily Intake",
        description: "Keep a log of your breakfast, lunch, and dinner to stay accountable.",
        icon: <Utensils size={64} className="text-neon-pink" />,
        color: "bg-neon-pink/10",
    },
    {
        id: 3,
        title: "Monitor Progress",
        description: "Visual charts and insights help you hit your fitness goals faster.",
        icon: <TrendingUp size={64} className="text-neon-blue" />,
        color: "bg-neon-blue/10",
    },
];

const Walkthrough = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const navigate = useNavigate();

    const handleNext = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(prev => prev + 1);
        } else {
            navigate('/auth');
        }
    };

    return (
        <div className="flex flex-col h-screen bg-black text-white p-6 relative overflow-hidden">
            {/* Skip Button */}
            <div className="flex justify-end pt-4">
                <button onClick={() => navigate('/auth')} className="text-gray-400 hover:text-white text-sm">
                    Skip
                </button>
            </div>

            {/* Slide Content */}
            <div className="flex-1 flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center text-center"
                    >
                        <div className={`w-40 h-40 rounded-full flex items-center justify-center mb-8 ${slides[currentSlide].color}`}>
                            {slides[currentSlide].icon}
                        </div>

                        <h2 className="text-3xl font-bold mb-4">{slides[currentSlide].title}</h2>
                        <p className="text-gray-400 text-lg max-w-xs">{slides[currentSlide].description}</p>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="w-full pb-8">
                {/* Indicators */}
                <div className="flex justify-center gap-2 mb-8">
                    {slides.map((_, index) => (
                        <div
                            key={index}
                            className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8 bg-neon-green" : "w-2 bg-gray-700"
                                }`}
                        />
                    ))}
                </div>

                <Button
                    size="lg"
                    className="w-full h-14 text-lg font-semibold bg-white text-black hover:bg-gray-200"
                    onClick={handleNext}
                >
                    {currentSlide === slides.length - 1 ? "Start Now" : "Next"}
                    {currentSlide !== slides.length - 1 && <ChevronRight className="ml-2 w-5 h-5" />}
                </Button>
            </div>
        </div>
    );
};

export default Walkthrough;
