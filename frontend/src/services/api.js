const URL = 'http://localhost:3000';
let token = '';

async function requisicao(rota, metodo = 'GET', dados) {
  const resposta = await fetch(URL + rota, {
    method: metodo,
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
    },
    body: dados === undefined ? undefined : JSON.stringify(dados),
  });

  if (resposta.status === 204) return;

  const resultado = await resposta.json();
  if (!resposta.ok) {
    throw new Error(resultado.erro || 'Falha na operação.');
  }
  return resultado;
}

export async function entrar(email, senha) {
  const usuario = await requisicao('/login', 'POST', { email, senha });
  token = usuario.token;
  return { id: usuario.id, nome: usuario.nome };
}

export async function cadastrarUsuario(dados) {
  await requisicao('/usuarios', 'POST', dados);
  return entrar(dados.email, dados.senha);
}

export async function sair() {
  try {
    await requisicao('/logout', 'POST');
  } finally {
    token = '';
  }
}

export async function listarCategorias() {
  return requisicao('/categorias');
}

// Converte os nomes das colunas do MySQL para os campos usados no React.
export async function listarJogos() {
  const jogos = await requisicao('/jogos');
  const associacoes = await requisicao('/jogos-categorias');

  return jogos.map(jogo => ({
    id: jogo.id,
    nome: jogo.titulo,
    desenvolvedora: jogo.desenvolvedora || '',
    dataLancamento: jogo.data_lancamento || '',
    plataformas: jogo.plataforma ? jogo.plataforma.split(',').map(p => p.trim()) : [],
    descricao: jogo.descricao || '',
    capa: jogo.thumbnail || '',
    publicadora: jogo.publicadora || '',
    gameUrl: jogo.game_url || '',
    categorias: associacoes.filter(a => a.id === jogo.id).map(a => a.id_categoria),
  }));
}

export async function salvarJogo(dados, id) {
  const jogo = {
    titulo: dados.nome.trim(),
    desenvolvedora: dados.desenvolvedora,
    data_lancamento: dados.dataLancamento || null,
    plataforma: dados.plataformas.join(', '),
    descricao: dados.descricao,
    thumbnail: dados.capa,
    publicadora: dados.publicadora,
    game_url: dados.gameUrl,
    categorias: dados.categorias,
  };

  return requisicao(id ? `/jogos/${id}` : '/jogos', id ? 'PUT' : 'POST', jogo);
}

export async function excluirJogo(id) {
  return requisicao(`/jogos/${id}`, 'DELETE');
}

export async function salvarCategoria(nome, id) {
  return requisicao(id ? `/categorias/${id}` : '/categorias', id ? 'PUT' : 'POST', { nome: nome.trim() });
}

export async function excluirCategoria(id) {
  return requisicao(`/categorias/${id}`, 'DELETE');
}
