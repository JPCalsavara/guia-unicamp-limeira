import React from 'react';
import { courseComparisonData } from '@/data/academic';
import { Scale, ExternalLink } from 'lucide-react';
import styles from './TableBsiTads.module.scss';
import text from '@/content/ui/tableBsiTads.json';

export function TableBsiTads() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.tableHeader}>
        <div className={styles.badge}>
          <Scale size={16} aria-hidden="true" />
          <span>{text.badge}</span>
        </div>
        <h2 className={styles.title}>{text.title}</h2>
        <p className={styles.subtitle}>
          {text.subtitle}
        </p>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <caption style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}>
            {text.caption}
          </caption>
          <thead>
            <tr>
              <th scope="col" className={styles.thCrit}>{text.criterionHeader}</th>
              <th scope="col" className={styles.thBsi}>
                <div className={styles.courseHeader}>
                  <span className={styles.courseTitle}>{text.courses.bsi.title}</span>
                  <a
                    href={text.courses.bsi.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.courseLink}
                    title={text.courses.bsi.linkTitle}
                  >
                    <span>{text.officialLinkLabel}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </th>
              <th scope="col" className={styles.thTads}>
                <div className={styles.courseHeader}>
                  <span className={styles.courseTitle}>{text.courses.tads.title}</span>
                  <a
                    href={text.courses.tads.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.courseLink}
                    title={text.courses.tads.linkTitle}
                  >
                    <span>{text.officialLinkLabel}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {courseComparisonData.map((row, idx) => (
              <tr key={idx} className={styles.tr}>
                <th scope="row" className={styles.tdCrit}>{row.criterion}</th>
                <td className={styles.tdBsi}>{row.bsi}</td>
                <td className={styles.tdTads}>{row.tads}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.calloutGrid}>
        <div className={`${styles.callout} ${styles.blue}`}>
          <h4 className={styles.calloutTitle}>{text.callouts.tads.title}</h4>
          <p className={styles.calloutText}>
            {text.callouts.tads.text}
          </p>
        </div>

        <div className={styles.callout}>
          <h4 className={styles.calloutTitle}>{text.callouts.bsi.title}</h4>
          <p className={styles.calloutText}>
            {text.callouts.bsi.text}
          </p>
        </div>
      </div>
    </div>
  );
}
