import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import Accordion from '@/components/home/Accordion';
import FrameSlider from '@/components/home/FrameSlider';
import HeroScene from '@/components/home/HeroScene';
import Reveal from '@/components/ui/Reveal';
import ServicesTabs from '@/components/home/ServicesTabs';
import Toolkit, { type ToolView } from '@/components/home/Toolkit';
import ContactSection from '@/components/sections/ContactSection';
import { BENEFITS, FAMILY, FAQ, KYC_SLIDES, SERVICES, VALUES, type Block } from '@/content/home';
import { TOOLS, WORLD_CHECK, type Tool } from '@/content/toolkit';
import { localePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { translateHtml, translator } from '@/lib/translate';
import styles from './home.module.scss';

export async function generateMetadata({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/');
}

function Answer({ blocks, tr }: { blocks: Block[]; tr: (s: string) => string }) {
  return blocks.map((b, i) => {
    if ('gap' in b) return <div key={i} style={{ height: '25.92px' }} aria-hidden="true" />;
    if ('ul' in b)
      return (
        <ul key={i}>
          {b.ul.map((li) => (
            <li key={li}>{tr(li)}</li>
          ))}
        </ul>
      );
    if ('ol' in b)
      return (
        <ol key={i}>
          {b.ol.map((li) => (
            <li key={li}>{tr(li)}</li>
          ))}
        </ol>
      );
    if ('b' in b)
      return (
        <p key={i}>
          <b>{tr(b.b)}</b>
        </p>
      );
    return <p key={i}>{Array.isArray(b.p) ? b.p.map(tr).join(' ') : tr(b.p)}</p>;
  });
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang: l } = await params;
  const lang = l as Locale;
  const tr = translator(lang);

  const toolView = (tool: Tool): ToolView => ({
    ...tool,
    popup: {
      logo: tool.popup.logo,
      logoWidth: tool.popup.logoWidth,
      blocks: tool.popup.blocks.map((b) => ('html' in b ? { html: translateHtml(lang, b.html) } : { ...b, h: tr(b.h) })),
    },
  });

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        {/* the text column had Elementor's "fadeInRight" entrance animation */}
        <Reveal animation="fadeInRight">
          <h1 className={styles.heroTitle}>
            {tr('Focus on growth,')}
            <br />
            {tr('we perfect the rest')}
          </h1>
          <p className={styles.heroText}>
            {tr('Empowering your business journey: from KYC compliance')}
            <br />
            {tr("to growth strategies, we've got you covered")}
          </p>
          <Link href={localePath(lang, '/getaquote/')} className={styles.whiteButton}>
            {tr('Get a quote')}
          </Link>
        </Reveal>
        <HeroScene />
      </section>

      {/* Don't waste time */}
      <section className={styles.intro}>
        <div className={styles.introBox}>
          <h2 className={styles.introTitle}>
            {tr("Don't waste time")}
            <br />
            {tr('looking for specialists.')}
            <br />
            {tr('We will do it for you!')}
          </h2>
          <span className={styles.introLine} aria-hidden="true" />
          <div className={styles.introText}>
            <p>{tr("Green Leaf is a connecting chain between the client's business and specialists who will find the best solution for you!")}</p>
            <p>
              {tr(
                'If your company wants to develop and improve its business in certain areas, we will find the best specialists who are ready to provide you with the necessary service.',
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={styles.services}>
        <p className={styles.eyebrow}>{tr('SERVICES')}</p>
        <h2 className={styles.sectionTitle}>{tr('Explore Green Leaf business solutions')}</h2>
        <ServicesTabs
          items={SERVICES.map((s) => ({
            title: tr(s.title),
            text: tr(s.text),
          }))}
        />
      </section>

      {/* CRM Management */}
      <section className={styles.crm}>
        <div className={styles.crmText}>
          <h2 className={styles.crmTitle}>{tr('CRM Management')}</h2>
          <p>
            {tr(
              'The CRM system enables companies to manage all interactions with existing and potential customers. This helps to optimize work processes and increases the efficiency and productivity of the business.',
            )}
          </p>
          <p>
            {tr(
              'We take over the work with your CRM system and help you organize all information about customers, manage transactions, collect and analyze data to increase the productivity of your business.',
            )}
          </p>
          <Link href={localePath(lang, '/getaquote/')} className={styles.arrowLink}>
            {tr('Contact us')}
            <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
              <path d="M0 8h20.5M13.5 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Sustainability / Complexity / Awareness */}
      <section className={styles.values}>
        {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF line with dots */}
        <img className={styles.dots} src="/images/gl/dots-3.gif" alt="" width={1300} height={100} loading="lazy" />
        <ul className={`${styles.columns} ${styles.three}`}>
          {VALUES.map((v) => (
            <li key={v.title}>
              <h5>{tr(v.title)}</h5>
              <p className={styles.roboto}>{tr(v.text)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* KYC and KYT Tools */}
      <section className={styles.kyc}>
        <h2 className={styles.sectionTitle}>{tr('KYC and KYT Tools')}</h2>
        <FrameSlider slides={KYC_SLIDES} alt={tr('KYC and KYT Tools')} />
      </section>

      {/* Fast Onboarding / CRM / Manager / Crypto */}
      <section className={styles.benefits}>
        {/* eslint-disable-next-line @next/next/no-img-element -- animated GIF line with dots */}
        <img className={styles.dots} src="/images/gl/dots-4.gif" alt="" width={1300} height={100} loading="lazy" />
        <ul className={`${styles.columns} ${styles.four}`}>
          {BENEFITS.map((v) => (
            <li key={v.title} style={{ '--w': `${v.width}px` } as CSSProperties}>
              <h5>{tr(v.title)}</h5>
              <p>{tr(v.text)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faq}>
        <h3 className={styles.blockTitle}>{tr('FAQ')}</h3>
        <Accordion
          items={FAQ.map((f) => ({
            q: tr(f.q),
            a: <Answer blocks={f.a} tr={tr} />,
          }))}
        />
      </section>

      {/* Toolkit */}
      <section id="toolkit" className={styles.toolkit}>
        <h3 className={styles.blockTitle}>{tr('Toolkit we use')}</h3>
        <Toolkit
          worldCheck={toolView(WORLD_CHECK)}
          tools={TOOLS.map(toolView)}
          labels={{
            latest: tr('Latest News'),
            teaser: tr(
              'World-Check is a database of Politically Exposed Persons (PEPs) and heightened risk individuals and organisations used around the world to help to identify and manage financial, regulatory and reputational risk.',
            ),
            readMore: tr('Read more'),
          }}
        />
      </section>

      {/* Build a Business family */}
      <section className={styles.family}>
        <Image className={styles.familyImage} src="/images/gl/family.png" alt="" width={1149} height={1149} sizes="338px" />
        <div className={styles.familyText}>
          <h2>{tr('Build a Business family')}</h2>
          {FAMILY.map((p) => (
            <p key={p}>{tr(p)}</p>
          ))}
          <p className={styles.familyNote}>
            {tr("Give us a try, see how we work, see who we can connect you with, and we are sure you'd be grateful for the choice you made.")}
          </p>
        </div>
      </section>

      <ContactSection lang={lang} />
    </>
  );
}
