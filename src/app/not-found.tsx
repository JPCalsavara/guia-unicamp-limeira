import Link from 'next/link';
import { Home, Compass } from 'lucide-react';
import styles from './page.module.scss';
import text from '@/content/ui/site.json';

export default function NotFound() {
  return (
    <div className={styles.container} style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', backgroundColor: 'var(--color-brand-soft)', color: 'var(--color-brand)', marginBottom: '1.5rem' }}>
        <Compass size={48} aria-hidden="true" />
      </div>

      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text)', marginBottom: '0.75rem' }}>
        {text.notFound.title}
      </h1>

      <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', maxWidth: '480px', marginBottom: '2rem', lineHeight: 1.6 }}>
        {text.notFound.description}
      </p>

      <Link
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.75rem 1.5rem',
          backgroundColor: 'var(--color-brand)',
          color: 'var(--color-on-brand)',
          borderRadius: '0.5rem',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        <Home size={18} aria-hidden="true" />
        <span>{text.notFound.action}</span>
      </Link>
    </div>
  );
}
