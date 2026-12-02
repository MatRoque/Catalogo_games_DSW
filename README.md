# GameVault — frontend

Protótipo didático em React + Vite, JavaScript, CSS e Lucide React. Não há backend, banco de dados nem autenticação real.

## Executar

Instale uma versão LTS atual do Node.js (preferencialmente Node 24 ou superior compatível com Vite). Abra a pasta no VS Code e execute:

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite. Para gerar os arquivos de produção: `npm run build`.
As dependências usam a tag `latest` para instalar as versões estáveis atuais; depois da primeira instalação, guarde o package-lock.json para manter as versões do grupo iguais.

## Demonstração

- E-mail: demo@gamevault.com
- Senha: demo123
- Cadastro simulado cria uma sessão imediatamente, mas não permite login posterior com a nova conta. Nenhuma senha é guardada. Use dados fictícios.
- Jogos e categorias ficam em memória: recarregar a página restaura os exemplos e encerra a sessão.
- A navegação é controlada por useState, sem React Router; não há URLs individuais nem histórico de páginas.
- As imagens são recortes das referências visuais anteriores e somente os jogos fictícios iniciais têm capas. Upload de capa não faz parte dos requisitos e não foi implementado.

## Organização

- `src/App.jsx`: estado central, navegação, carregamento, mensagens e confirmação de exclusão.
- `src/pages/`: login/cadastro, catálogo, cadastro/edição de jogos, detalhes e categorias.
- `src/components/`: menu, logo, cartões e elementos compartilhados.
- `src/services/api.js`: simulação assíncrona das operações de dados.
- `src/style.css`: estilos e regras responsivas.
- `public/images/`: imagens locais.

## Integração futura

O backend deve definir o contrato de dados e de autenticação com o grupo. Sugestão (não são rotas existentes):

| Função atual | Método e rota sugeridos |
|---|---|
| entrar | POST /api/login |
| cadastrarUsuario | POST /api/usuarios |
| listarJogos | GET /api/jogos |
| salvarJogo (sem id) | POST /api/jogos |
| salvarJogo (com id) | PUT /api/jogos/:id |
| excluirJogo | DELETE /api/jogos/:id |
| listarCategorias | GET /api/categorias |
| salvarCategoria (sem id) | POST /api/categorias |
| salvarCategoria (com id) | PUT /api/categorias/:id |
| excluirCategoria | DELETE /api/categorias/:id |

Formato esperado pelo frontend: jogo `{id, nome, desenvolvedora, dataLancamento, plataformas: [], descricao, categorias: [1,2], capa: ''}`; categoria `{id,nome}`; usuário `{id, nome, email}` (id é opcional no mock). Datas no formato AAAA-MM-DD. A propriedade capa é opcional e exclusivamente visual. O backend pode usar outros nomes, mas adapte as respostas em api.js para esse formato. O servidor deve resolver a tabela de relacionamento muitos-para-muitos.

Exemplo futuro, supondo que o Express exponha a rota e permita a origem do frontend:

```js
export async function listarJogos() {
  const resposta = await fetch('http://localhost:3000/api/jogos');
  if (!resposta.ok) throw new Error('Não foi possível carregar os jogos.');
  return await resposta.json();
}
```

Para POST e PUT, use `method`, `headers: {'Content-Type': 'application/json'}` e `body: JSON.stringify(dados)`. Trate erros e respostas 204 sem tentar ler JSON vazio. Combine autenticação por sessão/cookie ou token com a equipe; valide todas as operações no servidor. O login visual não protege dados reais. O backend deverá usar bcrypt para hash de senhas, consultas parametrizadas e verificar integridade das associações. Não coloque credenciais MySQL no frontend.

## Escopo

Sete telas lógicas do documento, com formulários compartilhados entre login/cadastro e criação/edição. Apenas nome do jogo obrigatório (RN02); sem perfil administrativo, loja, avaliações, favoritos, recuperação de senha, histórico ou upload. A exclusão de categoria no mock remove as associações, mantendo os jogos; confirme essa regra com o backend.
