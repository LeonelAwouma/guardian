"use client";

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { useTranslation } from '@/contexts/language-context';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '/', label: t('header.home') },
    { href: '/deepfake', label: t('header.deepfakes') },
    { href: '/fake-profiles', label: t('header.fakeProfiles') },
    { href: '/phishing', label: t('header.phishing') },
  ];

  return (
    <footer className="border-t bg-background/80">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">CyberShield Guardian</span>
            </Link>
            <p className="text-muted-foreground text-center md:text-left max-w-xs">
              {t('footer.tagline')}
            </p>
          </div>
          
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-foreground">{t('footer.solutions')}</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
             <h3 className="font-semibold text-foreground">{t('footer.company')}</h3>
            <ul className="mt-4 space-y-2">
                <li><Link href="/training" className="text-muted-foreground hover:text-primary transition-colors">{t('header.training')}</Link></li>
                <li><Link href="/community" className="text-muted-foreground hover:text-primary transition-colors">{t('header.community')}</Link></li>
            </ul>
          </div>

        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>
                {t('footer.copyright').replace('{year}', currentYear.toString())}
            </p>
        </div>
      </div>
    </footer>
  );
}
