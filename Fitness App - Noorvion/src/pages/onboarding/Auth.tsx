import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { motion } from 'framer-motion';
import { Mail, Lock, Apple, Chrome } from 'lucide-react'; // Simulating Google icon with Chrome

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const handleAuth = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate auth
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-black text-white p-6 flex flex-col justify-center relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-pink/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm mx-auto z-10"
            >
                <h1 className="text-4xl font-bold mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
                <p className="text-gray-400 mb-8">
                    {isLogin ? "Enter your details to sign in." : "Start your fitness journey today."}
                </p>

                <form onSubmit={handleAuth} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-gray-500 w-4 h-4" />
                            <Input type="email" placeholder="hello@noorvion.com" className="pl-10 bg-white/5 border-white/10 text-white" required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-gray-500 w-4 h-4" />
                            <Input type="password" placeholder="••••••••" className="pl-10 bg-white/5 border-white/10 text-white" required />
                        </div>
                    </div>

                    <Button type="submit" variant="neon-green" className="w-full h-12 text-lg mt-6">
                        {isLogin ? "Log In" : "Sign Up"}
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-500">Or continue with</div>

                <div className="flex gap-4 mt-4">
                    <Button variant="outline" className="flex-1 bg-white/5 border-white/10 text-white hover:bg-white/10">
                        <Chrome className="w-5 h-5 mr-2" /> Google
                    </Button>
                    <Button variant="outline" className="flex-1 bg-white/5 border-white/10 text-white hover:bg-white/10">
                        <Apple className="w-5 h-5 mr-2" /> Apple
                    </Button>
                </div>

                <p className="text-center mt-8 text-gray-400">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-neon-pink font-semibold hover:underline"
                    >
                        {isLogin ? "Sign Up" : "Log In"}
                    </button>
                </p>
            </motion.div>
        </div>
    );
};

export default Auth;
