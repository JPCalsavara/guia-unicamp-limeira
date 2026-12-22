import React from 'react';
import Link from 'next/link';
import { Tag, GitBranch, ExternalLink, HeartHandshake, Mail, Github, CheckCircle2 } from 'lucide-react';
import { versionsData } from '@/data/versions';
import { PROJECT_SUPPORT_EMAIL, PROJECT_CONTRIBUTING_URL } from '@/data/contacts';
import styles from './versoes.module.scss';
import text from '@/content/ui/versoes.json';
import { fillTemplate } from '@/content/template';

export const metadata = text.metadata;

export default function VersoesPage() {
  return (
    <div className={styles.container}>
      <header className={styles.pageHeader}>
        <div className={styles.headerBadge}>
          <Tag size={14} aria-hidden="true" />
          <span>{text.header.badge}</span>
        </div>
        <h1 className={styles.pageTitle}>{text.header.title}</h1>
        <p className={styles.pageDescription}>
          {text.header.description}
        </p>
      </header>

      {/* Linha do Tempo das Versões */}
      <section className={styles.timeline} aria-label={text.timelineAriaLabel}>
        {versionsData.map((rel) => (
          <article key={rel.tag} className={styles.timelineItem}>
            <div className={styles.timelineMarker} aria-hidden="true" />
            <div className={styles.releaseCard}>
              <div className={styles.cardHeader}>
                <div className={styles.versionTagGroup}>
                  <span className={styles.versionBadge}>{rel.tag}</span>
                  <span className={`${styles.releaseTypeBadge} ${styles[rel.type]}`}>
                    {rel.type}
                  </span>
                </div>
                <time className={styles.releaseDate}>{rel.date}</time>
              </div>

              <h2 className={styles.releaseTitle}>{rel.title}</h2>

              <ul className={styles.highlightsList}>
                {rel.highlights.map((item, index) => (
                  <li key={index} className={styles.highlightItem}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={rel.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.githubLink}
                aria-label={fillTemplate(text.releaseLink.ariaLabel, { tag: rel.tag })}
              >
                <span>{text.releaseLink.label}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </section>

      {/* Seção Como Apoiar e Colaborar */}
      <section className={styles.supportSection} aria-label={text.support.ariaLabel}>
        <div className={styles.supportHeader}>
          <HeartHandshake size={28} className={styles.supportIcon} aria-hidden="true" />
          <div>
            <h2 className={styles.supportTitle}>{text.support.title}</h2>
          </div>
        </div>

        <p className={styles.supportDesc}>
          {text.support.description}
        </p>

        <div className={styles.supportGrid}>
          <div className={styles.supportCard}>
            <div>
              <h3 className={styles.supportCardTitle}>{text.support.contribute.title}</h3>
              <p className={styles.supportCardText}>
                {text.support.contribute.text}
              </p>
            </div>
            <a
              href={PROJECT_CONTRIBUTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.supportActionSecondary}
            >
              <Github size={16} aria-hidden="true" />
              <span>{text.support.contribute.action}</span>
            </a>
          </div>

          <div className={styles.supportCard}>
            <div>
              <h3 className={styles.supportCardTitle}>{text.support.contact.title}</h3>
              <p className={styles.supportCardText}>
                {text.support.contact.text}
              </p>
            </div>
            <a
              href={`mailto:${PROJECT_SUPPORT_EMAIL}?subject=${encodeURIComponent(text.support.contact.emailSubject)}`}
              className={styles.supportActionBtn}
            >
              <Mail size={16} aria-hidden="true" />
              <span>{text.support.contact.action}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
