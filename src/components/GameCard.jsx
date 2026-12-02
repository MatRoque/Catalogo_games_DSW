import { Gamepad2, CalendarDays, Pencil, Trash2, Eye } from 'lucide-react';

export function Capa({ jogo }) {
  return jogo.capa ? <img
    className="capa"
    src={jogo.capa}
    alt={'Arte de ' + jogo.nome}
  /> : <div className="capa placeholder">
    <Gamepad2 size={42} />
  </div>;
}

export function dataFormatada(data) {
  return data ? data.slice(0, 10).split('-').reverse().join('/') : 'Não informada';
}

export function Tags({ jogo, categorias }) {

  return (
    <div className="tags">
      {categorias.filter(c => jogo.categorias.includes(c.id)).map(c => <span key={c.id}>
        {c.nome}
      </span>)}
    </div>
  );
}

export default function GameCard({ jogo, categorias, navegar, excluir }) {

  return (
    <article className="game-card">
      <Capa jogo={jogo} />
      <div className="card-body">
        <h3>
          {jogo.nome}
        </h3>
        <p>
          {jogo.desenvolvedora || 'Desenvolvedora não informada'}
        </p>
        <p className="inline">
          <CalendarDays size={15} />
          {dataFormatada(jogo.dataLancamento)}
        </p>
        <p>
          {jogo.plataformas.join(' · ') || 'Plataformas não informadas'}
        </p>
        <Tags jogo={jogo} categorias={categorias} />
        <div className="actions">
          <button className="secondary grow" onClick={() => navegar('detalhes', jogo.id)}><Eye size={16} />Detalhes</button>
          <button
            className="icon secondary"
            aria-label={'Editar ' + jogo.nome}
            onClick={() => navegar('editar', jogo.id)}
          >
            <Pencil size={17} />
          </button>
          <button
            className="icon danger"
            aria-label={'Excluir ' + jogo.nome}
            onClick={() => excluir(jogo)}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
