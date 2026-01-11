import React, { useState, useEffect } from 'react';
import { Camera, X, Check, Search, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Scan = () => {
    const navigate = useNavigate();
    const [scanning, setScanning] = useState(false);
    const [scannedData, setScannedData] = useState<{ name: string, cal: number } | null>(null);

    const handleScan = () => {
        setScanning(true);
        // Simulate scanning delay
        setTimeout(() => {
            setScanning(false);
            setScannedData({
                name: "Grilled Chicken Salad",
                cal: 350
            });
        }, 2000);
    };

    const handleConfirm = () => {
        // Here you would add to state context or backend
        navigate('/dashboard');
    };

    return (
        <div className="h-full flex flex-col relative bg-black">
            {/* Camera Viewfinder Mock */}
            <div className="flex-1 relative bg-gray-900 overflow-hidden">
                {/* Simulated Camera Feed */}
                <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop)' }}></div>

                {/* Overlay UI */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                    <div className="flex justify-between items-center">
                        <Button size="icon" variant="ghost" className="rounded-full bg-black/40 text-white" onClick={() => navigate(-1)}>
                            <X />
                        </Button>
                        <div className="px-3 py-1 rounded-full bg-black/40 text-xs font-medium backdrop-blur-md">
                            Point at food
                        </div>
                        <Button size="icon" variant="ghost" className="rounded-full bg-black/40 text-white">
                            <PlusCircle />
                        </Button>
                    </div>

                    {/* Scan Frame */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-neon-green/50 rounded-3xl z-0">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-neon-green -mt-1 -ml-1 rounded-tl-xl" />
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-neon-green -mt-1 -mr-1 rounded-tr-xl" />
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-neon-green -mb-1 -ml-1 rounded-bl-xl" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-neon-green -mb-1 -mr-1 rounded-br-xl" />

                        {/* Scanning Line Animation */}
                        {scanning && (
                            <motion.div
                                animate={{ top: ["0%", "100%", "0%"] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-0.5 bg-neon-green shadow-[0_0_15px_rgba(34,197,94,1)] w-full"
                            />
                        )}
                    </div>

                    {/* Controls */}
                    <div className="flex justify-center items-center pb-20">
                        <button
                            onClick={handleScan}
                            disabled={scanning}
                            className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center group active:scale-95 transition-transform"
                        >
                            <div className="w-16 h-16 bg-white rounded-full group-hover:scale-90 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Scanned Result Popup */}
            <AnimatePresence>
                {scannedData && (
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        className="absolute bottom-0 left-0 right-0 bg-card border-t border-white/10 rounded-t-3xl p-6 z-20 pb-24 shadow-2xl"
                    >
                        <div className="flex justify-center mb-4">
                            <div className="w-12 h-1.5 bg-gray-700 rounded-full" />
                        </div>

                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-bold">{scannedData.name}</h3>
                                <p className="text-neon-green font-semibold">{scannedData.cal} kcal</p>
                            </div>
                            <div className="text-right text-sm text-gray-400">
                                <p>Protein: 25g</p>
                                <p>Carbs: 10g</p>
                                <p>Fats: 12g</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button variant="outline" className="flex-1" onClick={() => setScannedData(null)}>
                                Cancel
                            </Button>
                            <Button variant="neon-green" className="flex-1" onClick={handleConfirm}>
                                Add to Daily
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Scan;
