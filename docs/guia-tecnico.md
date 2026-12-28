# Guia técnico do Ateliê Financeiro

## 01 | Como usar este guia

Este documento descreve a fundação existente no repositório. Use o índice para chegar ao assunto e o inventário final para localizar um arquivo específico. Os caminhos são relativos à raiz do projeto.

O sistema organiza a futura gestão de aquarelas, reproduções Fine Art, vendas, doações e despesas. A interface administrativa e o esquema inicial existem. Os fluxos completos de lançamento e os cálculos financeiros ainda precisam ser implementados.

Uma boa sequência de leitura é arquitetura, ciclo de uma página, banco de dados e receitas de alteração. Consulte depois a referência de cada arquivo. As instruções de execução consideram Windows e PowerShell.

## 02 | Visão da arquitetura

O projeto é um monólito Laravel com páginas React e TypeScript conectadas por Inertia. Laravel recebe as requisições, resolve as rotas e consulta o banco por Eloquent. Inertia entrega o nome da página e suas propriedades. React transforma essas propriedades em interface.

Fluxo de leitura

Navegador -> rota Laravel -> resposta Inertia -> componente React -> tela

Fluxo de gravação previsto

Formulário React -> rota Laravel -> validação -> regra de negócio -> Eloquent -> SQLite -> resposta

O segundo fluxo está disponível para os formulários herdados de conta. Os formulários financeiros ainda não foram construídos. A arquitetura não possui uma API REST separada. Os formulários de entrada e cadastro usam as rotas locais da própria aplicação.

Vite compila os arquivos TypeScript e CSS. Tailwind fornece classes de estilo. Componentes em resources/js/components/ui oferecem primitivas reutilizáveis. O banco inicial é SQLite e a configuração Laravel também contempla MySQL.

## 03 | Organização de diretórios

app/ contém código PHP da aplicação. Models representa tabelas, Http reúne controllers, requisições e middleware, e Providers registra componentes do Laravel.

bootstrap/ inicia a aplicação e registra as rotas e o middleware. config/ reúne configurações lidas pelo framework. routes/ define URLs e associações a páginas e controllers.

database/ contém migrations, factories e seeders. resources/js/ guarda a interface. resources/css/ contém estilos globais. resources/views/ contém o documento HTML inicial.

public/ é a raiz servida pelo servidor local. public/build/ é gerado pelo Vite. scripts/ contém o iniciador de desenvolvimento. tests/ reúne testes automatizados. docs/ guarda decisões e requisitos. .github/ contém a automação e o modelo de release.

vendor/ e node_modules/ são instalados pelos gerenciadores e não devem ser editados como código do projeto. Arquivos .env e bancos locais são específicos do ambiente e ficam fora do Git.

## 04 | Inicialização e execução local

Na raiz, instale as dependências com composer install e npm.cmd ci. Copie .env.example para .env apenas quando o arquivo local ainda não existir. Siga docs/instalacao.md para preparar um banco novo fora do código e executar as migrations.

Compile a interface com npm.cmd run build. Inicie o desenvolvimento com ./scripts/start-dev.ps1. Abra http://127.0.0.1:8000. O script usa uma pasta de desenvolvimento em LOCALAPPDATA para o arquivo SQLite.

O script inicia o servidor PHP local com diagnósticos direcionados ao terminal. Avisos de depreciação do PDO no PHP 8.5 podem continuar aparecendo no terminal. Essa configuração de execução não corrige a referência depreciada na configuração do banco.

Para desenvolvimento com atualização automática do frontend existe npm.cmd run dev. Esse processo é separado do servidor PHP. O arquivo public/hot pode indicar que o Vite está ativo. Se o Vite parar, encerre o processo e gere novamente o build antes de usar os assets compilados.

## 05 | Como uma página é resolvida

routes/web.php define a entrada, o painel e os módulos administrativos. A raiz redireciona para /login. O painel usa /dashboard. A lista de módulos associa cada URL ao título e renderiza a página module.

No primeiro carregamento, resources/views/app.blade.php monta o HTML, inclui os assets e inicializa Inertia. resources/js/app.tsx resolve o nome da página usando o diretório resources/js/pages e monta o aplicativo React.

HandleInertiaRequests define o template raiz e compartilha propriedades comuns, como nome da aplicação e informações de usuário disponíveis na requisição. As propriedades específicas vêm da rota ou do controller.

Para alterar o título de um módulo, confira routes/web.php e resources/js/lib/modules.ts. A primeira fonte fornece o título da página e a segunda alimenta o menu e os cartões do painel. Atualize ambas para manter a navegação consistente.

## 06 | Interface administrativa

AppLayout compõe a área administrativa. O layout lateral usa AppShell, AppSidebar, AppContent e AppSidebarHeader. NavMain renderiza os itens do menu. NavUser apresenta o menu da conta. Breadcrumbs mostra o caminho da página.

dashboard.tsx mostra a visão geral, cartões de indicadores e links para módulos. Os valores ainda são marcadores de ausência. metric-card.tsx concentra a apresentação de cada indicador.

module.tsx recebe o título e mostra a página em preparação. Para transformar um módulo em cadastro real, crie uma página específica em resources/js/pages, entregue dados pela rota ou controller e ajuste o destino correspondente em routes/web.php.

Os componentes de resources/js/components/ui são peças de interface. Button, Input e Label são usados nos formulários. Dialog e Sheet apresentam conteúdo sobreposto. Sidebar controla a estrutura do menu. Antes de criar uma peça nova, procure uma existente.

## 07 | Entrada, cadastro e identidade

As páginas login.tsx e register.tsx usam LoginPresentation para a ilustração, a marca e o espaço do formulário. O componente fica em resources/js/layouts/auth/login-presentation.tsx. A ilustração é SVG local e não depende de fonte remota.

Os formulários usam o mecanismo Inertia e nomes de rota Ziggy. Os envios de entrada e cadastro usam URLs relativas à origem atual. No ambiente descrito, os destinos são /login e /register no servidor local. O backend correspondente está nas rotas e controllers Laravel.

As outras páginas de conta reutilizam AuthLayout. As rotas relacionadas estão em routes/auth.php e routes/settings.php. O cadastro público herdado continua disponível. A definição do modelo de acesso de produção permanece pendente.

O título do documento está em app.blade.php e o sufixo dos títulos de navegação está em app.tsx. O ícone do navegador é public/atelie-icon.svg. AppLogo e AppLogoIcon fornecem a marca reutilizável.

## 08 | Banco e relacionamentos

As migrations definem o esquema e a ordem de criação. As tabelas de domínio têm identificadores e timestamps. Os valores monetários são inteiros em centavos. Exemplo de representação 15050 corresponde a R$ 150,50.

Artwork representa uma pintura. Seus campos são title, description, type, dimensions e status. O modelo possui variants e items. Uma obra pode ter várias configurações e aparecer em itens de movimentação.

ProductVariant contém artwork_id, paper_type, size, frame_type, price_cents e is_active. Os relacionamentos artwork e items ligam a configuração à pintura e aos itens históricos.

Transaction contém type, date, customer_name, recipient_name, payment_method, payment_status e notes. O modelo possui items e expenses. O tipo distingue vendas e doações na regra planejada.

TransactionItem contém transaction_id, artwork_id, product_variant_id opcional, title_snapshot, description_snapshot, quantity, unit_price_cents e subtotal_cents. O modelo expõe transaction, artwork e variant. Os campos snapshot permitem preservar informações do momento do registro.

ExpenseCategory contém name único e possui expenses. Expense contém expense_category_id, transaction_id opcional, description, amount_cents, date e notes. Os relacionamentos category e transaction permitem consultar a categoria e a movimentação associada.

As referências de domínio usam restrição de exclusão nas migrations. A unicidade de comercialização de originais ainda não foi implementada como fluxo de negócio. A estrutura permite armazenar dados históricos, mas a aplicação ainda precisa controlar sua criação.

## 09 | Regras financeiras e lacunas

O total vendido planejado soma vendas do período. O total recebido soma vendas marcadas como pagas. O total de despesas soma os gastos do período. Gastos com doações consideram despesas vinculadas a doações. O resultado estimado subtrai as despesas do total vendido.

Resultado estimado não representa saldo bancário. O frontend deve apresentar valores calculados no backend. Evite usar números de ponto flutuante para persistência monetária.

Uma obra original deve participar no máximo uma vez de venda ou doação. Reproduções não representam unidades únicas de estoque neste MVP. Itens de doação não geram receita. Mudanças posteriores de título ou preço não devem alterar snapshots existentes.

As regras acima estão documentadas como requisitos. Ainda faltam serviços de gravação, validação da comercialização única, cálculo dos indicadores, filtros e exportação. O tratamento de cancelamentos e a referência temporal de despesas vinculadas precisam de definição.

## 10 | Como adicionar um módulo

Comece pelo requisito em docs/requisitos.md e pelas regras em docs/regras-de-negocio.md. Confira se o modelo e a migration existentes atendem ao caso. Para uma mudança de esquema em banco já usado, crie uma nova migration em vez de alterar silenciosamente a migration anterior.

Crie uma rota em routes/web.php e um controller em app/Http/Controllers quando a página deixar de ser estática. O controller consulta o modelo e retorna Inertia::render com as propriedades necessárias.

Crie a página TypeScript em resources/js/pages. Declare o formato das propriedades e reutilize AppLayout. Atualize modules.ts se houver um novo item no menu. Para formulários, use os componentes de campo e mostre os erros retornados pelo backend.

Coloque a validação em uma Form Request e regras complexas em uma Action ou Service quando o fluxo justificar. Escreva testes de comportamento em tests/Feature. Execute a suíte, o build e a verificação TypeScript antes de commitar.

## 11 | Receita para alterar uma tela

Exemplo de alteração visual no menu

1. Localize o item em resources/js/lib/modules.ts. Ali estão título, URL e ícone.
2. Confira se a URL está registrada em routes/web.php.
3. Para mudar o comportamento da lista, examine nav-main.tsx. Para a estrutura lateral, examine app-sidebar.tsx.
4. Compile com npm.cmd run build e confira a navegação no navegador.

Exemplo de alteração de cartão

O título e o valor exibidos partem de dashboard.tsx. A aparência compartilhada está em metric-card.tsx. Quando os indicadores forem implementados, entregue os valores calculados pelo backend como propriedades da página.

Exemplo de novo campo em uma pintura

Crie uma migration adicional, ajuste o modelo quando necessário, atualize a validação e a página de formulário. Inclua um teste que verifique o comportamento esperado. O formulário de pintura ainda é uma etapa futura.

## 12 | Testes e qualidade

php artisan test executa a suíte PHPUnit. Os testes de estrutura criam registros fictícios em SQLite de memória conforme phpunit.xml. DomainStructureTest verifica relacionamentos, snapshots e despesas. ModulePagesTest verifica as páginas administrativas.

Os testes em tests/Feature/Auth e tests/Feature/Settings pertencem aos fluxos de conta do starter. DashboardTest cobre a página inicial administrativa. tests/Unit/ExampleTest é um exemplo mínimo.

npx.cmd tsc --noEmit verifica tipos. npm.cmd run build gera os assets. npm.cmd run format:check verifica formatação. O script npm.cmd run lint inclui correção automática e pode modificar arquivos.

GitHub Actions executa a instalação, o build, TypeScript e os testes em pull requests e pushes para main. O workflow está em .github/workflows/tests.yml. A execução local pode emitir avisos de depreciação do PHP 8.5.

## 13 | Git e manutenção

O histórico usa Conventional Commits, como feat(artworks): add artwork registration. Antes de cada commit, examine git status, git diff e os testes pertinentes. Adicione arquivos específicos e confira git diff --cached.

Separe mudanças independentes em commits pequenos. Não inclua .env, bancos SQLite, backups, vendor ou node_modules. O .gitignore define exclusões locais. Não faça push sem autorização.

README.md é a entrada do projeto. CHANGELOG.md resume alterações. AGENTS.md registra convenções para futuras contribuições. As decisões de arquitetura estão em docs/decisoes-arquiteturais.

## 14 | Dados locais e recuperação

O script de desenvolvimento aponta para LOCALAPPDATA/AtelieFinanceiro/development/atelie.sqlite. A configuração DB_DATABASE pode indicar outro caminho. Sem essa variável, a configuração padrão aponta para database/database.sqlite.

O procedimento manual está em docs/backup-e-restauracao.md. Para copiar um banco em uso, siga a orientação de encerrar a aplicação antes da cópia. Preserve o banco atual antes de restaurar. O fluxo visual de backup ainda não existe.

As migrations representam a estrutura, enquanto o arquivo SQLite contém os registros. Atualizações do código devem preservar o diretório de dados escolhido. A distribuição Windows com runtime próprio ainda está em estudo.

## 15 | Diagnóstico cotidiano

Se a página mostrar assets ausentes, execute npm.cmd run build e confirme se public/build/manifest.json existe. Se o Vite estiver em modo de desenvolvimento, confira se o processo correspondente está ativo.

Se o banco não for encontrado, confira o caminho efetivo de DB_DATABASE e o procedimento de instalação. Use uma cópia de desenvolvimento para migrations. Não recrie um banco existente para resolver um erro de caminho.

Se uma página não for encontrada, compare o nome passado a Inertia::render com o arquivo em resources/js/pages. Confira letras maiúsculas e minúsculas. Se o menu levar a outra URL, compare modules.ts e routes/web.php.

Se o terminal mostrar a depreciação PDO no PHP 8.5, o aviso conhecido vem de config/database.php. O script local evita que diagnósticos sejam inseridos na resposta HTML ou Inertia. A referência depreciada ainda existe.

## 16 | Estado e próximos passos

Concluído na fundação: estrutura Laravel e React, esquema inicial, modelos e relações, navegação administrativa, páginas iniciais, identidade visual de entrada e cadastro, testes básicos e documentação.

Pendente: cadastros de domínio, vendas e doações completas, despesas, regras de exclusividade e snapshots no fluxo real, indicadores calculados, relatórios, exportação Excel e backup pela interface.

Também permanecem pendentes decisões sobre o acesso definitivo de operadores, tradução de algumas telas herdadas e distribuição Windows. O cadastro público herdado está disponível no estado atual.

Este guia descreve o código presente na revisão indicada na capa. Ao alterar o projeto, atualize os capítulos afetados e regenere o PDF. A referência de arquivos a seguir identifica a responsabilidade de cada item versionado.

## 17 | Leitura guiada do backend

Comece por routes/web.php. A rota home redireciona a raiz para a entrada. A rota dashboard renderiza dashboard e o laço de módulos renderiza module com uma propriedade title. O grupo administrativo exige uma sessão de usuário. As rotas de conta e preferências são incluídas ao fim do arquivo.

Uma rota pode chamar um controller em vez de uma função anônima. Os controllers de domínio financeiro ainda não existem. Os controllers atuais em app/Http/Controllers pertencem aos fluxos herdados de conta e preferências. A classe Controller.php é a base da aplicação.

Os modelos em app/Models usam as convenções do Eloquent. Artwork corresponde a artworks. A propriedade variants acessa o relacionamento. O método variants() permite montar uma consulta. O mesmo padrão vale para items e expenses. belongsTo localiza o registro pai e hasMany representa uma coleção de filhos.

Exemplo de leitura de pinturas para uma futura listagem

~~~php
use App\Models\Artwork;
use Inertia\Inertia;

$artworks = Artwork::query()
    ->orderBy('title')
    ->get(['id', 'title', 'type']);

return Inertia::render('artworks/index', [
    'artworks' => $artworks,
]);
~~~

Esse trecho é ilustrativo e ainda não existe no projeto. Ele produziria uma propriedade artworks para a página resources/js/pages/artworks/index.tsx. Em listas grandes, avalie paginação e ajuste os tipos recebidos pela página.

Os modelos financeiros atuais possuem guarded vazio. Os fluxos futuros precisam selecionar os dados validados antes de criar registros. A criação de movimentações e itens deve ocorrer de forma consistente em uma transação de banco.

## 18 | Leitura guiada do frontend

O alias @/ aponta para resources/js. Assim, @/components/metric-card importa resources/js/components/metric-card.tsx. A configuração está em tsconfig.json e é complementada pelo Vite.

Em app.tsx, import.meta.glob localiza os módulos TSX em pages. O nome informado por Inertia::render deve coincidir com o caminho relativo sem a extensão. O componente recebe propriedades tipadas e pode usar usePage para dados compartilhados.

Exemplo de página futura para a consulta do capítulo anterior

~~~tsx
type Artwork = {
    id: number;
    title: string;
    type: string;
};

export default function Artworks({ artworks }: {
    artworks: Artwork[];
}) {
    return <ul>{artworks.map((item) =>
        <li key={item.id}>{item.title}</li>
    )}</ul>;
}
~~~

O exemplo mostra apenas a passagem de dados. Na implementação real, envolva a página em AppLayout, inclua Head e reutilize componentes visuais. O tipo deve refletir as propriedades que o backend efetivamente envia.

O CSS global está em resources/css/app.css. As classes Tailwind são usadas nos componentes. As primitivas em components/ui encapsulam elementos como botão, diálogo e campo. Alterações globais de aparência afetam todas as páginas que reutilizam essas peças.

Para mudar o menu, edite lib/modules.ts e confira routes/web.php. Para mudar a moldura lateral, edite app-sidebar.tsx ou layouts/app/app-sidebar-layout.tsx. Para alterar os cartões, consulte dashboard.tsx e metric-card.tsx.

## 19 | Dados e evolução do esquema

Uma migration descreve operações up e down. Os nomes de arquivo determinam a ordem. As três migrations iniciais criam estruturas usadas pelo framework. As seis seguintes criam as tabelas do domínio.

artworks é a tabela central de pinturas. type e status são strings no esquema atual. A validação dos valores permitidos ainda será parte dos fluxos de domínio. product_variants referencia artworks e guarda o preço atual em price_cents.

transactions agrupa itens. transaction_items referencia a movimentação, a obra e, quando aplicável, uma configuração. title_snapshot e description_snapshot registram a descrição histórica. unit_price_cents e subtotal_cents guardam valores da época do registro.

expense_categories organiza despesas. expenses referencia uma categoria e pode referenciar uma movimentação. A coluna amount_cents representa o valor da despesa. Uma despesa geral pode ter transaction_id nulo.

Para acrescentar um campo, crie uma migration com php artisan make:migration usando um nome descritivo. Verifique como o campo será preenchido em registros existentes antes de torná-lo obrigatório. Atualize o modelo, o contrato da página e os testes afetados.

O banco SQLite do desenvolvimento pode conter dados importantes. Faça uma cópia antes de aplicar mudanças. Nunca use migrations destrutivas em um banco com dados que precisam ser preservados.

## 20 | Execução, build e problemas comuns

composer install instala as versões de composer.lock. npm.cmd ci instala as versões de package-lock.json. Execute ambos a partir da raiz. Os diretórios vendor e node_modules são resultados dessas instalações.

npm.cmd run build produz public/build/manifest.json e assets com nomes versionados. O Blade consulta o manifesto para incluir os arquivos. npm.cmd run dev inicia Vite para desenvolvimento. O script PowerShell inicia o servidor PHP e configura o caminho do banco de desenvolvimento.

Com o servidor parado, o comando ./scripts/start-dev.ps1 inicia a aplicação local. Para encerrar, use Ctrl+C no terminal correspondente. A porta padrão é 8000. Se a porta estiver ocupada, identifique o processo de desenvolvimento já aberto antes de iniciar outro.

php artisan migrate aplica migrations pendentes ao banco selecionado. Confirme o caminho de dados antes de executá-lo. php artisan migrate:status mostra o estado das migrations. A configuração do script e a de um terminal separado podem apontar para bancos diferentes.

Se alterações visuais não aparecerem, confira se o servidor usa Vite em desenvolvimento ou arquivos compilados. Refaça o build quando usar assets compilados. Se ocorrer erro de tipos, leia o caminho e a linha apresentados por npx.cmd tsc --noEmit.

O script local direciona diagnósticos PHP ao terminal. Isso evita que avisos sejam inseridos nas respostas da interface. A depreciação PDO no PHP 8.5 ainda é uma pendência técnica da configuração existente.

## 21 | Como investigar uma alteração

Para uma mudança de texto, procure primeiro em resources/js/pages e em resources/js/components. Se o texto aparecer no menu, confira lib/modules.ts. Se for título de rota, confira routes/web.php.

Para uma mudança de dados, siga a página até a rota e o controller, depois até o modelo e a migration. Confira os testes em tests/Feature. Se a página ainda usar module.tsx, o fluxo completo pode não existir.

Para uma mudança de aparência, confira o componente específico e os estilos globais em resources/css/app.css. Alterar uma primitiva em components/ui pode afetar vários lugares. Prefira ajustar a composição da página quando a mudança for localizada.

Para um problema de integração, compare o nome de página retornado pelo backend com o arquivo TSX e as propriedades esperadas. O painel atual não consulta valores financeiros reais. Seus cartões exibem marcadores até a implementação dos cálculos.

Antes de concluir, execute os testes pertinentes, o build e a verificação TypeScript. Revise o diff e o staging. Atualize a documentação afetada e use uma mensagem Conventional Commit objetiva.

## 22 | Atualizar este guia

O texto dos capítulos está em docs/guia-tecnico.md. O inventário é montado por scripts/gerar-guia-tecnico.cjs a partir dos caminhos versionados e dos arquivos novos não ignorados. O script associa cada caminho a uma descrição e gera output/pdf/guia-tecnico.pdf.

Para regenerar, instale pdfkit em um diretório de ferramentas separado e configure PDFKIT_PATH com o caminho absoluto do módulo PDFKit. Execute node scripts/gerar-guia-tecnico.cjs na raiz. O gerador usa fontes locais quando disponíveis e fontes PDF padrão como alternativa.

No Windows, uma instalação isolada pode ser feita com os comandos abaixo. Ajuste o caminho conforme seu diretório temporário.

~~~powershell
$tools = Join-Path $env:TEMP 'atelie-pdf-tools'
npm.cmd install --prefix $tools pdfkit
$env:PDFKIT_PATH = Join-Path $tools 'node_modules/pdfkit/js/pdfkit.js'
node scripts/gerar-guia-tecnico.cjs
~~~

O PDF contém capa, índice, capítulos e inventário. Atualize as descrições no gerador ao criar arquivos relevantes. Confira a paginação e o conteúdo do PDF regenerado antes de commitar. A revisão na capa identifica o commit base do diretório de trabalho usado na geração.
