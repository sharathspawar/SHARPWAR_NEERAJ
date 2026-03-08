import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroPhoto from '../assets/hero_photo.jpg';
import heroPhoto2 from '../assets/hero_photo_2.jpg';

const Hero = () => {
    const containerRef = useRef(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 40,
                y: (e.clientY / window.innerHeight - 0.5) * 40,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const springConfig = { damping: 25, stiffness: 150 };
    const mouseX = useSpring(mousePos.x, springConfig);
    const mouseY = useSpring(mousePos.y, springConfig);

    return (
        <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4">
            {/* Background Musculature Photos */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none px-4 md:px-20"
            >
                <motion.div
                    style={{ x: mouseX, y: mouseY }}
                    className="flex gap-4 md:gap-12 w-full max-w-7xl opacity-50 mix-blend-screen"
                >
                    <div className="flex-1 relative aspect-[3/4] md:aspect-video rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src={heroPhoto}
                            alt="Coach Neeraj MS Pose 1"
                            className="w-full h-full object-cover grayscale filter brightness-110 contrast-125 transition-all duration-700 hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal opacity-40" />
                    </div>
                    <div className="flex-1 relative aspect-[3/4] md:aspect-video rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src={heroPhoto2}
                            alt="Coach Neeraj MS Pose 2"
                            className="w-full h-full object-cover grayscale filter brightness-110 contrast-125 transition-all duration-700 hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal opacity-40" />
                    </div>
                </motion.div>
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center space-y-6 max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter uppercase text-white leading-none">
                        Coach <span className="text-neon-cyan text-glow-cyan">Neeraj MS</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="text-xl md:text-2xl font-light text-zinc-400 tracking-widest uppercase"
                >
                    Performance. Aesthetics. Precision Coaching.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1 }}
                    className="pt-10 flex flex-wrap justify-center gap-4"
                >
                    <a href="#coaching">
                        <button className="px-8 py-4 bg-transparent border-2 border-neon-cyan text-neon-cyan font-bold uppercase tracking-widest hover:bg-neon-cyan hover:text-charcoal transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] transform hover:-translate-y-1">
                            Apply for Coaching
                        </button>
                    </a>
                    <Link to="/mapper">
                        <button className="px-8 py-4 bg-transparent border-2 border-electric-gold text-electric-gold font-bold uppercase tracking-widest hover:bg-electric-gold hover:text-charcoal transition-all duration-300 shadow-[0_0_15px_rgba(255,215,0,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] transform hover:-translate-y-1">
                            Map Your Physique
                        </button>
                    </Link>
                </motion.div>
            </div>

            {/* Floating particles - Mouse Reactive */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-sm bg-neon-cyan opacity-20"
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{
                            width: `${Math.random() * 4 + 2}px`,
                            height: `${Math.random() * 4 + 2}px`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            x: mouseX,
                            y: mouseY,
                            rotate: Math.random() * 360
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;



