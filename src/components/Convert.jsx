import React from 'react';
import { motion } from 'framer-motion';
import { Send, FileText, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Convert = () => {
    const buttons = [
        {
            label: "Apply for 1-on-1 Coaching",
            icon: <Send className="w-6 h-6" />,
            href: "https://wa.me/919846920159?text=I'm%20interested%20in%201-on-1%20coaching",
            color: "bg-neon-cyan",
            textColor: "text-charcoal",
            glow: "shadow-[0_0_20px_rgba(0,229,255,0.4)]"
        },
        {
            label: "Get My Free 'Nutrition & Aesthetics' Guide",
            icon: <FileText className="w-6 h-6" />,
            to: "/nutrition",
            color: "bg-zinc-800",
            textColor: "text-white",
            glow: "shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        },
        {
            label: "Chat Directly on WhatsApp",
            icon: <Send className="w-6 h-6 rotate-45" />,
            href: "https://wa.me/919846920159",
            color: "bg-green-600",
            textColor: "text-white",
            glow: "shadow-[0_0_20px_rgba(22,163,74,0.4)]"
        },
        {
            label: "Email for Hiring/Collabs",
            icon: <Mail className="w-6 h-6" />,
            href: "mailto:neerajmanoharan008@gmail.com",
            color: "bg-charcoal",
            textColor: "text-white",
            glow: "border-2 border-zinc-700 hover:border-neon-cyan"
        }
    ];

    return (
        <section id="coaching" className="py-24 bg-charcoal relative">
            <div className="container mx-auto px-6 max-w-2xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-widest text-white mb-4">
                        Start Your <span className="text-neon-cyan text-glow-cyan">Evolution</span>
                    </h2>
                    <div className="h-1 w-24 bg-electric-gold mx-auto rounded-full" />
                </div>

                <div className="space-y-6">
                    {buttons.map((btn, index) => {
                        const Component = btn.to ? Link : motion.a;
                        const props = btn.to ? { to: btn.to } : { href: btn.href };

                        return (
                            <Component
                                key={index}
                                {...props}
                                whileHover={{ scale: 1.02, y: -5 }}
                                whileTap={{ scale: 0.98 }}
                                className={`flex items-center justify-center gap-4 py-6 px-8 rounded-2xl font-display font-black uppercase tracking-widest transition-all duration-300 ${btn.color} ${btn.textColor} ${btn.glow}`}
                            >
                                {btn.icon}
                                <span className="text-sm md:text-base">{btn.label}</span>
                            </Component>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Convert;
