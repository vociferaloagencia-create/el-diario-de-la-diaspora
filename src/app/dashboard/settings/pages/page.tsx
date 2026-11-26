import { getSiteSettings } from "@/lib/firestore";
import { LegalPagesForm } from "@/components/admin/settings/LegalPagesForm";
import type { SiteSettings } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function LegalPagesSettingsPage() {
  const siteSettings: SiteSettings = await getSiteSettings();

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Páginas Institucionales y Legales</h1>
        <p className="text-muted-foreground">
          Edita desde aquí el contenido de Quiénes Somos, Términos y Condiciones y Política de Privacidad.
        </p>
      </div>
      <LegalPagesForm initialData={siteSettings.legalPages} />
    </div>
  );
}
