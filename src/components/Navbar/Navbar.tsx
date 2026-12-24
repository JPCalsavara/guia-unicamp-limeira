'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, Compass, ChevronDown, Search, GraduationCap, ArrowRight, Mail, Moon, Sun } from 'lucide-react';
import { headerNavSections } from '@/data/headerTopics';
import { resolveIcon } from '@/content/icons';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/navbar.json';
import { usePreferences } from '@/modules/preferences';
import { COURSE_SHORT_NAMES } from '@/types/studentProfile';
import { StudentProfileModal } from '../StudentProfileModal/StudentProfileModal';
import { SearchModal } from '../SearchModal/SearchModal';
import styles from './Navbar.module.scss';

export function Navbar() {
  const pathname = usePathname();
  const { profile, colorMode, toggleColorMode } = usePreferences();
  const isDark = colorMode === 'dark';
  const colorModeLabel = isDark ? text.colorMode.toLight : text.colorMode.toDark;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileSections, setExpandedMobileSections] = useState<Record<string, boolean>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // A partir de xl o menu recolhido some; fecha o painel para liberar a rolagem
  useEffect(() => {
    if (!mobileMenuOpen || typeof window.matchMedia !== 'function') return;
    const desktop = window.matchMedia('(min-width: 1280px)');
    const close = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    close();
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, [mobileMenuOpen]);

  const handleMouseEnter = (sectionId: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(sectionId);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const toggleMobileSection = (sectionId: string) => {
    setExpandedMobileSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const profileYear = profile.year ?? (profile.semester ? Math.ceil(profile.semester / 2) : null);
  const profileButtonText = !profile.course
    ? text.profile.empty
    : profileYear
      ? fillTemplate(text.profile.withYear, { sigla: COURSE_SHORT_NAMES[profile.course], ano: profileYear })
      : COURSE_SHORT_NAMES[profile.course];

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
        <Link href="/" className={styles.brand} aria-label={text.brand.ariaLabel}>
          <div className={styles.brandIconWrapper}>
            <Compass size={22} className={styles.brandIcon} />
          </div>
          <div className={styles.brandTextGroup}>
            <span className={styles.brandTitle}>{text.brand.title}</span>
            <span className={styles.brandSubtitle}>{text.brand.subtitle}</span>
          </div>
        </Link>

        {/* Navegação Desktop com Menus Suspensos de Topicos */}
        <nav className={styles.desktopNav} aria-label={text.desktopNavAriaLabel}>
          <Link
            href="/"
            className={`${styles.navItem} ${pathname === '/' ? styles.active : ''}`}
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            <Home size={15} aria-hidden="true" />
            <span className={styles.navLabel}>{text.home}</span>
          </Link>

          {headerNavSections.map((section) => {
            const Icon = resolveIcon(section.icon);
            const isActive = pathname.startsWith(section.href);
            const isDropdownOpen = activeDropdown === section.id;

            return (
              <div
                key={section.id}
                className={styles.dropdownWrapper}
                onMouseEnter={() => handleMouseEnter(section.id)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={section.href}
                  className={`${styles.navItemWithDropdown} ${isActive ? styles.active : ''} ${
                    isDropdownOpen ? styles.isOpen : ''
                  }`}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                  aria-current={isActive ? 'page' : undefined}
                  onFocus={() => handleMouseEnter(section.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span className={styles.navLabel}>{section.label}</span>
                  <ChevronDown
                    size={12}
                    className={`${styles.chevronIcon} ${isDropdownOpen ? styles.rotated : ''}`}
                    aria-hidden="true"
                  />
                </Link>

                {isDropdownOpen && (
                  <div
                    className={styles.dropdownMenu}
                    role="menu"
                    aria-label={fillTemplate(text.dropdownAriaLabel, { secao: section.label })}
                  >
                    <div className={styles.dropdownHeader}>
                      <div className={styles.dropdownTitleRow}>
                        <h4 className={styles.dropdownTitle}>{section.label}</h4>
                        <Link
                          href={section.href}
                          onClick={() => setActiveDropdown(null)}
                          className={styles.dropdownAllLink}
                        >
                          <span>{text.viewSection}</span>
                          <ArrowRight size={11} aria-hidden="true" />
                        </Link>
                      </div>
                      <p className={styles.dropdownDesc}>{section.description}</p>
                    </div>

                    <ul className={styles.dropdownList} role="none">
                      {section.topics.map((topic) => {
                        const isRecommended = Boolean(
                          profile.stage && topic.recommendedStages?.includes(profile.stage)
                        );

                        return (
                          <li key={topic.id} role="none">
                            <Link
                              href={topic.href}
                              role="menuitem"
                              onClick={() => setActiveDropdown(null)}
                              className={`${styles.dropdownTopicLink} ${
                                isRecommended ? styles.recommended : ''
                              }`}
                            >
                              <span className={styles.topicTitleText}>{topic.title}</span>
                              {isRecommended ? (
                                <span className={styles.recommendedTag}>{text.recommendedTag}</span>
                              ) : (
                                <span className={styles.topicTag}>{topic.tag}</span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Ações Rápidas no Cabeçalho */}
        <div className={styles.actions}>
          {/* Botão de Perfil: Curso e Semestre */}
          <button
            type="button"
            onClick={() => setProfileModalOpen(true)}
            className={`${styles.profileTrigger} ${profile.course ? styles.hasProfile : ''}`}
            aria-label={text.profile.ariaLabel}
            title={text.profile.title}
          >
            <GraduationCap size={17} aria-hidden="true" />
            <span className={styles.profileLabel}>{profileButtonText}</span>
          </button>

          {/* Busca Rápida */}
          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className={styles.searchTrigger}
            aria-label={text.search.ariaLabel}
            title={text.search.title}
          >
            <Search size={18} aria-hidden="true" />
            <span className={styles.searchShortcutBadge}>{text.search.shortcut}</span>
          </button>

          {/* Alternador de modo claro e escuro */}
          <button
            type="button"
            onClick={toggleColorMode}
            className={styles.colorModeToggle}
            aria-label={colorModeLabel}
            aria-pressed={isDark}
            title={colorModeLabel}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          {/* Botão Menu Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={styles.menuToggle}
            aria-label={mobileMenuOpen ? text.menuToggle.close : text.menuToggle.open}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
          >
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

      {/* Painel de Navegação Mobile */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          className={styles.mobileNav}
          aria-label={text.mobileNavAriaLabel}
        >
          {/* Link Início */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`${styles.mobileNavItem} ${pathname === '/' ? styles.mobileActive : ''}`}
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            <Home size={18} aria-hidden="true" />
            <span>{text.home}</span>
          </Link>

          {/* Acordeões de Seção no Mobile */}
          {headerNavSections.map((section) => {
            const Icon = resolveIcon(section.icon);
            const isExpanded = Boolean(expandedMobileSections[section.id]);
            const isActive = pathname.startsWith(section.href);

            return (
              <div key={section.id} className={styles.mobileSectionGroup}>
                <button
                  type="button"
                  className={`${styles.mobileSectionHeader} ${isExpanded ? styles.expanded : ''} ${
                    isActive ? styles.mobileActive : ''
                  }`}
                  onClick={() => toggleMobileSection(section.id)}
                  aria-expanded={isExpanded}
                >
                  <div className={styles.mobileSectionTitle}>
                    <Icon size={18} aria-hidden="true" />
                    <span>{section.label}</span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.chevronIcon} ${isExpanded ? styles.rotated : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <ul className={styles.mobileSectionList}>
                    <li>
                      <Link
                        href={section.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`${styles.mobileTopicLink} ${styles.mobileMainLink}`}
                      >
                        <span>{text.mobileFullPage}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </li>
                    {section.topics.map((topic) => {
                      const isRecommended = Boolean(
                        profile.stage && topic.recommendedStages?.includes(profile.stage)
                      );
                      return (
                        <li key={topic.id}>
                          <Link
                            href={topic.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={styles.mobileTopicLink}
                          >
                            <span>{topic.title}</span>
                            {isRecommended && <span className={styles.recommendedTag}>{text.recommendedTag}</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}

          {/* Link Contatos e Atendimento */}
          <Link
            href={text.contacts.href}
            onClick={() => setMobileMenuOpen(false)}
            className={styles.mobileNavItem}
          >
            <Mail size={18} aria-hidden="true" />
            <span>{text.contacts.label}</span>
          </Link>

          {/* Alternador de modo claro e escuro no painel mobile */}
          <button
            type="button"
            onClick={toggleColorMode}
            className={`${styles.mobileNavItem} ${styles.mobileColorModeToggle}`}
            aria-pressed={isDark}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            <span>{text.colorMode.mobileLabel}</span>
            <span className={styles.mobileColorModeState}>{isDark ? text.colorMode.on : text.colorMode.off}</span>
          </button>

        </nav>
      )}

      {/* Modais */}
      <StudentProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </>
  );
}
