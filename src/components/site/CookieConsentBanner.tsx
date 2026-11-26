"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CookieConsentBanner() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  const isAdminRoute = Boolean(
    pathname?.startsWith("/dashboard") ||
    pathname === "/login" ||
    pathname === "/forgot-password"
  );

  useEffect(() => {
    if (isAdminRoute) {
      setIsVisible(false);
      return;
    }
    try {
      const consent = localStorage.getItem("cookie_consent_accepted");
      if (!consent) {
        setIsVisible(true);
      }
    } catch {
      // Si localStorage no está disponible, no forzar
    }
  }, [isAdminRoute]);

  const handleAccept = () => {
    try {
      localStorage.setItem("cookie_consent_accepted", "true");
    } catch {
      // Silenciar error en caso de modo incógnito estricto
    }
    setIsVisible(false);
  };

  if (!isVisible || isAdminRoute) return null;

  return (
    <div
      id="cookie-consent"
      role="region"
      aria-label="Aviso de cookies"
      className="fixed bottom-3 inset-x-3 md:left-auto md:right-4 md:bottom-4 md:max-w-md z-40 p-3.5 bg-slate-900/95 dark:bg-slate-950/95 text-white backdrop-blur-md border border-slate-700/80 rounded-xl shadow-2xl"
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start gap-2.5 text-xs text-slate-200">
          <Cookie className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-snug flex-1">
            Usamos cookies propias y de Google para mejorar la experiencia y mostrar publicidad.{" "}
            <Link href="/privacidad" className="text-white underline font-semibold hover:text-blue-300 transition-colors">
              Política de Privacidad
            </Link>.
          </p>
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            className="p-1 text-slate-400 hover:text-white rounded-md transition-colors shrink-0"
            aria-label="Cerrar aviso de cookies"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-end">
          <Button
            onClick={handleAccept}
            size="sm"
            className="h-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 rounded-lg text-xs transition-all"
          >
            Aceptar
          </Button>
        </div>
      </div>
    </div>
  );
}
