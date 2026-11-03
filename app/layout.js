import './globals.css';

export const metadata = {
  title: 'Ampulheta - Falta X tempo para eu chegar',
  description: 'Contador regressivo com ampulheta ilustrada',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
