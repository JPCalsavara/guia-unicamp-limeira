import React from 'react';
import { ExternalLink } from 'lucide-react';
import { companiesShowcaseData } from '@/data/careerExpanded';
import styles from './CompanyShowcase.module.scss';

// Vitrine de empresas de tecnologia lida de src/data/careerExpanded.
export function CompanyShowcase() {
  return (
    <div className={styles.companyShowcaseGrid}>
      {companiesShowcaseData.map((company) => (
        <div key={company.id} className={styles.companyCard}>
          <div className={styles.companyCardTop}>
            <span className={styles.companyTag}>{company.tag}</span>
            <h4 className={styles.companyName}>{company.name}</h4>
            <p className={styles.companyDesc}>{company.description}</p>
          </div>

          <div className={styles.companyDetailBlock}>
            <strong style={{ display: 'block', color: 'var(--color-text)', marginBottom: '0.25rem' }}>
              Programas e Oportunidades:
            </strong>
            <span>{company.programs}</span>
          </div>

          <div className={styles.companyDetailBlock}>
            <strong style={{ display: 'block', color: 'var(--color-text)', marginBottom: '0.25rem' }}>
              Perfil Desejado:
            </strong>
            <span>{company.hiringProfile}</span>
          </div>

          <a
            href={company.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.companyLink}
            aria-label={`Acessar portal oficial de carreiras de ${company.name} em nova janela`}
          >
            <span>Carreiras {company.name}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}
