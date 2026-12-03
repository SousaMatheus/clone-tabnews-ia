import './globals.css';

export const metadata = {
  title: 'Em construção · TabNews',
  description:
    'Estamos nesse exato momento reconstruindo o tabnews, um lugar na internet para quem trabalha com tecnologia e precisa consumir conteúdo com valor concreto',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
