import ContactSection from '@/components/sections/ContactSection';
import { ADVANTAGE, APPROACH, BENEFITS, FOUR_STEPS, HERO_TEXT, SEVEN_STEPS, SOFTWARE, VERSUS } from '@/content/sourcing';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { translator } from '@/lib/translate';
import styles from './sourcing.module.scss';

export async function generateMetadata({ params }: PageProps<'/[lang]/strategic-sourcing'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/strategic-sourcing/');
}

/** Text nodes that were separated by <br><br> on the old page. */
function Lines({ items, tr }: { items: string[]; tr: (s: string) => string }) {
  return items.map((line, i) => (
    <span key={line}>
      {i > 0 && (
        <>
          <br />
          <br />
        </>
      )}
      {tr(line)}
    </span>
  ));
}

// Strategic Sourcing page of the old site (Elementor page), measured at 1440 / 1024 / 390.
export default async function StrategicSourcingPage({ params }: PageProps<'/[lang]/strategic-sourcing'>) {
  const { lang: l } = await params;
  const lang = l as Locale;
  const tr = translator(lang);

  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          {tr('The four steps of')}
          <br />
          {tr('strategic sourcing')}
        </h1>
        <p className={styles.heroText}>
          <Lines items={HERO_TEXT} tr={tr} />
        </p>
      </section>

      <section className={styles.four}>
        <div className={styles.fourLeft}>
          <p className={styles.eyebrow}>{tr('Strategic sourcing')}</p>
          <h2 className={styles.fourTitle}>{tr('The process can be broken down into four steps:')}</h2>
          <ul className={styles.dots}>
            {FOUR_STEPS.map((step) => (
              <li key={step}>
                {/* eslint-disable-next-line @next/next/no-img-element -- small decorative SVG */}
                <img src="/images/gl/ss/dot.svg" alt="" width={54} height={54} />
                <span>{tr(step)}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.fourText}>
          <Lines items={APPROACH} tr={tr} />
        </p>
      </section>

      <section className={styles.seven}>
        <h2 className={styles.sevenTitle}>{tr('Strategic sourcing process steps')}</h2>
        <p className={styles.sevenSub}>
          {tr('Most commonly broken into seven steps popularised')}
          <br />
          {tr('by consulting firm A.T. Kearney.')}
        </p>
        <div className={styles.sevenCols}>
          <ol className={styles.steps}>
            {SEVEN_STEPS.map((step, i) => (
              <li key={step}>
                {/* eslint-disable-next-line @next/next/no-img-element -- the green numbers were SVGs on the old page */}
                <img src={`/images/gl/ss/n${i + 1}.svg`} alt={String(i + 1).padStart(2, '0')} width={49} height={36} />
                <span>{tr(step)}</span>
              </li>
            ))}
          </ol>
          <div className={styles.benefits}>
            <p className={styles.advantage}>{tr(ADVANTAGE)}</p>
            <p>
              <Lines items={BENEFITS} tr={tr} />
            </p>
          </div>
        </div>
      </section>

      <section className={styles.versus}>
        <div className={styles.band}>
          <h2>{tr(VERSUS[0].title)}</h2>
          {/* eslint-disable-next-line @next/next/no-img-element -- the "VS" lettering of the old page */}
          <img src="/images/gl/ss/vs.svg" alt="vs" width={79} height={47} className={styles.vs} />
          <h2>{tr(VERSUS[1].title)}</h2>
        </div>
        <div className={styles.versusTexts}>
          {VERSUS.map((v) => (
            <div key={v.title}>
              <h2 className={styles.mobileTitle}>{tr(v.title)}</h2>
              <p>{tr(v.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.software}>
        <div className={styles.softwareBox}>
          <h2>{tr('Software products')}</h2>
          <p>
            <Lines items={SOFTWARE} tr={tr} />
          </p>
        </div>
      </section>

      <ContactSection lang={lang} />
    </>
  );
}
