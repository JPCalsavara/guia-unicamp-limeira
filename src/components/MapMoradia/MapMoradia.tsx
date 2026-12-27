'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  MapPin,
  Maximize2,
  X,
  Compass,
  Building,
  Utensils,
  Bus,
  Info
} from 'lucide-react';
import styles from './MapMoradia.module.scss';
import content from '@/content/data/moradia.json';
import text from '@/content/ui/mapMoradia.json';

interface RegionData {
  id: string;
  name: string;
  badge: string;
  tagColor: 'blue' | 'green' | 'amber' | 'purple';
  description: string;
  ftDistance: string;
  fcaDistance: string;
  bandecoAccess: string;
  transportInfo: string;
  typicalProfile: string;
  priceRange: string;
}

const REGIONS: RegionData[] = content.regions as RegionData[];

export function MapMoradia() {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('kitnets');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeRegion = REGIONS.find((r) => r.id === selectedRegionId) || REGIONS[0];

  return (
    <div className={styles.mapCardContainer}>
      {/* Cabeçalho do Bloco */}
      <div className={styles.header}>
        <div className={styles.headerTitleGroup}>
          <div className={styles.iconCircle}>
            <Compass size={22} aria-hidden="true" />
          </div>
          <div>
            <span className={styles.sectionBadge}>{text.badge}</span>
            <h2 className={styles.title}>{text.title}</h2>
            <p className={styles.subtitle}>
              {text.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={styles.fullscreenBtn}
          aria-label={text.fullscreen.ariaLabel}
          title={text.fullscreen.title}
        >
          <Maximize2 size={16} aria-hidden="true" />
          <span>{text.fullscreen.label}</span>
        </button>
      </div>

      {/* Linha Superior: Mapa à esquerda e Seletor de regiões à direita */}
      <div className={styles.topRow}>
        <div className={styles.mapCol}>
          <div
            className={styles.imageWrapper}
            onClick={() => setIsModalOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsModalOpen(true);
              }
            }}
            aria-label={text.map.ariaLabel}
          >
            <Image
              src={text.map.src}
              alt={text.map.alt}
              width={1101}
              height={888}
              priority
              className={styles.mapImg}
            />
            <div className={styles.imageOverlayBadge}>
              <Maximize2 size={14} aria-hidden="true" />
              <span>{text.map.overlay}</span>
            </div>
          </div>
          <span className={styles.imageCaption}>
            {text.map.caption}
          </span>
        </div>

        <div className={styles.selectorCol}>
          <div className={styles.selectorCard}>
            <span className={styles.selectorLabel}>{text.selector.label}</span>
            <div className={styles.pillsList} role="tablist" aria-label={text.selector.ariaLabel}>
              {REGIONS.map((region) => {
                const isSelected = region.id === selectedRegionId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedRegionId(region.id)}
                    className={`${styles.regionPill} ${isSelected ? styles.active : ''} ${styles[region.tagColor]}`}
                  >
                    <div className={styles.pillIconWrap}>
                      <MapPin size={16} aria-hidden="true" />
                    </div>
                    <div className={styles.pillTextGroup}>
                      <span className={styles.pillName}>{region.name}</span>
                      <span className={styles.pillBadge}>{region.badge}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Linha Inferior: Descrição e Ficha Logística Completa em Largura Total */}
      <div className={styles.bottomRow}>
        <div className={`${styles.regionDetailCard} ${styles[activeRegion.tagColor]}`}>
          <div className={styles.detailHeader}>
            <div className={styles.detailTitleGroup}>
              <span className={styles.detailBadge}>{activeRegion.badge}</span>
              <h3 className={styles.detailTitle}>{activeRegion.name}</h3>
            </div>
            <div className={styles.priceTag}>
              <span className={styles.priceLabel}>{text.detail.priceLabel}</span>
              <span className={styles.priceValue}>{activeRegion.priceRange}</span>
            </div>
          </div>

          <p className={styles.detailDesc}>{activeRegion.description}</p>

          <div className={styles.metricsGrid}>
            <div className={styles.metricItem}>
              <div className={styles.metricIconWrap}>
                <Building size={16} aria-hidden="true" />
              </div>
              <div className={styles.metricContent}>
                <strong className={styles.metricTitle}>{text.detail.ftDistance}</strong>
                <span className={styles.metricText}>{activeRegion.ftDistance}</span>
              </div>
            </div>

            <div className={styles.metricItem}>
              <div className={styles.metricIconWrap}>
                <Compass size={16} aria-hidden="true" />
              </div>
              <div className={styles.metricContent}>
                <strong className={styles.metricTitle}>{text.detail.fcaDistance}</strong>
                <span className={styles.metricText}>{activeRegion.fcaDistance}</span>
              </div>
            </div>

            <div className={styles.metricItem}>
              <div className={styles.metricIconWrap}>
                <Utensils size={16} aria-hidden="true" />
              </div>
              <div className={styles.metricContent}>
                <strong className={styles.metricTitle}>{text.detail.bandecoAccess}</strong>
                <span className={styles.metricText}>{activeRegion.bandecoAccess}</span>
              </div>
            </div>

            <div className={styles.metricItem}>
              <div className={styles.metricIconWrap}>
                <Bus size={16} aria-hidden="true" />
              </div>
              <div className={styles.metricContent}>
                <strong className={styles.metricTitle}>{text.detail.transportInfo}</strong>
                <span className={styles.metricText}>{activeRegion.transportInfo}</span>
              </div>
            </div>

            <div className={`${styles.metricItem} ${styles.metricFullWidth}`}>
              <div className={styles.metricIconWrap}>
                <Info size={16} aria-hidden="true" />
              </div>
              <div className={styles.metricContent}>
                <strong className={styles.metricTitle}>{text.detail.typicalProfile}</strong>
                <span className={styles.metricText}>{activeRegion.typicalProfile}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Visualização em Tela Cheia */}
      {isModalOpen && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={text.modal.ariaLabel}
        >
          <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <Compass size={20} aria-hidden="true" />
                <h3 className={styles.modalTitle}>{text.modal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className={styles.closeModalBtn}
                aria-label={text.modal.closeAriaLabel}
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.modalImageWrapper}>
              <Image
                src={text.map.src}
                alt={text.modal.alt}
                width={1400}
                height={1000}
                className={styles.modalMapImg}
              />
            </div>

            <div className={styles.modalFooter}>
              <span>{text.modal.footer}</span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className={styles.closeFooterBtn}
              >
                {text.modal.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
