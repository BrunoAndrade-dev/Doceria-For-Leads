'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { products } from '../lib/products';

const fragments = [
  { x: 6, y: 16, mobileX: 9, mobileY: 15, size: 43, sprite: 0, angle: -28, dx: -15, dy: -20, delay: 35 },
  { x: 23, y: 10, mobileX: 32, mobileY: 8, size: 22, sprite: 4, angle: 42, dx: 11, dy: -19, delay: 70 },
  { x: 37, y: 18, mobileX: 66, mobileY: 11, size: 30, sprite: 2, angle: 20, dx: 16, dy: -18, delay: 130 },
  { x: 76, y: 12, mobileX: 86, mobileY: 16, size: 41, sprite: 1, angle: 55, dx: 19, dy: -13, delay: 60 },
  { x: 94, y: 22, mobileX: 92, mobileY: 33, size: 28, sprite: 4, angle: -20, dx: 12, dy: -6, delay: 120 },
  { x: 95, y: 68, mobileX: 92, mobileY: 82, size: 47, sprite: 3, angle: 28, dx: 16, dy: 13, delay: 35 },
  { x: 79, y: 82, mobileX: 92, mobileY: 51, size: 33, sprite: 2, angle: 60, dx: 11, dy: 20, delay: 140 },
  { x: 58, y: 87, mobileX: 75, mobileY: 94, size: 26, sprite: 5, angle: -34, dx: -10, dy: 12, delay: 90 },
  { x: 33, y: 83, mobileX: 38, mobileY: 47, size: 45, sprite: 0, angle: 45, dx: -19, dy: 16, delay: 115 },
  { x: 14, y: 80, mobileX: 9, mobileY: 83, size: 29, sprite: 5, angle: 24, dx: -21, dy: 9, delay: 50 },
  { x: 4, y: 68, mobileX: 6, mobileY: 46, size: 33, sprite: 2, angle: -65, dx: -11, dy: -7, delay: 100 },
  { x: 15, y: 25, mobileX: 7, mobileY: 32, size: 24, sprite: 3, angle: 20, dx: -13, dy: -17, delay: 150 },
];

function CookieFragments({ product }) {
  return (
    <div
      className="cookie-fragments"
      style={{ '--fragments': `url(${product.fragments})` }}
      aria-hidden="true"
    >
      {fragments.map(({ x, y, mobileX, mobileY, size, sprite, angle, dx, dy, delay }) => (
        <span
          key={x}
          className="cookie-fragment"
          style={{
            '--x': `${x}%`,
            '--y': `${y}%`,
            '--mobile-x': `${mobileX}%`,
            '--mobile-y': `${mobileY}%`,
            '--size': `${size}px`,
            '--sprite': `${sprite * 20}%`,
            '--angle': `${angle}deg`,
            '--dx': `${dx}px`,
            '--dy': `${dy}px`,
            '--entry-delay': `${delay}ms`,
          }}
        />
      ))}
    </div>
  );
}

function CookieComposition({ product, active, priority, onLoad, onError }) {
  const mobileSources = [420, 720]
    .map((width) => `/vitrine/${product.slug}-${width}.webp ${width}w`)
    .join(', ');

  return (
    <div className="cookie-composition" data-current={active} aria-hidden={!active}>
      <div className="product-visual">
        <picture>
          <source media="(max-width: 740px)" sizes="(max-width: 455px) 70vw, 320px" srcSet={mobileSources} />
          <Image
            alt={`Cookie de ${product.name} ${product.filling} com o recheio à mostra`.replace(/\s+/g, ' ')}
            src={product.presentation}
            fill
            loading="eager"
            fetchPriority={priority ? 'high' : undefined}
            onLoad={onLoad}
            onError={onError}
          />
        </picture>
      </div>
    </div>
  );
}

export default function Tasting() {
  const stageRef = useRef(null);
  const [{ active, pending }, setFlavor] = useState({ active: 0, pending: null });
  const product = products[active];

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const stage = stageRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      stage.dataset.inView = String(entry.isIntersecting);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  function selectFlavor(index) {
    setFlavor(({ active }) => ({ active, pending: index === active ? null : index }));
  }

  function nextFlavor() {
    setFlavor(({ active, pending }) => {
      const next = ((pending ?? active) + 1) % products.length;
      return { active, pending: next === active ? null : next };
    });
  }

  function finishLoading(index, loaded) {
    setFlavor((current) => {
      if (current.pending !== index) return current;
      return { active: loaded ? index : current.active, pending: null };
    });
  }

  return (
    <section id="cookies" className="tasting" aria-labelledby="tasting-title">
      <div className="stage" data-flavor={product.slug} ref={stageRef}>
        <div className="stage-wash" aria-hidden="true" />
        <div className="stage-word" key={`backdrop-${product.slug}`} aria-hidden="true">{product.backdrop}</div>
        <CookieFragments key={`fragments-${product.slug}`} product={product} />
        <div className="stage-grid shell">
          <div className="tasting-copy">
            <h1 className="eyebrow" id="tasting-title">Cookies artesanais</h1>
            <div className="flavor-reveal" aria-live="polite" aria-atomic="true">
              <div className="flavor-copy" key={product.slug}>
                <h2>{product.name}{product.filling && <em>{product.filling}</em>}</h2>
                <p>{product.description}</p>
              </div>
            </div>
            <a className="button light-button" href="#sabores">Ver sabores <span aria-hidden="true">→</span></a>
          </div>
          <div className="product-center">
            {products.map((item, itemIndex) => {
              if (itemIndex !== active && itemIndex !== pending) return null;
              return (
                <CookieComposition
                  key={item.slug}
                  product={item}
                  active={itemIndex === active}
                  priority={itemIndex === 0}
                  onLoad={itemIndex === pending ? () => finishLoading(itemIndex, true) : undefined}
                  onError={itemIndex === pending ? () => finishLoading(itemIndex, false) : undefined}
                />
              );
            })}
            <button type="button" className="flavor-next" aria-label="Próximo sabor" onClick={nextFlavor}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="picker" id="sabores" tabIndex={-1}>
            <p className="eyebrow" id="picker-title">Escolha seu sabor</p>
            <div className="flavor-options" role="group" aria-labelledby="picker-title">
              {products.map((item, itemIndex) => (
                <button
                  type="button"
                  className="flavor-choice"
                  key={item.slug}
                  onClick={() => selectFlavor(itemIndex)}
                  aria-pressed={itemIndex === active}
                >
                  <span className="flavor-thumb"><Image src={item.thumbnail} alt="" width={65} height={52} /></span>
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="stage-bottom shell">
          <div className="stage-progress" aria-hidden="true">{products.map((item, itemIndex) => <span key={item.slug} data-current={active === itemIndex} />)}</div>
          <a href="#sobre">Conheça o Forno Âmbar <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
