import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import './globals.css';

export const metadata = {
  title: 'La Mia Dolce Vita | Cookies artesanais em São Luís',
  description: 'Conheça os cookies artesanais da La Mia Dolce Vita, em São Luís. Explore os sabores e acesse nosso cardápio para pedir.',
  icons: { icon: '/images/logo.webp' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
