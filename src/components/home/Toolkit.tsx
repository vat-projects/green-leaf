'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import type { Tool, ToolBlock } from '@/content/toolkit';
import styles from './Toolkit.module.scss';

// Toolkit section: World-Check teaser + ten tool cards. A click on a picture (or "Read more") opens the
// tool popup (Elementor popup on the old site): green header with the vendor logo, texts below.
// Texts arrive already translated (server side, translateHtml).
export type ToolView = Tool & { popup: { logo: string; logoWidth?: number; blocks: ToolBlock[] } };

function Popup({ tool, onClose }: { tool: ToolView | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (tool && d && !d.open) d.showModal();
  }, [tool]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={tool?.name}
      onClose={onClose}
      // a click on the dark backdrop (outside the white box) closes the popup
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {tool && (
        <div className={styles.box}>
          <button type="button" className={styles.close} aria-label="Close" onClick={() => ref.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M1 1l18 18M19 1L1 19" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <div className={styles.head}>
            {/* eslint-disable-next-line @next/next/no-img-element -- vendor logos of mixed formats (svg/png) at natural ratio */}
            <img src={tool.popup.logo} alt={tool.name} style={tool.popup.logoWidth ? { width: tool.popup.logoWidth } : undefined} />
          </div>
          <div className={styles.body}>
            {tool.popup.blocks.map((b, i) =>
              'html' in b ? (
                <div key={i} className={styles.editor} dangerouslySetInnerHTML={{ __html: b.html }} />
              ) : b.link ? (
                <h2 key={i} className={styles.product}>
                  <a href={b.link} target="_blank" rel="noopener noreferrer">
                    {b.h}
                  </a>
                </h2>
              ) : (
                <h2 key={i} className={styles.heading}>
                  {b.h}
                </h2>
              ),
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Toolkit({
  worldCheck,
  tools,
  labels,
}: {
  worldCheck: ToolView;
  tools: ToolView[];
  labels: { latest: string; teaser: string; readMore: string };
}) {
  const [open, setOpen] = useState<ToolView | null>(null);

  return (
    <>
      <div className={styles.featured}>
        <button type="button" className={styles.featuredImage} onClick={() => setOpen(worldCheck)} aria-label={worldCheck.name}>
          <Image src={worldCheck.image} alt="" width={780} height={439} sizes="(max-width: 767px) 100vw, 513px" />
        </button>
        <div className={styles.featuredText}>
          <p className={styles.latest}>{labels.latest}</p>
          <h3 className={styles.featuredTitle}>
            <button type="button" onClick={() => setOpen(worldCheck)}>
              {worldCheck.name}
            </button>
          </h3>
          <p className={styles.teaser}>{labels.teaser}</p>
          <button type="button" className={styles.readMore} onClick={() => setOpen(worldCheck)}>
            {labels.readMore}
          </button>
        </div>
      </div>

      <ul className={styles.grid}>
        {tools.map((tool) => (
          <li key={tool.name}>
            <button type="button" className={styles.card} onClick={() => setOpen(tool)} aria-label={tool.name}>
              <Image src={tool.image} alt="" width={780} height={439} sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 305px" />
            </button>
            <h5 className={styles.name}>
              {tool.url ? (
                <a href={tool.url} target="_blank" rel="noopener noreferrer">
                  {tool.name}
                </a>
              ) : (
                tool.name
              )}
            </h5>
          </li>
        ))}
      </ul>

      <Popup tool={open} onClose={() => setOpen(null)} />
    </>
  );
}
