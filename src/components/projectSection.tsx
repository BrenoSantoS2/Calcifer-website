'use client';

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { useInView } from "../hooks/useInView";
import Image from "next/image";
import "../css/style.css";
import Styles from '../css/css_components/projectSection.module.css';

const GAMES = [
    {
        id: "project-samaruk",
        videoSrc: "/videos/samarukBg.mp4",
        poster: "/videos/samarukBg.jpg",
        image: "/samaruk.png",
        titleKey: "title2",
        logoAsset: "/samarukTitle.png",
        logoType: "image",
        tagsKeys: ["tagInDevelopment","tagAction"],
        bodyKey: "body2",
        link: "https://calcifirestudios.itch.io/samaruk"
    },
    {
        id: "fome",
        videoSrc: "/videos/fomeBg.mp4",
        poster: "/videos/fomeBg.jpg",
        image: "/Phanthom.png", // Usando Phanthom como placeholder já que existe na raiz
        titleKey: "title1",
        logoAsset: "/fome.gif", // Exemplo de vídeo como logo (mesmo do bg para teste)
        logoType: "image",
        tagsKeys: ["tagSideScroller"],
        bodyKey: "body1",
        link: "https://yuri7th.itch.io/fome" // Link opcional
    },
    {
        id: "falling-in-abyss",
        videoSrc: "",
        image: "/Phanthom.png",
        titleKey: "title3",
        tagsKeys: ["tagBacklog","tagMetroidvania"],
        bodyKey: "body3",
        link: ""
    }
];

export function ProjectSection() {
    const t = useTranslations("project");
    const tCommon = useTranslations("team"); // Para reusar labels de navegação
    const [currentIndex, setCurrentIndex] = useState(0);

    // Conta as trocas de slide para disparar a passada de luz (não roda no primeiro render)
    const [transitionCount, setTransitionCount] = useState(0);

    const goTo = (index: number) => {
        if (index === currentIndex) return;
        setCurrentIndex(index);
        setTransitionCount((n) => n + 1);
    };

    const handlePrev = () => goTo(currentIndex === 0 ? GAMES.length - 1 : currentIndex - 1);
    const handleNext = () => goTo(currentIndex === GAMES.length - 1 ? 0 : currentIndex + 1);

    const currentGame = GAMES[currentIndex];

    // Só baixa e toca o vídeo do slide ativo, e só depois que a seção entra na tela.
    const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1, once: false });
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    useEffect(() => {
        videoRefs.current.forEach((video, index) => {
            if (!video) return;
            if (inView && index === currentIndex) {
                if (video.preload !== "auto") video.preload = "auto";
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    }, [inView, currentIndex]);

    return (
        <section id="games" ref={sectionRef} className={Styles.section_wrapper}>
            <div className={Styles.project_section}>
                <div className={Styles.video_container}>
                    <div className={Styles.video_filter}></div>
                    {transitionCount > 0 && (
                        <div key={transitionCount} className={Styles.light_sweep} aria-hidden="true" />
                    )}
                    {GAMES.map((game, index) => {
                        const isActive = index === currentIndex;
                        return (
                            <div 
                                key={game.id} 
                                className={`${Styles.asset_layer} ${isActive ? Styles.asset_active : ''}`}
                            >
                                {game.videoSrc ? (
                                    <video
                                        ref={(el) => { videoRefs.current[index] = el; }}
                                        muted
                                        loop
                                        playsInline
                                        preload="none"
                                        poster={game.poster}
                                        className={Styles.video_background}
                                    >
                                        <source
                                            src={game.videoSrc}
                                            type={game.videoSrc.endsWith(".mp4") ? "video/mp4" : "video/webm"}
                                        />
                                    </video>
                                ) : (
                                    <div 
                                        className={Styles.image_fallback} 
                                        style={{ backgroundImage: `url(${game.image})` }}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className={Styles.game_container}>
                    <div className={Styles.game} key={currentIndex}>
                        <div className={Styles.game_info}>
                            {currentGame.logoAsset ? (
                                <div className={`${Styles.logo_container} ${currentGame.id === "project-samaruk" ? `${Styles.logo_container_wide} ${Styles.logo_glow}` : ""}`}>
                                    {currentGame.logoType === 'video' ? (
                                        <video 
                                            autoPlay 
                                            muted 
                                            loop 
                                            playsInline 
                                            className={Styles.project_logo_video}
                                        >
                                            <source src={currentGame.logoAsset} type="video/webm" />
                                        </video>
                                    ) : (
                                        /* Aqui aceita imagens estáticas (png, svg, jpg) e também GIFs */
                                        <Image 
                                            src={currentGame.logoAsset} 
                                            alt={t(currentGame.titleKey)} 
                                            width={300} 
                                            height={150} 
                                            unoptimized={currentGame.logoAsset.endsWith('.gif')}
                                            className={Styles.project_logo_image}
                                        />
                                    )}
                                </div>
                            ) : (
                                <h1 className={Styles.title_white}>{t(currentGame.titleKey)}</h1>
                            )}
                            <div className={Styles.topics}>
                                {currentGame.tagsKeys.map(tag => (
                                    <p key={tag} className={Styles.topic}>{t(tag)}</p>
                                ))}
                            </div>

                            {/* Botão do itch.io logo abaixo das tags, em todas as telas */}
                            {currentGame.link && (
                                <a 
                                    href={currentGame.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className={`${Styles.project_link} ${Styles.info_link}`}
                                >
                                    {t("viewProject")}
                                </a>
                            )}
                        </div>

                        <p className={Styles.text_white}>{t(currentGame.bodyKey)}</p>
                    </div>
                </div>

                <div className={Styles.controls}>
                    <div className={Styles.chevrons}>
                        <button onClick={handlePrev} aria-label={tCommon("prevSlide")}>
                            <Image src="/chevron.svg" alt="" width="36" height="36" />
                        </button>
                        <button onClick={handleNext} aria-label={tCommon("nextSlide")}>
                            <Image src="/chevron.svg" alt="" width="36" height="36" />
                        </button>
                    </div>

                    <div className={Styles.dots}>
                        {GAMES.map((_, index) => (
                            <button
                                key={index}
                                className={`${Styles.dot} ${index === currentIndex ? Styles.dotActive : ''}`}
                                onClick={() => goTo(index)}
                                aria-label={tCommon("dotLabel", { n: index + 1 })}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
