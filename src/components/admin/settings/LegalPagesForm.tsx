"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Editor } from "@/components/ui/editor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { updateSiteSettings } from "@/lib/firestore";
import { revalidateLegalPages } from "@/app/actions";
import { DEFAULT_LEGAL_PAGES, resolveLegalPages } from "@/lib/default-legal-pages";
import type { LegalPagesSettings } from "@/lib/types";
import { Loader2, FileText, Newspaper, ShieldCheck, RotateCcw, ExternalLink } from "lucide-react";
import Link from "next/link";

const legalPagesSchema = z.object({
  aboutTitle: z.string().min(2, "El título es obligatorio"),
  aboutIntro: z.string().min(10, "La introducción es obligatoria"),
  aboutMission: z.string().min(10, "La misión es obligatoria"),
  aboutPrinciples: z.string().min(10, "Los principios editoriales son obligatorios"),
  aboutBody: z.string().min(10, "El contenido es obligatorio"),
  termsTitle: z.string().min(2, "El título es obligatorio"),
  termsUpdatedAt: z.string().min(2, "La fecha de actualización es obligatoria"),
  termsBody: z.string().min(20, "El contenido es obligatorio"),
  privacyTitle: z.string().min(2, "El título es obligatorio"),
  privacyUpdatedAt: z.string().min(2, "La fecha de actualización es obligatoria"),
  privacyBody: z.string().min(20, "El contenido es obligatorio"),
});

type LegalPagesFormValues = z.infer<typeof legalPagesSchema>;

interface LegalPagesFormProps {
  initialData?: LegalPagesSettings;
}

export function LegalPagesForm({ initialData }: LegalPagesFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const resolved = resolveLegalPages(initialData);

  const form = useForm<LegalPagesFormValues>({
    resolver: zodResolver(legalPagesSchema),
    defaultValues: resolved,
  });

  async function onSubmit(values: LegalPagesFormValues) {
    setIsSubmitting(true);
    try {
      await updateSiteSettings({ legalPages: values });
      await revalidateLegalPages();
      toast({
        title: "Páginas actualizadas",
        description: "Los cambios en Quiénes Somos, Términos y Privacidad ya están publicados.",
      });
    } catch (error) {
      console.error("Error actualizando páginas legales:", error);
      toast({
        title: "Error al guardar",
        description: "No se pudieron guardar los cambios. Intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const restoreTab = (tab: "about" | "terms" | "privacy") => {
    if (tab === "about") {
      form.setValue("aboutTitle", DEFAULT_LEGAL_PAGES.aboutTitle);
      form.setValue("aboutIntro", DEFAULT_LEGAL_PAGES.aboutIntro);
      form.setValue("aboutMission", DEFAULT_LEGAL_PAGES.aboutMission);
      form.setValue("aboutPrinciples", DEFAULT_LEGAL_PAGES.aboutPrinciples);
      form.setValue("aboutBody", DEFAULT_LEGAL_PAGES.aboutBody);
    } else if (tab === "terms") {
      form.setValue("termsTitle", DEFAULT_LEGAL_PAGES.termsTitle);
      form.setValue("termsUpdatedAt", DEFAULT_LEGAL_PAGES.termsUpdatedAt);
      form.setValue("termsBody", DEFAULT_LEGAL_PAGES.termsBody);
    } else {
      form.setValue("privacyTitle", DEFAULT_LEGAL_PAGES.privacyTitle);
      form.setValue("privacyUpdatedAt", DEFAULT_LEGAL_PAGES.privacyUpdatedAt);
      form.setValue("privacyBody", DEFAULT_LEGAL_PAGES.privacyBody);
    }
    toast({
      title: "Texto sugerido restaurado",
      description: "Recuerda pulsar 'Guardar Cambios' para publicar la versión restaurada.",
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="about" className="gap-2">
              <Newspaper className="h-4 w-4" />
              <span className="hidden sm:inline">Quiénes Somos</span>
              <span className="sm:hidden">Nosotros</span>
            </TabsTrigger>
            <TabsTrigger value="terms" className="gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Términos de Uso</span>
              <span className="sm:hidden">Términos</span>
            </TabsTrigger>
            <TabsTrigger value="privacy" className="gap-2">
              <ShieldCheck className="h-4 w-4" />
              <span className="hidden sm:inline">Privacidad</span>
              <span className="sm:hidden">Privacidad</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="mt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Página Quiénes Somos</CardTitle>
                  <CardDescription>
                    Visible en /quienes-somos. Edita con negrita, títulos, listas e imágenes igual que en un artículo.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button type="button" variant="outline" size="sm" onClick={() => restoreTab("about")}>
                    <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                    Restaurar
                  </Button>
                  <Button asChild type="button" variant="ghost" size="sm">
                    <Link href="/quienes-somos" target="_blank">
                      <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                      Ver
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <FormField control={form.control} name="aboutTitle" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Título principal</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="aboutIntro" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Presentación del medio</FormLabel>
                    <FormControl><Textarea rows={3} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="aboutMission" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nuestra Misión</FormLabel>
                      <FormControl><Textarea rows={4} {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="aboutPrinciples" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Principios Editoriales</FormLabel>
                      <FormControl><Textarea rows={4} {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="aboutBody" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contenido detallado (secciones, equipo, transparencia)</FormLabel>
                    <FormControl>
                      <Editor
                        value={field.value}
                        onChange={field.onChange}
                        minHeightClass="min-h-[260px]"
                      />
                    </FormControl>
                    <FormDescription>
                      Usa la barra visual para aplicar negrita, subtítulos, viñetas, citas o insertar fotos.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="terms" className="mt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Términos y Condiciones de Uso</CardTitle>
                  <CardDescription>
                    Visible en /terminos. Edita las cláusulas visualmente con el editor de texto enriquecido.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button type="button" variant="outline" size="sm" onClick={() => restoreTab("terms")}>
                    <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                    Restaurar
                  </Button>
                  <Button asChild type="button" variant="ghost" size="sm">
                    <Link href="/terminos" target="_blank">
                      <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                      Ver
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="termsTitle" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="termsUpdatedAt" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha de última actualización</FormLabel>
                      <FormControl><Input placeholder="Ej: Noviembre 2026" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="termsBody" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cláusulas y condiciones</FormLabel>
                    <FormControl>
                      <Editor
                        value={field.value}
                        onChange={field.onChange}
                        minHeightClass="min-h-[340px]"
                      />
                    </FormControl>
                    <FormDescription>
                      Usa los botones H2, negrita y listas de la barra superior para organizar cada cláusula.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="mt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Política de Privacidad</CardTitle>
                  <CardDescription>
                    Visible en /privacidad. Incluye el aviso obligatorio de cookies y Google AdSense.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button type="button" variant="outline" size="sm" onClick={() => restoreTab("privacy")}>
                    <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                    Restaurar
                  </Button>
                  <Button asChild type="button" variant="ghost" size="sm">
                    <Link href="/privacidad" target="_blank">
                      <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                      Ver
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="privacyTitle" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="privacyUpdatedAt" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha de última actualización</FormLabel>
                      <FormControl><Input placeholder="Ej: Noviembre 2026" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="privacyBody" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Texto de privacidad y cookies</FormLabel>
                    <FormControl>
                      <Editor
                        value={field.value}
                        onChange={field.onChange}
                        minHeightClass="min-h-[340px]"
                      />
                    </FormControl>
                    <FormDescription>
                      Formato visual completo: negrita, subtítulos, listas y alineación sin códigos.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isSubmitting} size="lg" className="gap-2">
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {isSubmitting ? "Guardando..." : "Guardar Cambios"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
