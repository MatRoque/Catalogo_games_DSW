import { Gamepad2, LayoutGrid, PlusSquare, Layers, LogOut, UserCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Logo() {

  return (
    <div className="logo">
      <Gamepad2 size={34} />
      <div>Game<span>Vault</span><small>Catálogo de jogos</small></div>
    </div>
  );
}

export default function Layout({ usuario, pagina, navegar, sair, children }) {
  const [aberto, setAberto] = useState(false);

  function ir(destino) {
    navegar(destino);
    setAberto(false);
  }

  return (
    <div className="layout">
      <aside className={'sidebar ' + (aberto ? 'aberto' : '')}>
        <Logo />
        <nav>
          <button
            className={['catalogo', 'detalhes', 'editar'].includes(pagina) ? 'ativo' : ''}
            onClick={() => ir('catalogo')}
          ><LayoutGrid />Catálogo</button>
          <button className={pagina === 'novo' ? 'ativo' : ''} onClick={() => ir('novo')}><PlusSquare />Cadastrar jogo</button>
          <button className={pagina === 'categorias' ? 'ativo' : ''} onClick={() => ir('categorias')}><Layers />Categorias</button>
        </nav>
        <button className="sair" onClick={sair}><LogOut />Sair</button>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <button
            className="menu icon"
            aria-label="Alternar menu"
            onClick={() => setAberto(!aberto)}
          >
            {aberto ? <X /> : <Menu />}
          </button>
          <span>Seu universo de jogos</span>
          <div className="usuario">
            <UserCircle size={28} />
            <div>
              {usuario.nome}
              <small>Usuário cadastrado</small>
            </div>
          </div>
        </header>
        <main>
          {children}
        </main>
      </div>
    </div>
  );
}
