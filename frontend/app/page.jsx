import Image from 'next/image';
import Tasting from '../components/tasting';
import Reveal from '../components/reveal';

function Wordmark({ full = false }) {
  return (
    <a className="brand" href="#inicio" aria-label="Forno Âmbar, início">
      {full ? (
        <Image className="brand-logo" src="/forno-ambar/logo.webp" width={323} height={360} alt="" />
      ) : (
        <>
          <Image className="brand-symbol" src="/forno-ambar/simbolo.png" width={128} height={128} alt="" />
          <strong>Forno Âmbar</strong>
        </>
      )}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" id="inicio">
        <div className="header-inner shell">
          <Wordmark />
          <nav aria-label="Navegação principal">
            <a href="#cookies">Cookies</a>
            <a href="#sobre">Sobre</a>
          </nav>
          <a className="button header-order" href="#sabores">Ver sabores <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      <main id="conteudo">
        <Tasting />
        <section className="about" id="sobre" aria-labelledby="about-title">
          <div className="about-grid shell">
            <Reveal className="about-copy">
              <p className="eyebrow">Sobre o Forno Âmbar</p>
              <h2 id="about-title">Cookies artesanais,<br /><em>fornada após fornada.</em></h2>
              <p>Forno Âmbar é uma doceria fictícia criada para apresentar uma vitrine de cookies artesanais. A proposta é uma fornada de massa dourada, pedaços de chocolate e recheios cremosos.</p>
              <a className="text-link" href="#sabores">Conhecer os sabores <span aria-hidden="true">↑</span></a>
            </Reveal>
            <Reveal className="about-media">
              <Image
                src="/forno-ambar/sobre.webp"
                width={960}
                height={1200}
                sizes="(max-width: 740px) 92vw, 42vw"
                alt="Cookies de chocolate sobre papel manteiga ao lado de uma caixa vinho"
              />
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <Reveal className="footer-inner shell">
          <Wordmark full />
          <p>Projeto conceitual de portfólio</p>
          <a href="#sabores">Ver sabores <span aria-hidden="true">↑</span></a>
        </Reveal>
      </footer>
    </>
  );
}
