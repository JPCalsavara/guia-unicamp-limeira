import React from 'react';
import Link from 'next/link';
import { ExternalLink, Compass } from 'lucide-react';
import packageInfo from '../../../package.json';
import { PROJECT_SUPPORT_EMAIL } from '@/data/contacts';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/footer.json';
import styles from './Footer.module.scss';

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

function FooterLinkItem({ link }: { link: FooterLink }) {
  const label = fillTemplate(link.label, { versao: packageInfo.version });
  if (!link.external) {
    return <Link href={link.href}>{label}</Link>;
  }
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={fillTemplate(text.externalAriaLabel, { label })}
    >
      <span>{label}</span>
      <ExternalLink size={12} aria-hidden="true" />
    </a>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer} aria-label={text.ariaLabel}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <div className={styles.brandLogos}>
              <div className={styles.brandIconWrapper}>
                <Compass size={20} className={styles.brandIcon} aria-hidden="true" />
              </div>
              <div className={styles.brandTextGroup}>
                <span className={styles.brandTitle}>{text.brand.title}</span>
                <span className={styles.brandSubtitle}>{text.brand.subtitle}</span>
              </div>
            </div>
            <p className={styles.brandDesc}>{text.brand.description}</p>
            <div className={styles.madeWith}>
              <span>{text.brand.madeWith}</span>
            </div>
          </div>

          {text.columns.map((column) => (
            <div key={column.title} className={styles.linksCol}>
              <h4 className={styles.colTitle}>{column.title}</h4>
              <nav aria-label={column.ariaLabel}>
                <ul className={styles.linksList}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLinkItem link={link} />
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ))}
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copy}>{text.disclaimer}</p>
          <p className={styles.bugReport}>
            {text.bugReport.before} <strong>{PROJECT_SUPPORT_EMAIL}</strong> {text.bugReport.after}
          </p>
          <p className={styles.credits}>
            {text.credits.prefix}{' '}
            <a href={text.credits.href} target="_blank" rel="noopener noreferrer" aria-label={text.credits.ariaLabel}>
              {text.credits.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
