'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "../i18n/navigation";
import { LanguageSwitcher } from "./languageSwitcher";
import { GlitchLogo } from "./glitchLogo";
import Styles from "../css/css_components/navbar.module.css";

const HIDE_THRESHOLD = 80;

// Mesma ordem das seções na página
const NAV_LINKS = [
    { href: "#about", key: "about" },
    { href: "#games", key: "games" },
    { href: "#team", key: "team" },
    { href: "#contact", key: "contact" },
] as const;

export function NavBar() {
    const t = useTranslations("nav");
    const pathname = usePathname();
    const [isHidden, setIsHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const onScroll = () => {
            const currentY = window.scrollY;
            setIsScrolled(currentY > HIDE_THRESHOLD);

            if (currentY > HIDE_THRESHOLD && currentY > lastScrollY.current) {
                setIsHidden(true);
            } else if (currentY < lastScrollY.current) {
                setIsHidden(false);
            }
            lastScrollY.current = currentY;
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsMobileMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    const navClasses = [
        Styles.navbar,
        isScrolled ? Styles.scrolled : '',
        isHidden ? Styles.hidden : '',
    ].filter(Boolean).join(' ');

    return (
        <>
            <nav className={navClasses}>
                <div className={Styles.navbar_inner}>
                    <div className={Styles.logo}>
                        <GlitchLogo>
                            <Image src="/CalcifireLogo.svg" alt={t("logoAlt")} width="204" height="63" priority/>
                        </GlitchLogo>
                    </div>
                    <div className={Styles.navbar_anchors}>
                        {NAV_LINKS.map((link) => (
                            <a key={link.href} href={link.href} className={Styles.anchor}>{t(link.key)}</a>
                        ))}
                        <LanguageSwitcher />
                    </div>
                </div>
            </nav>

            <button
                type="button"
                className={`${Styles.hamburger} ${isMobileMenuOpen ? Styles.hamburgerOpen : ''}`}
                aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen((v) => !v)}
            >
                <span className={Styles.hamburgerBar} />
                <span className={Styles.hamburgerBar} />
                <span className={Styles.hamburgerBar} />
            </button>

            {isMobileMenuOpen && (
                <>
                    <div className={Styles.backdrop} onClick={() => setIsMobileMenuOpen(false)} />
                    <div className={Styles.mobile_panel} role="dialog" aria-modal="true">
                        <ul className={Styles.mobile_links}>
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className={Styles.mobile_link} onClick={() => setIsMobileMenuOpen(false)}>{t(link.key)}</a>
                                </li>
                            ))}
                        </ul>
                        <div className={Styles.mobile_switcher}>
                            <LanguageSwitcher variant="mobile" />
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
