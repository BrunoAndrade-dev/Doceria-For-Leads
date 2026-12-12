import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import './globals.css';

export const metadata = {
  title: 'Forno Âmbar | Cookies artesanais',
  description: 'Explore a vitrine de cookies artesanais do Forno Âmbar, uma doceria fictícia criada como projeto de portfólio.',
  icons: { icon: '/forno-ambar/simbolo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
