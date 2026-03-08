import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-12 bg-charcoal border-t border-zinc-900">
            <div className="container mx-auto px-6 flex flex-col items-center space-y-8">
                <div className="text-center">
                    <h3 className="text-xl font-display font-black uppercase tracking-[0.2em] text-white">
                        @neerajms_fitness
                    </h3>
                    <p className="text-xs text-zinc-500 mt-2 uppercase tracking-widest">
                        The Antigravity Performance Platform © 2026
                    </p>
                </div>

                <div className="flex gap-8">
                    {[
                        { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com/neerajms_fitness" },
                        { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/in/neerajms" },
                        { icon: <Mail className="w-5 h-5" />, href: "mailto:neerajmanoharan008@gmail.com" }
                    ].map((item, i) => (
                        <a
                            key={i}
                            href={item.href}
                            className="text-zinc-500 hover:text-neon-cyan transition-colors duration-300 hover:scale-110 transform"
                        >
                            {item.icon}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
