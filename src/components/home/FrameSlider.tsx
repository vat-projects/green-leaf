'use client';

import { useEffect, useRef } from 'react';
import Swiper from 'swiper';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import styles from './FrameSlider.module.scss';

// Webon "frame slider": an endless, centred, auto-playing Swiper; the active screenshot sits inside
// the phone frame picture laid over the middle. Same Swiper options as the theme script.
export default function FrameSlider({ slides, alt }: { slides: string[]; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const swiper = new Swiper(ref.current, {
      modules: [Autoplay],
      slidesPerView: 'auto',
      centeredSlides: true,
      spaceBetween: 0,
      loop: true,
      speed: 800,
      grabCursor: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
    });
    // the theme faded the slides in 1.5 s after init
    const timer = setTimeout(() => ref.current?.classList.add(styles.ready), 1500);
    return () => {
      clearTimeout(timer);
      swiper.destroy(true, false);
    };
  }, []);

  return (
    <div className={styles.holder}>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative overlay, natural size */}
      <img className={styles.frame} src="/images/gl/kyc/frame-slider.png" alt="" width={833} height={622} />
      <div ref={ref} className={`swiper ${styles.swiper}`}>
        <div className="swiper-wrapper">
          {/* three copies, as the old Swiper had: enough slides on both sides of the frame for the loop */}
          {[0, 1, 2].flatMap((copy) => slides.map((name) => ({ name, key: `${copy}-${name}` }))).map(({ name, key }) => (
            <div key={key} className={`swiper-slide ${styles.item}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Swiper clones slides; plain img keeps it simple */}
              <img src={`/images/gl/kyc/${name}.png`} alt={alt} width={761} height={551} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
