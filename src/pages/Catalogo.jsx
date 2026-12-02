import { useState } from 'react';
import { Search, Plus, Gamepad2, Layers } from 'lucide-react';
import GameCard from '../components/GameCard.jsx';

export default function Catalogo({ jogos, categorias, navegar, excluir, filtroInicial }) {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState(filtroInicial || 0);
  const filtrados = jogos.filter(j => (j.nome + ' ' + j.desenvolvedora).toLowerCase().includes(busca.toLowerCase()) && (!filtro || j.categorias.includes(filtro)));
  const destaque = jogos.find(j => j.capa);

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Catálogo de jogos</h1>
          <p>Descubra e organize os títulos cadastrados.</p>
        </div>
        <button className="primary" onClick={() => navegar('novo')}><Plus />Novo jogo</button>
      </div>
      <div className="overview">
        <section
          className="hero"
          style={destaque ? { backgroundImage: `linear-gradient(90deg,#10111cee, #10111c55),url(${destaque.capa})` } : undefined}
        >
          <small>SEU CATÁLOGO</small>
          <h2>
            {destaque?.nome || 'Comece sua coleção'}
          </h2>
          <p>
            {destaque?.descricao || 'Cadastre seu primeiro jogo.'}
          </p>
          <button
            className="primary"
            onClick={() => destaque ? navegar('detalhes', destaque.id) : navegar('novo')}
          >
            {destaque ? 'Ver detalhes' : 'Cadastrar jogo'}
          </button>
        </section>
        <div className="stats">
          <div className="panel stat">
            <Gamepad2 />
            <strong>
              {jogos.length}
            </strong>
            <span>Jogos cadastrados</span>
          </div>
          <div className="panel stat">
            <Layers />
            <strong>
              {categorias.length}
            </strong>
            <span>Categorias</span>
          </div>
        </div>
      </div>
      <div className="filter-head">
        <h2>Explorar jogos</h2>
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Buscar jogos"
            placeholder="Buscar jogo..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
          />
        </label>
      </div>
      <div className="filters">
        <button className={!filtro ? 'selected' : ''} onClick={() => setFiltro(0)}>Todos</button>
        {categorias.map(c => <button
          key={c.id}
          className={filtro === c.id ? 'selected' : ''}
          onClick={() => setFiltro(c.id)}
        >
          {c.nome}
        </button>)}
      </div>
      <p className="muted">{filtrados.length} jogo(s) encontrado(s)</p>
      <div className="games">
        {filtrados.map(j => <GameCard
          key={j.id}
          jogo={j}
          categorias={categorias}
          navegar={navegar}
          excluir={excluir}
        />)}
      </div>
      {!filtrados.length && <div className="panel empty">Nenhum jogo encontrado.</div>}
    </>
  );
}
