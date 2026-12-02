import { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import Layout from './components/Layout.jsx';
import Auth from './pages/Auth.jsx';
import Catalogo from './pages/Catalogo.jsx';
import JogoForm from './pages/JogoForm.jsx';
import Detalhes from './pages/Detalhes.jsx';
import Categorias from './pages/Categorias.jsx';
import * as api from './services/api.js';

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [pagina, setPagina] = useState('login');
  const [id, setId] = useState(null);
  const [filtro, setFiltro] = useState(0);
  const [jogos, setJogos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [mensagem, setMensagem] = useState(null);
  const [confirmacao, setConfirmacao] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function carregar() {
    setCarregando(true);
    try {
      setJogos(await api.listarJogos());
      setCategorias(await api.listarCategorias());
    } catch (e) {
      avisar(e.message, true);
      return false;
    } finally {
      setCarregando(false);
    }
    return true;
  }

  useEffect(() => {
    if (usuario)
      carregar();
  }, [usuario]);

  useEffect(() => {
    if (!mensagem)
      return;
    const timer = setTimeout(() => setMensagem(null), 4500);
    return () => clearTimeout(timer);
  }, [mensagem]);

  function avisar(texto, erro = false) {
    setMensagem({ texto, erro });
  }

  function navegar(destino, identificador = null) {
    setPagina(destino);
    setId(identificador);
    setFiltro(0);
  }

  function autenticar(u) {
    setUsuario(u);
    navegar('catalogo');
  }

  async function sair() {
    try {
      await api.sair();
    } catch (e) {
      // A sessão local é encerrada mesmo sem conexão.
    }
    setJogos([]);
    setCategorias([]);
    setUsuario(null);
    setMensagem(null);
    setConfirmacao(null);
    navegar('login');
  }

  async function salvarJogo(dados, id) {
    try {
      await api.salvarJogo(dados, id);
      const atualizado = await carregar();
      navegar('catalogo');
      if (atualizado) avisar('Jogo salvo com sucesso!');
    } catch (e) {
      avisar(e.message, true);
    }
  }

  async function salvarCategoria(nome, id) {
    try {
      await api.salvarCategoria(nome, id);
      const atualizado = await carregar();
      if (atualizado) avisar('Categoria salva com sucesso!');
      return true;
    } catch (e) {
      avisar(e.message, true);
      return false;
    }
  }

  async function confirmar() {
    const item = confirmacao;
    setConfirmacao(null);
    try {
      if (item.tipo === 'jogo') {
        await api.excluirJogo(item.id);
        navegar('catalogo');
      } else
        await api.excluirCategoria(item.id);
      const atualizado = await carregar();
      if (atualizado) avisar('Registro excluído com sucesso!');
    } catch (e) {
      avisar(e.message, true);
    }
  }

  function pedirExclusao(item, tipo) {
    setConfirmacao({ ...item, tipo });
  }
  if (!usuario)
    return <Auth
      key={pagina}
      cadastro={pagina === 'cadastro'}
      navegar={navegar}
      autenticar={autenticar}
    />;
  const jogo = jogos.find(j => j.id === id);

  return (
    <Layout
      usuario={usuario}
      pagina={pagina}
      navegar={navegar}
      sair={sair}
    >
      {carregando && <p role="status">Carregando dados...</p>}
      {pagina === 'catalogo' && <Catalogo
        jogos={jogos}
        categorias={categorias}
        navegar={navegar}
        excluir={j => pedirExclusao(j, 'jogo')}
        filtroInicial={filtro}
      />}
      {(pagina === 'novo' || (pagina === 'editar' && jogo)) && <JogoForm
        key={pagina + id}
        jogo={pagina === 'editar' ? jogo : null}
        categorias={categorias}
        navegar={navegar}
        salvar={salvarJogo}
      />}
      {pagina === 'detalhes' && jogo && <Detalhes
        jogo={jogo}
        categorias={categorias}
        navegar={navegar}
        excluir={j => pedirExclusao(j, 'jogo')}
      />}
      {pagina === 'categorias' && <Categorias
        categorias={categorias}
        jogos={jogos}
        salvar={salvarCategoria}
        excluir={c => pedirExclusao(c, 'categoria')}
        verJogos={id => {
          navegar('catalogo');
          setFiltro(id);
        }}
      />}
      {mensagem && <div className={'toast ' + (mensagem.erro ? 'toast-error' : '')} role="status">
        {mensagem.erro ? <AlertCircle /> : <CheckCircle />}
        {mensagem.texto}
        <button
          className="icon"
          aria-label="Fechar mensagem"
          onClick={() => setMensagem(null)}
        >
          <X size={18} />
        </button>
      </div>}
      {confirmacao && <div className="overlay">
        <section
          className="panel modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <h2 id="confirm-title">Excluir {confirmacao.tipo}?</h2>
          <p>Deseja excluir “{confirmacao.nome}”? {confirmacao.tipo === 'categoria' ? 'As associações serão removidas, mas os jogos serão mantidos.' : 'Esta ação não pode ser desfeita.'}</p>
          <div className="actions">
            <button className="secondary" onClick={() => setConfirmacao(null)}>Cancelar</button>
            <button className="danger" onClick={confirmar}>Excluir</button>
          </div>
        </section>
      </div>}
    </Layout>
  );
}
