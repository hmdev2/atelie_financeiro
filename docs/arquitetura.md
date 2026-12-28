# Arquitetura

O projeto utiliza um monólito modular Laravel 13 com Eloquent e migrations. React e TypeScript apresentam as páginas por meio do Inertia. Vite compila os recursos e Tailwind fornece os estilos.

As rotas ficam em `routes/`, os modelos em `app/Models/` e os componentes em `resources/js/`. Controllers, Form Requests e Actions devem receber responsabilidades conforme os fluxos forem implementados.

O ambiente de desenvolvimento usa SQLite. O script local aponta para uma pasta de dados fora do código. A conexão MySQL permanece disponível para uma evolução futura.

A rota inicial direciona à página de entrada. O painel e os módulos permanecem nas rotas administrativas. A demonstração pública foi removida.

As páginas de entrada e cadastro usam o backend Laravel da própria aplicação. Os formulários enviam requisições relativas à origem atual, para `/login` e `/register`. Em desenvolvimento, essa origem é `http://127.0.0.1:8000`. Não há uma API externa ou serviço de contas do Laravel no fluxo.

A identidade visual usa ilustrações e ícones armazenados no projeto.
