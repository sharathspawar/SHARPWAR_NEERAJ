import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Target, Layers, Droplets, Flame, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';

const NutritionPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const protocols = [
        {
            id: "underweight",
            title: "Underweight to Masculine",
            subtitle: "The Caloric Surge Protocol",
            icon: <Zap className="w-10 h-10 text-neon-cyan" />,
            description: "For the 'Hardgainer' needing to break metabolic plateaus and build dense contractile tissue.",
            points: [
                { label: "Caloric Surplus", value: "+300-500 kcal above maintenance" },
                { label: "Protein Target", value: "0.8g - 1g per lb of bodyweight" },
                { label: "Carb Focus", value: "High-glycemic post-workout, complex during the day" },
                { label: "Recovery", value: "8+ hours of sleep for hormonal optimization" }
            ],
            color: "border-neon-cyan/30"
        },
        {
            id: "overweight",
            title: "Overweight to Masculine",
            subtitle: "The Metabolic Recomposition",
            icon: <Flame className="w-10 h-10 text-electric-gold" />,
            description: "Simultaneous fat loss and muscle gain through nutrient partitioning and high-protein satiety.",
            points: [
                { label: "Caloric Deficit", value: "Slight -200-300 kcal (Recomp focus)" },
                { label: "Protein Priority", value: "1.2g per lb of lean body mass" },
                { label: "Fiber Intake", value: "35g+ daily for glycemic control" },
                { label: "Training", value: "Maintain high intensity to retain tissue" }
            ],
            color: "border-electric-gold/30"
        }
    ];

    const aesthetics = [
        {
            name: "The V-Taper",
            focus: "Shoulder width, Lats & Small Waist",
            description: "The modern 'Superhero' proportions. High focus on lateral delts and upper-back density."
        },
        {
            name: "The Power-Builder",
            focus: "Thick core, Hamstrings & Chest",
            description: "Dense, functional mass. Built on the big compound lifts with heavy mechanical tension."
        },
        {
            name: "The Classic",
            focus: "Vacuum pose, Quads & Biceps",
            description: "A tribute to the Golden Era. Symmetry, flow, and peak muscle-mind connection."
        }
    ];

    return (
        <div className="pt-24 pb-24 px-6">
            <div className="container mx-auto max-w-5xl">
                {/* Back Button */}
                <Link to="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-neon-cyan transition-colors mb-12 group">
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="uppercase tracking-widest text-sm font-bold">Back to Lab</span>
                </Link>

                {/* Header */}
                <header className="mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter text-white mb-6"
                    >
                        Nutrition <span className="text-neon-cyan text-glow-cyan">Architecture</span>
                    </motion.h1>
                    <p className="text-xl text-zinc-400 max-w-2xl font-light uppercase tracking-widest leading-relaxed">
                        Precision fueling protocols designed for biological transformation.
                        No guesswork. Just performance.
                    </p>
                </header>

                {/* Protocols Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    {protocols.map((p, i) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className={`glass p-10 rounded-3xl border-t-2 ${p.color} relative overflow-hidden group`}
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
                                {p.icon}
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">{p.title}</h3>
                                <p className="text-neon-cyan text-sm uppercase tracking-widest font-bold mb-6 italic">{p.subtitle}</p>
                                <p className="text-zinc-400 mb-8 font-light italic">{p.description}</p>

                                <div className="space-y-4">
                                    {p.points.map((pt, idx) => (
                                        <div key={idx} className="flex justify-between border-b border-white/5 pb-2">
                                            <span className="text-xs uppercase tracking-widest text-zinc-500">{pt.label}</span>
                                            <span className="text-xs uppercase tracking-widest text-white font-bold">{pt.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Aesthetics Section */}
                <section className="bg-zinc-900/50 rounded-3xl p-12 border border-white/5">
                    <div className="flex items-center gap-4 mb-12">
                        <Brain className="w-8 h-8 text-electric-gold" />
                        <h2 className="text-3xl font-display font-black uppercase tracking-widest text-white">Types of Masculinity</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {aesthetics.map((a, i) => (
                            <div key={i} className="space-y-4">
                                <h4 className="text-xl font-display font-bold text-white uppercase tracking-tight border-l-2 border-neon-cyan pl-4">{a.name}</h4>
                                <p className="text-xs text-neon-cyan uppercase tracking-widest font-black">{a.focus}</p>
                                <p className="text-sm text-zinc-400 font-light leading-relaxed">{a.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default NutritionPage;
