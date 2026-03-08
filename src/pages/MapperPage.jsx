import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Info, Smartphone, Scale, Activity, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const MapperPage = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        gender: '',
        height: '',
        weight: '',
        age: '',
        bodyType: '',
        currentBF: 20,
        targetBF: 10,
        whatsapp: ''
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const calculateBMI = () => {
        if (!formData.height || !formData.weight) return 0;
        const heightInMeters = formData.height / 100;
        return (formData.weight / (heightInMeters * heightInMeters)).toFixed(1);
    };

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const steps = [
        { id: 1, title: "Biological Identity" },
        { id: 2, title: "Body Metrics" },
        { id: 3, title: "Body Morphology" },
        { id: 4, title: "Current Architecture" },
        { id: 5, title: "Target Objective" },
        { id: 6, title: "Secure Plan" }
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 px-6 bg-charcoal relative overflow-hidden">
            {/* Background Grain/Grid */}
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

            <div className="container mx-auto max-w-4xl relative z-10">
                {/* Header/Back Link */}
                <div className="flex justify-between items-center mb-12">
                    <Link to="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-neon-cyan transition-colors group">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="uppercase tracking-widest text-sm font-bold">Abort Session</span>
                    </Link>
                    <div className="flex gap-2">
                        {steps.map((s) => (
                            <div
                                key={s.id}
                                className={`h-1 w-8 rounded-full transition-all duration-500 ${step >= s.id ? 'bg-neon-cyan' : 'bg-zinc-800'}`}
                            />
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-12 text-center"
                        >
                            <header>
                                <h1 className="text-4xl md:text-6xl font-display font-black uppercase text-white mb-4">Select <span className="text-neon-cyan text-glow-cyan">Biological Identity</span></h1>
                                <p className="text-zinc-500 uppercase tracking-widest">Base model selection for diagnostic accuracy</p>
                            </header>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                                <GenderCard
                                    gender="male"
                                    selected={formData.gender === 'male'}
                                    onClick={() => setFormData({ ...formData, gender: 'male' })}
                                />
                                <GenderCard
                                    gender="female"
                                    selected={formData.gender === 'female'}
                                    onClick={() => setFormData({ ...formData, gender: 'female' })}
                                />
                            </div>

                            <div className="pt-8">
                                <button
                                    disabled={!formData.gender}
                                    onClick={handleNext}
                                    className="px-12 py-4 bg-neon-cyan text-charcoal font-black uppercase tracking-widest rounded-full disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
                                >
                                    Proceed to Metrics
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-12 max-w-xl mx-auto"
                        >
                            <header className="text-center">
                                <h1 className="text-4xl md:text-5xl font-display font-black uppercase text-white mb-4">Diagnostic <span className="text-electric-gold text-glow-gold">Inputs</span></h1>
                                <p className="text-zinc-500 uppercase tracking-widest">Height, Weight, Age for BMI calculation</p>
                            </header>

                            <div className="space-y-8 glass p-10 rounded-3xl border border-white/5">
                                <div className="space-y-4">
                                    <label className="text-xs uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                                        <Scale className="w-4 h-4 text-neon-cyan" /> Height (cm)
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="180"
                                        value={formData.height}
                                        onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                        className="w-full bg-zinc-900/50 border-2 border-zinc-800 rounded-xl p-4 text-white focus:border-neon-cyan transition-colors outline-none font-display text-2xl"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-xs uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                                        <Activity className="w-4 h-4 text-neon-cyan" /> Weight (kg)
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="75"
                                        value={formData.weight}
                                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                        className="w-full bg-zinc-900/50 border-2 border-zinc-800 rounded-xl p-4 text-white focus:border-neon-cyan transition-colors outline-none font-display text-2xl"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-xs uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                                        <User className="w-4 h-4 text-neon-cyan" /> Age
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="24"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                        className="w-full bg-zinc-900/50 border-2 border-zinc-800 rounded-xl p-4 text-white focus:border-neon-cyan transition-colors outline-none font-display text-2xl"
                                    />
                                </div>

                                {calculateBMI() > 0 && (
                                    <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                                        <span className="text-zinc-500 uppercase tracking-widest text-sm">Calculated BMI</span>
                                        <span className="text-3xl font-display font-black text-neon-cyan">{calculateBMI()}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-4">
                                <button onClick={handleBack} className="flex-1 py-4 border-2 border-zinc-800 text-zinc-500 rounded-full font-bold uppercase tracking-widest hover:border-zinc-700 transition-colors">Back</button>
                                <button
                                    disabled={!formData.height || !formData.weight || !formData.age}
                                    onClick={handleNext}
                                    className="flex-[2] py-4 bg-neon-cyan text-charcoal font-black uppercase tracking-widest rounded-full disabled:opacity-30 transition-all hover:scale-105"
                                >
                                    Continue
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-12 text-center"
                        >
                            <header>
                                <h1 className="text-4xl md:text-5xl font-display font-black uppercase text-white mb-4">Body <span className="text-neon-cyan text-glow-cyan">Morphology</span></h1>
                                <p className="text-zinc-500 uppercase tracking-widest">Select your closest structural body type</p>
                            </header>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                                {(formData.gender === 'male' ? maleTypes : femaleTypes).map((type) => (
                                    <div
                                        key={type.name}
                                        onClick={() => setFormData({ ...formData, bodyType: type.name })}
                                        className={`glass p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 group flex flex-col items-center gap-3 ${formData.bodyType === type.name ? 'border-neon-cyan bg-neon-cyan/5 shadow-[0_0_20px_rgba(0,229,255,0.2)]' : 'border-white/5 hover:border-zinc-700'}`}
                                    >
                                        <div className="w-16 h-24 relative">
                                            <BodyTypeSVG type={type.shape} gender={formData.gender} active={formData.bodyType === type.name} />
                                        </div>
                                        <span className={`text-[10px] uppercase tracking-widest font-bold ${formData.bodyType === type.name ? 'text-white' : 'text-zinc-500'}`}>{type.name}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-4 max-w-xl mx-auto pt-8">
                                <button onClick={handleBack} className="flex-1 py-4 border-2 border-zinc-800 text-zinc-500 rounded-full font-bold uppercase tracking-widest hover:border-zinc-700 transition-colors">Back</button>
                                <button
                                    disabled={!formData.bodyType}
                                    onClick={handleNext}
                                    className="flex-[2] py-4 bg-neon-cyan text-charcoal font-black uppercase tracking-widest rounded-full disabled:opacity-30 transition-all hover:scale-105"
                                >
                                    Select Morphology
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-12 text-center"
                        >
                            <header>
                                <h1 className="text-4xl md:text-5xl font-display font-black uppercase text-white mb-4">Current <span className="text-neon-cyan text-glow-cyan">Composition</span></h1>
                                <p className="text-zinc-500 uppercase tracking-widest">Select your current body fat percentage (5% - 45%)</p>
                            </header>

                            <div className="flex flex-col items-center gap-12">
                                <PhysiqueDisplay bf={formData.currentBF} gender={formData.gender} />

                                <div className="w-full max-w-2xl px-8">
                                    <input
                                        type="range"
                                        min="5"
                                        max="45"
                                        step="5"
                                        value={formData.currentBF}
                                        onChange={(e) => setFormData({ ...formData, currentBF: parseInt(e.target.value) })}
                                        className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
                                    />
                                    <div className="flex justify-between mt-4">
                                        {[5, 15, 25, 35, 45].map(val => (
                                            <span key={val} className={`text-xs font-bold uppercase tracking-widest ${formData.currentBF === val ? 'text-neon-cyan' : 'text-zinc-600'}`}>{val}%</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 max-w-xl mx-auto pt-12">
                                <button onClick={handleBack} className="flex-1 py-4 border-2 border-zinc-800 text-zinc-500 rounded-full font-bold uppercase tracking-widest hover:border-zinc-700">Back</button>
                                <button onClick={handleNext} className="flex-[2] py-4 bg-neon-cyan text-charcoal font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all">Select Current</button>
                            </div>
                        </motion.div>
                    )}

                    {step === 5 && (
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-12 text-center"
                        >
                            <header>
                                <h1 className="text-4xl md:text-5xl font-display font-black uppercase text-white mb-4">Target <span className="text-electric-gold text-glow-gold">Objective</span></h1>
                                <p className="text-zinc-500 uppercase tracking-widest">Visualize the final architecture you desire</p>
                            </header>

                            <div className="flex flex-col items-center gap-12">
                                <PhysiqueDisplay bf={formData.targetBF} gender={formData.gender} isTarget />

                                <div className="w-full max-w-2xl px-8">
                                    <input
                                        type="range"
                                        min="5"
                                        max="25"
                                        step="5"
                                        value={formData.targetBF}
                                        onChange={(e) => setFormData({ ...formData, targetBF: parseInt(e.target.value) })}
                                        className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-electric-gold"
                                    />
                                    <div className="flex justify-between mt-4">
                                        {[5, 10, 15, 20, 25].map(val => (
                                            <span key={val} className={`text-xs font-bold uppercase tracking-widest ${formData.targetBF === val ? 'text-electric-gold' : 'text-zinc-600'}`}>{val}%</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 max-w-xl mx-auto pt-12">
                                <button onClick={handleBack} className="flex-1 py-4 border-2 border-zinc-800 text-zinc-500 rounded-full font-bold uppercase tracking-widest hover:border-zinc-700">Back</button>
                                <button onClick={handleNext} className="flex-[2] py-4 bg-electric-gold text-charcoal font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all">Set Target</button>
                            </div>
                        </motion.div>
                    )}

                    {step === 6 && (
                        <motion.div
                            key="step6"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-12 text-center max-w-xl mx-auto"
                        >
                            <header>
                                <div className="w-20 h-20 bg-neon-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Check className="w-10 h-10 text-neon-cyan" />
                                </div>
                                <h1 className="text-4xl md:text-5xl font-display font-black uppercase text-white mb-4">Profile <span className="text-neon-cyan text-glow-cyan">Locked</span></h1>
                                <p className="text-zinc-400 leading-relaxed uppercase tracking-tighter text-sm font-bold">
                                    We have mapped your biological metrics. Neeraj will now architect a personalised plan based on your {formData.bodyType} architecture & {formData.currentBF}% Body Fat to reach your target of {formData.targetBF}%.
                                </p>
                            </header>

                            <div className="space-y-6 glass p-10 rounded-3xl border border-neon-cyan/20 bg-neon-cyan/5">
                                <div className="flex items-center gap-4 text-left">
                                    <Smartphone className="w-8 h-8 text-neon-cyan" />
                                    <div>
                                        <label className="text-xs uppercase tracking-widest text-zinc-500 block">WhatsApp Number</label>
                                        <input
                                            type="tel"
                                            placeholder="+91 9846920159"
                                            value={formData.whatsapp}
                                            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                            className="bg-transparent border-0 border-b-2 border-zinc-800 focus:border-neon-cyan p-2 text-white text-2xl outline-none font-display w-full placeholder:text-zinc-800"
                                        />
                                    </div>
                                </div>
                                <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">
                                    * We promise to share a personalised plan via WhatsApp. No spam. Just performance.
                                </p>

                                <button
                                    onClick={() => {
                                        const bmi = calculateBMI();
                                        const message = `PHYSIQUE MAPPING REPORT:%0A- Identity: ${formData.gender.toUpperCase()}%0A- Morphology: ${formData.bodyType}%0A- Metrics: ${formData.height}cm / ${formData.weight}kg (${formData.age} yrs)%0A- Calculated BMI: ${bmi}%0A- Current BF: ${formData.currentBF}%%0A- Target BF: ${formData.targetBF}%%0A- Contact: ${formData.whatsapp}%0A%0AI'm ready for my custom performance plan!`;
                                        window.open(`https://wa.me/919846920159?text=${message}`, '_blank');
                                    }}
                                    className="w-full py-5 bg-neon-cyan text-charcoal font-black uppercase tracking-widest rounded-2xl shadow-[0_10px_30px_rgba(0,229,255,0.3)] hover:scale-[1.02] transition-all"
                                >
                                    Generate My Custom Plan
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const GenderCard = ({ gender, selected, onClick }) => (
    <div
        onClick={onClick}
        className={`glass p-10 rounded-3xl border-2 cursor-pointer transition-all duration-500 group relative overflow-hidden ${selected ? 'border-neon-cyan bg-neon-cyan/5 shadow-[0_0_30px_rgba(0,229,255,0.2)]' : 'border-white/5 hover:border-zinc-700'}`}
    >
        <div className={`p-6 rounded-full inline-block mb-6 transition-colors ${selected ? 'bg-neon-cyan text-charcoal' : 'bg-zinc-900 text-zinc-500 group-hover:text-neon-cyan'}`}>
            <User className="w-12 h-12" />
        </div>
        <h3 className={`text-3xl font-display font-black uppercase ${selected ? 'text-white' : 'text-zinc-600'}`}>{gender}</h3>
        {selected && (
            <div className="absolute top-4 right-4 text-neon-cyan">
                <Check className="w-6 h-6 border-2 border-neon-cyan rounded-full p-0.5" />
            </div>
        )}
    </div>
);

const PhysiqueDisplay = ({ bf, gender, isTarget = false }) => {
    const color = isTarget ? "#FFD700" : "#00E5FF";
    const glowColor = isTarget ? "rgba(255, 215, 0, 0.4)" : "rgba(0, 229, 255, 0.4)";

    // Anatomy logic: higher BF = wider waist/midsection
    const getAnatomyPath = () => {
        const w = 15 + (bf - 5) * 0.5; // Width varies from 15 to 35
        const h = 85 + (bf - 5) * 0.2; // Height slightly increases

        if (gender === 'male') {
            // Broad shoulders, midsection scales with BF
            return `M${50 - 18} 20 L${50 + 18} 20 C${50 + w} 45 ${50 + w} 70 ${50 + w * 0.8} 95 L${50 - w * 0.8} 95 C${50 - w} 70 ${50 - w} 45 ${50 - 18} 20 Z`;
        } else {
            // Hourglass/Pear base, widening with BF
            return `M${50 - 12} 20 C${50 - w} 45 ${50 - w * 1.1} 70 ${50 - w * 0.8} 95 L${50 + w * 0.8} 95 C${50 + w * 1.1} 70 ${50 + w} 45 ${50 + 12} 20 Z`;
        }
    };

    // Fat Bubbles Effect (Reference: Body Fat Composition Analysis)
    const renderBubbles = () => {
        const bubbles = [];
        const count = Math.floor(bf / 3);
        const seedBuffer = isTarget ? 100 : 0;

        for (let i = 0; i < count; i++) {
            const rx = Math.sin(i * 13 + seedBuffer) * (bf / 2.5);
            const ry = Math.cos(i * 17 + seedBuffer) * (bf / 2);
            bubbles.push(
                <circle
                    key={i}
                    cx={50 + rx}
                    cy={55 + ry}
                    r={1 + Math.abs(Math.sin(i)) * 3}
                    fill={color}
                    opacity="0.6"
                />
            );
        }
        return bubbles;
    };

    return (
        <div className="relative group">
            <motion.div
                className="relative z-10"
                style={{ filter: `drop-shadow(0 0 15px ${glowColor})` }}
            >
                <svg width="220" height="320" viewBox="0 0 100 130" fill="none">
                    <defs>
                        <filter id={`neon-glow-${isTarget}`} x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="2" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Head */}
                    <circle cx="50" cy="11" r="5" stroke={color} strokeWidth="1.5" filter={`url(#neon-glow-${isTarget})`} />

                    {/* Organic Anatomy Silhouette */}
                    <path
                        d={getAnatomyPath()}
                        stroke={color}
                        strokeWidth="2"
                        className="transition-all duration-700 ease-in-out"
                        filter={`url(#neon-glow-${isTarget})`}
                    />

                    {/* Simple Anatomy Details (Collarbones/Hips) */}
                    <path d="M42 21 C45 23 55 23 58 21" stroke={color} strokeWidth="0.5" opacity="0.3" />

                    {/* Legs */}
                    <path
                        d={`M45 95 L${42 - (bf / 10)} 125 M55 95 L${58 + (bf / 10)} 125`}
                        stroke={color}
                        strokeWidth="1.5"
                        filter={`url(#neon-glow-${isTarget})`}
                    />

                    {/* Fat Bubbles Layer */}
                    <g>{renderBubbles()}</g>
                </svg>
            </motion.div>

            <div className="mt-6 flex flex-col items-center">
                <div className={`text-7xl font-display font-black italic tracking-tighter ${isTarget ? 'text-electric-gold text-glow-gold' : 'text-neon-cyan text-glow-cyan'}`}>
                    {bf}%
                </div>
                <div className="text-zinc-600 uppercase tracking-[0.2em] text-[10px] font-black mt-2">Surface Adipose Mapping</div>
            </div>
        </div>
    );
};

const femaleTypes = [
    { name: "Petite", shape: "M50 20 C45 20 42 25 42 35 L45 75 C45 80 48 85 50 85 C52 85 55 80 55 75 L58 35 C58 25 55 20 50 20 Z" },
    { name: "Column", shape: "M43 20 L57 20 C60 40 60 60 57 80 L43 80 C40 60 40 40 43 20 Z" },
    { name: "Inverted Triangle", shape: "M35 15 L65 15 C60 40 55 60 50 85 C45 60 40 40 35 15 Z" },
    { name: "Apple", shape: "M50 15 C65 15 75 35 75 55 C75 75 65 95 50 95 C35 95 25 75 25 55 C25 35 35 15 50 15 Z" },
    { name: "Brick", shape: "M40 15 L60 15 L62 85 L38 85 Z" },
    { name: "Pear", shape: "M45 20 L55 20 C65 40 75 70 70 90 L30 90 C25 70 35 40 45 20 Z" },
    { name: "Hourglass", shape: "M40 15 L60 15 C55 35 55 45 62 70 L38 70 C45 45 45 35 40 15 Z" },
    { name: "Full Hourglass", shape: "M38 15 L62 15 C52 40 52 50 65 85 L35 85 C48 50 48 40 38 15 Z" }
];

const maleTypes = [
    { name: "Column", shape: "M43 20 L57 20 C60 40 60 60 57 80 L43 80 C40 60 40 40 43 20 Z" },
    { name: "Trapezium", shape: "M38 15 L62 15 C65 40 65 60 60 85 L40 85 C35 60 35 40 38 15 Z" },
    { name: "Circle", shape: "M50 15 C68 15 75 40 75 55 C75 70 68 95 50 95 C32 95 25 70 25 55 C25 40 32 15 50 15 Z" },
    { name: "Oval", shape: "M50 10 C70 10 75 40 75 55 C75 70 70 100 50 100 C30 100 25 70 25 55 C25 40 30 10 50 10 Z" },
    { name: "Rectangle", shape: "M35 15 L65 15 L65 90 L35 90 Z" },
    { name: "Square", shape: "M30 15 L70 15 L70 95 L30 95 Z" },
    { name: "Inverted Triangle", shape: "M25 15 L75 15 C70 45 60 70 50 90 C40 70 30 45 25 15 Z" },
    { name: "Triangle", shape: "M45 15 L55 15 C65 45 75 75 75 100 L25 100 C25 75 35 45 45 15 Z" }
];

const BodyTypeSVG = ({ type, gender, active }) => (
    <svg viewBox="0 0 100 120" className="w-full h-full fill-none">
        <defs>
            <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
        </defs>
        {/* Head */}
        <path d="M50 15C52 15 54 13 54 11C54 9 52 7 50 7C48 7 46 9 46 11C46 13 48 15 50 15Z"
            stroke={active ? "#00E5FF" : "#333"}
            strokeWidth="1.5"
            filter={active ? "url(#neon-glow)" : ""}
        />
        {/* Torso/Body Shape */}
        <path d={type}
            stroke={active ? "#00E5FF" : "#333"}
            strokeWidth="2"
            className="transition-all duration-500"
            filter={active ? "url(#neon-glow)" : ""}
        />
        {/* Legs - simpler but anatomical */}
        <path d="M45 90 L42 115 M55 90 L58 115"
            stroke={active ? "#00E5FF" : "#333"}
            strokeWidth="1.5"
            filter={active ? "url(#neon-glow)" : ""}
        />
    </svg>
);

export default MapperPage;
