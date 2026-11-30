import React from 'react';
import { SiMonero, SiBitcoin, SiEthereum, SiVisa, SiMastercard } from 'react-icons/si';
import { Link } from 'wouter';

import { GlitchText } from '@/components/BlackIce';
import { useLanguage } from '@/context/LanguageContext';
import logo from '@/pages/logo/logo.png';

interface FooterProps { copy?: { footer?: string } }

export const Footer: React.FC<FooterProps> = ({ copy }) => {
  const { language } = useLanguage();
  const ru = language === 'ru';
  return (
    <footer className="border-t border-red-400/15 bg-[#010103]/95 px-6 py-4 text-center backdrop-blur-lg md:px-12 md:text-left">
      <div className="mx-auto max-w-[1600px]">
        {/* brand: logo + slogan */}
        <div className="flex flex-col items-center gap-2 border-b border-white/[0.06] pb-3 md:flex-row md:items-center md:justify-between md:gap-12">
          <Link href="/" className="shrink-0 transition-opacity hover:opacity-80" aria-label="untr4ced — home">
            <img src={logo} alt="untr4ced" width={925} height={280} className="h-8 w-auto sm:h-9" loading="lazy" decoding="async" />
          </Link>
          <p className="text-lg leading-none text-white/85 sm:text-xl">
            <span className="sr-only">Stay untr4ced.</span>
            {/* visual slogan: scrambles in on view, RGB-glitches on hover */}
            <span aria-hidden="true">
              <span className="mr-1.5 font-mono text-xs text-red-400/80 sm:text-sm">&gt;</span>
              <GlitchText>Stay untr4ced.</GlitchText>
              <span className="footer-caret" />
            </span>
          </p>
        </div>

        {/* bottom row */}
        <div className="flex flex-col items-center justify-between gap-2 pt-3 md:flex-row md:gap-6">
          <div className="font-mono text-[8px] uppercase tracking-widest text-gray-500"><span className="text-red-300/70">ops@untr4ced:~$</span> {copy?.footer || (ru ? '© 2026 Все права защищены.' : '© 2026 All Rights Reserved.')}</div>
          <div className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-widest text-gray-500"><span className="mr-1 text-gray-400">{ru ? 'Оплата' : 'Payments'}</span><SiMonero className="h-3 w-3 transition-colors hover:text-red-300" title="Monero" /><span className="text-gray-700">/</span><SiBitcoin className="h-3 w-3 transition-colors hover:text-red-300" title="Bitcoin" /><span className="text-gray-700">/</span><SiEthereum className="h-3 w-3 transition-colors hover:text-red-300" title="Ethereum" /><span className="text-gray-700">/</span><SiVisa className="h-4 w-4 transition-colors hover:text-red-300" title="Visa" /><SiMastercard className="h-4 w-4 transition-colors hover:text-red-300" title="Mastercard" /></div>
          <div className="flex gap-4 font-mono text-[8px] uppercase tracking-widest text-gray-500"><a href="https://www.instagram.com/root.notfound" className="transition-colors hover:text-red-300">Instagram</a><Link href="/terms" className="transition-colors hover:text-red-300">{ru ? 'Условия' : 'Terms'}</Link><Link href="/privacy" className="transition-colors hover:text-red-300">{ru ? 'Конфиденциальность' : 'Privacy'}</Link></div>
        </div>
      </div>
    </footer>
  );
};
