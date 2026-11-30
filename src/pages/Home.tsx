import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Code, Cpu, Globe, Rocket, Shield, LockKeyhole, Network, Server, Terminal, Workflow } from 'lucide-react';
import { CursorDot } from '@/components/CursorDot';
import { FadeIn } from '@/components/FadeIn';
import { Navigation } from '@/components/Navigation';
import { Starfield } from '@/components/Starfield';
import { Prompt, AsciiRule, GlitchText } from '@/components/BlackIce';
import { ServiceRack } from '@/components/ServiceRack';
import { CapabilitiesScroll } from '@/components/CapabilitiesScroll';
import { LaunchGauge } from '@/components/LaunchGauge';
import { OrbitalSystems } from '@/components/OrbitalSystems';
import { AboutSection } from '@/components/AboutSection';
import { useLanguage } from '@/context/LanguageContext';

const terminalServices = [
  { id: '01', icon: Globe, command: 'onion-service --provision', title: { en: 'Private onion service', ru: 'Частный onion-сервис' }, text: { en: 'Your own Tor onion endpoint for privacy-conscious publishing and private service access. Availability and anonymity depend on the full operating environment.', ru: 'Собственный onion-адрес Tor для публикации с фокусом на приватность и частного доступа к сервисам. Доступность и анонимность зависят от всей среды эксплуатации.' } },
  { id: '02', icon: Network, command: 'crypto-service --deploy', title: { en: 'Your own crypto service', ru: 'Собственный криптосервис' }, text: { en: 'A customer-controlled full node for independent blockchain access, validation, and application connectivity. Chain, storage, and operating requirements are scoped first.', ru: 'Полный узел под вашим контролем для независимого доступа к блокчейну, проверки данных и подключения приложений. Сеть, хранилище и требования согласуются заранее.' } },
  { id: '03', icon: Server, command: 'hosting --harden', title: { en: 'Privacy-minded hosting & servers', ru: 'Хостинг и серверы с фокусом на приватность' }, text: { en: 'Managed hosting and isolated server environments with access controls, updates, backups, and clear provider boundaries.', ru: 'Управляемый хостинг и изолированные серверы с контролем доступа, обновлениями, резервными копиями и понятными границами ответственности провайдеров.' } },
  { id: '04', icon: LockKeyhole, command: 'vpn-tunnel --configure', title: { en: 'Private VPN tunnel', ru: 'Частный VPN-туннель' }, text: { en: 'Private connectivity for authorized company devices and home offices, with access scoped to your organization.', ru: 'Частное подключение корпоративных устройств и домашних офисов с доступом, ограниченным потребностями вашей организации.' } },
  { id: '05', icon: Shield, command: 'proxy --configure-policy', title: { en: 'Business proxy infrastructure', ru: 'Прокси-инфраструктура для бизнеса' }, text: { en: 'Proxy setups for approved business workflows, with clear ownership, access policy, and operating limits.', ru: 'Прокси для разрешённых бизнес-процессов с понятными владельцами, политиками доступа и рабочими ограничениями.' } },
  { id: '06', icon: Workflow, command: 'automation --build', title: { en: 'Apps & automation', ru: 'Приложения и автоматизация' }, text: { en: 'Purpose-built internal apps, integrations, and automations that reduce repetitive work and make operations easier.', ru: 'Внутренние приложения, интеграции и автоматизация для сокращения рутины и упрощения рабочих процессов.' } },
];

export default function Home() {
  const { language } = useLanguage();
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.1], [0, 100]);
  const ru = language === 'ru';

  const copy = ru ? {
    eyebrow: 'Разработка сайтов и хостинг', title: 'Создайте свой бизнес', highlight: 'с нами.',
    description: 'Полный цикл услуг — от дизайна до запуска. Мы создаём быстрые и качественные сайты, а также надёжную инфраструктуру, чтобы вы могли сосредоточиться на своём бизнесе.',
    cta: 'Начать', introTitle: 'Вне горизонта событий.',
    introP1: 'Интернет огромен, шумен и постоянно меняется. Чтобы выделиться, нужен не шаблон, а продуманная цифровая система.',
    introP2: 'untr4ced работает на стыке инженерии и дизайна, создавая быстрые, надёжные и масштабируемые цифровые продукты.',
    capabilities: '01 / Возможности', infra: '02 / Инфраструктура', sequence: '03 / Последовательность запуска', work: '04 / Системы', crew: '05 / Удалённая команда',
    terminalEyebrow: 'Системный каталог / доступен для настройки', terminalTitle: 'Ваша инфраструктура. Ваши правила.', terminalIntro: 'От собственного onion-сервиса и криптосервиса до серверов, VPN и автоматизации — спроектируем рабочую систему под ваши задачи.', terminalPrompt: 'untr4ced@control:~$ services --list', terminalNote: 'Это презентационный каталог, а не работающая консоль. Каждая услуга предоставляется в согласованном объёме.',
    capabilityTitle: 'Системы, которые решают реальные задачи.', capabilityIntro: 'Проектируем и сопровождаем не отдельные обещания, а связанный набор сервисов, собранный вокруг ваших требований.', hostingTitle: 'Инфраструктура под вашим контролем.', hostingText: 'Развёртываем частные среды для веб-сервисов, onion-доступа и собственных узлов. Планируем доступ, резервное копирование, обновления и эксплуатацию под конкретную задачу.', hostingPoints: ['Частный хостинг и выделенные серверы', 'Onion-сервисы и собственные криптосервисы', 'VPN-туннели и сегментация доступа', 'Прокси и безопасная конфигурация'], workTitle: 'От приватного доступа до рабочих инструментов.', workText: 'Выбирайте нужные компоненты или объединяйте их в цельную систему: инфраструктура, подключение и программные инструменты.', workCards: [['PRIVATE PRESENCE', 'Onion-сервисы', 'Развёртывание частных onion-эндпоинтов для согласованных сценариев публикации и доступа.'], ['OWNED INFRASTRUCTURE', 'Серверы и узлы', 'Частные серверы, хостинг и собственные узлы выбранных блокчейн-сетей.'], ['CONNECTED WORKSPACE', 'VPN и прокси', 'Частное подключение компании и дома, с доступом по ролям и понятными правилами использования.'], ['BUSINESS AUTOMATION', 'Приложения и процессы', 'Внутренние панели, интеграции и автоматизация повторяющихся задач бизнеса.']],
  } : {
    eyebrow: 'Web Development & Hosting Solutions', title: 'Build Your Business', highlight: 'With Us.',
    description: 'Complete web services from design to deployment. We build stunning, high-performance websites and provide reliable hosting so you can focus on your business.',
    cta: 'Get Started', introTitle: 'Beyond the Event Horizon.',
    introP1: 'The internet is vast, noisy, and constantly changing. Standing out requires more than a template—it requires a complete digital system.',
    introP2: 'untr4ced operates at the intersection of high-performance engineering and thoughtful design, creating fast, resilient, and scalable digital experiences.',
    capabilities: '01 / Capabilities', infra: '02 / Infrastructure', sequence: '03 / Launch Sequence', work: '04 / Orbital Systems', crew: '05 / Remote Crew',
    terminalEyebrow: 'Systems catalog / available to scope', terminalTitle: 'Your infrastructure. Your rules.', terminalIntro: 'From your own onion service and crypto service to private servers, VPN, and automation—we design systems around the way you work.', terminalPrompt: 'untr4ced@control:~$ services --list', terminalNote: 'This is a presentation catalog, not an interactive shell. Each service is delivered within an agreed scope.',
    capabilityTitle: 'Systems built to solve real problems.', capabilityIntro: 'We design and support a connected set of services—not isolated promises—organized around your requirements.', hostingTitle: 'Infrastructure under your control.', hostingText: 'Deploy private environments for web services, onion access, and customer-controlled nodes. We plan access, backups, updates, and operations around the job to be done.', hostingPoints: ['Private hosting and dedicated servers', 'Onion services and your own crypto services', 'VPN tunnels and access segmentation', 'Proxy infrastructure and secure configuration'], workTitle: 'From private presence to practical tools.', workText: 'Select the components you need or combine them into one system: infrastructure, connectivity, and software tools.', workCards: [['PRIVATE PRESENCE', 'Onion services', 'Deploy private onion endpoints for agreed publishing and access use cases.'], ['OWNED INFRASTRUCTURE', 'Servers & nodes', 'Private servers, hosting, and customer-controlled nodes for selected blockchain networks.'], ['CONNECTED WORKSPACE', 'VPN & proxies', 'Private connectivity for company and home, with role-scoped access and clear use policies.'], ['BUSINESS AUTOMATION', 'Apps & workflows', 'Internal dashboards, integrations, and automation for repetitive business tasks.']],
  };

  const capabilityCards = [
    { icon: <Globe className="h-8 w-8" />, title: ru ? 'Onion-сервисы и приватная публикация' : 'Onion services & private publishing', text: ru ? 'Развёртывание частных Tor onion-эндпоинтов для публикации и доступа к согласованным сервисам.' : 'Deploy private Tor onion endpoints for publishing and access to agreed services.' },
    { icon: <Network className="h-8 w-8" />, title: ru ? 'Собственные криптосервисы' : 'Customer-controlled crypto services', text: ru ? 'Настройка и эксплуатация собственных узлов блокчейнов для независимого доступа и интеграции приложений.' : 'Set up and operate your own blockchain nodes for independent access and application integration.' },
    { icon: <Server className="h-8 w-8" />, title: ru ? 'Хостинг и частные серверы' : 'Hosting & private servers', text: ru ? 'Управляемые серверные среды с контролем доступа, обновлениями и резервным копированием.' : 'Managed server environments with access controls, updates, and backups.' },
    { icon: <LockKeyhole className="h-8 w-8" />, title: ru ? 'VPN для компании и дома' : 'VPN for company & home', text: ru ? 'Частные туннели для корпоративных устройств и домашних офисов с доступом по правилам.' : 'Private tunnels for company devices and home offices, governed by access policies.' },
    { icon: <Shield className="h-8 w-8" />, title: ru ? 'Прокси-инфраструктура' : 'Proxy infrastructure', text: ru ? 'Конфигурация прокси для разрешённых бизнес-сценариев с чётким контролем использования.' : 'Proxy configuration for approved business use cases with clear usage controls.' },
    { icon: <Workflow className="h-8 w-8" />, title: ru ? 'Приложения и автоматизация' : 'Apps & automation', text: ru ? 'Внутренние инструменты, интеграции и автоматизация для упрощения ежедневной работы.' : 'Internal tools, integrations, and automation to make everyday work easier.' },
  ];

  return (
    <div className="relative min-h-screen bg-transparent text-white selection:bg-blue-500/30">
      <Starfield /><CursorDot /><Navigation />
      <main className="relative z-10">
        <section className="relative flex h-[100dvh] flex-col items-center justify-center px-4 text-center">
          <motion.div style={{ opacity: heroOpacity, y: heroY }} className="mx-auto mt-20 max-w-5xl">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}>
              <div className="mb-6 flex flex-col items-center gap-3"><Prompt cmd="./untr4ced --init" /><div className="font-mono text-sm uppercase tracking-[0.3em] text-orange-400 md:text-base">{copy.eyebrow}</div></div>
              <h1 className="text-hero-sm mb-8 font-bold"><GlitchText>{copy.title}</GlitchText><br /><span className="bg-gradient-to-r from-white via-gray-300 to-gray-600 bg-clip-text text-transparent">{copy.highlight}</span></h1>
              <p className="measure font-dot normal-case mx-auto mb-12 text-sm leading-relaxed text-gray-400 md:text-base">{copy.description}</p>
              <Link href="/contact" className="btn-cta inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 font-mono text-sm uppercase tracking-widest hover:bg-orange-300 hover:text-black">{copy.cta}<ArrowRight className="h-4 w-4" /></Link>
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }} className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3" aria-hidden="true"><span className="h-12 w-px bg-gradient-to-b from-gray-500 to-transparent" /></motion.div>
        </section>

        <section id="systems" className="border-y border-emerald-400/20 bg-[#030706]/95 py-20 backdrop-blur-md md:py-28">
          <div className="mx-auto max-w-[1600px] px-6 md:px-12">
            <FadeIn><div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.2em] text-emerald-300"><Terminal className="h-4 w-4" />{copy.terminalEyebrow}</div><h2 className="text-fluid-h2 max-w-4xl font-bold tracking-tight"><GlitchText>{copy.terminalTitle}</GlitchText></h2><p className="measure mt-5 font-serif text-lg leading-relaxed text-gray-400">{copy.terminalIntro}</p></FadeIn>
            <FadeIn delay={0.1}><ServiceRack services={terminalServices} language={language} ru={ru} copy={{ terminalNote: copy.terminalNote }} /></FadeIn>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-6 py-32 md:px-12 md:py-48"><div className="grid items-center gap-16 md:grid-cols-2"><FadeIn><h2 className="text-fluid-h2 font-bold tracking-tight"><GlitchText>{copy.introTitle}</GlitchText></h2></FadeIn><FadeIn delay={0.2}><div className="measure space-y-6 font-serif text-xl leading-relaxed text-gray-400 md:text-2xl"><p>{copy.introP1}</p><p>{copy.introP2}</p></div></FadeIn></div></section>

        <CapabilitiesScroll cards={capabilityCards} eyebrow={copy.capabilities} title={copy.capabilityTitle} intro={copy.capabilityIntro} />

        <section id="hosting" className="relative overflow-hidden px-6 py-32 md:px-12 md:py-48"><div className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-900/20 blur-[120px]" /><div className="relative z-10 mx-auto grid max-w-[1600px] items-center gap-20 lg:grid-cols-2"><div><FadeIn><div className="mb-6 flex items-center gap-4"><Prompt cmd="./infra --status" /><span className="font-mono text-[10px] uppercase tracking-widest text-orange-400/60">{copy.infra}</span></div><h2 className="text-fluid-h2-lg mb-8 font-bold tracking-tight"><GlitchText>{copy.hostingTitle}</GlitchText></h2><p className="measure mb-10 font-serif text-xl leading-relaxed text-gray-400">{copy.hostingText}</p><ul className="space-y-4 font-mono text-xs tracking-wide text-gray-300 sm:text-sm">{copy.hostingPoints.map((point) => <li key={point} className="flex items-start gap-3"><Shield className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />{point}</li>)}</ul></FadeIn></div><FadeIn delay={0.3}><div className="border border-white/10 bg-black/70 p-6 font-mono shadow-[0_0_60px_rgba(59,130,246,.08)] sm:p-8"><div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4"><span className="text-xs uppercase tracking-[.18em] text-gray-400">{ru ? 'Панель инфраструктуры' : 'Infrastructure stack'}</span><span className="flex items-center gap-2 text-[10px] uppercase text-emerald-300"><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />{ru ? 'Проектируется' : 'Scoped per project'}</span></div><div className="space-y-4">{[
          { icon: Globe, label: ru ? 'Onion-сервис' : 'Onion service', value: 'TOR / PRIVATE ENDPOINT' },
          { icon: Network, label: ru ? 'Криптосервис' : 'Crypto service', value: 'SELF-HOSTED / CUSTOMER CONTROL' },
          { icon: LockKeyhole, label: 'VPN / Proxy', value: 'PRIVATE CONNECTIVITY' },
          { icon: Workflow, label: ru ? 'Автоматизация' : 'Automation', value: 'APPS / INTEGRATIONS' },
        ].map(({ icon: Icon, label, value }) => <div key={label} className="flex items-center justify-between gap-4 border border-white/10 bg-white/[0.02] px-4 py-4"><span className="flex items-center gap-3 text-sm text-gray-200"><Icon className="h-4 w-4 shrink-0 text-orange-300" />{label}</span><span className="text-right text-[8px] tracking-[.12em] text-gray-500 sm:text-[10px]">{value}</span></div>)}</div><p className="mt-6 border-t border-white/10 pt-5 text-[10px] leading-relaxed text-gray-500">{ru ? 'Конкретные технологии, доступность и сопровождение согласуются в проектном предложении.' : 'Technology choices, availability, and support are defined in the project proposal.'}</p></div></FadeIn></div></section>

        <LaunchGauge ru={ru} eyebrow={copy.sequence} steps={[
          { num: 'T-MINUS 04', title: ru ? 'Изучение' : 'Discovery', text: ru ? 'Уточняем цели, аудиторию и требования.' : 'We clarify goals, audience, and requirements.' },
          { num: 'T-MINUS 03', title: ru ? 'Дизайн' : 'Design', text: ru ? 'Создаём визуальную и пользовательскую систему.' : 'We shape the visual and user experience.' },
          { num: 'T-MINUS 02', title: ru ? 'Инжиниринг' : 'Engineering', text: ru ? 'Реализуем frontend, backend и инфраструктуру.' : 'We build the frontend, backend, and infrastructure.' },
          { num: 'T-MINUS 01', title: ru ? 'Тестирование' : 'Testing', text: ru ? 'Проверяем качество, производительность и безопасность.' : 'We verify quality, performance, and security.' },
          { num: ru ? 'СТАРТ' : 'LIFTOFF', title: ru ? 'Запуск' : 'Deployment', text: ru ? 'Разворачиваем и сопровождаем результат.' : 'We deploy and support the finished system.' },
        ]} />

        <OrbitalSystems cards={copy.workCards} eyebrow={copy.work} title={copy.workTitle} text={copy.workText} ru={ru} />

        <AboutSection />
        <section id="careers" className="relative overflow-hidden border-t border-white/5 bg-black/40 px-6 py-32 md:px-12 md:py-44"><div className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" aria-hidden="true" /><div className="relative mx-auto max-w-[1600px]"><FadeIn><div className="mb-16 flex items-center gap-4"><Prompt cmd="./crew --recruit" /><span className="font-mono text-[10px] uppercase tracking-widest text-orange-400/60">{copy.crew}</span></div></FadeIn>
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <FadeIn>
              <div>
                <span className="mb-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-orange-200"><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />{ru ? 'Набор открыт' : 'Hiring remotely'}</span>
                <h2 className="text-fluid-h2-lg mb-7 font-bold tracking-tight"><GlitchText>{ru ? 'Стройте из любой точки.' : 'Build from any orbit.'}</GlitchText></h2>
                <p className="measure font-serif text-xl leading-relaxed text-gray-400">{ru ? 'Мы ищем внимательных удалённых специалистов, которым важны качество и детали.' : 'We are looking for thoughtful remote builders who care about quality and detail.'}</p>
                <Link href="/apply" className="btn-cta mt-10 inline-flex items-center gap-4 border-b border-white/40 pb-3 font-mono text-xs uppercase tracking-[0.2em] text-orange-200 hover:text-orange-300">{ru ? 'Отправить координаты' : 'Send your coordinates'}<ArrowRight className="h-4 w-4" /></Link>
              </div>
            </FadeIn>

            {/* access-grant recruiting — standalone cards, stamp-slam on hover */}
            <FadeIn delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Code, title: ru ? 'Frontend-инженер' : 'Frontend engineer', id: 'TNX-FE-01', lvl: 'LVL-3' },
                  { icon: Server, title: ru ? 'Backend-инженер' : 'Backend engineer', id: 'TNX-BE-02', lvl: 'LVL-4' },
                  { icon: Cpu, title: ru ? 'Platform-инженер' : 'Platform engineer', id: 'TNX-PF-03', lvl: 'LVL-5' },
                  { icon: LockKeyhole, title: ru ? 'Открытая заявка' : 'Open application', id: 'TNX-XX-04', lvl: 'LVL-?' },
                ].map((r) => (
                  <Link key={r.id} href="/apply" className="access-card group relative overflow-hidden border border-emerald-300/20 bg-[#050908]/90 p-5 font-mono backdrop-blur-sm transition-colors duration-300 hover:border-orange-400/50">
                    {/* clearance stamp — punches down on hover */}
                    <span className="access-ring" aria-hidden="true" />
                    <span className="access-stamp pointer-events-none absolute right-3 top-3 z-10 border-2 border-red-500/70 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-red-400/90">
                      {ru ? 'допуск: ожидание' : 'clearance: pending'}
                    </span>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center border border-emerald-300/30 bg-black/50 transition-colors group-hover:border-emerald-300/70"><r.icon className="h-4 w-4 text-emerald-300/70 transition-colors group-hover:text-emerald-200" /></span>
                      <span className="text-[9px] uppercase tracking-[0.16em] text-emerald-300/50">{ru ? 'доступ' : 'access-id'}: {r.id}</span>
                    </div>
                    <h3 className="mb-3 text-lg text-orange-200 transition-colors group-hover:text-orange-300">{r.title}</h3>
                    <div className="mb-4 h-2.5 w-28 bg-emerald-300/15" aria-hidden="true" />
                    <div className="flex items-center justify-between border-t border-emerald-300/10 pt-3 text-[9px] uppercase tracking-[0.14em]">
                      <span className="text-emerald-300/50">{ru ? 'допуск' : 'clearance'} · {r.lvl}</span>
                      <span className="text-emerald-300/40 transition-colors group-hover:text-emerald-300/90">{ru ? 'запросить →' : 'request access →'}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </div></section>

        <section className="border-t border-white/5 bg-black/50 py-32 text-center backdrop-blur-md"><div className="bi-hazard mb-20" /><FadeIn><div className="mx-auto mb-8 max-w-2xl px-6"><AsciiRule label={ru ? 'КОНЕЦ ПЕРЕДАЧИ' : 'END OF TRANSMISSION'} /></div><Rocket className="mx-auto mb-6 h-8 w-8 text-orange-400" /><h2 className="text-fluid-h1 mb-8 font-bold tracking-tight text-orange-200 text-glow-crimson"><GlitchText>{ru ? 'Готовы к запуску?' : 'Ready to Launch?'}</GlitchText></h2><p className="measure mx-auto mb-12 font-serif text-xl text-gray-400">{ru ? 'Давайте обсудим, как мы можем помочь вашему проекту.' : 'Let’s discuss how we can help your project.'}</p><Link href="/contact" className="btn-cta inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 font-mono text-sm uppercase tracking-widest hover:bg-orange-300 hover:text-black">{ru ? 'Запланировать консультацию' : 'Schedule Consultation'}<ArrowRight className="h-4 w-4" /></Link></FadeIn></section>
      </main>
    </div>
  );
}
