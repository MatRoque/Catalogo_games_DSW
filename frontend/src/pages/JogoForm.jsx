import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Capa, Tags, dataFormatada } from '../components/GameCard.jsx';

const vazio = { nome: '', desenvolvedora: '', dataLancamento: '', plataformas: [], categorias: [], descricao: '', capa: '', publicadora: '', gameUrl: '' };
const plataformas = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'];

export default function JogoForm({ jogo, categorias, navegar, salvar }) {
  const [dados, setDados] = useState(jogo || vazio);
  const [ocupado, setOcupado] = useState(false);

  function alterar(campo, valor) {
    setDados(anterior => ({ ...anterior, [campo]: valor }));
  }

  function alternar(campo, valor) {
    alterar(campo, dados[campo].includes(valor) ? dados[campo].filter(v => v !== valor) : [...dados[campo], valor]);
  }

  async function enviar(e) {
    e.preventDefault();
    setOcupado(true);
    await salvar(dados, jogo?.id);
    setOcupado(false);
  }

  return (
    <>
      <button className="link back" onClick={() => navegar('catalogo')}><ArrowLeft size={18} />Voltar ao catálogo</button>
      <div className="page-heading">
        <div>
          <h1>
            {jogo ? 'Editar jogo' : 'Cadastrar jogo'}
          </h1>
          <p>Preencha as informações do título.</p>
        </div>
      </div>
      <div className="form-layout">
        <form className="panel game-form" onSubmit={enviar}>
          <h2>Informações do jogo</h2>
          <p className="muted">Somente o nome é obrigatório.</p>
          <div className="two">
            <label>Nome do jogo *<input
              required
              value={dados.nome}
              onChange={e => alterar('nome', e.target.value)}
            /></label>
            <label>Desenvolvedora<input value={dados.desenvolvedora} onChange={e => alterar('desenvolvedora', e.target.value)} /></label>
          </div>
          <label>Data de lançamento<input
            type="date"
            value={dados.dataLancamento}
            onChange={e => alterar('dataLancamento', e.target.value)}
          /></label>
          <label>Publicadora<input value={dados.publicadora} onChange={e => alterar('publicadora', e.target.value)} maxLength={150} /></label>
          <label>URL da capa<input value={dados.capa} onChange={e => alterar('capa', e.target.value)} maxLength={500} /></label>
          <label>URL do jogo<input value={dados.gameUrl} onChange={e => alterar('gameUrl', e.target.value)} maxLength={500} /></label>
          <fieldset>
            <legend>Plataformas</legend>
            <div className="choices">
              {[...new Set([...plataformas, ...dados.plataformas])].map(p => <label key={p} className="choice">
                <input
                  type="checkbox"
                  checked={dados.plataformas.includes(p)}
                  onChange={() => alternar('plataformas', p)}
                />
                {p}
              </label>)}
            </div>
          </fieldset>
          <fieldset>
            <legend>Categorias</legend>
            <div className="choices">
              {categorias.map(c => <label className="choice" key={c.id}>
                <input
                  type="checkbox"
                  checked={dados.categorias.includes(c.id)}
                  onChange={() => alternar('categorias', c.id)}
                />
                {c.nome}
              </label>)}
            </div>
          </fieldset>
          <label>Descrição<textarea
            rows="6"
            value={dados.descricao}
            onChange={e => alterar('descricao', e.target.value)}
          /></label>
          <div className="actions">
            <button className="primary" disabled={ocupado}>
              <Save size={18} />
              {jogo ? 'Salvar alterações' : 'Salvar jogo'}
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => navegar('catalogo')}
            >Cancelar</button>
          </div>
        </form>
        <aside className="panel preview">
          <h2>Pré-visualização</h2>
          <Capa jogo={dados} />
          <h3>
            {dados.nome || 'Nome do jogo'}
          </h3>
          <p>
            {dados.desenvolvedora || 'Desenvolvedora'}
          </p>
          <p>
            {dataFormatada(dados.dataLancamento)}
          </p>
          <p>
            {dados.plataformas.join(' · ')}
          </p>
          <Tags jogo={dados} categorias={categorias} />
        </aside>
      </div>
    </>
  );
}
