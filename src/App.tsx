import { useEffect, useState } from 'react'

type IconName = 'arrow' | 'globe' | 'layers' | 'chart' | 'workflow' | 'code' | 'database' | 'wrench' | 'mail' | 'phone' | 'linkedin' | 'check'
type Project = { title: string; category: string; description: string; href?: string; tags: string[]; kind: string; status: 'Publicado' | 'Em atualização' }

const projects: Project[] = [
  { title: 'Barbearia Nexus', category: 'Aplicativo · Publicado', description: 'Plataforma para conectar clientes, barbeiros e gestão com agendamentos, autenticação e leitura de QR code.', href: 'https://app-barbearia-nexus.vercel.app', tags: ['React Native', 'Expo', 'TypeScript', 'Firebase'], kind: 'nexus', status: 'Publicado' },
  { title: 'Imagem Norte', category: 'Website · Publicado', description: 'Presença digital para apresentar a marca, seus serviços e facilitar o contato com clientes.', href: 'https://imagemnorte.vercel.app', tags: ['Website', 'UI', 'Vercel'], kind: 'imagem', status: 'Publicado' },
  { title: 'Green Innovation', category: 'Projeto · Em atualização', description: 'Case em preparação. Em breve, mais detalhes sobre o desafio, a solução e as tecnologias utilizadas.', tags: ['Sustentabilidade', 'Web'], kind: 'green', status: 'Em atualização' },
  { title: 'Tour Miami', category: 'Projeto · Em atualização', description: 'Case em preparação. A apresentação completa será publicada quando o projeto estiver disponível.', tags: ['Turismo', 'Web'], kind: 'miami', status: 'Em atualização' },
  { title: 'Sites para empresas', category: 'Especialidade', description: 'Experiências web responsivas para apresentar serviços, fortalecer marcas e gerar novas oportunidades.', tags: ['Landing pages', 'SEO', 'Web'], kind: 'web', status: 'Em atualização' },
  { title: 'Sistemas administrativos', category: 'Especialidade', description: 'Interfaces para organizar operações, visualizar informações e simplificar tarefas do dia a dia.', tags: ['Sistemas', 'Dashboards', 'Dados'], kind: 'systems', status: 'Em atualização' },
]

const services: { icon: IconName; title: string; description: string }[] = [
  { icon: 'globe', title: 'Sites institucionais e landing pages', description: 'Sites responsivos que apresentam seu negócio com clareza e transformam visitas em conversas.' },
  { icon: 'layers', title: 'Sistemas personalizados', description: 'Aplicações alinhadas aos processos da sua empresa, com foco em organização e eficiência.' },
  { icon: 'chart', title: 'Dashboards e análise de dados', description: 'Informações organizadas em painéis para apoiar decisões com mais contexto.' },
  { icon: 'workflow', title: 'Automação de processos', description: 'Menos tarefas repetitivas e fluxos digitais mais simples para sua equipe.' },
]

const techGroups = [
  { title: 'Front-end', icon: 'code' as const, items: ['React', 'TypeScript', 'HTML & CSS', 'JavaScript'] },
  { title: 'Back-end', icon: 'layers' as const, items: ['.NET', 'C#', 'APIs REST'] },
  { title: 'Banco de dados', icon: 'database' as const, items: ['SQL Server', 'PostgreSQL', 'Firebase'] },
  { title: 'Ferramentas e infraestrutura', icon: 'wrench' as const, items: ['Git & GitHub', 'Vercel', 'Expo', 'Figma'] },
]

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const }
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/><path d="M17 6h3v3"/></>,
    workflow: <><rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="14" width="7" height="6" rx="1"/><path d="M10 7h3a2 2 0 0 1 2 2v5M12 17h2"/></>,
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
    wrench: <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L15 12l-3-3 2.7-2.7Z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone: <><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M11 18h2"/></>,
    linkedin: <><path d="M4 9v11M4 4v.01M9 20v-7a4 4 0 0 1 8 0v7M9 10v10"/><rect x="2" y="2" width="20" height="20" rx="4"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Eyebrow({ children, index }: { children: React.ReactNode; index: string }) {
  return <div className="eyebrow"><span>{index}</span><i aria-hidden="true" />{children}</div>
}

function ProjectArtwork({ kind }: { kind: string }) {
  return <div className={`project-art art-${kind}`} aria-hidden="true">
    {kind === 'nexus' ? <div className="barber-screen"><span className="screen-kicker">NEXUS · BOOKING</span><strong>Seu próximo<br/><em>corte começa aqui.</em></strong><span className="screen-cta">Agendar horário <Icon name="arrow" size={14}/></span><div className="screen-orb">N</div></div> : null}
    {kind === 'imagem' ? <div className="imagem-screen"><span className="screen-kicker">IMAGEM NORTE</span><strong>Uma marca.<br/>Uma presença<br/><em>que fica.</em></strong><span className="imagem-line"/></div> : null}
    {kind === 'green' ? <div className="concept-screen green-screen"><span className="screen-kicker">GREEN / INNOVATION</span><strong>Future<br/><em>in balance.</em></strong><span className="concept-orbit"/></div> : null}
    {kind === 'miami' ? <div className="concept-screen miami-screen"><span className="screen-kicker">MIAMI · CITY GUIDE</span><strong>Find your<br/><em>own escape.</em></strong><div className="miami-sun"/></div> : null}
    {kind === 'web' ? <div className="browser-mock"><div className="mock-bar"><i/><i/><i/><span>empresa.com.br</span></div><div className="mock-layout"><span/><strong>Seu negócio,<br/>em outro nível.</strong><i/></div></div> : null}
    {kind === 'systems' ? <div className="dashboard-mock"><div className="dash-side"><b>LN</b><i/><i/><i/></div><div className="dash-content"><span>VISÃO GERAL</span><strong>Dashboard</strong><div className="dash-stats"><i/><i/><i/></div><div className="dash-chart"><b/><b/><b/><b/><b/><b/><b/></div></div></div> : null}
  </div>
}

function ProjectCard({ project }: { project: Project }) {
  const content = <><ProjectArtwork kind={project.kind}/><div className="project-info"><div><span className="project-type">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p></div><span className="project-arrow"><Icon name={project.href ? 'arrow' : 'check'} size={18}/></span></div><div className="project-bottom"><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.href ? <span className="project-link-label">Visualizar <Icon name="arrow" size={14}/></span> : <span className="project-status">Case em atualização</span>}</div></>
  return project.href ? <a className="project-card reveal" href={project.href} target="_blank" rel="noreferrer" aria-label={`Visualizar projeto ${project.title} em nova aba`}>{content}</a> : <article className="project-card reveal" aria-label={`${project.title}, ${project.status}`}>{content}</article>
}

function ServiceCard({ icon, title, description, index }: { icon: IconName; title: string; description: string; index: string }) {
  return <article className="service-card reveal"><div className="service-card-top"><span className="service-icon"><Icon name={icon}/></span><span className="service-number">{index}</span></div><h3>{title}</h3><p>{description}</p><a href="#contato" aria-label={`Conversar sobre ${title}`}>Vamos conversar <Icon name="arrow" size={15}/></a></article>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return <><div className="noise" aria-hidden="true"/><header className="site-header"><a className="brand" href="#inicio" onClick={closeMenu} aria-label="Luan Nascimento, início"><span className="brand-mark">LN</span><span className="brand-name"><strong>LUAN NASCIMENTO</strong><small>TECNOLOGIA E SOLUÇÕES</small></span></a><button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(value => !value)}><span/><span/><span/></button><nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Navegação principal"><a href="#inicio" onClick={closeMenu}>Início</a><a href="#servicos" onClick={closeMenu}>Serviços</a><a href="#projetos" onClick={closeMenu}>Projetos</a><a href="#sobre" onClick={closeMenu}>Sobre</a><a className="nav-contact" href="#contato" onClick={closeMenu}>Solicitar orçamento <Icon name="arrow" size={15}/></a></nav></header>
    <main><section id="inicio" className="hero section-wrap"><div className="hero-copy"><Eyebrow index="01">Tecnologia & soluções digitais</Eyebrow><h1>Tecnologia que transforma ideias em <em>soluções digitais.</em></h1><p className="hero-lead">Desenvolvimento de sites profissionais e sistemas personalizados para empresas que desejam crescer e modernizar seus processos.</p><div className="hero-actions"><a className="button button-primary" href="#projetos">Conhecer projetos <Icon name="arrow" size={16}/></a><a className="button button-ghost" href="#contato">Solicitar orçamento</a></div><div className="hero-proof"><span className="proof-mark"><Icon name="check" size={14}/></span><span>Soluções digitais pensadas para negócios reais</span></div></div><div className="hero-visual" aria-label="Prévia de uma interface digital"><div className="hero-glow"/><div className="hero-window"><div className="hero-window-top"><div className="window-controls"><i/><i/><i/></div><span>luannascimento.dev</span><span className="window-lock">LN / DIGITAL</span></div><div className="hero-window-body"><span className="mock-eyebrow">TECNOLOGIA E SOLUÇÕES</span><div className="mock-headline">Ideias com<br/><em>futuro.</em></div><div className="mock-divider"/><div className="mock-row"><span>Sites & sistemas</span><span>01 / 04</span></div><div className="mock-visual-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div></div><div className="hero-float-card"><span className="float-icon"><Icon name="layers" size={19}/></span><span><strong>Do conceito à entrega</strong><small>Uma parceria em cada etapa</small></span></div><span className="hero-index">LN — 2026</span></div></section>
      <section id="servicos" className="section-wrap services-section"><div className="section-heading"><div><Eyebrow index="02">O que posso desenvolver</Eyebrow><h2>Especialidades para<br/><em>fazer acontecer.</em></h2></div><p>Tecnologia alinhada às necessidades do seu negócio — da primeira conversa até a entrega.</p></div><div className="service-grid">{services.map((service,index) => <ServiceCard key={service.title} {...service} index={`0${index+1}`}/>)}</div></section>
      <section id="projetos" className="section-wrap projects-section"><div className="section-heading"><div><Eyebrow index="03">Trabalho em destaque</Eyebrow><h2>Projetos <em>desenvolvidos.</em></h2></div><p>Projetos publicados e cases em preparação. Cada solução começa entendendo o que precisa funcionar melhor.</p></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.title} project={project}/>)}</div></section>
      <section id="sobre" className="section-wrap about-section"><div className="about-heading"><Eyebrow index="04">Minha trajetória</Eyebrow><h2>Tecnologia com propósito.<br/><em>Experiência com contexto.</em></h2></div><div className="about-grid"><div className="about-copy"><p className="about-lead">Sou Luan Nascimento, profissional de tecnologia com formação em Análise e Desenvolvimento de Sistemas e experiência em desenvolvimento, sistemas e suporte de TI.</p><p>Atuo com desenvolvimento .NET e banco de dados, conectando conhecimento técnico à realidade das empresas. Gosto de entender o processo antes de propor a ferramenta — para criar soluções úteis, claras e que possam evoluir junto com o negócio.</p><a className="text-link" href="#contato">Conheça minha trajetória <Icon name="arrow" size={15}/></a></div><div className="timeline"><div className="timeline-item"><span className="timeline-marker"/><div><span className="timeline-label">FORMAÇÃO</span><h3>Análise e Desenvolvimento de Sistemas</h3><p>Base em desenvolvimento de software, sistemas e tecnologia.</p></div></div><div className="timeline-item"><span className="timeline-marker"/><div><span className="timeline-label">EXPERIÊNCIA</span><h3>Desenvolvimento .NET & Sistemas</h3><p>Experiência prática com desenvolvimento e manutenção de soluções.</p></div></div><div className="timeline-item"><span className="timeline-marker"/><div><span className="timeline-label">TRAJETÓRIA</span><h3>Banco de dados & Suporte de TI</h3><p>Vivência com dados, atendimento técnico e resolução de problemas.</p></div></div></div></div></section>
      <section className="section-wrap technology-section"><div className="section-heading"><div><Eyebrow index="05">Caixa de ferramentas</Eyebrow><h2>Tecnologias que <em>conectam.</em></h2></div><p>Ferramentas escolhidas conforme o desafio, com atenção a qualidade, manutenção e evolução.</p></div><div className="tech-grid">{techGroups.map(group => <article className="tech-group reveal" key={group.title}><div className="tech-group-title"><Icon name={group.icon}/><h3>{group.title}</h3></div><div className="tech-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></section>
      <section id="contato" className="section-wrap contact-section"><div className="contact-card"><div className="contact-decoration" aria-hidden="true">LN</div><div className="contact-content"><Eyebrow index="06">Vamos construir juntos</Eyebrow><h2>Tem um projeto em mente?<br/><em>Vamos tirar sua ideia do papel.</em></h2><p>Conte um pouco do que você precisa. Vamos conversar sobre a melhor solução para o seu negócio.</p><div className="contact-actions"><a className="button button-primary" href="https://contate.me/5591993500368" target="_blank" rel="noreferrer"><Icon name="phone" size={16}/> WhatsApp <Icon name="arrow" size={15}/></a><a className="button button-ghost" href="mailto:luangabrielsn05@gmail.com"><Icon name="mail" size={16}/> E-mail</a><a className="button button-ghost" href="https://www.linkedin.com" target="_blank" rel="noreferrer"><Icon name="linkedin" size={16}/> LinkedIn</a></div></div></div></section>
    </main><footer><a className="footer-brand" href="#inicio">LN<span>.</span></a><p>LUAN NASCIMENTO · TECNOLOGIA E SOLUÇÕES</p><a className="back-top" href="#inicio">Voltar ao topo <Icon name="arrow" size={14}/></a></footer></>
}
