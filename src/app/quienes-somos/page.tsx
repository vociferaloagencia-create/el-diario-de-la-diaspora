import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getCachedSiteSettings, getCachedCategories } from "@/lib/server-data";
import { resolveLegalPages } from "@/lib/default-legal-pages";
import { LegalRichText } from "@/components/site/LegalRichText";
import { Newspaper, Globe2, ShieldCheck, Mail } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

export const metadata = {
  title: "Quiénes Somos",
  description: "Conoce la misión periodística, principios editoriales y equipo de redacción de El Diario de la Diáspora.",
};

export default async function QuienesSomosPage() {
  const [settings, categories] = await Promise.all([
    getCachedSiteSettings(),
    getCachedCategories(),
  ]);
  const content = resolveLegalPages(settings.legalPages);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Header settings={settings} categories={categories} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-primary mb-2">
            <Newspaper className="h-8 w-8 shrink-0" />
            <h1 className="text-3xl font-extrabold font-headline tracking-tight text-slate-900 dark:text-white">
              {content.aboutTitle}
            </h1>
          </div>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {content.aboutIntro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Globe2 className="h-5 w-5" />
                <h2 className="text-base text-slate-900 dark:text-white">Nuestra Misión</h2>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {content.aboutMission}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <ShieldCheck className="h-5 w-5" />
                <h2 className="text-base text-slate-900 dark:text-white">Principios Editoriales</h2>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {content.aboutPrinciples}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <LegalRichText content={content.aboutBody} />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <Mail className="h-4 w-4" />
              Ir a la página de Contacto
            </Link>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Link href="/privacidad" className="hover:text-primary transition-colors">
                Política de Privacidad
              </Link>
              <Link href="/terminos" className="hover:text-primary transition-colors">
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
