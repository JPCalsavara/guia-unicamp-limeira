'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { resolveIcon } from '@/content/icons';
import type { PageHeaderContent } from '@/content/schema';
import styles from './PageHeader.module.scss';

interface PageHeaderProps {
  content: PageHeaderContent;
}

// Cabecalho das paginas de guia. A cor do selo e o espacamento sao ajustados
// pela pagina por meio dos tokens de componente --page-header-*.
export function PageHeader({ content }: PageHeaderProps) {
  const BadgeIcon = resolveIcon(content.badge.icon);

  return (
    <section className={styles.pageHeader}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.headerBadge}>
          <BadgeIcon size={16} />
          <span>{content.badge.label}</span>
        </div>

        <h1 className={styles.pageTitle}>{content.title}</h1>

        <p className={styles.pageDescription}>{content.description}</p>
      </motion.div>
    </section>
  );
}
