import { useEffect, useState } from 'react';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import PopupQRCode from './PopupQRCode.jsx';
import itensDoacao from './itensDoacao.js';
import './DetalheDoacao.css';

export default function DetalheDoacao({ itemId, onNavigate }) {
  const [qrAberto, setQrAberto] = useState(false);
  const item = itensDoacao.find((itemDoacao) => itemDoacao.id === Number(itemId));

  useEffect(() => {
    if (!qrAberto) return undefined;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fecharComEscape = (event) => {
      if (event.key === 'Escape') setQrAberto(false);
    };

    window.addEventListener('keydown', fecharComEscape);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener('keydown', fecharComEscape);
    };
  }, [qrAberto]);

  if (!item) {
    return (
      <div className="pagina-detalhe-doacao">
        <SiteHeader onNavigate={onNavigate} />
        <main className="site-container detalhe-nao-encontrado">
          <h1>Item não encontrado</h1>
          <button type="button" className="btn voltar-doacoes" onClick={() => onNavigate('/doacoes')}>
            Voltar para doações
          </button>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="pagina-detalhe-doacao">
      <SiteHeader onNavigate={onNavigate} />

      <main className="site-container detalhe-doacao">
        <div className="detalhe-doacao-imagem">
          <img src={item.imagem} alt={item.nome} />
        </div>

        <section className="detalhe-doacao-info" aria-labelledby="detalhe-doacao-titulo">
          <h1 id="detalhe-doacao-titulo">{item.nome}</h1>
          <p className="detalhe-doacao-descricao">{item.descricao}</p>

          <p className="detalhe-doacao-valor">{item.valor}</p>
          <button
            type="button"
            className="btn gerar-qr-btn"
            onClick={() => setQrAberto(true)}
          >
            Gerar QR code
          </button>
        </section>
      </main>

      <SiteFooter />
      {qrAberto && (
        <PopupQRCode onClose={() => setQrAberto(false)} />
      )}
    </div>
  );
}
