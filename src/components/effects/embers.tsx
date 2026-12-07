import type { CSSProperties } from 'react';
import Styles from '../../css/css_components/embers.module.css';

const SPARK_COUNT = 18;
const BOKEH_COUNT = 5;

// Pseudoaleatório determinístico: o HTML do servidor bate com o do cliente
const rand = (i: number, n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;

type Ember = { style: CSSProperties; bokeh: boolean; shape: string };

// Lascas irregulares (4 recortes)
const SHAPES = ['flake1', 'flake2', 'flake3', 'flake4'] as const;

function makeEmber(i: number, bokeh: boolean): Ember {
    const r = (n: number) => rand(i + (bokeh ? 100 : 0), n);
    // Faíscas pequenas são rápidas; as desfocadas (mais perto da "câmera") são grandes e lentas
    const size = bokeh ? 10 + r(2) * 14 : 3.5 + r(2) * 4;
    return {
        bokeh,
        shape: SHAPES[Math.floor(r(10) * SHAPES.length)],
        style: {
            left: `${(r(1) * 100).toFixed(2)}%`,
            ['--size' as string]: `${size.toFixed(1)}px`,
            ['--rise' as string]: `${(bokeh ? 14 + r(3) * 10 : 6 + r(3) * 7).toFixed(1)}s`,
            ['--delay' as string]: `${(-r(4) * 20).toFixed(1)}s`,
            ['--drift' as string]: `${((r(5) - 0.3) * 160).toFixed(0)}px`,
            ['--sway' as string]: `${(10 + r(6) * 30).toFixed(0)}px`,
            ['--sway-time' as string]: `${(1.4 + r(7) * 2.4).toFixed(2)}s`,
            ['--flicker' as string]: `${(0.12 + r(8) * 0.25).toFixed(2)}s`,
            ['--height' as string]: `${(55 + r(9) * 35).toFixed(0)}vh`,
            ['--tumble' as string]: `${(1.5 + r(11) * 3).toFixed(2)}s`,
            ['--spin' as string]: r(12) > 0.5 ? '360deg' : '-360deg',
        },
    };
}

const EMBERS: Ember[] = [
    ...Array.from({ length: SPARK_COUNT }, (_, i) => makeEmber(i, false)),
    ...Array.from({ length: BOKEH_COUNT }, (_, i) => makeEmber(i, true)),
];

/**
 * Brasas subindo do pé do hero. Cada brasa tem 3 camadas de animação:
 * subida (com deriva lateral), balanço de turbulência e cintilação com
 * resfriamento de cor (branco-amarelo → laranja → vermelho → apaga).
 * Só transform/opacity (compositor) — sem filter e sem JS por quadro.
 */
export function Embers() {
    return (
        <div className={Styles.embers} aria-hidden="true">
            <div className={Styles.heat} />
            {EMBERS.map((e, i) => (
                <span key={i} className={`${Styles.ember} ${e.bokeh ? Styles.bokeh : ''}`} style={e.style}>
                    <span className={Styles.sway}>
                        <span className={`${Styles.spark} ${e.bokeh ? '' : Styles[e.shape]}`} />
                    </span>
                </span>
            ))}
        </div>
    );
}
