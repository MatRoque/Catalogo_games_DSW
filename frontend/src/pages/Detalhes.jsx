import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { Capa, Tags, dataFormatada } from '../components/GameCard.jsx';

export default function Detalhes({ jogo, categorias, navegar, excluir }) {

  return (
    <>
      <button className="link back" onClick={() => navegar('catalogo')}><ArrowLeft size={18} />Voltar ao catálogo</button>
      <div className="detail-hero">
        <Capa jogo={jogo} />
        <div>
          <h1>
            {jogo.nome}
          </h1>
          <p>
            {jogo.desenvolvedora || 'Desenvolvedora não informada'}
          </p>
        </div>
      </div>
      <div className="detail-grid">
        <div className="panel">
          <h3>Desenvolvedora</h3>
          <p>
            {jogo.desenvolvedora || 'Não informada'}
          </p>
        </div>
        <div className="panel">
          <h3>Lançamento</h3>
          <p>
            {dataFormatada(jogo.dataLancamento)}
          </p>
        </div>
        <div className="panel">
          <h3>Plataformas</h3>
          <p>
            {jogo.plataformas.join(' · ') || 'Não informadas'}
          </p>
        </div>
        <div className="panel">
          <h3>Categorias</h3>
          <Tags jogo={jogo} categorias={categorias} />
        </div>
      </div>
      <section className="panel description">
        <h2>Descrição</h2>
        {jogo.publicadora && <p>Publicadora: {jogo.publicadora}</p>}
        {jogo.gameUrl && <p>Site do jogo: {jogo.gameUrl}</p>}
        <p>
          {jogo.descricao || 'Nenhuma descrição cadastrada.'}
        </p>
      </section>
      <div className="actions">
        <button className="primary" onClick={() => navegar('editar', jogo.id)}><Pencil />Editar jogo</button>
        <button className="danger" onClick={() => excluir(jogo)}><Trash2 />Excluir</button>
      </div>
    </>
  );
}
