import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function Categorias({ categorias, jogos, salvar, excluir, verJogos }) {
  const [nome, setNome] = useState('');
  const [id, setId] = useState(null);
  const [busca, setBusca] = useState('');

  function limpar() {
    setNome('');
    setId(null);
  }

  async function enviar(e) {
    e.preventDefault();
    if (await salvar(nome, id))
      limpar();
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Gerenciamento de categorias</h1>
          <p>Organize os gêneros do catálogo.</p>
        </div>
        <button className="primary" onClick={limpar}><Plus />Nova categoria</button>
      </div>
      <div className="form-layout">
        <section className="panel">
          <label>Buscar categoria<input value={busca} onChange={e => setBusca(e.target.value)} /></label>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Jogos</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {categorias.filter(c => c.nome.toLowerCase().includes(busca.toLowerCase())).map(c => <tr key={c.id}>
                  <td>
                    {c.nome}
                  </td>
                  <td>
                    <button className="link" onClick={() => verJogos(c.id)}>{jogos.filter(j => j.categorias.includes(c.id)).length} jogo(s)</button>
                  </td>
                  <td>
                    <div className="actions">
                      <button
                        className="secondary icon"
                        aria-label={'Editar ' + c.nome}
                        onClick={() => {
                          setId(c.id);
                          setNome(c.nome);
                        }}
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        className="danger icon"
                        aria-label={'Excluir ' + c.nome}
                        onClick={() => {
                          excluir(c);
                          if (id === c.id)
                            limpar();
                        }}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>)}
              </tbody>
            </table>
          </div>
        </section>
        <form className="panel" onSubmit={enviar}>
          <h2>
            {id ? 'Editar categoria' : 'Nova categoria'}
          </h2>
          <label>Nome da categoria *<input
            required
            value={nome}
            onChange={e => setNome(e.target.value)}
          /></label>
          <div className="actions">
            <button className="primary">Salvar</button>
            <button
              type="button"
              className="secondary"
              onClick={limpar}
            >Cancelar</button>
          </div>
        </form>
      </div>
    </>
  );
}
