// Gera o PDF a partir do guia Markdown e dos caminhos versionados.
// PDFKIT_PATH pode apontar para uma instalação isolada de pdfkit.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const PDFDocument = require(process.env.PDFKIT_PATH || 'pdfkit');

const root = path.resolve(__dirname, '..');
process.chdir(root);
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const revision = git('rev-parse', '--short', 'HEAD');
const files = [...new Set(git('ls-files', '--cached', '--others', '--exclude-standard').split(/\r?\n/))]
    .filter((p) => p && fs.existsSync(p) && p !== 'output/pdf/guia-tecnico.pdf').sort();

const rootDescriptions = {
    '.editorconfig': 'Padroniza recuo, codificação e finais de linha no editor.',
    '.env.example': 'Modelo das variáveis do ambiente local. Copie para .env na instalação.',
    '.gitattributes': 'Define atributos de arquivos para o Git.',
    '.gitignore': 'Lista arquivos locais e gerados que ficam fora do histórico.',
    '.prettierignore': 'Exclui caminhos da formatação Prettier.',
    '.prettierrc': 'Configura a formatação dos arquivos frontend.',
    'AGENTS.md': 'Descreve convenções e comandos para colaboradores e agentes.',
    'CHANGELOG.md': 'Resume alterações feitas no projeto.',
    'LICENSE': 'Contém a licença MIT do projeto.',
    'README.md': 'Apresenta o projeto e aponta para instalação e roadmap.',
    'artisan': 'Ponto de entrada da linha de comando do Laravel.',
    'components.json': 'Configura caminhos e convenções dos componentes de interface.',
    'composer.json': 'Declara dependências PHP, autoload e scripts Composer.',
    'composer.lock': 'Fixa as versões resolvidas das dependências PHP.',
    'eslint.config.js': 'Configura a análise de código JavaScript e TypeScript.',
    'package-lock.json': 'Fixa as versões resolvidas das dependências npm.',
    'package.json': 'Declara dependências e comandos do frontend.',
    'phpunit.xml': 'Configura suítes e ambiente isolado dos testes PHP.',
    'tsconfig.json': 'Configura TypeScript, JSX e aliases de importação.',
    'vite.config.js': 'Configura a compilação e integração Vite, React e Tailwind.',
};
const exact = {
    'bootstrap/app.php': 'Inicializa Laravel e registra rotas, middleware e tratamento de exceções.',
    'bootstrap/providers.php': 'Lista os providers da aplicação.',
    'app/Providers/AppServiceProvider.php': 'Provider da aplicação para inicialização de serviços.',
    'app/Http/Middleware/HandleInertiaRequests.php': 'Define a view raiz e propriedades compartilhadas com as páginas Inertia.',
    'routes/web.php': 'Define a entrada, o painel e as rotas dos módulos administrativos.',
    'routes/auth.php': 'Agrupa as rotas existentes das páginas e ações de conta.',
    'routes/settings.php': 'Associa as telas de preferências aos respectivos controllers.',
    'routes/console.php': 'Registra comandos de console da aplicação.',
    'resources/views/app.blade.php': 'Documento HTML inicial, título, ícone e pontos de montagem Inertia e Vite.',
    'resources/css/app.css': 'Estilos globais, tokens de cores e integração Tailwind.',
    'resources/js/app.tsx': 'Monta React e resolve as páginas fornecidas pelo Inertia.',
    'resources/js/ssr.jsx': 'Entrada opcional para renderização no servidor pelo Vite.',
    'resources/js/lib/modules.ts': 'Lista títulos, ícones e URLs dos módulos do menu.',
    'resources/js/lib/utils.ts': 'Reúne utilitários de classes CSS usados pelos componentes.',
    'resources/js/pages/dashboard.tsx': 'Exibe cartões de indicadores e acesso aos módulos.',
    'resources/js/pages/module.tsx': 'Página genérica de módulo em preparação.',
    'resources/js/layouts/auth/login-presentation.tsx': 'Apresentação visual compartilhada por entrada e cadastro.',
    'resources/js/components/app-logo-icon.tsx': 'Desenha o símbolo vetorial do ateliê.',
    'resources/js/components/app-logo.tsx': 'Combina símbolo e nome da marca.',
    'resources/js/components/app-sidebar.tsx': 'Monta o menu lateral administrativo e o acesso da conta.',
    'resources/js/components/nav-main.tsx': 'Renderiza os links principais e indica a página ativa.',
    'resources/js/components/metric-card.tsx': 'Apresenta título, valor e detalhe de um indicador.',
    'resources/js/layouts/app-layout.tsx': 'Seleciona o layout administrativo usado pelas páginas.',
    'resources/js/layouts/app/app-sidebar-layout.tsx': 'Compõe menu lateral, cabeçalho e conteúdo administrativo.',
    'resources/js/layouts/app/app-header-layout.tsx': 'Alternativa de composição com cabeçalho horizontal.',
    'resources/js/layouts/auth-layout.tsx': 'Seleciona a apresentação das páginas de conta.',
    'resources/js/layouts/settings/layout.tsx': 'Organiza a navegação das páginas de preferências.',
    'scripts/start-dev.ps1': 'Inicia o servidor local com caminho de dados de desenvolvimento.',
    'scripts/gerar-guia-tecnico.cjs': 'Gera este PDF a partir do Markdown e do inventário de arquivos.',
    'docs/guia-tecnico.md': 'Fonte editável dos capítulos deste guia.',
    '.github/workflows/tests.yml': 'Executa instalação, build, tipos e testes na integração contínua.',
    '.github/RELEASE_TEMPLATE.md': 'Modelo de notas para futuras releases.',
    'public/index.php': 'Ponto de entrada HTTP da aplicação PHP.',
    'public/atelie-icon.svg': 'Ícone vetorial usado na aba do navegador.',
    'public/logo.svg': 'Marca vetorial disponível como recurso estático.',
    'database/factories/UserFactory.php': 'Gera usuários fictícios para os testes.',
    'database/seeders/DatabaseSeeder.php': 'Ponto de entrada dos dados iniciais de exemplo.',
    'tests/TestCase.php': 'Classe base dos testes Laravel.',
    'tests/Pest.php': 'Arquivo herdado de configuração de testes; a suíte atual usa PHPUnit.',
};
const models = {
    Artwork: 'Representa a pintura e relaciona configurações e itens.',
    ProductVariant: 'Representa papel, tamanho, moldura e preço de uma reprodução.',
    Transaction: 'Representa venda ou doação e reúne itens e despesas.',
    TransactionItem: 'Representa um item com dados históricos e valores em centavos.',
    ExpenseCategory: 'Agrupa despesas por categoria.',
    Expense: 'Representa gasto, categoria e vínculo opcional com movimentação.',
    User: 'Representa a conta de operador utilizada pelo Laravel.',
};
const ui = {
    alert: 'mensagens de aviso', avatar: 'imagem ou iniciais de uma pessoa', badge: 'rótulos compactos',
    breadcrumb: 'trilha de navegação', button: 'botões e variantes visuais', card: 'cartões de conteúdo',
    checkbox: 'caixas de seleção', collapsible: 'regiões expansíveis', dialog: 'janelas de diálogo',
    'dropdown-menu': 'menus suspensos', icon: 'ícones reutilizáveis', input: 'campos de entrada',
    label: 'rótulos de campos', 'navigation-menu': 'menus de navegação', 'placeholder-pattern': 'padrão visual de preenchimento',
    select: 'seletores de opções', separator: 'divisórias', sheet: 'painéis sobrepostos',
    sidebar: 'estrutura e comportamento visual do menu lateral', skeleton: 'esqueletos de carregamento',
    'toggle-group': 'grupos de opções alternáveis', toggle: 'botões alternáveis', tooltip: 'dicas flutuantes',
};
const components = {
    'app-content': 'Contêiner do conteúdo administrativo.', 'app-header': 'Cabeçalho alternativo da aplicação.',
    'app-shell': 'Estrutura externa do layout administrativo.', 'app-sidebar-header': 'Cabeçalho do layout lateral.',
    'appearance-dropdown': 'Seletor de aparência visual.', 'appearance-tabs': 'Abas para escolher a aparência.',
    breadcrumbs: 'Exibe a trilha de navegação.', 'delete-user': 'Apresentação da ação de exclusão de conta.',
    'heading-small': 'Título compacto de seção.', heading: 'Título e descrição de seção.',
    icon: 'Adaptador de ícones para a interface.', 'input-error': 'Exibe mensagem de validação junto ao campo.',
    'nav-footer': 'Links do rodapé da navegação.', 'nav-user': 'Menu da conta na navegação.',
    'text-link': 'Link com estilo de texto.', 'user-info': 'Apresentação da identidade da conta.',
    'user-menu-content': 'Conteúdo do menu da conta.',
};
const pages = {
    login: 'Formulário de entrada com a apresentação visual do ateliê.',
    register: 'Formulário de cadastro com nome, e-mail e confirmação de senha.',
    'forgot-password': 'Tela herdada de solicitação de recuperação de senha.',
    'reset-password': 'Tela herdada de definição de nova senha.',
    'confirm-password': 'Tela herdada de confirmação de senha.',
    'verify-email': 'Tela herdada de confirmação de endereço de e-mail.',
    appearance: 'Preferências de aparência visual.',
    password: 'Formulário de preferências de senha.',
    profile: 'Formulário de preferências do perfil.',
};
const hooks = {
    'use-appearance': 'Mantém a preferência de aparência da interface.',
    'use-initials': 'Produz iniciais para a apresentação de uma pessoa.',
    'use-mobile': 'Indica se a largura da tela corresponde ao modo móvel.',
    'use-mobile-navigation': 'Auxilia a navegação responsiva.',
};
const tests = {
    AuthenticationTest: 'Verifica a apresentação da entrada e os resultados esperados do fluxo de conta.',
    EmailVerificationTest: 'Verifica os resultados das páginas de confirmação de e-mail.',
    PasswordConfirmationTest: 'Verifica a tela de confirmação de senha.',
    PasswordResetTest: 'Verifica as páginas do fluxo de recuperação de senha.',
    RegistrationTest: 'Verifica a apresentação e o resultado do cadastro.',
    DashboardTest: 'Verifica a entrada no painel administrativo.',
    DomainStructureTest: 'Verifica relacionamentos, valores históricos e despesas em banco de teste.',
    ModulePagesTest: 'Verifica as páginas dos seis módulos administrativos.',
    PasswordUpdateTest: 'Verifica os resultados da atualização de preferências de senha.',
    ProfileUpdateTest: 'Verifica apresentação e alterações do perfil.',
    ExampleTest: 'Teste unitário mínimo de exemplo.',
};
const configs = {
    app: 'Configuração geral da aplicação, nome, idioma e ambiente.',
    auth: 'Configuração de conta utilizada pelo framework.',
    cache: 'Configuração dos armazenamentos de cache.',
    database: 'Configuração das conexões SQLite e MySQL.',
    filesystems: 'Configuração dos discos de arquivos.',
    logging: 'Configuração dos canais de registro da aplicação.',
    mail: 'Configuração do envio de mensagens.',
    queue: 'Configuração das filas de tarefas.',
    services: 'Parâmetros de integração com serviços adicionais.',
    session: 'Configuração das sessões da aplicação.',
};
const accountControllers = {
    AuthenticatedSessionController: 'Controller associado às páginas de entrada e saída.',
    ConfirmablePasswordController: 'Controller associado à confirmação de senha.',
    EmailVerificationNotificationController: 'Controller associado ao reenvio de confirmação de e-mail.',
    EmailVerificationPromptController: 'Controller associado à página de confirmação de e-mail.',
    NewPasswordController: 'Controller associado à página de nova senha.',
    PasswordResetLinkController: 'Controller associado à solicitação de recuperação.',
    RegisteredUserController: 'Controller associado à página de cadastro.',
    VerifyEmailController: 'Controller associado à confirmação de e-mail.',
    PasswordController: 'Controller das preferências de senha.',
    ProfileController: 'Controller das preferências de perfil.',
};
function description(p) {
    if (rootDescriptions[p] || exact[p]) return rootDescriptions[p] || exact[p];
    const base = path.basename(p).replace(/\.(tsx?|jsx?|php|md)$/, '');
    if (p.startsWith('app/Models/')) return models[base] || 'Modelo Eloquent.';
    if (p.startsWith('database/migrations/')) {
        const table = base.match(/create_(.+)_table/)?.[1];
        return 'Migration de criação da estrutura ' + (table || base) + '.';
    }
    if (p.startsWith('app/Http/Controllers/Auth/') || p.startsWith('app/Http/Controllers/Settings/')) return accountControllers[base] || 'Controller de conta ' + base + '.';
    if (p === 'app/Http/Controllers/Controller.php') return 'Classe base dos controllers.';
    if (p.startsWith('app/Http/Requests/')) return 'Classe de requisição ' + base + ' usada no processamento do formulário.';
    if (p.startsWith('resources/js/components/ui/')) return 'Primitiva visual para ' + (ui[base] || base) + '.';
    if (p.startsWith('resources/js/components/')) return components[base] || 'Componente visual ' + base + '.';
    if (p.startsWith('resources/js/hooks/')) return hooks[base] || 'Hook React ' + base + '.';
    if (p.startsWith('resources/js/pages/auth/')) return pages[base] || 'Página de conta ' + base + '.';
    if (p.startsWith('resources/js/pages/settings/')) return pages[base] || 'Página de preferência ' + base + '.';
    if (p.startsWith('resources/js/layouts/auth/')) return 'Apresentação alternativa de conta ' + base + '.';
    if (p.startsWith('resources/js/types/')) return 'Declarações TypeScript para ' + base + '.';
    if (p.startsWith('config/')) return configs[base] || 'Configuração Laravel do subsistema ' + base + '.';
    if (p.startsWith('tests/')) return tests[base] || 'Arquivo de testes ' + base + '.';
    if (p.startsWith('docs/decisoes-arquiteturais/')) return 'Registro de decisão arquitetural ' + base + '.';
    if (p.startsWith('docs/')) return 'Documentação do projeto sobre ' + base + '.';
    if (p.endsWith('.gitignore')) return 'Mantém a estrutura do diretório e exclui arquivos locais gerados.';
    if (p.startsWith('public/')) return 'Recurso público ' + path.basename(p) + '.';
    return 'Arquivo de suporte ' + p + '.';
}

const groups = [
    ['23 | Referência: raiz e infraestrutura', (p) => !p.includes('/') || /^(bootstrap|config|public|scripts|storage|\.github)\//.test(p)],
    ['24 | Referência: backend e banco', (p) => /^(app|database|routes)\//.test(p)],
    ['25 | Referência: interface', (p) => p.startsWith('resources/')],
    ['26 | Referência: testes e documentação', (p) => /^(tests|docs|output)\//.test(p)],
];
let source = fs.readFileSync('docs/guia-tecnico.md', 'utf8');
for (const [title, match] of groups) {
    source += '\n## ' + title + '\n\n';
    for (const p of files.filter(match)) source += '### ' + p + '\n\n' + description(p) + '\n\n';
}
const unmatched = files.filter((p) => !groups.some(([, match]) => match(p)));
if (unmatched.length) throw new Error('Arquivos sem grupo: ' + unmatched.join(', '));
const chapters = source.split(/^## /m).slice(1).map((s) => {
    const [title, ...body] = s.split(/\r?\n/);
    return { title: title.trim(), body: body.join('\n') };
});

const out = path.join(root, 'output/pdf/guia-tecnico.pdf');
fs.mkdirSync(path.dirname(out), { recursive: true });
const doc = new PDFDocument({ size: 'A4', margin: 0, bufferPages: true,
    info: { Title: 'Guia técnico - Ateliê Financeiro', Author: 'Ateliê Financeiro' } });
const stream = fs.createWriteStream(out);
doc.pipe(stream);
const W = 595.28, H = 841.89, M = 52, TOP = 73, BOTTOM = 58, WIDTH = W - M * 2;
const colors = { ink: '#203b39', muted: '#526865', teal: '#17645c', pale: '#e4f0eb', line: '#cbdcd5' };
const fonts = {};
for (const [key, file, fallback] of [
    ['regular', 'arial.ttf', 'Helvetica'], ['bold', 'arialbd.ttf', 'Helvetica-Bold'],
    ['mono', 'consola.ttf', 'Courier'],
]) {
    const candidate = path.join(process.env.WINDIR || 'C:\\Windows', 'Fonts', file);
    fonts[key] = fs.existsSync(candidate) ? candidate : fallback;
}
function font(key, size, color = colors.ink) { doc.font(fonts[key]).fontSize(size).fillColor(color); }
function line(text, x, y, key, size, color) {
    font(key, size, color);
    doc.text(text, x, y, { lineBreak: false });
}
function wrap(text, key, size, width) {
    font(key, size);
    const result = [];
    let current = '';
    for (const word of text.split(/\s+/).filter(Boolean)) {
        if (current && doc.widthOfString(current + ' ' + word) > width) {
            result.push(current); current = '';
        }
        if (doc.widthOfString(word) > width) {
            if (current) { result.push(current); current = ''; }
            let fragment = '';
            for (const ch of word) {
                if (fragment && doc.widthOfString(fragment + ch) > width) { result.push(fragment); fragment = ''; }
                fragment += ch;
            }
            current = fragment;
        } else current += (current ? ' ' : '') + word;
    }
    if (current) result.push(current);
    return result.length ? result : [''];
}
let y = TOP;
function newPage() { doc.addPage(); y = TOP; }
function ensure(height) { if (y + height > H - BOTTOM) newPage(); }
function paragraph(text, key = 'regular', size = 10.5, leading = 15.6, color = colors.ink, indent = 0) {
    for (const row of wrap(text, key, size, WIDTH - indent)) {
        ensure(leading);
        line(row, M + indent, y, key, size, color); y += leading;
    }
    y += 7;
}

// Capa
doc.rect(0, 0, W, H).fill('#f3f7f3');
doc.rect(0, 0, 14, H).fill(colors.teal);
line('ATELIÊ FINANCEIRO', M, 75, 'bold', 12, colors.teal);
line('Guia técnico', M, 175, 'bold', 38, colors.ink);
line('Arquitetura e manutenção', M, 231, 'regular', 21, colors.muted);
line('Mapa do código, fluxos e referência de arquivos', M, 280, 'regular', 12, colors.muted);
doc.save().moveTo(0, 565).bezierCurveTo(160, 450, 305, 635, W, 486)
    .lineTo(W, H).lineTo(0, H).closePath().fill('#b8d5c8').restore();
doc.save().moveTo(0, 650).bezierCurveTo(175, 525, 340, 695, W, 555)
    .lineTo(W, H).lineTo(0, H).closePath().fill('#528b7e').restore();
line('Referência de desenvolvimento', M, 725, 'bold', 12, '#ffffff');
line('Revisão base ' + revision + '  |  ' + new Date().toLocaleDateString('pt-BR'), M, 749, 'regular', 10, '#ffffff');
newPage(); // Índice reservado
const entries = [];
for (const chapter of chapters) {
    newPage();
    const page = doc.bufferedPageRange().count;
    const destination = 'chapter-' + entries.length;
    doc.addNamedDestination(destination, 'Fit');
    entries.push({ title: chapter.title, page, destination });
    doc.outline.addItem(chapter.title);
    paragraph(chapter.title, 'bold', 21, 26, colors.teal);
    y += 10;
    const segments = chapter.body.trim().split(/~~~[^\n]*\n([\s\S]*?)\n~~~/g);
    for (let segment = 0; segment < segments.length; segment++) {
      if (segment % 2 === 1) {
        for (const row of segments[segment].split(/\r?\n/)) {
          const parts = row.match(/.{1,88}/g) || [' '];
          for (const part of parts) {
            ensure(15);
            doc.rect(M, y - 1, WIDTH, 14).fill(colors.pale);
            line(part, M + 8, y, 'mono', 8.5, colors.ink);
            y += 14;
          }
        }
        y += 8;
        continue;
      }
      for (const block of segments[segment].split(/\n\s*\n/)) {
        const text = block.trim();
        if (!text) continue;
        if (text.startsWith('### ')) {
            ensure(47); y += 3;
            paragraph(text.slice(4).trim(), 'bold', 10, 14, colors.teal);
        } else paragraph(text.replace(/\r?\n/g, ' '));
      }
    }
}
// Índice
doc.switchToPage(1);
line('Índice', M, TOP, 'bold', 26, colors.teal);
let ty = TOP + 52;
for (const entry of entries) {
    line(entry.title, M, ty, 'regular', 10.5, colors.ink);
    font('bold', 10.5, colors.teal);
    doc.text(String(entry.page), W - M - 35, ty, { width: 35, align: 'right', lineBreak: false });
    doc.goTo(M, ty, WIDTH, 19, entry.destination);
    ty += 26;
}
// Cabeçalho e paginação aplicados ao final
const count = doc.bufferedPageRange().count;
for (let i = 1; i < count; i++) {
    doc.switchToPage(i);
    line('ATELIÊ FINANCEIRO  /  GUIA TÉCNICO', M, 32, 'bold', 8, colors.muted);
    doc.moveTo(M, 49).lineTo(W - M, 49).strokeColor(colors.line).stroke();
    doc.moveTo(M, H - 43).lineTo(W - M, H - 43).strokeColor(colors.line).stroke();
    line('Referência do código', M, H - 33, 'regular', 8, colors.muted);
    font('regular', 8, colors.muted);
    doc.text(i + 1 + ' / ' + count, W - M - 60, H - 33, { width: 60, align: 'right', lineBreak: false });
}
doc.end();
stream.on('finish', () => process.stdout.write('PDF gerado com ' + count + ' páginas.\n'));
