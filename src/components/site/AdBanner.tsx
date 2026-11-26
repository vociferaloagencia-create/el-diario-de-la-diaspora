
"use client";

import { trackAdClick } from "@/lib/firestore";
import type { AdSlotSetting } from "@/lib/types";

interface AdBannerProps {
  ad?: AdSlotSetting;
  adName: string;
  slug: string;
}

export const AdBanner = ({ ad, adName, slug }: AdBannerProps) => {
    if (!ad || !ad.enabled || !ad.imageUrl) {
        return null;
    }

    const cleanLink = ad.linkUrl?.trim();
    const hasValidLink = Boolean(cleanLink && cleanLink !== '#');

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (hasValidLink && cleanLink) {
            e.preventDefault();
            trackAdClick(adName, slug, cleanLink);
            window.open(cleanLink, '_blank', 'noopener,noreferrer');
        }
    };

    const bannerContent = (
        <img
          src={ad.imageUrl}
          alt={ad.label || "Espacio patrocinado"}
          className="w-full h-auto object-contain"
        />
    );

    return (
        <div className="w-full my-6">
            {hasValidLink ? (
                <a
                  href={cleanLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ad.label || "Espacio patrocinado"}
                  className="block w-full max-h-40 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden flex justify-center items-center"
                  onClick={handleClick}
                >
                    {bannerContent}
                </a>
            ) : (
                <div className="block w-full max-h-40 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden flex justify-center items-center">
                    {bannerContent}
                </div>
            )}
        </div>
    );
};
