import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

const tiers = [
    {
        name: "Essential",
        price: "$990",
        period: "/mo",
        desc: "Baseline parameter tuning and static pipeline integration.",
        features: ["1,000 monthly events", "Standard support", "Basic analytics", "Community resources"],
        cta: "Start Protocol",
        highlight: false
    },
    {
        name: "Performance",
        price: "$3,490",
        period: "/mo",
        desc: "Dynamic real-time personalization engine at scale.",
        features: ["100,000 monthly events", "Priority SLA", "Advanced vector targeting", "Dedicated engineer"],
        cta: "Scale Now",
        highlight: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "",
        desc: "Full dedicated cluster deployments with sub-millisecond latency.",
        features: ["Unlimited routing", "Multi-region fallback", "Custom models", "24/7 technical ops"],
        cta: "Contact Ops",
        highlight: false
    }
];

export default function Pricing() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".pricing-card", {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="pricing" className="py-32 px-6 md:px-16 max-w-7xl mx-auto" ref={containerRef}>
            <div className="flex flex-col gap-6 mb-16 items-center text-center">
                <h2 className="font-serif italic text-5xl md:text-7xl">Access.</h2>
                <div className="h-[1px] w-12 bg-brand-accent"></div>
                <p className="font-mono text-brand-dark/60">Integrate the system</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {tiers.map((tier, i) => (
                    <div
                        key={i}
                        className={`pricing-card rounded-[2rem] p-8 md:p-12 transition-transform duration-500 hover:-translate-y-2 ${tier.highlight
                                ? 'bg-brand-dark text-brand-bg shadow-2xl scale-105 z-10'
                                : 'bg-brand-bg text-brand-dark border border-brand-dark/10 shadow-lg'
                            }`}
                    >
                        <div className="font-mono text-sm uppercase tracking-widest mb-4 opacity-70">
                            {tier.name}
                        </div>
                        <div className="flex items-baseline gap-1 mb-4">
                            <span className={`font-sans font-bold text-5xl ${tier.highlight ? 'text-brand-bg' : 'text-brand-dark'}`}>
                                {tier.price}
                            </span>
                            <span className="font-serif italic text-xl opacity-60">{tier.period}</span>
                        </div>
                        <p className={`text-sm mb-8 pb-8 border-b ${tier.highlight ? 'border-brand-bg/20' : 'border-brand-dark/10'}`}>
                            {tier.desc}
                        </p>

                        <ul className="flex flex-col gap-4 mb-10">
                            {tier.features.map((feat, j) => (
                                <li key={j} className="flex items-center gap-3 text-sm">
                                    <Check className={`w-4 h-4 ${tier.highlight ? 'text-brand-accent' : 'text-brand-dark/40'}`} />
                                    <span className={tier.highlight ? 'opacity-90' : 'opacity-80'}>{feat}</span>
                                </li>
                            ))}
                        </ul>

                        <button className={`magnetic-btn w-full py-4 rounded-full font-bold text-sm transition-colors ${tier.highlight
                                ? 'bg-brand-accent text-brand-bg hover:bg-brand-bg hover:text-brand-dark'
                                : 'bg-transparent border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-brand-bg'
                            }`}>
                            {tier.cta}
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}
