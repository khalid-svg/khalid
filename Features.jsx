import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Activity } from 'lucide-react';

function ShufflerCard() {
    const [cards, setCards] = useState([
        { id: 1, label: "Cost Analysis", value: "$0.08" },
        { id: 2, label: "Acquisition Velocity", value: "3.4x" },
        { id: 3, label: "Efficiency Metric", value: "98%" }
    ]);
    const containerRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newCards = [...prev];
                const last = newCards.pop();
                newCards.unshift(last);
                return newCards;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-brand-bg rounded-[2rem] p-8 pb-12 shadow-xl border border-brand-dark/10 relative h-[400px] flex flex-col items-center justify-end overflow-hidden" ref={containerRef}>
            <div className="absolute top-8 left-8">
                <h3 className="font-sans font-bold text-xl mb-1">Super Low CAC</h3>
                <p className="text-sm font-mono opacity-60">Diagnostic Flow</p>
            </div>

            <div className="relative w-full h-[180px]">
                {cards.map((card, index) => {
                    const isTop = index === 0;
                    return (
                        <div
                            key={card.id}
                            className={`absolute top-0 left-0 w-full rounded-2xl p-6 border transition-all duration-700 ${isTop
                                    ? 'bg-brand-dark text-brand-bg border-transparent shadow-2xl z-30 scale-100 translate-y-0 opacity-100'
                                    : index === 1
                                        ? 'bg-brand-bg text-brand-dark border-brand-dark/10 z-20 scale-[0.95] -translate-y-4 opacity-70'
                                        : 'bg-brand-bg text-brand-dark border-brand-dark/10 z-10 scale-[0.90] -translate-y-8 opacity-40'
                                }`}
                            style={{
                                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                        >
                            <div className="font-mono text-sm mb-4 opacity-80">{card.label}</div>
                            <div className="font-serif italic text-4xl text-brand-accent">{card.value}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function TypewriterCard() {
    const [text, setText] = useState("");
    const fullText = "INITIALIZING: Personalization Engine...\nSCALING: 10,000 concurrent pipelines\nSTATUS: Active.\nOPTIMIZING...";
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < fullText.length) {
            const timeout = setTimeout(() => {
                setText(prev => prev + fullText[index]);
                setIndex(index + 1);
            }, 50 + Math.random() * 50);
            return () => clearTimeout(timeout);
        } else {
            const resetTimeout = setTimeout(() => {
                setText("");
                setIndex(0);
            }, 3000);
            return () => clearTimeout(resetTimeout);
        }
    }, [index, fullText]);

    return (
        <div className="bg-brand-dark rounded-[2rem] p-8 shadow-xl border border-brand-dark w-full h-[400px] flex flex-col">
            <div className="flex justify-between items-start mb-8 text-brand-bg">
                <div>
                    <h3 className="font-sans font-bold text-xl mb-1 group-hover:text-brand-accent">AI Personalization</h3>
                    <p className="text-sm font-mono opacity-60">At scale limits</p>
                </div>
                <div className="flex items-center gap-2 bg-brand-bg/10 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></div>
                    <span className="text-xs font-mono uppercase">Live Feed</span>
                </div>
            </div>

            <div className="bg-brand-bg/5 flex-grow rounded-xl p-6 font-mono text-sm leading-relaxed text-brand-bg/90 whitespace-pre-wrap flex items-start overflow-hidden">
                <p className="w-full">
                    $&gt; {text}
                    <span className="inline-block w-2.5 h-4 ml-1 bg-brand-accent rounded-[1px] animate-pulse align-middle"></span>
                </p>
            </div>
        </div>
    );
}

function SchedulerCard() {
    const rootRef = useRef(null);
    const cursorRef = useRef(null);
    const targetRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({
                repeat: -1, repeatDelay: 1,
                defaults: { ease: "power2.inOut", duration: 0.8 }
            });

            tl.set(cursorRef.current, { x: 200, y: 150, opacity: 0 })
                .to(cursorRef.current, { opacity: 1, duration: 0.3 })
                .to(cursorRef.current, { x: 105, y: 65 })
                .to(cursorRef.current, { scale: 0.9, duration: 0.15, transformOrigin: "0% 0%" })
                .to(targetRef.current, { backgroundColor: "#E63B2E", color: "#F5F3EE", duration: 0.2 }, "+=0.1")
                .to(cursorRef.current, { scale: 1, duration: 0.15 })
                .to(cursorRef.current, { x: 220, y: 160 })
                .to(cursorRef.current, { scale: 0.9, duration: 0.15 })
                // fake save click
                .to(cursorRef.current, { scale: 1, duration: 0.15 })
                .to(cursorRef.current, { opacity: 0, duration: 0.3 })
                .to(targetRef.current, { backgroundColor: "transparent", color: "#111111", duration: 0.2 }, "+=0.5");
        }, rootRef);
        return () => ctx.revert();
    }, []);

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    return (
        <div className="bg-brand-bg rounded-[2rem] p-8 shadow-xl border border-brand-dark/10 h-[400px] flex flex-col relative" ref={rootRef}>
            <h3 className="font-sans font-bold text-xl mb-1">Trusted Vendor</h3>
            <p className="text-sm font-mono opacity-60 mb-8">Multibillion Portfolio</p>

            <div className="flex-grow flex flex-col justify-center gap-6 relative">
                <div className="grid grid-cols-7 gap-2">
                    {days.map((d, i) => (
                        <div
                            key={i}
                            ref={i === 3 ? targetRef : null}
                            className={`aspect-square rounded-full flex items-center justify-center font-mono text-xs border ${i === 3 ? 'border-brand-accent/30' : 'border-brand-dark/10'
                                }`}
                        >
                            {d}
                        </div>
                    ))}
                </div>

                <div className="flex justify-end">
                    <div className="text-xs font-mono uppercase bg-brand-dark text-brand-bg px-4 py-2 rounded-full cursor-pointer hover:bg-brand-accent transition-colors">
                        Deploy Process
                    </div>
                </div>

                {/* Custom SVG Cursor */}
                <div ref={cursorRef} className="absolute inset-0 pointer-events-none z-50 pt-2 pl-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.5 3.5L18.5 12L12.5 13L10.5 19.5L5.5 3.5Z" fill="#111111" stroke="#F5F3EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

export default function Features() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".feature-card", {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="features" className="py-32 px-6 md:px-16 max-w-7xl mx-auto" ref={containerRef}>
            <div className="flex flex-col gap-6 mb-16">
                <h2 className="font-serif italic text-5xl md:text-7xl">Capabilities.</h2>
                <div className="h-[1px] w-12 bg-brand-accent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="feature-card"><ShufflerCard /></div>
                <div className="feature-card"><TypewriterCard /></div>
                <div className="feature-card"><SchedulerCard /></div>
            </div>
        </section>
    );
}
