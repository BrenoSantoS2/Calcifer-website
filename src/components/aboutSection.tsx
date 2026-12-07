import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Styles from "../css/css_components/aboutSection.module.css";
import { CountUp } from "./effects/countUp";
import "../css/style.css";

// Atualize junto com a seção de jogos e o time
const STATS = [
    { value: 3, key: "statProjects" },
    { value: 5, key: "statTeam" },
    { value: 1, key: "statReleased" },
] as const;

const GALLERY = [
    { src: "/about/samarukForge.jpg", titleKey: "title2", position: "75% 45%" },
    { src: "/videos/fomeBg.jpg", titleKey: "title1", position: "center 30%" },
    { src: "/about/samarukCombat.jpg", titleKey: "title2", position: "center 55%" },
] as const;

export async function AboutSection() {
    const t = await getTranslations("about");
    const tProject = await getTranslations("project");

    return (
        <section id="about">
            <div className={Styles.about_section}>
                <div className={Styles.content}>
                    <div className={Styles.title_layout}>
                        <h3>{t("kicker")}</h3>
                        <h1>{t("title")}</h1>
                    </div>

                    <div className={Styles.text_column}>
                        <p className={Styles.text_position}>{t("body")}</p>
                        <dl className={Styles.stats}>
                            {STATS.map((stat) => (
                                <div key={stat.key} className={Styles.stat}>
                                    <CountUp value={stat.value} className={Styles.stat_value} />
                                    <dd className={Styles.stat_label}>{t(stat.key)}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <div className={Styles.gallery} aria-label={t("galleryLabel")}>
                    {GALLERY.map((item, index) => (
                        <a key={item.src} href="#games" className={`${Styles.tile} ${index === 0 ? Styles.tile_main : ""}`}>
                            <Image
                                src={item.src}
                                alt={tProject(item.titleKey)}
                                fill
                                sizes={index === 0 ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 50vw, 30vw"}
                                className={Styles.tile_image}
                                style={{ objectPosition: item.position }}
                            />
                            <span className={Styles.tile_caption}>{tProject(item.titleKey)}</span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
