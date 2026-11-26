import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getCachedSiteSettings, getCachedCategories } from "@/lib/server-data";
import { resolveLegalPages } from "@/lib/default-legal-pages";
import { LegalRichText } from "@/components/site/LegalRichText";
import { FileText } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

export const metadata = {
  title: "Términos y Condiciones de Uso",
  description: "Términos y condiciones de uso, propiedad intelectual y normas editoriales de El Diario de la Diáspora.",
};

export default async function TerminosPage() {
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
            <FileText className="h-8 w-8 shrink-0" />
            <h1 className="text-3xl font-extrabold font-headline tracking-tight text-slate-900 dark:text-white">
              {content.termsTitle}
            </h1>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold uppercase tracking-wider">
            Última actualización: {content.termsUpdatedAt}
          </p>

          <LegalRichText content={content.termsBody} />

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Link href="/privacidad" className="hover:text-primary transition-colors">
              Política de Privacidad
            </Link>
            <Link href="/quienes-somos" className="hover:text-primary transition-colors">
              Quiénes Somos
            </Link>
            <Link href="/contacto" className="hover:text-primary transition-colors">
              Contacto
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
