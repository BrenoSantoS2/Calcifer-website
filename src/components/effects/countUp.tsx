'use client';

import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';

const DURATION_MS = 1200;

/** Conta de 0 até `value` quando o número entra na tela. */
export function CountUp({ value, className }: { value: number; className?: string }) {
    const [ref, inView] = useInView<HTMLElement>({ threshold: 0.6 });
    const [display, setDisplay] = useState(value);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        // Começa do zero enquanto ainda está fora da tela
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (!inView) { setDisplay(0); return; }

        let frame = 0;
        const start = performance.now();
        const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / DURATION_MS);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [inView, value]);

    return <dt ref={ref} className={className}>{display}</dt>;
}
