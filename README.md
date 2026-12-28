# Ateliê Financeiro

Aplicação local para organizar as movimentações financeiras de um artista que comercializa aquarelas originais e reproduções Fine Art. A fundação substitui a organização em papel por uma base preparada para cadastros e relatórios.

## Estado atual

- Laravel 13, React, TypeScript, Inertia, Tailwind e SQLite.
- Modelos, relacionamentos e migrations do domínio.
- Layout administrativo, navegação e páginas iniciais dos módulos.
- Página de entrada em português com identidade visual do ateliê.
- Cadastro e entrada integrados às rotas locais via Inertia.
- Testes de estrutura e integração, build e fluxo de testes no GitHub Actions.
- Cadastros completos, cálculos e exportação ainda estão no roadmap.

## Executar localmente

Requer PHP 8.3 ou superior, Composer, Node.js 22 e npm. Consulte [instalação](docs/instalacao.md) para configurar o banco local e iniciar o servidor.

## Organização

Consulte o [guia técnico em PDF](output/pdf/guia-tecnico.pdf) para uma leitura detalhada da arquitetura, dos fluxos e dos arquivos. A fonte editável está em [docs/guia-tecnico.md](docs/guia-tecnico.md).

| Diretório | Conteúdo |
| --- | --- |
| `app/` | Modelos e controllers Laravel |
| `database/` | Migrations, factories e seeders |
| `resources/js/` | Páginas e componentes React |
| `routes/` | Rotas da aplicação |
| `docs/` | Requisitos, arquitetura e decisões |
| `scripts/` | Execução local de desenvolvimento |
| `tests/` | Testes PHPUnit |

Laravel atende às rotas e fornece dados às páginas React por meio do Inertia. Valores monetários são armazenados em centavos inteiros.

## Imagens

Espaço reservado para capturas da interface em `docs/imagens/`.

## Próximas etapas

Consulte o [roadmap](docs/roadmap.md). O histórico segue Conventional Commits, por exemplo `feat(artworks): add artwork registration`.
