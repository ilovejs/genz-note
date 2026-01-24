import React from 'react';
import { motion } from 'framer-motion';

export const MochiMascot: React.FC = () => {
    return (
        <motion.div
            className="fixed bottom-24 right-6 z-40 pointer-events-none"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
            <div className="relative">
                {/* Speech Bubble */}
                <motion.div
                    className="absolute bottom-full right-0 mb-2 bg-white border-3 border-black p-3 rounded-xl shadow-hard w-40"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1 }}
                >
                    <p className="text-xs font-bold text-black">Don't forget to drink water! 🥤</p>
                    <div className="absolute right-4 -bottom-2 w-4 h-4 bg-white border-b-3 border-r-3 border-black transform rotate-45"></div>
                </motion.div>

                {/* Mochi Cat Placeholder (CSS Art or Image replacement) */}
                <div className="w-20 h-20 bg-neo-white rounded-full border-4 border-black shadow-hard flex items-center justify-center text-4xl overflow-hidden bg-neo-yellow">
                    🐱
                </div>
            </div>
        </motion.div>
    );
};
