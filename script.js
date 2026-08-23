// Nexora Dynamic Scripts

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Ícones Lucide
    if (window.lucide) {
        lucide.createIcons();
    }

    // Toggle de Tema (Dark / Light Mode)
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
        });
    }

    // Renderizar Serviços Dinamicamente
    renderServices();

    // Renderizar Cursos Dinamicamente
    renderCourses();
});

// Dados dos Serviços
const servicos = [
    {
        icon: 'code',
        title: 'Desenvolvimento Web Profissional',
        desc: 'Criação de sites institucionais, plataformas e e-commerce modernos e otimizados.'
    },
    {
        icon: 'smartphone',
        title: 'Apps Móveis Nativos',
        desc: 'Desenvolvimento de aplicações para iOS e Android com alto desempenho.'
    },
    {
        icon: 'shield-check',
        title: 'Sistemas Corporativos Seguros',
        desc: 'Sistemas sob medida para automação empresarial e gestão estratégica.'
    },
    {
        icon: 'bot',
        title: 'Soluções em Inteligência Artificial',
        desc: 'Integração de modelos inteligentes para análise de dados e processos automáticos.'
    },
    {
        icon: 'wrench',
        title: 'Manutenção & Suporte Técnico',
        desc: 'Remoção de malware, otimização de programas e backup/recuperação de dados.'
    },
    {
        icon: 'heart-handshake',
        title: 'Tecnologia Social',
        desc: 'Projetos focados em resolver desafios comunitários e gerar impacto positivo.'
    }
];

function renderServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    if (!servicesGrid) return;

    servicesGrid.innerHTML = servicos.map(s => `
        <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-nexora-green/50 transition-all">
            <div class="p-3 bg-nexora-green/10 text-nexora-green w-fit rounded-xl mb-4">
                <i data-lucide="${s.icon}" class="w-6 h-6"></i>
            </div>
            <h3 class="font-bold text-lg mb-2">${s.title}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400">${s.desc}</p>
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

// Dados dos Cursos
const cursosData = [
    {
        modalidade: 'Aulas na Sua Casa',
        subtitulo: 'Atendimento presencial personalizado com notebook',
        icon: 'home',
        iconColor: 'emerald',
        opcoes: [
            { titulo: 'Informática Básica', detalhe: '10 Aulas (1h) • Word, Excel, PowerPoint, Internet', preco: '1.299,99 MT' },
            { titulo: 'Programação Web', detalhe: '17 Aulas (1h30) • HTML, CSS, JavaScript + Certificado', preco: '1.999,99 MT' }
        ]
    },
    {
        modalidade: 'Cursos 100% Online',
        subtitulo: 'Estude de onde estiver, no seu próprio ritmo',
        icon: 'globe',
        iconColor: 'sky',
        opcoes: [
            { titulo: 'Informática Básica Online', detalhe: '4 Semanas • Vídeos + Suporte via WhatsApp', preco: '799,99 MT' },
            { titulo: 'Programação Web Online', detalhe: '4 Semanas • Vídeos + Projetos + Portfólio', preco: '1.499,99 MT' }
        ]
    }
];

function renderCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    if (!coursesGrid) return;

    coursesGrid.innerHTML = cursosData.map(c => `
        <div class="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-nexora-green/50 transition-all">
            <div class="flex items-center gap-3 mb-6">
                <span class="p-3 bg-${c.iconColor}-500/10 text-${c.iconColor}-500 rounded-xl">
                    <i data-lucide="${c.icon}" class="w-6 h-6"></i>
                </span>
                <div>
                    <h3 class="text-xl font-bold">${c.modalidade}</h3>
                    <p class="text-xs text-slate-500">${c.subtitulo}</p>
                </div>
            </div>
            <div class="space-y-4">
                ${c.opcoes.map(op => `
                    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center gap-4">
                        <div>
                            <h4 class="font-semibold">${op.titulo}</h4>
                            <p class="text-xs text-slate-500">${op.detalhe}</p>
                        </div>
                        <span class="text-nexora-green font-bold whitespace-nowrap">${op.preco}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}
