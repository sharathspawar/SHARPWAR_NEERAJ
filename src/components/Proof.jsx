import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Proof = () => {
    return (
        <section className="py-24 bg-charcoal/50 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-widest text-white mb-4">
                        The Proof of <span className="text-neon-cyan text-glow-cyan">Principle</span>
                    </h2>
                    <div className="h-1 w-24 bg-electric-gold mx-auto rounded-full" />
                </div>

                {/* Visionary Athlete Highlight */}
                <div className="mb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                        <div className="lg:col-span-2 space-y-6">
                            <h3 className="text-3xl md:text-4xl font-display font-black uppercase text-white tracking-widest leading-tight">
                                The <span className="text-neon-cyan text-glow-cyan">Visionary</span> Athlete
                            </h3>
                            <p className="text-zinc-400 font-light leading-relaxed text-lg">
                                Engineering the elite physique through precision biomechanics and relentless data-driven programming. This is the standard of performance.
                            </p>
                            <div className="flex gap-4">
                                <div className="px-4 py-2 glass rounded-full text-xs font-bold text-electric-gold uppercase tracking-widest">
                                    Current Form
                                </div>
                                <div className="px-4 py-2 glass rounded-full text-xs font-bold text-neon-cyan uppercase tracking-widest">
                                    Peak Conditioning
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-3 relative group flex justify-center">
                            <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-electric-gold rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative aspect-[3/4] w-full max-w-sm glass rounded-3xl overflow-hidden">
                                <img
                                    src="/src/assets/visionary_athlete.jpg"
                                    alt="The Visionary Athlete"
                                    className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
                                <div className="absolute bottom-6 left-6">
                                    <p className="text-white font-display font-black uppercase tracking-tighter text-2xl">Neeraj MS</p>
                                    <p className="text-neon-cyan text-xs font-bold uppercase tracking-widest">Elite Physique Architect</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Transformation Section */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold uppercase text-white tracking-tight border-l-4 border-neon-cyan pl-4">
                            Documenting My 4-Week "Client Zero" Case Study
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-[3/4] glass rounded-3xl overflow-hidden relative group">
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-500 font-bold uppercase text-xs tracking-widest">
                                    Week 1: Baseline
                                </div>
                                <div className="absolute bottom-4 left-4 text-xs font-black text-neon-cyan uppercase">Jan 12, 2026</div>
                            </div>
                            <div className="aspect-[3/4] glass rounded-3xl overflow-hidden relative group">
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-500 font-bold uppercase text-xs tracking-widest">
                                    Week 4: Peak
                                </div>
                                <div className="absolute bottom-4 left-4 text-xs font-black text-neon-cyan uppercase">Feb 09, 2026</div>
                            </div>
                        </div>
                    </div>

                    {/* Video Section */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold uppercase text-white tracking-tight border-l-4 border-electric-gold pl-4">
                            Correcting the Deadlift: Biomechanics in Motion
                        </h3>
                        <div className="aspect-video glass rounded-3xl relative overflow-hidden group cursor-pointer flex items-center justify-center border-2 border-zinc-800 hover:border-neon-cyan transition-all duration-700">
                            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-transparent pointer-events-none" />
                            <motion.div
                                whileHover={{ scale: 1.2 }}
                                className="w-20 h-20 bg-neon-cyan rounded-full flex items-center justify-center text-charcoal shadow-[0_0_30px_rgba(0,229,255,0.4)] transition-all duration-300 group-hover:bg-electric-gold group-hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]"
                            >
                                <Play className="fill-current w-8 h-8 ml-1" />
                            </motion.div>
                            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-white uppercase opacity-60">Session Highlights</p>
                                    <p className="text-sm font-black text-neon-cyan uppercase font-display">Optimization of Mechanical Leverage</p>
                                </div>
                                <div className="text-xs font-mono text-zinc-500 tracking-tighter">04:22</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Proof;
