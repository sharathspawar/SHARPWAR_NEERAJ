import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Offerings = () => {
    const cards = [
        {
            front: "Custom V-Taper Program",
            back: "8-Week optimized hypertrophy protocol focusing on shoulder width and waist taper.",
            cta: "Learn More"
        },
        {
            front: "Consultation & Assessment",
            back: "1-on-1 movement screening, biomechanical analysis, and nutritional setup.",
            cta: "Learn More"
        }
    ];

    return (
        <section id="offerings" className="py-24 bg-charcoal">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-widest text-white mb-4">
                        How We <span className="text-electric-gold text-glow-gold">Train</span>
                    </h2>
                    <div className="h-1 w-24 bg-neon-cyan mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {cards.map((card, index) => (
                        <FlipCard key={index} card={card} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const FlipCard = ({ card }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="perspective-1000 h-64 md:h-80 cursor-pointer"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-full h-full preserve-3d"
            >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden glass border-2 border-white/5 rounded-3xl flex flex-col items-center justify-center p-8 text-center group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <h3 className="text-3xl font-display font-black uppercase text-white tracking-tighter leading-none mb-4 group-hover:text-neon-cyan transition-colors duration-300">
                        {card.front}
                    </h3>
                    <div className="text-zinc-500 font-bold uppercase text-sm tracking-widest border-t border-zinc-800 pt-4 px-6">
                        Hypertrophy Lab
                    </div>
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 backface-hidden glass border-2 border-neon-cyan/50 rounded-3xl flex flex-col items-center justify-center p-8 text-center"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <p className="text-xl text-zinc-300 font-light leading-relaxed mb-6">
                        {card.back}
                    </p>
                    <a href="#coaching">
                        <button className="px-6 py-3 bg-neon-cyan text-charcoal font-black uppercase tracking-widest transform hover:scale-110 transition-transform">
                            {card.cta}
                        </button>
                    </a>
                </div>
            </motion.div>
        </div>
    );
};

export default Offerings;
