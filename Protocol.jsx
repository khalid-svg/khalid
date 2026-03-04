import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const steps = [
    {
        num: "01",
        title: "Data Acquisition",
        desc: "We ingest raw signals across your fragmented systems to establish baseline parameters.",
        Animation: () => (
            <div className="w-full h-full flex items-center justify-center relative bg-brand-bg rounded-2xl overflow-hidden border border-brand-dark/10">
                <svg viewBox="0 0 100 100" className="w-32 h-32 opacity-20 rotating-motif">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" className="origin-center animate-[spin_10s_linear_reverse_infinite]" />
                    <rect x="45" y="45" width="10" height="10" fill="currentColor" className="origin-center animate-[spin_4s_linear_infinite]" />
                </svg>
            </div>
        )
    },
    {
        num: "02",
        title: "AI Synthesis",
        desc: "Our engine maps behavioral vectors and auto-generates personalization pipelines at scale.",
        Animation: () => (
            <div className="w-full h-full relative bg-brand-bg rounded-2xl overflow-hidden border border-brand-dark/10">
                {/* grid dots */}
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#111111 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.1 }}></div>
                {/* scanning laser */}
                <div className="absolute top-0 left-0 h-full w-[2px] bg-brand-accent shadow-[0_0_15px_#E63B2E] animate-[scan_3s_ease-in-out_infinite_alternate]"></div>
            </div>
        )
    },
    {
        num: "03",
        title: "System Output",
        desc: "Deploy dynamic experiences simultaneously globally with sub-20ms latency tracking.",
        Animation: () => (
            <div className="w-full h-full flex items-center justify-center relative bg-brand-bg rounded-2xl overflow-hidden border border-brand-dark/10">
                <svg viewBox="0 0 200 50" className="w-full h-24 opacity-40 px-6">
                    <path
                        className="pulse-wave"
                        d="M 0 25 L 40 25 L 50 10 L 60 40 L 70 25 L 200 25"
                        fill="none"
                        stroke="#E63B2E"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        )
    }
];

export default function Protocol() {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Rotating motif animation
            gsap.to(".rotating-motif", { rotation: 360, duration: 20, repeat: -1, ease: "none", transformOrigin: "center center" });

            // Pulse wave animation
            gsap.fromTo(".pulse-wave",
                { strokeDasharray: 300, strokeDashoffset: 300 },
                { strokeDashoffset: 0, duration: 2, ease: "power2.inOut", repeat: -1, yoyo: true }
            );

            // Stacking Interaction
            cardsRef.current.forEach((card, index) => {
                if (index === cardsRef.current.length - 1) return; // last card doesn't stack under anything

                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    endTrigger: containerRef.current,
                    end: "bottom bottom",
                    pin: true,
                    pinSpacing: false,
                });

                const nextCard = cardsRef.current[index + 1];
                if (nextCard) {
                    gsap.to(card, {
                        scale: 0.9,
                        filter: "blur(20px)",
                        opacity: 0.5,
                        scrollTrigger: {
                            trigger: nextCard,
                            start: "top bottom",
                            end: "top top",
                            scrub: true,
                        }
                    });
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="protocol" ref={containerRef} className="relative w-full bg-brand-bg relative pb-[100px]">
            <style>{`
        @keyframes scan {
          0% { transform: translateX(0); }
          100% { transform: translateX(100vw); }
        }
      `}</style>

            {steps.map((step, i) => (
                <div
                    key={i}
                    ref={el => cardsRef.current[i] = el}
                    className="h-[100dvh] w-full flex items-center justify-center sticky top-0"
                >
                    <div className="bg-brand-bg max-w-5xl w-full h-[75vh] mx-6 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 shadow-2xl border border-brand-dark/5 flex flex-col md:flex-row gap-8 relative overflow-hidden">

                        <div className="flex-1 flex flex-col justify-between relative z-10 p-4">
                            <div className="font-mono text-brand-dark/40 text-sm xl:text-lg mb-8">
                                STEP {step.num} //
                            </div>
                            <div>
                                <h3 className="font-sans font-bold text-4xl md:text-6xl uppercase tracking-tighter mb-4 {i === 1 ? 'text-brand-accent' : ''}">
                                    {step.title}
                                </h3>
                                <p className="font-serif italic text-xl md:text-3xl text-brand-dark/70 leading-relaxed max-w-md">
                                    {step.desc}
                                </p>
                            </div>
                        </div>

                        <div className="flex-1 relative z-0 min-h-[50%] md:min-h-full">
                            <step.Animation />
                        </div>

                    </div>
                </div>
            ))}
        </section>
    );
}
