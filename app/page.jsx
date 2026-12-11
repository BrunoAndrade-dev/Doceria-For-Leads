import Image from 'next/image';
import Tasting from '../components/tasting';
import Reveal from '../components/reveal';
import { mapsUrl, menuUrl } from '../lib/products';

function Wordmark() {
  return (
    <a className="brand" href="#inicio" aria-label="La Mia Dolce Vita, início">
      <Image src="/images/logo.webp" width={42} height={42} alt="" />
      <span><strong>La Mia</strong><small>DOLCE VITA</small></span>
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
            <a href="#localizacao">Localização</a>
          </nav>
          <a className="button header-order" href={menuUrl}>Cardápio <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <main id="conteudo">
        <Tasting />
        <section className="about" id="sobre" aria-labelledby="about-title">
          <div className="about-grid shell">
            <Reveal className="about-copy">
              <p className="eyebrow">Sobre a La Mia</p>
              <h2 id="about-title">De São Luís,<br /><em>feito à mão.</em></h2>
              <p>A La Mia Dolce Vita é uma doceria de São Luís especializada em cookies artesanais. Cada sabor combina uma massa própria, gotas de chocolate e um recheio que aparece na primeira mordida.</p>
              <p>Por trás dos cookies está a nossa equipe, que cuida de cada etapa, da massa à embalagem. No cardápio, você encontra as opções disponíveis para delivery.</p>
              <a className="text-link" href={menuUrl}>Ver cardápio <span aria-hidden="true">↗</span></a>
            </Reveal>
            <Reveal className="about-images">
              <figure className="team-photo">
                <Image src="/images/equipe.webp" alt="Equipe da La Mia Dolce Vita reunida na doceria" width={1465} height={1920} sizes="(max-width: 650px) 70vw, 34vw" />
                <figcaption>A equipe da La Mia</figcaption>
              </figure>
              <figure className="owner-photo">
                <Image src="/images/fundadora.webp" alt="Proprietária da La Mia provando um doce diante da árvore de Natal" width={1496} height={1920} sizes="(max-width: 650px) 35vw, 16vw" />
              </figure>
            </Reveal>
          </div>
        </section>
        <section className="visit" id="localizacao" aria-labelledby="visit-title">
          <div className="visit-inner shell">
            <Reveal className="visit-copy">
              <p className="eyebrow">Localização</p>
              <h2 id="visit-title">Encontre a La Mia <em>em São Luís.</em></h2>
              <p>São Luís, Maranhão</p>
            </Reveal>
            <Reveal className="visit-action">
              <a className="button light-button" href={mapsUrl}>Abrir no Google Maps <span aria-hidden="true">↗</span></a>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <Reveal className="footer-inner shell">
          <Wordmark />
          <p>Cookies artesanais em São Luís, MA</p>
          <a href={menuUrl}>Cardápio online <span aria-hidden="true">↗</span></a>
        </Reveal>
      </footer>
    </>
  );
}
