'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Mail } from 'lucide-react';
import { getSyrupBySlug } from '@/lib/catalogue';
import { getServiceBySlug } from '@/lib/services';
import { getAcademyProgrammeBySlug } from '@/lib/academy';
import { SITE_CONFIG } from '@/lib/site-config';
import styles from './ContactPage.module.css';

export type EnquiryCategory =
  | ''
  | 'Product Enquiry'
  | 'Hospitality Services'
  | 'Academy & Training'
  | 'General Enquiry';

const ENQUIRY_CATEGORIES: Exclude<EnquiryCategory, ''>[] = [
  'Product Enquiry',
  'Hospitality Services',
  'Academy & Training',
  'General Enquiry',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: EnquiryCategory;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface PrefillContext {
  enquiryType: EnquiryCategory;
  subject: string;
  bannerText: string | null;
}

function formatSlugFallback(raw: string): string {
  return raw
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function resolvePrefillFromParams(params: URLSearchParams): PrefillContext {
  const productSlug = params.get('product')?.trim();
  if (productSlug) {
    const product = getSyrupBySlug(productSlug);
    const label = product
      ? `${product.name} (${product.confirmedPackSize})`
      : formatSlugFallback(productSlug);
    return {
      enquiryType: 'Product Enquiry',
      subject: `Product Enquiry: ${label}`,
      bannerText: `Prefilled for ${label} from the Omega Cocktails syrup catalogue.`,
    };
  }

  const serviceSlug = params.get('service')?.trim();
  if (serviceSlug) {
    const service = getServiceBySlug(serviceSlug);
    const label = service ? service.name : formatSlugFallback(serviceSlug);
    return {
      enquiryType: 'Hospitality Services',
      subject: `Service Enquiry: ${label}`,
      bannerText: `Prefilled for ${label} from Omega Hospitality Services.`,
    };
  }

  const programmeSlug = params.get('programme')?.trim();
  if (programmeSlug) {
    const programme = getAcademyProgrammeBySlug(programmeSlug);
    const label = programme ? programme.pillar.title : formatSlugFallback(programmeSlug);
    return {
      enquiryType: 'Academy & Training',
      subject: `Academy Enquiry: ${label}`,
      bannerText: `Prefilled for ${label} from Omega Bartending Academy.`,
    };
  }

  const pillar = params.get('pillar')?.trim().toLowerCase();
  if (pillar === 'academy') {
    return {
      enquiryType: 'Academy & Training',
      subject: 'Academy & Training Enquiry',
      bannerText: 'Prefilled for Omega Bartending Academy enquiries.',
    };
  }
  if (pillar === 'services') {
    return {
      enquiryType: 'Hospitality Services',
      subject: 'Hospitality Services Enquiry',
      bannerText: 'Prefilled for Omega Hospitality Services enquiries.',
    };
  }

  return {
    enquiryType: '',
    subject: '',
    bannerText: null,
  };
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@domain.com).';
  }

  if (!values.enquiryType) {
    errors.enquiryType = 'Please select an enquiry category.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject for your enquiry.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your enquiry message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please provide a brief message of at least 10 characters.';
  }

  return errors;
}

function formatComposedEmail(values: FormValues): { subject: string; body: string } {
  const subject = `[${values.enquiryType || 'General Enquiry'}] ${values.subject.trim()}`;
  const lines = [
    `Full Name: ${values.fullName.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Phone Number: ${values.phone.trim() || 'Not provided'}`,
    `Enquiry Type: ${values.enquiryType}`,
    `Subject: ${values.subject.trim()}`,
    '',
    'Message:',
    values.message.trim(),
  ];
  return { subject, body: lines.join('\n') };
}

interface ContactComposerClientProps {
  recipientEmail?: string;
}

export function ContactComposerClient({ recipientEmail }: ContactComposerClientProps) {
  const searchParams = useSearchParams();
  const configuredRecipient = (
    recipientEmail ??
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ??
    ''
  ).trim();

  const prefill = useMemo(() => resolvePrefillFromParams(searchParams), [searchParams]);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    enquiryType: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<{ subject: string; body: string } | null>(null);
  const [emailStatus, setEmailStatus] = useState<
    | { kind: 'unconfigured' }
    | { kind: 'ready'; mailtoHref: string }
    | null
  >(null);
  const [copied, setCopied] = useState(false);
  const appliedPrefillKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const queryKey = searchParams.toString();
    if (appliedPrefillKeyRef.current === queryKey) {
      return;
    }
    appliedPrefillKeyRef.current = queryKey;
    if (!prefill.enquiryType && !prefill.subject) {
      return;
    }
    setValues((prev) => ({
      ...prev,
      enquiryType: prefill.enquiryType || prev.enquiryType,
      subject: prefill.subject || prev.subject,
    }));
  }, [prefill, searchParams]);

  function updateField<K extends keyof FormValues>(key: K, nextValue: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: nextValue }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    setCopied(false);
  }

  function runValidation(): boolean {
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0] as keyof FormValues | undefined;
    if (firstInvalid) {
      const el = document.getElementById(`contact-${firstInvalid}`);
      el?.focus();
      return false;
    }
    return true;
  }

  function handlePrepareSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEmailStatus(null);
    if (!runValidation()) {
      setPrepared(null);
      return;
    }
    setPrepared(formatComposedEmail(values));
  }

  function handleSendViaEmail() {
    if (!runValidation()) {
      setPrepared(null);
      setEmailStatus(null);
      return;
    }
    const formatted = formatComposedEmail(values);
    setPrepared(formatted);

    if (!configuredRecipient) {
      setEmailStatus({ kind: 'unconfigured' });
      return;
    }

    const mailtoHref = `mailto:${encodeURIComponent(
      configuredRecipient
    )}?subject=${encodeURIComponent(formatted.subject)}&body=${encodeURIComponent(
      formatted.body
    )}`;
    setEmailStatus({ kind: 'ready', mailtoHref });
    window.location.href = mailtoHref;
  }

  async function handleCopyPrepared() {
    if (!prepared) return;
    const text = `Subject: ${prepared.subject}\n\n${prepared.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.layoutGrid}>
      <aside className={styles.infoPanel} aria-label="Contact information">
        <div>
          <h2 className={styles.infoTitle}>Contact Information</h2>
          <p className={styles.infoIntro}>
            {SITE_CONFIG.brandName} operates as an enquiry-led syrup producer, hospitality
            consultancy, and bartending academy.
          </p>
        </div>

        <div className={styles.infoBlockList}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Confirmed Location</span>
            <span className={styles.infoValue}>{SITE_CONFIG.headquarters}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Direct Email Recipient</span>
            <a
              href={`mailto:${configuredRecipient || SITE_CONFIG.contactEmail}`}
              className={styles.infoEmailLink}
            >
              {configuredRecipient || SITE_CONFIG.contactEmail}
            </a>
            <p className={styles.infoMuted}>
              Phone number, street address, and business hours are unconfirmed.
            </p>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>How Enquiries Work</span>
            <p className={styles.infoMuted}>
              Online form delivery is not active yet. Use the composer to validate and prepare your
              enquiry text cleanly, then send it via your own email client once the recipient is
              configured.
            </p>
          </div>
        </div>

        <div>
          <p className={styles.pathwayHeading}>Explore Omega Pillars</p>
          <div className={styles.pathwayLinks}>
            <Link href="/products" className={styles.pathwayLink}>
              <span>Cocktail Syrups (21)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/services" className={styles.pathwayLink}>
              <span>Hospitality Services (6)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/academy" className={styles.pathwayLink}>
              <span>Bartending Academy (3)</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </aside>

      <div className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2 className={styles.formTitle}>Enquiry Composer</h2>
          <p className={styles.formSub}>
            Prepare an enquiry for {SITE_CONFIG.brandName}. Required fields are marked with *.
          </p>
        </div>

        {prefill.bannerText && (
          <div className={styles.prefillNotice} role="note">
            {prefill.bannerText}
          </div>
        )}

        <form onSubmit={handlePrepareSubmit} noValidate className={styles.form}>
          <div className={styles.rowTwo}>
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-fullName" className={styles.label}>
                Full Name<span className={styles.requiredMark}>*</span>
              </label>
              <input
                id="contact-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={values.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
              />
              {errors.fullName && (
                <p id="error-fullName" role="alert" className={styles.errorText}>
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="contact-email" className={styles.label}>
                Email Address<span className={styles.requiredMark}>*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
              />
              {errors.email && (
                <p id="error-email" role="alert" className={styles.errorText}>
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className={styles.rowTwo}>
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-phone" className={styles.label}>
                Phone Number<span className={styles.optionalMark}>(Optional)</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="Optional contact number"
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="contact-enquiryType" className={styles.label}>
                Enquiry Type<span className={styles.requiredMark}>*</span>
              </label>
              <select
                id="contact-enquiryType"
                name="enquiryType"
                required
                value={values.enquiryType}
                onChange={(e) => updateField('enquiryType', e.target.value as EnquiryCategory)}
                aria-invalid={Boolean(errors.enquiryType)}
                aria-describedby={errors.enquiryType ? 'error-enquiryType' : undefined}
                className={`${styles.select} ${errors.enquiryType ? styles.inputError : ''}`}
              >
                <option value="">Select enquiry type</option>
                {ENQUIRY_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.enquiryType && (
                <p id="error-enquiryType" role="alert" className={styles.errorText}>
                  {errors.enquiryType}
                </p>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="contact-subject" className={styles.label}>
              Subject<span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={values.subject}
              onChange={(e) => updateField('subject', e.target.value)}
              placeholder="Syrup flavour, hospitality service, or academy programme"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'error-subject' : undefined}
              className={`${styles.input} ${errors.subject ? styles.inputError : ''}`}
            />
            {errors.subject && (
              <p id="error-subject" role="alert" className={styles.errorText}>
                {errors.subject}
              </p>
            )}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="contact-message" className={styles.label}>
              Message<span className={styles.requiredMark}>*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              value={values.message}
              onChange={(e) => updateField('message', e.target.value)}
              placeholder="Share details such as flavours of interest, venue/event needs, or training goals..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'error-message' : undefined}
              className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
            />
            {errors.message && (
              <p id="error-message" role="alert" className={styles.errorText}>
                {errors.message}
              </p>
            )}
          </div>

          <div className={styles.actionsRow}>
            <button type="submit" className={styles.btnPrimary}>
              <span>Prepare Enquiry</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleSendViaEmail}
              className={styles.btnSecondary}
            >
              <Mail size={16} aria-hidden="true" />
              <span>Send via Email</span>
            </button>
          </div>

          <p className={styles.fallbackHelp}>
            Note: Online form submission is not connected yet. Clicking &ldquo;Send via
            Email&rdquo; opens your own email app cleanly when a recipient is configured, and you
            will need to send the email yourself.
          </p>
        </form>

        {emailStatus?.kind === 'unconfigured' && (
          <div className={styles.warningBox} role="alert">
            <strong>Email recipient not configured yet:</strong> No official contact email address
            is currently configured (<code>NEXT_PUBLIC_CONTACT_EMAIL</code>). Your enquiry details
            have been validated and prepared below so you can copy them safely.
          </div>
        )}

        {emailStatus?.kind === 'ready' && (
          <div className={styles.mailtoStatusBox} role="status">
            <strong>Email draft ready:</strong> Your default email application has been triggered.
            Please review and send the message yourself from your mail app — this page does not
            store or transmit enquiries.
            <div>
              <a href={emailStatus.mailtoHref} className={styles.mailtoDirectLink}>
                Open mail app again →
              </a>
            </div>
          </div>
        )}

        {prepared && (
          <div className={styles.preparedBox} role="status" aria-live="polite">
            <div className={styles.preparedHeader}>
              <h3 className={styles.preparedHeading}>Prepared Enquiry Summary</h3>
              <button type="button" onClick={handleCopyPrepared} className={styles.copyBtn}>
                {copied ? 'Copied' : 'Copy Details'}
              </button>
            </div>
            <p className={styles.preparedNotice}>
              Prepared locally in your browser. This enquiry has not been sent or stored on a
              server.
            </p>
            <pre className={styles.preparedPreview}>
              {`Subject: ${prepared.subject}\n\n${prepared.body}`}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
