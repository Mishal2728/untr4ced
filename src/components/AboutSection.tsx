import { Eye, KeyRound, ShieldCheck, MessageSquareText } from 'lucide-react';

import { GlitchText, Prompt } from '@/components/BlackIce';
import { FadeIn } from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';

// ─────────────────────────────────────────────────────────────────────────────
// EDIT ME — all About copy lives here (EN + RU). Change text freely; the layout
// adapts. Keep `principles` to 4 items for the 2×2 grid (any count works).
// ─────────────────────────────────────────────────────────────────────────────
const ABOUT = {
  en: {
    eyebrow: 'About / who we are',
    title: 'Built by people who’d rather stay untr4ced.',
    intro: [
      'untr4ced is a small, privacy-first studio of developers and infrastructure engineers. We design and build websites, then run the systems behind them — hosting, private networks, onion services and automation.',
      'We work for people who want speed, security and control without handing their data to a dozen third parties. Every project is scoped in plain language, built with care and handed over properly.',
    ],
    principles: [
      { title: 'privacy by default', text: 'No trackers, no ad pixels, minimal data. This site sets no cookies — we build yours the same way.' },
      { title: 'you own it', text: 'Code, domains, servers and credentials are yours. Full handover, no lock-in, no hostage hosting.' },
      { title: 'security first', text: 'Hardened configs, least-privilege access, encrypted transport and backups from day one.' },
      { title: 'straight talk', text: 'Fixed quotes, clear scope and a direct line to the people actually doing the work.' },
    ],
  },
  ru: {
    eyebrow: 'О нас / кто мы',
    title: 'Сделано теми, кто предпочитает оставаться незамеченным.',
    intro: [
      'untr4ced — небольшая студия разработчиков и инженеров инфраструктуры, для которой приватность на первом месте. Мы проектируем и создаём сайты, а затем обслуживаем системы за ними — хостинг, частные сети, onion-сервисы и автоматизацию.',
      'Мы работаем для тех, кому важны скорость, безопасность и контроль — без передачи данных десятку третьих сторон. Каждый проект описываем простым языком, делаем аккуратно и передаём полностью.',
    ],
    principles: [
      { title: 'приватность по умолчанию', text: 'Без трекеров и рекламных пикселей, минимум данных. Этот сайт не ставит cookie — ваш сделаем так же.' },
      { title: 'всё принадлежит вам', text: 'Код, домены, серверы и доступы — ваши. Полная передача, без привязки и «заложников».' },
      { title: 'безопасность прежде всего', text: 'Защищённые конфигурации, минимальные права доступа, шифрование и резервные копии с первого дня.' },
      { title: 'честный разговор', text: 'Фиксированная цена, понятный объём работ и прямая связь с теми, кто делает проект.' },
    ],
  },
} as const;

const ICONS = [Eye, KeyRound, ShieldCheck, MessageSquareText];

export function AboutSection() {
  const { language } = useLanguage();
  const c = ABOUT[language === 'ru' ? 'ru' : 'en'];

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 md:py-28">
      <FadeIn>
        <div className="mb-6 flex items-center gap-4">
          <Prompt cmd="whoami" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-orange-400/60">{c.eyebrow}</span>
        </div>
        <div className="crt-screen overflow-hidden border border-emerald-300/20 bg-[#030504] font-mono">
          <div className="crt-bar" aria-hidden="true" />
          <div className="flex items-center justify-between border-b border-emerald-300/15 bg-emerald-300/[0.04] px-5 py-2.5 text-[10px] uppercase tracking-[0.2em]">
            <span className="text-emerald-100/50">untr4ced // about.txt</span>
            <span className="text-emerald-300/60">cat about.txt</span>
          </div>
          <div className="grid gap-10 px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:py-10">
            <div>
              <h2 id="about-title" className="mb-6 text-4xl font-bold leading-[0.95] tracking-tight text-white md:text-5xl">
                <GlitchText>{c.title}</GlitchText>
              </h2>
              {c.intro.map((p) => (
                <p key={p} className="mb-4 max-w-xl text-sm normal-case leading-relaxed text-gray-400 last:mb-0">{p}</p>
              ))}
            </div>
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {c.principles.map((item, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <li key={item.title} className="border-l-2 border-orange-400/30 pl-5 transition-colors hover:border-orange-400/70">
                    <div className="mb-2 flex items-center gap-2 text-[12px] text-emerald-300">
                      <Icon className="h-3.5 w-3.5 text-orange-300/80" aria-hidden="true" />
                      <span className="text-emerald-100/40">--</span>{item.title}
                    </div>
                    <p className="text-[13px] normal-case leading-relaxed text-gray-500">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
