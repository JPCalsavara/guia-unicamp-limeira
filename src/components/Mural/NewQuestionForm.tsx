'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { muralCategories } from '@/data/mural';
import { validateQuestionInput } from '@/lib/mural';
import styles from './mural.module.scss';
import text from '@/content/ui/mural.json';

const categoriasSelecionaveis = muralCategories.filter((cat) => cat.id !== 'todas');

export function NewQuestionForm() {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [autor, setAutor] = useState('');
  const [category, setCategory] = useState<string>(categoriasSelecionaveis[0].id);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const validationErrors = validateQuestionInput({ titulo, descricao, autor, category });

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors([]);
    setSubmitted(true);
    setTitulo('');
    setDescricao('');
    setAutor('');
    setCategory(categoriasSelecionaveis[0].id);
  };

  return (
    <section className={styles.formSection} aria-labelledby="mural-form-title">
      <h3 id="mural-form-title" className={styles.formTitle}>
        {text.form.title}
      </h3>
      <p className={styles.formSubtitle}>
        {text.form.subtitle}
      </p>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {errors.length > 0 && (
          <div className={styles.errorAlert} role="alert">
            <span>{text.form.errorsTitle}</span>
            <ul className={styles.errorList}>
              {errors.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          </div>
        )}

        {submitted && errors.length === 0 && (
          <div className={styles.successAlert} role="status">
            <CheckCircle2
              size={16}
              aria-hidden="true"
              style={{ marginRight: '0.4rem', verticalAlign: 'middle' }}
            />
            <span>{text.form.success}</span>
          </div>
        )}

        <div className={styles.formGrid}>
          <div className={styles.fieldGroup}>
            <label htmlFor="mural-titulo" className={styles.label}>
              {text.form.titleLabel}
              <span className={styles.requiredBadge}>{text.form.required}</span>
            </label>
            <input
              id="mural-titulo"
              type="text"
              className={styles.input}
              placeholder={text.form.titlePlaceholder}
              value={titulo}
              onChange={(event) => setTitulo(event.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="mural-autor" className={styles.label}>
              {text.form.authorLabel}
              <span className={styles.optionalBadge}>{text.form.optional}</span>
            </label>
            <input
              id="mural-autor"
              type="text"
              className={styles.input}
              placeholder={text.form.authorPlaceholder}
              value={autor}
              onChange={(event) => setAutor(event.target.value)}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="mural-categoria" className={styles.label}>
            {text.form.categoryLabel}
          </label>
          <select
            id="mural-categoria"
            className={styles.formSelect}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categoriasSelecionaveis.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="mural-descricao" className={styles.label}>
            {text.form.descriptionLabel}
            <span className={styles.requiredBadge}>{text.form.required}</span>
          </label>
          <textarea
            id="mural-descricao"
            rows={4}
            className={styles.textarea}
            placeholder={text.form.descriptionPlaceholder}
            value={descricao}
            onChange={(event) => setDescricao(event.target.value)}
          />
        </div>

        <button type="submit" className={styles.submitBtn}>
          <Send size={16} aria-hidden="true" />
          <span>{text.form.submit}</span>
        </button>
      </form>
    </section>
  );
}
