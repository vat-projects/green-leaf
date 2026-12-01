'use client';

import { createElement, useEffect, useState } from 'react';

import styles from './HeroScene.module.scss';

// 3D scene in the hero (Spline viewer in an Elementor HTML widget on the old site). Desktop only, as
// before: the column was hidden on tablets and phones, so the viewer (and its ~4 MB scene) is not
// loaded there at all. The scene file is self-hosted (public/spline), copied from prod.spline.design.
export default function HeroScene() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1025px)');
    let cancelled = false;
    const load = () => {
      if (!desktop.matches) return;
      import('@splinetool/viewer').then(() => {
        if (!cancelled) setReady(true);
      });
    };
    load();
    desktop.addEventListener('change', load);
    return () => {
      cancelled = true;
      desktop.removeEventListener('change', load);
    };
  }, []);

  return (
    <div className={styles.scene} aria-hidden="true">
      {ready && createElement('spline-viewer', { url: '/spline/hero.splinecode' })}
    </div>
  );
}
