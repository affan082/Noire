import { useEffect, useRef } from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { brandConfig } from '../../../config/brand-config';
import { Button } from '../../../components/common/Button';
import './hero-section.css';

export const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);

  // Scroll animation: saves scroll progress (0 to 1) for the CSS to use
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = heroRef.current;
      if (!el) return;
      const progress = Math.min(Math.max(window.scrollY / el.offsetHeight, 0), 1);
      el.style.setProperty('--hero-scroll', String(progress));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={heroRef} className="noire-hero" aria-label="NOIRE Hero Campaign">
      {/* Giant wordmark behind the model */}
      <div className="noire-hero__wordmark-wrap" aria-hidden="true">
        <span className="noire-hero__wordmark">{brandConfig.name}</span>
      </div>

      {/* Background photo (behind the text) */}
      {/* <img
        src="/assets/banners/hero-model.jpg"
        alt=""
        aria-hidden="true"
        className="noire-hero__model noire-hero__model--bg"
        loading="eager"
      /> */}

      {/* Cut-out model (in front of the text) */}
      <img
        src="/assets/banners/hero-model-cutout.webp"
        alt="NOIRE monochrome outerwear model walking in studio profile"
        className="noire-hero__model noire-hero__model--front"
        loading="eager"
      />

      {/* Editorial corner copy & CTAs */}
      <Container fluid="xl" className="noire-hero__overlay">
        <div className="noire-hero__tagline">
          <span className="noire-hero__tagline-text">
            FASHION
            <br />
            THAT MOVES
            <br />
            WITH YOU.
          </span>
          <span className="noire-hero__rule" aria-hidden="true" />
        </div>

        <div className="noire-hero__bottom">
          <div className="noire-hero__ctas">
            <Link to="/shop">
              <Button tone="primary" className="noire-hero__btn">
                Shop Now
              </Button>
            </Link>
            <Link to="/new-arrivals" className="noire-hero__link">
              Explore New In
            </Link>
          </div>

          <div className="noire-hero__collection">
            <span>NEW</span>
            <span>COLLECTION</span>
            <span>2026</span>
            <span className="noire-hero__rule noire-hero__rule--right" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
};
