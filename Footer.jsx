import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full bg-brand-dark text-brand-bg rounded-t-[4rem] pt-24 pb-12 px-6 md:px-16 mt-20 xl:mt-32">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 mb-24 cursor-default">
                <div className="flex-1 max-w-sm">
                    <h2 className="font-sans font-bold text-3xl tracking-tighter mb-4">WAYM</h2>
                    <p className="font-mono text-sm opacity-60 leading-relaxed">
                        We help builders to build different systems for your AI agent.
                    </p>
                </div>

                <div className="flex-1 flex gap-16 md:justify-end font-mono text-sm leading-8">
                    <div className="flex flex-col gap-2">
                        <h4 className="font-sans font-bold uppercase tracking-widest text-brand-bg/50 mb-4 text-xs">Navigation</h4>
                        <a href="#features" className="hover:text-brand-accent transition-colors">Features</a>
                        <a href="#philosophy" className="hover:text-brand-accent transition-colors">Philosophy</a>
                        <a href="#protocol" className="hover:text-brand-accent transition-colors">Protocol</a>
                        <a href="#pricing" className="hover:text-brand-accent transition-colors">Pricing</a>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h4 className="font-sans font-bold uppercase tracking-widest text-brand-bg/50 mb-4 text-xs">Legal</h4>
                        <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-accent transition-colors flex items-center gap-1">Terms of Service <ArrowUpRight className="w-3 h-3" /></a>
                        <a href="#" className="hover:text-brand-accent transition-colors">Cookie Policy</a>
                        <a href="#" className="hover:text-brand-accent transition-colors flex items-center gap-1">Security <ArrowUpRight className="w-3 h-3" /></a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-brand-bg/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="font-mono text-xs opacity-40">
                    © {new Date().getFullYear()} WAYM Systems. All rights reserved.
                </p>

                <div className="flex items-center gap-3 px-4 py-2 bg-brand-bg/5 rounded-full border border-brand-bg/10">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-brand-bg/80">
                        System Operational
                    </span>
                </div>
            </div>
        </footer>
    );
}
