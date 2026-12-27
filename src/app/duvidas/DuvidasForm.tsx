'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Mail, MessageSquare, ExternalLink, HelpCircle } from 'lucide-react';
import { PROJECT_SUPPORT_EMAIL } from '@/data/contacts';
import { fillTemplate } from '@/content/template';
import { renderTemplate } from '@/content/renderTemplate';
import text from '@/content/ui/duvidasForm.json';
import styles from './duvidas.module.scss';

export function DuvidasForm() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [categoria, setCategoria] = useState(text.defaultCategory);
  const [pergunta, setPergunta] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [protocolo, setProtocolo] = useState('');
  const [erro, setErro] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !pergunta.trim()) {
      setErro(text.errors.required);
      return;
    }
    if (pergunta.trim().length < 10) {
      setErro(text.errors.tooShort);
      return;
    }

    setErro('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/duvidas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          categoria,
          pergunta: pergunta.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || text.errors.processing);
      }

      setProtocolo(data.protocolo || '');
      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : text.errors.connection;
      setErro(fillTemplate(text.errors.dispatch, { erro: msg }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailDestino = PROJECT_SUPPORT_EMAIL;
  const assuntoMailto = encodeURIComponent(
    fillTemplate(text.mailto.subject, { categoria, nome: nome || text.mailto.subjectDefaultName })
  );
  const corpoMailto = encodeURIComponent(
    fillTemplate(text.mailto.body, { nome: nome || text.mailto.bodyDefaultName, email, categoria, pergunta })
  );
  const mailtoUrl = `mailto:${emailDestino}?subject=${assuntoMailto}&body=${corpoMailto}`;

  const mensagemWhatsApp = encodeURIComponent(
    fillTemplate(text.whatsapp.message, { categoria, pergunta, nome: nome || text.whatsapp.defaultName, email })
  );
  const whatsappUrl = `https://wa.me/?text=${mensagemWhatsApp}`;

  const handleReset = () => {
    setNome('');
    setEmail('');
    setCategoria(text.defaultCategory);
    setPergunta('');
    setProtocolo('');
    setSubmitted(false);
    setErro('');
  };

  return (
    <section id="mandar-duvida" className={styles.formSection} aria-labelledby="form-duvidas-title">
      <div className={styles.formHeader}>
        <div className={styles.formIconWrapper}>
          <HelpCircle size={24} className={styles.formIcon} aria-hidden="true" />
        </div>
        <div>
          <h2 id="form-duvidas-title" className={styles.formTitle}>
            {text.title}
          </h2>
          <p className={styles.formSubtitle}>
            {text.subtitle}
          </p>
        </div>
      </div>

      {submitted ? (
        <div className={styles.successCard} role="status">
          <CheckCircle2 size={36} className={styles.successIcon} aria-hidden="true" />
          <h3 className={styles.successTitle}>{text.success.title}</h3>
          <p className={styles.successDesc}>
            {renderTemplate(text.success.description, {
              destino: <strong>{emailDestino}</strong>,
              protocolo: <code>{protocolo || text.success.protocolPrefix + Date.now().toString().slice(-6)}</code>,
              email: <strong>{email}</strong>,
            })}
          </p>
          <div className={styles.successActions}>
            <a
              href={mailtoUrl}
              className={styles.primaryActionBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{text.success.emailAction}</span>
            </a>
            <a
              href={whatsappUrl}
              className={styles.secondaryActionBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageSquare size={16} aria-hidden="true" />
              <span>{text.success.whatsappAction}</span>
            </a>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className={styles.resetBtn}
          >
            {text.success.reset}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {erro && (
            <div className={styles.errorAlert} role="alert">
              <span>{erro}</span>
            </div>
          )}

          <div className={styles.formGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="duvida-nome" className={styles.label}>
                {text.fields.name.label}
                <span className={styles.optionalBadge}>{text.fields.optional}</span>
              </label>
              <input
                id="duvida-nome"
                type="text"
                className={styles.input}
                placeholder={text.fields.name.placeholder}
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="duvida-email" className={styles.label}>
                {text.fields.email.label}
                <span className={styles.requiredBadge}>{text.fields.required}</span>
              </label>
              <input
                id="duvida-email"
                type="email"
                required
                className={styles.input}
                placeholder={text.fields.email.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="duvida-categoria" className={styles.label}>
              {text.fields.category.label}
            </label>
            <select
              id="duvida-categoria"
              className={styles.select}
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              {text.categories.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="duvida-pergunta" className={styles.label}>
              {text.fields.question.label}
              <span className={styles.requiredBadge}>{text.fields.required}</span>
            </label>
            <textarea
              id="duvida-pergunta"
              required
              rows={4}
              className={styles.textarea}
              placeholder={text.fields.question.placeholder}
              value={pergunta}
              onChange={(e) => setPergunta(e.target.value)}
            />
          </div>

          <div className={styles.formFooter}>
            <p className={styles.privacyNotice}>
              {text.privacy}
            </p>
            <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
              <Send size={16} aria-hidden="true" />
              <span>{isSubmitting ? text.submitting : text.submit}</span>
            </button>
          </div>
        </form>
      )}

      <div className={styles.directSupportBox}>
        <h3 className={styles.directSupportTitle}>{text.direct.title}</h3>
        <p className={styles.directSupportDesc}>
          {text.direct.description}
        </p>
        <div className={styles.directSupportGrid}>
          <div className={styles.channelCard}>
            <Mail size={18} className={styles.channelIcon} aria-hidden="true" />
            <div>
              <strong className={styles.channelTitle}>{text.direct.chatTitle}</strong>
              <p className={styles.channelInfo}>
                {renderTemplate(text.direct.chatInfo, { email: <code>{PROJECT_SUPPORT_EMAIL}</code> })}
              </p>
            </div>
          </div>
          <div className={styles.channelCard}>
            <ExternalLink size={18} className={styles.channelIcon} aria-hidden="true" />
            <div>
              <strong className={styles.channelTitle}>{text.direct.secretaryTitle}</strong>
              <p className={styles.channelInfo}>
                {text.direct.secretaryInfo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
