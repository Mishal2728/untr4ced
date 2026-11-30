import { ArrowRight, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'wouter';

import { CursorDot } from '@/components/CursorDot';
import { FadeIn } from '@/components/FadeIn';
import { Navigation } from '@/components/Navigation';
import { Starfield } from '@/components/Starfield';
import { Prompt, GlitchText } from '@/components/BlackIce';
import { RollingPrice } from '@/components/RollingPrice';
import { useLanguage } from '@/context/LanguageContext';
import { CURRENCIES, useCurrency, type Prices } from '@/lib/currency';

const plans = [
  { name: { en: 'Signal', ru: 'Сигнал' }, code: 'TIER / 01', price: { USD: 159, INR: 14999, RUB: 12990 }, period: { en: 'Project', ru: 'Проект' }, description: { en: 'A clear, high-converting digital presence for an early-stage idea.', ru: 'Чёткое цифровое присутствие для нового проекта.' }, features: { en: ['Custom design', 'Responsive frontend', 'Performance optimization', 'SEO foundation', 'Deployment assistance'], ru: ['Индивидуальный дизайн', 'Адаптивный frontend', 'Оптимизация производительности', 'Базовое SEO', 'Помощь с запуском'] } },
  { name: { en: 'Core', ru: 'Ядро' }, code: 'TIER / 02', price: { USD: 459, INR: 42999, RUB: 37990 }, period: { en: 'Project', ru: 'Проект' }, description: { en: 'A complete application built to support real business operations.', ru: 'Полноценное приложение для реальных бизнес-процессов.' }, features: { en: ['Everything in Signal', 'Full-stack development', 'Database architecture', 'API integrations', 'Admin dashboard', '3 months support'], ru: ['Всё из Signal', 'Full-stack разработка', 'Архитектура базы данных', 'Интеграции API', 'Админ-панель', '3 месяца поддержки'] }, featured: true },
  { name: { en: 'Orbit', ru: 'Орбита' }, code: 'TIER / 03', price: { USD: 859, INR: 79999, RUB: 70990 }, period: { en: 'Project', ru: 'Проект' }, description: { en: 'Managed infrastructure and a complete system for continued growth.', ru: 'Управляемая инфраструктура и система для дальнейшего роста.' }, features: { en: ['Everything in Core', 'Hosting setup', 'DDoS protection', 'Monitoring', 'Security review', 'Training and handover'], ru: ['Всё из Core', 'Настройка хостинга', 'Защита от DDoS', 'Мониторинг', 'Проверка безопасности', 'Обучение и передача'] } },
];

// Add-ons for website projects — INR/RUB are fixed, rounded prices like the tiers.
const ADDONS: { id: string; name: { en: string; ru: string }; desc: { en: string; ru: string }; price: Prices; hourly?: boolean }[] = [
  { id: 'revision', name: { en: 'Additional Revision Round', ru: 'Дополнительный раунд правок' }, desc: { en: 'Extra design or code review cycle', ru: 'Дополнительный цикл проверки дизайна или кода' }, price: { USD: 49, INR: 4499, RUB: 3990 } },
  { id: 'support', name: { en: 'Extended Support (1 Month)', ru: 'Расширенная поддержка (1 месяц)' }, desc: { en: 'Post-launch maintenance & minor fixes', ru: 'Обслуживание после запуска и мелкие правки' }, price: { USD: 99, INR: 8999, RUB: 7990 } },
  { id: 'perf-audit', name: { en: 'Performance & Speed Audit', ru: 'Аудит производительности и скорости' }, desc: { en: 'Full Core Web Vitals & SEO analysis', ru: 'Полный анализ Core Web Vitals и SEO' }, price: { USD: 149, INR: 13999, RUB: 12490 } },
  { id: 'hardening', name: { en: 'Security Hardening & SSL Setup', ru: 'Усиление безопасности и настройка SSL' }, desc: { en: 'Vulnerability audit & security header configuration', ru: 'Аудит уязвимостей и настройка заголовков безопасности' }, price: { USD: 199, INR: 18499, RUB: 16490 } },
  { id: 'custom-dev', name: { en: 'Custom Feature Development', ru: 'Кастомная разработка функций' }, desc: { en: 'Additional custom feature requests', ru: 'Разработка дополнительных функций по запросу' }, price: { USD: 45, INR: 4199, RUB: 3690 }, hourly: true },
  { id: 'handover', name: { en: 'Team Training & Handover Call', ru: 'Обучение команды и передаточный звонок' }, desc: { en: '1-on-1 walkthrough & administration docs', ru: 'Индивидуальный разбор и документация по администрированию' }, price: { USD: 129, INR: 11999, RUB: 10490 } },
];

const FAQ: { q: { en: string; ru: string }; a: { en: string; ru: string } }[] = [
  { q: { en: 'Do you offer custom pricing?', ru: 'Вы предлагаете индивидуальные цены?' }, a: { en: 'Yes. Our listed packages cover website projects. For hosting, servers, onion services, crypto services, VPN, proxies, automation or unique requirements, contact us with your scope and we will prepare a custom quote.', ru: 'Да. Наши пакеты относятся к разработке веб-сайтов. Для хостинга, серверов, onion-сервисов, криптосервисов, VPN, прокси, автоматизации или нестандартных задач свяжитесь с нами — мы подготовим индивидуальный расчёт.' } },
  { q: { en: "What's included in support?", ru: 'Что входит в поддержку?' }, a: { en: 'Included support covers deployment, training, and bug fixes. Extended support adds ongoing maintenance, monitoring, and feature requests.', ru: 'Поддержка включает развёртывание, обучение и исправление ошибок. Расширенная поддержка добавляет регулярное обслуживание, мониторинг и запросы на новые функции.' } },
  { q: { en: 'Can I upgrade mid-project?', ru: 'Можно ли расширить проект по ходу?' }, a: { en: 'Absolutely. If you start with Signal and want to add Core features, we adjust the scope and timeline accordingly.', ru: 'Да. Если вы начинаете с пакета Signal и хотите добавить возможности Core, мы подстроим объём и сроки.' } },
  { q: { en: 'Do you offer retainers?', ru: 'Вы предлагаете абонентское обслуживание?' }, a: { en: 'Yes. For post-launch maintenance, ongoing feature development, or managed hosting, we offer monthly retainer agreements.', ru: 'Да. Для поддержки после запуска, развития функций и управляемого хостинга доступны ежемесячные договоры.' } },
  { q: { en: 'What payment terms do you offer?', ru: 'Какие условия оплаты?' }, a: { en: 'Typically 50% upfront to kick off, 50% on delivery. Custom payment plans available for larger projects.', ru: 'Обычно 50% предоплата для старта и 50% при сдаче. Для крупных проектов возможны индивидуальные схемы.' } },
  { q: { en: 'How long does each tier take?', ru: 'Сколько времени занимает каждый тариф?' }, a: { en: 'Signal: 4-6 weeks. Core: 8-12 weeks. Orbit: 12-16 weeks. Timelines scale with complexity and revisions.', ru: 'Signal: 4–6 недель. Core: 8–12 недель. Orbit: 12–16 недель. Сроки зависят от сложности и количества правок.' } },
];

const slug = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const VERSIONS = ['1.0.4', '2.4.1', '3.2.0'];

export default function Pricing() {
  const { language } = useLanguage();
  const ru = language === 'ru';
  const featuredIdx = plans.findIndex((p) => p.featured);
  const [sel, setSel] = useState(featuredIdx < 0 ? 0 : featuredIdx);
  const [currency, setCurrency] = useCurrency(ru);
  const current = plans[sel];
  const pkg = slug(current.name.en);
  return (
    <div className="relative min-h-screen bg-transparent text-white selection:bg-blue-500/30"><Starfield /><CursorDot /><Navigation /><main className="relative z-10 pt-20">
      <section className="mx-auto max-w-[1600px] px-6 pb-14 pt-20 md:px-12 md:pb-16 md:pt-28"><FadeIn><div className="mb-6 flex items-center gap-4"><Prompt cmd="./pricing --tiers" /><span className="font-mono text-[10px] uppercase tracking-[0.3em] text-orange-400/60">{ru ? 'Цены и тарифы' : 'Pricing & Plans'}</span></div><h1 className="text-fluid-h1 max-w-5xl font-bold tracking-tighter"><GlitchText>{ru ? 'Инвестируйте в свою' : 'Invest in Your'}</GlitchText><br /><span className="bg-gradient-to-r from-white via-gray-300 to-gray-600 bg-clip-text text-transparent">{ru ? 'цифровую орбиту.' : 'Digital Orbit.'}</span></h1><p className="measure text-body-soft mt-10 font-serif text-xl leading-relaxed md:text-2xl">{ru ? 'Прозрачные пакеты для разработки веб-сайтов.' : 'Transparent packages for website projects.'}</p></FadeIn></section>
      <section className="mx-auto max-w-[1600px] px-6 pb-12 md:px-12 md:pb-16">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-8">
      {/* ---- left: main pricing ---- */}
      <FadeIn>
        {/* scope notice: prices are for websites only */}
        <div className="mb-6 flex flex-col gap-4 border border-orange-400/30 bg-orange-400/[0.04] p-5 font-mono sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="text-[13px] leading-relaxed">
            <div className="mb-1.5 text-[10px] uppercase tracking-[.18em] text-orange-300/80">
              <span className="text-orange-300/50"># </span>{ru ? 'обратите внимание' : 'scope notice'}
            </div>
            <p className="normal-case text-white/85">
              {ru ? 'Эти цены относятся только к разработке веб-сайтов.' : 'These prices apply to website projects only.'}
            </p>
            <p className="mt-1 normal-case text-gray-400">
              {ru
                ? 'Хостинг, серверы, onion-сервисы, криптосервисы, VPN, прокси, автоматизация и другие услуги — свяжитесь с нами, и мы подготовим расчёт.'
                : 'For hosting, servers, onion services, crypto services, VPN, proxies, automation, and every other service, contact us for a quote.'}
            </p>
          </div>
          <Link href="/contact#contact-form" className="btn-cta inline-flex shrink-0 items-center justify-center gap-2 border border-orange-400/40 px-5 py-3 text-xs uppercase tracking-widest text-orange-200 hover:border-orange-300 hover:text-orange-100">
            [ {ru ? 'запросить цену' : 'get a quote'} ]<ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="crt-screen border border-emerald-300/20 bg-[#030504] font-mono">
        <span className="crt-bar" aria-hidden="true" />
        {/* slider control */}
        <div className="border-b border-emerald-300/15 px-6 py-8 sm:px-10">
          <div className="mb-5 flex items-center justify-between text-[9px] uppercase tracking-[.18em] text-emerald-100/40">
            <span>untr4ced // {ru ? 'веб-сайты' : 'website'} tiers</span>
            <span className="text-emerald-300/60">{ru ? 'перетащите ползунок' : 'drag the slider'}</span>
          </div>

          {/* currency toggle */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[.18em] text-emerald-100/40">
              <span className="text-emerald-300/60">--currency</span> {ru ? 'валюта' : 'select'}
            </span>
            <div role="radiogroup" aria-label={ru ? 'Валюта' : 'Currency'} className="inline-flex border border-emerald-300/25 bg-black/50 p-0.5">
              {CURRENCIES.map(({ code, symbol }) => (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={currency === code}
                  onClick={() => setCurrency(code)}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-[.14em] transition-colors sm:px-4 ${currency === code ? 'bg-emerald-400/90 font-bold text-[#041008]' : 'text-emerald-100/50 hover:text-emerald-200'}`}
                >
                  {symbol} {code}
                </button>
              ))}
            </div>
          </div>

          {/* tier name labels */}
          <div className="mb-3 flex justify-between text-[11px] uppercase tracking-[.12em]">
            {plans.map((plan, i) => (
              <button
                key={plan.code}
                type="button"
                onClick={() => setSel(i)}
                className={`transition-colors ${sel === i ? 'text-emerald-300' : 'text-emerald-100/40 hover:text-emerald-200/70'}`}
              >
                {plan.name[language]}
              </button>
            ))}
          </div>

          <input
            type="range"
            min={0}
            max={plans.length - 1}
            step={1}
            value={sel}
            onChange={(e) => setSel(parseInt(e.target.value, 10))}
            className="tier-slider"
            aria-label="Select pricing tier"
          />

          {/* price ticks */}
          <div className="mt-3 flex justify-between text-[13px]">
            {plans.map((plan, i) => (
              <span key={plan.code} className={`text-crt font-bold transition-colors ${sel === i ? 'text-white' : 'text-gray-600'}`}><RollingPrice amount={plan.price[currency]} currency={currency} duration={600} motionBlur={false} /></span>
            ))}
          </div>
        </div>

        {/* detail panel */}
        {/* not keyed: the price below must stay mounted so its digits can roll; text blocks fade per tier */}
        <div className="bg-[#050908] p-6 sm:p-8">
          <div key={`h${sel}`} style={{ animation: 'rise-fade .28s ease' }} className="flex items-center justify-between border-b border-emerald-300/10 pb-4">
            <div className="break-all text-[13px] leading-relaxed text-emerald-300"><span className="text-emerald-100/40">$ </span>untr4ced install {pkg} <span className="text-orange-300/80">--save</span></div>
            {current.featured && <span className="inline-flex shrink-0 items-center gap-1 text-[9px] uppercase tracking-widest text-orange-300"><Zap className="h-3 w-3 animate-pulse" />{ru ? 'реком.' : 'recommended'}</span>}
          </div>

          <div className="mt-5 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
            <div key={`d${sel}`} style={{ animation: 'rise-fade .28s ease' }}>
              <div className="space-y-1 text-[12px]">
                <div><span className="text-gray-500">package  </span><span className="text-white/90">@untr4ced/{pkg}</span></div>
                <div><span className="text-gray-500">version  </span><span className="text-emerald-300/90">v{VERSIONS[sel]}</span></div>
                <div><span className="text-gray-500">license  </span><span className="text-gray-400 normal-case">commercial</span></div>
              </div>
              <p className="mt-5 max-w-md text-sm normal-case leading-relaxed text-gray-400">{current.description[language]}</p>
            </div>
            <div className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:text-right">
              <span className="text-crt whitespace-nowrap text-5xl font-bold tracking-tight text-white"><RollingPrice amount={current.price[currency]} currency={currency} duration={750} /></span>
              <span className="text-[11px] uppercase text-gray-500">/ {current.period[language]}</span>
            </div>
          </div>

          <div className="mb-2 mt-7 text-[10px] text-emerald-100/40">resolving dependencies...</div>
          <div key={`f${sel}`} style={{ animation: 'rise-fade .28s ease' }} className="mb-7 grid gap-x-6 gap-y-1.5 text-[13px] sm:grid-cols-2">
            {current.features[language].map((feature, fi) => (
              <div key={feature} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-emerald-400">+</span>
                <span className="whitespace-nowrap text-emerald-300/90">{slug(current.features.en[fi])}</span>
                <span className="min-w-0 text-gray-500 normal-case">{feature}</span>
              </div>
            ))}
          </div>

          <Link href="/contact#contact-form" className="btn-cta inline-flex w-full items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-center text-sm uppercase tracking-widest hover:border-orange-400 hover:text-orange-300 sm:w-auto">
            [ {ru ? 'установить' : 'install'} {pkg} ]<ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div></FadeIn>

      {/* ---- right: add-ons (single column) ---- */}
      <FadeIn delay={0.08} className="lg:sticky lg:top-24">
        <aside id="addons" className="crt-screen border border-emerald-300/20 bg-[#030504] font-mono" aria-labelledby="addons-title">
          <span className="crt-bar" aria-hidden="true" />
          <div className="flex items-center justify-between border-b border-emerald-300/15 px-5 py-3 text-[9px] uppercase tracking-[.18em] text-emerald-100/40">
            <span>untr4ced // add-ons</span>
            <span className="text-emerald-300/60">--currency {currency}</span>
          </div>
          <div className="px-5 pb-2 pt-5">
            <div className="mb-2 text-[12px] text-emerald-300"><span className="text-emerald-100/40">$ </span>./addons --list</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-orange-400/60">{ru ? 'Ускорьте свою орбиту' : 'Boost your orbit'}</div>
            <h2 id="addons-title" className="mt-3 text-4xl font-bold leading-none tracking-tight text-white"><GlitchText>{ru ? 'Дополнения и опции.' : 'Add-ons & Extras.'}</GlitchText></h2>
          </div>
          <ul className="divide-y divide-emerald-300/10 px-5">
            {ADDONS.map((a, i) => (
              <li key={a.id} className="group py-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 text-[13px] text-white/90 transition-colors group-hover:text-orange-300">
                    <span className="mr-1.5 text-emerald-400">+</span>{a.name[language]}
                  </span>
                  <span className="text-crt shrink-0 whitespace-nowrap text-base font-bold text-orange-300"><RollingPrice amount={a.price[currency]} currency={currency} duration={650} />{a.hourly ? (ru ? '/час' : '/hour') : ''}</span>
                </div>
                <p className="mt-1 pl-4 text-[11px] normal-case leading-relaxed text-gray-500">
                  <span className="mr-1.5 text-gray-700">{String(i + 1).padStart(2, '0')}</span>{a.desc[language]}
                </p>
              </li>
            ))}
          </ul>
          <div className="border-t border-emerald-300/15 p-5">
            <Link href="/contact#contact-form" className="btn-cta inline-flex w-full items-center justify-center gap-2 border border-white/20 px-5 py-3 text-xs uppercase tracking-widest text-white/80 hover:border-orange-400 hover:text-orange-300">
              [ {ru ? 'запросить дополнения' : 'request add-ons'} ]<ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </FadeIn>
      </div>
      </section>

      {/* ---- pricing FAQ: 3 × 2 grid ---- */}
      <section id="faq" className="mx-auto max-w-[1600px] px-6 pb-8 md:px-12 md:pb-10">
        <FadeIn>
          <div className="crt-screen border border-emerald-300/20 bg-[#030504] font-mono">
            <span className="crt-bar" aria-hidden="true" />
            <div className="flex items-center justify-between border-b border-emerald-300/15 px-6 py-3 text-[9px] uppercase tracking-[.18em] text-emerald-100/40 sm:px-8">
              <span>untr4ced // pricing-faq(1)</span>
              <span className="text-emerald-300/60">{ru ? 'частые вопросы' : 'common questions'}</span>
            </div>
            <div className="px-6 pb-8 pt-6 sm:px-8">
              <div className="mb-2 text-[12px] text-emerald-300"><span className="text-emerald-100/40">$ </span>man pricing-faq</div>
              <h2 className="mb-8 text-4xl font-bold leading-none tracking-tight text-white md:text-5xl"><GlitchText>{ru ? 'Вопросы о ценах.' : 'Pricing FAQ.'}</GlitchText></h2>
              <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                {FAQ.map((item, i) => (
                  <div key={item.q.en} className="border-l-2 border-orange-400/30 pl-5 transition-colors hover:border-orange-400/70">
                    <div className="mb-1.5 text-[10px] uppercase tracking-[0.22em] text-orange-400/50">Q.{String(i + 1).padStart(2, '0')}</div>
                    <h3 className="mb-2 text-xl font-bold leading-tight text-white">{item.q[language]}</h3>
                    <p className="text-[13px] normal-case leading-relaxed text-gray-400">{item.a[language]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </main></div>
  );
}
