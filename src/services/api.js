// Simulação temporária da API. Nenhuma senha é armazenada.
// Quando o Express estiver pronto, substitua os corpos destas funções por fetch().
const categoriasIniciais = [{ id: 1, nome: 'Aventura' }, { id: 2, nome: 'RPG' }, { id: 3, nome: 'Ação' }, { id: 4, nome: 'Exploração' }, { id: 5, nome: 'Estratégia' }, { id: 6, nome: 'Simulação' }];
const jogosIniciais = [
  { id: 1, nome: 'Horizonte de Âmbar', desenvolvedora: 'Estúdio Neblina', dataLancamento: '2026-03-12', plataformas: ['PC', 'PlayStation', 'Xbox'], descricao: 'Explore ilhas flutuantes e descubra os segredos de uma civilização perdida.', categorias: [1, 2], capa: '/images/amber.webp' },
  { id: 2, nome: 'Nexus Zero', desenvolvedora: 'Vector Games', dataLancamento: '2026-02-28', plataformas: ['PC', 'Xbox'], descricao: 'Descubra os mistérios de uma cidade futurista.', categorias: [3], capa: '/images/nexus.webp' },
  { id: 3, nome: 'Ecos da Floresta', desenvolvedora: 'Raiz Interativa', dataLancamento: '2026-01-15', plataformas: ['PC', 'Nintendo Switch'], descricao: 'Uma aventura em uma floresta cheia de magia.', categorias: [1, 4], capa: '/images/forest.webp' },
  { id: 4, nome: 'Orion: Fronteira Estelar', desenvolvedora: 'Atlas Studios', dataLancamento: '2026-01-05', plataformas: ['PC'], descricao: 'Explore planetas distantes e organize sua frota.', categorias: [5, 6], capa: '/images/orion.webp' }
];
let jogos = jogosIniciais;
let categorias = categoriasIniciais;
let usuarios = [{ nome: 'Usuário Demo', email: 'demo@gamevault.com' }];
let proximoJogo = 5;
let proximaCategoria = 7;

export async function entrar(email, senha) {
  if (email.toLowerCase() !== 'demo@gamevault.com' || senha !== 'demo123')
    throw new Error('Use as credenciais de demonstração indicadas na tela.');
  return usuarios[0];
}

export async function cadastrarUsuario(dados) {
  if (usuarios.some(u => u.email.toLowerCase() === dados.email.toLowerCase()))
    throw new Error('Este e-mail já está cadastrado.');
  const usuario = { nome: dados.nome.trim(), email: dados.email.trim().toLowerCase() };
  usuarios.push(usuario);
  return usuario; // cadastro demo entra diretamente; não guarda senha
}

export async function listarJogos() {
  return [...jogos];
}

export async function listarCategorias() {
  return [...categorias];
}

export async function salvarJogo(dados, id) {
  if (!dados.nome.trim())
    throw new Error('Informe o nome do jogo.');
  if (dados.categorias.some(c => !categorias.some(item => item.id === c)))
    throw new Error('Categoria inválida.');
  const jogo = { ...dados, nome: dados.nome.trim(), id: id ?? proximoJogo++ };
  jogos = id ? jogos.map(j => j.id === id ? jogo : j) : [...jogos, jogo];
  return jogo;
}

export async function excluirJogo(id) {
  jogos = jogos.filter(j => j.id !== id);
}

export async function salvarCategoria(nome, id) {
  nome = nome.trim();
  if (!nome)
    throw new Error('Informe o nome da categoria.');
  if (categorias.some(c => c.nome.toLowerCase() === nome.toLowerCase() && c.id !== id))
    throw new Error('Categoria já existente.');
  const categoria = { id: id ?? proximaCategoria++, nome };
  categorias = id ? categorias.map(c => c.id === id ? categoria : c) : [...categorias, categoria];
}

export async function excluirCategoria(id) {
  categorias = categorias.filter(c => c.id !== id);
  jogos = jogos.map(j => ({ ...j, categorias: j.categorias.filter(c => c !== id) }));
}
