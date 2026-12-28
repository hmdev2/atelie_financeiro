# Arquitetura

O projeto utiliza um monólito modular Laravel 13 com Eloquent e migrations. React e TypeScript apresentam as páginas por meio do Inertia. Vite compila os recursos e Tailwind fornece os estilos.

As rotas ficam em `routes/`, os modelos em `app/Models/` e os componentes em `resources/js/`. Controllers, Form Requests e Actions devem receber responsabilidades conforme os fluxos forem implementados.

O ambiente de desenvolvimento usa SQLite. O script local aponta para uma pasta de dados fora do código. A conexão MySQL permanece disponível para uma evolução futura.

A rota inicial direciona à página de entrada. O painel e os módulos permanecem nas rotas administrativas. A demonstração pública foi removida.
