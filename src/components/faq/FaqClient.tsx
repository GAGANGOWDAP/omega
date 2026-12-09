'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  FAQ_CATEGORIES,
  VERIFIED_FAQS,
  type FaqCategory,
} from '@/data/faqs';
import styles from './FaqPage.module.css';

type ActiveFilter = 'All' | FaqCategory;

const FAQ_INLINE_LINKS: readonly { phrase: string; href: string }[] = [
  { phrase: 'Brewery & Taproom Setup', href: '/services/brewery-taproom-setup' },
  { phrase: 'Omega Bartending Academy', href: '/academy' },
  { phrase: 'Practical Assessments', href: '/academy/assessments' },
  { phrase: 'Bartending Services', href: '/services/bartending-services' },
  { phrase: 'Bar Setup & Design', href: '/services/bar-setup-design' },
  { phrase: 'Event Organisation', href: '/services/event-organisation' },
  { phrase: 'Structured Courses', href: '/academy/courses' },
  { phrase: 'Weekend Workshops', href: '/academy/workshops' },
  { phrase: 'Bar Consultancy', href: '/services/bar-consultancy' },
  { phrase: 'Enquiry Composer', href: '/contact' },
  { phrase: 'Staff Training', href: '/services/staff-training' },
  { phrase: '21-flavour syrup', href: '/products' },
  { phrase: '750 ml', href: '/products' },
  { phrase: 'hospitality services', href: '/services' },
  { phrase: 'Contact page', href: '/contact' },
];

function renderAnswerWithLinks(answer: string): ReactNode {
  const escaped = FAQ_INLINE_LINKS.map((item) =>
    item.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = answer.split(pattern);

  return parts.map((part, index) => {
    const match = FAQ_INLINE_LINKS.find((item) => item.phrase === part);
    if (!match) return part;
    return (
      <Link key={`${match.href}-${index}`} href={match.href} className={styles.inlineLink}>
        {part}
      </Link>
    );
  });
}

export function FaqClient() {
  const [activeCategory, setActiveCategory] = useState<ActiveFilter>('All');
  const [openId, setOpenId] = useState<string | null>(VERIFIED_FAQS[0]?.id ?? null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const availableCategories = useMemo(
    () =>
      FAQ_CATEGORIES.filter((category) =>
        VERIFIED_FAQS.some((item) => item.category === category)
      ),
    []
  );

  const visibleFaqs = useMemo(() => {
    if (activeCategory === 'All') {
      return VERIFIED_FAQS;
    }
    return VERIFIED_FAQS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  function handleSelectCategory(nextCategory: ActiveFilter) {
    setActiveCategory(nextCategory);
    const nextList =
      nextCategory === 'All'
        ? VERIFIED_FAQS
        : VERIFIED_FAQS.filter((item) => item.category === nextCategory);
    setOpenId((current) =>
      current && nextList.some((item) => item.id === current)
        ? current
        : (nextList[0]?.id ?? null)
    );
  }

  function handleTriggerKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const count = visibleFaqs.length;
    if (count === 0) return;

    let targetIndex: number | null = null;
    if (event.key === 'ArrowDown') {
      targetIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp') {
      targetIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = count - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      triggerRefs.current[targetIndex]?.focus();
    }
  }

  return (
    <div className={styles.faqShell}>
      <div className={styles.filterBar}>
        <div
          className={styles.categoryTabs}
          role="group"
          aria-label="Filter FAQ by category"
        >
          <button
            type="button"
            aria-pressed={activeCategory === 'All'}
            onClick={() => handleSelectCategory('All')}
            className={`${styles.categoryBtn} ${
              activeCategory === 'All' ? styles.categoryBtnActive : ''
            }`}
          >
            All ({VERIFIED_FAQS.length})
          </button>

          {availableCategories.map((category) => {
            const count = VERIFIED_FAQS.filter(
              (item) => item.category === category
            ).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectCategory(category)}
                className={`${styles.categoryBtn} ${
                  isActive ? styles.categoryBtnActive : ''
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <p className={styles.countText} aria-live="polite">
          Showing {visibleFaqs.length} {visibleFaqs.length === 1 ? 'question' : 'questions'}
        </p>
      </div>

      <div className={styles.accordionList}>
        {visibleFaqs.map((item, idx) => {
          const isOpen = openId === item.id;
          const triggerId = `faq-trigger-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div
              key={item.id}
              className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
            >
              <h3>
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  onKeyDown={(e) => handleTriggerKeyDown(e, idx)}
                  className={styles.faqTrigger}
                >
                  <span className={styles.triggerMeta}>
                    <span className={styles.categoryTag}>{item.category}</span>
                    <span className={styles.questionText}>{item.question}</span>
                  </span>

                  <span className={styles.toggleSymbol} aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                hidden={!isOpen}
                className={styles.faqPanel}
              >
                <p className={styles.answerText}>{renderAnswerWithLinks(item.answer)}</p>
                {item.link && (
                  <Link href={item.link.href} className={styles.answerLink}>
                    <span>{item.link.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
