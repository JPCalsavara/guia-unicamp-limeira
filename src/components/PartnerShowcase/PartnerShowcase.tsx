'use client';

import React, { useState } from 'react';
import { localPartnersData, LocalPartner, LocalPartnerCategory } from '@/data/localPartners';
import { ExternalLink, MapPin, BadgeCheck, Store, ArrowUpRight } from 'lucide-react';
import styles from './PartnerShowcase.module.scss';
import content from '@/content/data/localPartners.json';
import text from '@/content/ui/partnerShowcase.json';
import { fillTemplate } from '@/content/template';

interface SegmentConfig {
  key: LocalPartnerCategory;
  id: string;
  label: string;
  subtitle: string;
}

const SEGMENT_CONFIGS: SegmentConfig[] = content.segments as SegmentConfig[];

function contactLabel(partner: LocalPartner): string {
  if (partner.officialUrl.includes('wa.me') || partner.officialUrl.includes('api.whatsapp.com')) {
    return text.contact.whatsapp;
  }
  if (partner.officialUrl.includes('instagram.com')) {
    return text.contact.instagram;
  }
  return text.contact.website;
}

export function PartnerShowcase() {
  const [selectedSegment, setSelectedSegment] = useState<string>('all');

  const visibleConfigs = selectedSegment === 'all'
    ? SEGMENT_CONFIGS
    : SEGMENT_CONFIGS.filter((cfg) => cfg.key === selectedSegment);

  return (
    <div className={styles.wrapper}>
      <div className={styles.filtersArea} role="group" aria-label={text.filtersAriaLabel}>
        <button
          type="button"
          onClick={() => setSelectedSegment('all')}
          className={`${styles.filterButton} ${selectedSegment === 'all' ? styles.filterActive : ''}`}
          aria-pressed={selectedSegment === 'all'}
        >
          {text.all}
        </button>
        {SEGMENT_CONFIGS.map((cfg) => (
          <button
            key={cfg.key}
            type="button"
            onClick={() => setSelectedSegment(cfg.key)}
            className={`${styles.filterButton} ${selectedSegment === cfg.key ? styles.filterActive : ''}`}
            aria-pressed={selectedSegment === cfg.key}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      {visibleConfigs.map((cfg) => {
        const partners = localPartnersData.filter((partner) => partner.category === cfg.key);
        if (partners.length === 0) return null;

        return (
          <section key={cfg.key} id={cfg.id} className={styles.segmentSection}>
            <div className={styles.segmentHeader}>
              <div className={styles.segmentTitleArea}>
                <h3 className={styles.segmentTitle}>{cfg.label}</h3>
                <p className={styles.segmentSubtitle}>{cfg.subtitle}</p>
              </div>
              <span className={styles.segmentCount}>
                {fillTemplate(partners.length === 1 ? text.countOne : text.countMany, { total: partners.length })}
              </span>
            </div>

            <div className={styles.grid}>
              {partners.map((partner: LocalPartner) => (
                <div key={partner.id} className={`${styles.card} ${styles[`card_${partner.category}`] || ''}`}>
                  <div className={styles.cardHeader}>
                    <span className={`${styles.categoryBadge} ${styles[`cat_${partner.category}`] || ''}`}>
                      {partner.categoryLabel}
                    </span>
                    {partner.verified ? (
                      <span className={styles.verifiedBadge}>
                        <BadgeCheck size={14} aria-hidden="true" />
                        <span>{text.verified}</span>
                      </span>
                    ) : (
                      <Store size={18} className={styles.partnerIcon} aria-hidden="true" />
                    )}
                  </div>

                  <h4 className={styles.partnerName}>{partner.name}</h4>
                  <p className={styles.partnerDesc}>{partner.description}</p>

                  <p className={styles.partnerBenefit}>{partner.studentBenefit}</p>

                  <p className={styles.partnerAddress}>
                    <MapPin size={14} aria-hidden="true" />
                    <span>{partner.referenceAddress}</span>
                  </p>

                  <div className={styles.cardFooter}>
                    <a
                      href={partner.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.contactButton}
                      title={fillTemplate(text.contact.title, { nome: partner.name })}
                      aria-label={fillTemplate(text.contact.ariaLabel, { nome: partner.name })}
                    >
                      <span>{text.contact.label}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                    <span className={styles.contactHint}>
                      <ArrowUpRight size={12} aria-hidden="true" />
                      <span>{contactLabel(partner)}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
