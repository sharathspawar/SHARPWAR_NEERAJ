import React from 'react';
import { Dumbbell, Compass, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const Authority = () => {
    const features = [
        {
            icon: <Dumbbell className="w-12 h-12 text-neon-cyan" />,
            title: "Hypertrophy Specialist",
            description: "Programming optimized for maximum muscle growth and symmetry."
        },
        {
            icon: <Compass className="w-12 h-12 text-neon-cyan" />,
            title: "Biomechanics & Form",
            description: "Lifting isn't just about weight; it’s about mechanical advantage and injury prevention."
        },
        {
            icon: <Brain className="w-12 h-12 text-neon-cyan" />,
            title: "Sustainable Nutrition",
            description: "Fueling performance without restrictive dieting. Macros tailored to your body."
        }
    ];

    return (
        <section id="authority" className="py-24 bg-charcoal relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-widest text-white mb-4">
                        Built on <span className="text-electric-gold text-glow-gold">Science</span>, Not Guesswork.
                    </h2>
                    <div className="h-1 w-24 bg-neon-cyan mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.05 }}
                            className="glass p-8 rounded-2xl flex flex-col items-center text-center group cursor-default transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] border-t-2 border-transparent hover:border-neon-cyan"
                        >
                            <div className="mb-6 animate-pulse-glow group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-display font-bold text-white mb-4 tracking-tight uppercase">
                                {feature.title}
                            </h3>
                            <p className="text-zinc-400 leading-relaxed font-light">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Authority;
