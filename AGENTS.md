# Ateliê Financeiro

Projeto local de gestão financeira de aquarelas. Utilize Laravel, Eloquent, React, TypeScript, Inertia, Tailwind e SQLite.

## Organização

- `app/Models/` contém entidades e relacionamentos.
- `database/migrations/` define o esquema.
- `resources/js/` contém páginas e componentes.
- `docs/` registra requisitos e decisões.
- `tests/` contém testes PHPUnit.

## Convenções

Prefira código simples, Form Requests para validação e Actions para regras complexas. Armazene valores em centavos inteiros e preserve dados históricos. Documente decisões pendentes. Use commits Conventional Commits em inglês, objetivos e em minúsculas. Verifique status, diff, testes, build e staging antes de cada commit. Não publique sem autorização.

## Comandos

Use `php artisan test`, `npm.cmd run build`, `npx.cmd tsc --noEmit` e `./scripts/start-dev.ps1` no Windows.
