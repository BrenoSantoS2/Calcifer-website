'use client';

import { useEffect, useRef } from 'react';
import Styles from '../css/css_components/heroSection.module.css';

const FACTOR = 0.3;

/**
 * Parallax do vídeo do hero. Escreve o transform direto no DOM (sem setState),
 * então rolar não re-renderiza React. Para de atualizar quando o hero sai da tela
 * e pausa o vídeo fora da viewport/aba em segundo plano.
 */
export function HeroVideoParallax({ wrapperClassName }: { wrapperClassName: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let visible = true;

    const update = () => {
      frame = 0;
      wrapper.style.transform = `translate3d(0, ${window.scrollY * FACTOR}px, 0)`;
    };
    const onScroll = () => {
      if (!visible || frame) return;
      frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    observer.observe(wrapper);

    if (!reduced) {
      window.addEventListener('scroll', onScroll, { passive: true });
      update();
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={wrapperClassName}>
      <video ref={videoRef} autoPlay muted loop playsInline preload="auto" poster="/videos/heroSamaruk.jpg" className={Styles.video_background}>
        <source src="/videos/heroSamaruk.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
