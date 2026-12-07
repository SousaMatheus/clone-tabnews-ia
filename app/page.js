import { Suspense } from 'react';
import ConfettiEffect from './confetti';

export const dynamic = 'force-dynamic';

const TABNEWS_CONTENTS_URL =
  'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1';

const numberFormatter = new Intl.NumberFormat('pt-BR');

const externalLinkIcon = (
  <svg
    className="external-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    width="18"
    height="18"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
      clipRule="evenodd"
    />
  </svg>
);

async function getTabNewsContentsTotal() {
  try {
    const response = await fetch(TABNEWS_CONTENTS_URL, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
      headers: {
        Accept: 'application/json',
      },
    });

    const totalRowsHeader = response.headers.get('x-pagination-total-rows');
    // Libera o stream do corpo imediatamente, pois apenas o cabeçalho é usado
    await response.body?.cancel().catch(() => {});

    if (!response.ok) {
      console.error(`Erro ao consultar API do TabNews: ${response.status}`);
      return null;
    }

    if (totalRowsHeader) {
      const parsed = parseInt(totalRowsHeader, 10);
      return Number.isNaN(parsed) ? null : parsed;
    }

    return null;
  } catch (error) {
    console.error('Falha de rede ao buscar dados do TabNews:', error);
    return null;
  }
}

async function TabNewsCounterValue() {
  const totalContents = await getTabNewsContentsTotal();
  return totalContents !== null
    ? numberFormatter.format(totalContents)
    : 'Indisponível';
}

export default function HomePage() {
  return (
    <main className="main-wrapper">
      {/* Disparo de confetes após hidratação */}
      <ConfettiEffect />

      <section className="card">
        {/* Badge de status */}
        <div className="status-pill">
          <span className="status-ping" />
          <span className="status-text">🚧 Página alterada para teste</span>
        </div>

        {/* Título */}
        <h1 className="title">Página alterada para teste</h1>

        {/* Frase solicitada */}
        <p className="statement">
          Estamos nesse exato momento reconstruindo o tabnews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir conteúdo
          com valor concreto
        </p>

        {/* Estatística em tempo real da API pública */}
        <div className="counter-box">
          <div className="counter-header">
            <span className="live-indicator">
              <span className="live-dot" />
              API Pública em tempo real
            </span>
          </div>

          <div className="counter-value">
            <Suspense
              fallback={
                <span
                  className="counter-placeholder"
                  aria-label="Carregando total de conteúdos"
                >
                  ---
                </span>
              }
            >
              <TabNewsCounterValue />
            </Suspense>
          </div>

          <div className="counter-label">conteúdos publicados no TabNews</div>

          <div className="counter-footnote">
            Lido a cada acesso direto do cabeçalho{' '}
            <code>X-Pagination-Total-Rows</code> da API do TabNews.
          </div>
        </div>

        {/* Ações e Link para o site oficial */}
        <div className="actions">
          <a
            href="https://www.tabnews.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-link"
          >
            <span>Acessar o TabNews oficial</span>
            {externalLinkIcon}
          </a>
        </div>
      </section>

      <footer className="footer-note">
        Clone TabNews • Desenvolvido para o curso.dev
      </footer>
    </main>
  );
}
