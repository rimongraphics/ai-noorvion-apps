import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

const Welcome = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6 relative overflow-hidden">

            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-neon-green/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-blue/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center text-center z-10"
            >
                {/* Placeholder Logo */}
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-neon-green to-neon-blue flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                    <span className="text-4xl font-bold text-black tracking-tighter">N</span>
                </div>

                <h1 className="text-4xl font-bold mb-4 tracking-tight">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">Noorvion</span>
                </h1>

                <p className="text-gray-400 mb-12 max-w-xs text-lg">
                    Track your meals, monitor your progress, and stay on top of your body goals.
                </p>

                <Button
                    size="lg"
                    variant="neon-green"
                    className="w-full max-w-xs text-lg font-semibold h-14"
                    onClick={() => navigate('/walkthrough')}
                >
                    Get Started
                </Button>
            </motion.div>
        </div>
    );
};

export default Welcome;
