import { useState } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Logo } from '../components/Layout.jsx';
import { entrar, cadastrarUsuario } from '../services/api.js';

export default function Auth({ cadastro, navegar, autenticar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [visivel, setVisivel] = useState(false);
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setOcupado(true);
    try {
      const usuario = cadastro ? await cadastrarUsuario({ nome, email, senha }) : await entrar(email.trim(), senha);
      autenticar(usuario);
    } catch (e) {
      setErro(e.message);
    } finally {
      setOcupado(false);
    }
  }

  return (
    <div className="auth">
      <div className="auth-art" />
      <section className="auth-side">
        <form className="auth-card" onSubmit={enviar}>
          <Logo />
          <h1>
            {cadastro ? 'Criar nova conta' : 'Entrar na sua conta'}
          </h1>
          <p>Organize seus jogos em um só lugar.</p>
          {cadastro && <label>Nome<input
            required
            value={nome}
            onChange={e => setNome(e.target.value)}
            placeholder="Seu nome"
          /></label>}
          <label>E-mail<input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Seu e-mail"
          /></label>
          <label>Senha<div className="password">
            <input
              type={visivel ? 'text' : 'password'}
              required
              value={senha}
              onChange={e => setSenha(e.target.value)}
              placeholder="Sua senha"
            />
            <button
              type="button"
              className="icon"
              aria-label="Mostrar ou ocultar senha"
              onClick={() => setVisivel(!visivel)}
            >
              {visivel ? <EyeOff /> : <Eye />}
            </button>
          </div></label>
          {erro && <p className="error" role="alert">
            {erro}
          </p>}
          <button className="primary" disabled={ocupado}>
            <LogIn size={18} />
            {cadastro ? 'Criar conta' : 'Entrar'}
          </button>
          <p className="auth-link">
            {cadastro ? 'Já possui conta?' : 'Ainda não tem conta?'}{' '}
            <button
              type="button"
              className="link"
              onClick={() => navegar(cadastro ? 'login' : 'cadastro')}
            >
              {cadastro ? 'Entrar' : 'Criar conta'}
            </button>
          </p>
          <div className="demo"><strong>Modo demonstração</strong><br />Login: demo@gamevault.com · Senha: demo123<br />Não use senhas reais. Cadastro simulado sem persistência.</div>
        </form>
      </section>
    </div>
  );
}
