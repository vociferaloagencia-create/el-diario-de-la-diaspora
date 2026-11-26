

import Link from "next/link";
import type { SocialNetwork } from "@/lib/types";
import { getCachedSiteSettings } from "@/lib/server-data";
import { Facebook, Twitter, Instagram, User } from "lucide-react";
import Image from "next/image";
import { AuthArea } from "./AuthArea";

const socialIconMap: Partial<Record<SocialNetwork, React.ComponentType<{ className?: string }>>> = {
    facebook: Facebook,
    twitter: Twitter,
    instagram: Instagram,
    tiktok: () => <User/>,
    linkedin: () => <User/>,
    whatsapp: () => <User/>,
};


const socialLabelMap: Record<SocialNetwork, string> = {
    facebook: "Facebook",
    twitter: "X (Twitter)",
    instagram: "Instagram",
    tiktok: "TikTok",
    linkedin: "LinkedIn",
    whatsapp: "WhatsApp",
    youtube: "YouTube",
};

const isPlaceholderSocialUrl = (url?: string) => {
    if (!url) return true;
    const trimmed = url.trim();
    if (!trimmed || trimmed === '#') return true;
    return /^https?:\/\/(www\.)?(facebook|instagram|twitter|x|tiktok|youtube)\.com\/?$/i.test(trimmed);
};


export async function Footer() {
  const settings = await getCachedSiteSettings();

  const socialLinks: { network: SocialNetwork; url: string }[] = [
    { network: 'facebook' as SocialNetwork, url: settings.socialLinks?.facebookUrl?.trim() || "" },
    { network: 'instagram' as SocialNetwork, url: settings.socialLinks?.instagramUrl?.trim() || "" },
    { network: 'twitter' as SocialNetwork, url: settings.socialLinks?.twitterUrl?.trim() || "" },
  ].filter(item => !isPlaceholderSocialUrl(item.url));
    
  const logoUrl = settings.branding.logoFooterUrl || settings.branding.logoUrl;
  const logoWidth = settings.branding.logoFooterWidth || settings.branding.logoWidth || 80;
  const logoHeight = settings.branding.logoFooterHeight || settings.branding.logoHeight || 22;

  const rawFooterLinks = settings.footer?.links && settings.footer.links.length > 0
    ? settings.footer.links
        .filter(l => l.isVisible)
        .sort((a, b) => a.order - b.order)
        .map(link => {
          const cleanLabel = link.label?.replace(/Pol[^\s]+tica/gi, 'Política') || link.label;
          const lowerLabel = (cleanLabel || '').toLowerCase();
          let cleanHref = link.href?.trim() || '/';
          if ((cleanHref === '/' || cleanHref === '#') && /t[eé]rminos|condiciones/i.test(lowerLabel)) {
            cleanHref = '/terminos';
          } else if ((cleanHref === '/' || cleanHref === '#') && /qui[eé]nes|nosotros|acerca/i.test(lowerLabel)) {
            cleanHref = '/quienes-somos';
          }
          return { ...link, label: cleanLabel, href: cleanHref };
        })
    : [
        { id: 'default-quienes', label: 'Quiénes Somos', href: '/quienes-somos', order: 1, isVisible: true },
        { id: 'default-contacto', label: 'Contacto', href: '/contacto', order: 2, isVisible: true },
        { id: 'default-privacidad', label: 'Política de Privacidad', href: '/privacidad', order: 3, isVisible: true },
        { id: 'default-terminos', label: 'Términos y Condiciones', href: '/terminos', order: 4, isVisible: true },
      ];

  const hasQuienesSomos = rawFooterLinks.some(l => l.href === '/quienes-somos');
  const hasTerminos = rawFooterLinks.some(l => l.href === '/terminos');
  const footerLinks = [
    ...(hasQuienesSomos ? [] : [{ id: 'required-quienes', label: 'Quiénes Somos', href: '/quienes-somos', order: 0, isVisible: true }]),
    ...rawFooterLinks,
    ...(hasTerminos ? [] : [{ id: 'required-terminos', label: 'Términos y Condiciones', href: '/terminos', order: 99, isVisible: true }]),
  ];


  return (
    <footer className="bg-slate-900 text-slate-50 py-4 sm:py-5 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <Link href="/">
                    <Image
                        src={logoUrl || "/logo-footer-white.png"}
                        alt={settings.branding.siteName || "El Diario de la Diáspora"}
                        width={logoWidth || 480}
                        height={logoHeight || 130}
                        loading="lazy"
                        style={{ height: `${logoHeight || 70}px`, width: 'auto' }}
                        className="w-auto max-w-full object-contain hover:opacity-95 transition-opacity drop-shadow-md"
                    />
                </Link>
            </div>

            <nav aria-label="Navegación legal y corporativa" className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
                {footerLinks.map(link => (
                  <Link key={link.id} href={link.href} className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                ))}
            </nav>

            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 text-slate-300 flex-wrap justify-center">
                  {socialLinks.map(({ network, url }) => {
                      const Icon = socialIconMap[network];
                      if (!Icon) return null;
                      const label = socialLabelMap[network] || network;
                      return (
                          <a
                            key={network}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            title={label}
                            className="hover:text-white transition-colors p-1.5 bg-slate-800 rounded-full hover:bg-slate-700"
                          >
                              <Icon className="h-5 w-5" />
                          </a>
                      )
                  })}
              </div>
            )}
        </div>

        <div className="text-center text-xs text-slate-400 mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            {settings.footer?.showCopyright !== false && (
              <span>{settings.footer?.copyrightText || `© ${new Date().getFullYear()} El Diario de la Diáspora. Todos los derechos reservados.`}</span>
            )}
            <div className="inline-block"><AuthArea context="footer" /></div>
        </div>
      </div>
    </footer>
  );
}
