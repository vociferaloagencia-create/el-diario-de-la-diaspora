import React from "react";

interface LegalRichTextProps {
  content: string;
}

function sanitizeSafeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+\s*=\s*["'][^"']*["']/gi, "")
    .replace(
      /(<a\b[^>]*>[\s\S]*?<\/a>)|(?<![a-zA-Z0-9._%+-])([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi,
      (match, existingAnchor, email) => {
        if (existingAnchor) return existingAnchor;
        return `<a href="mailto:${email}" class="font-semibold text-primary hover:underline">${email}</a>`;
      }
    );
}

export function LegalRichText({ content }: LegalRichTextProps) {
  const safeHtml = sanitizeSafeHtml(content);

  return (
    <div
      className="prose dark:prose-invert max-w-none text-sm leading-relaxed text-slate-700 dark:text-slate-300 prose-headings:text-slate-900 dark:prose-headings:text-white prose-h2:text-lg prose-h2:font-bold prose-h2:mt-6 prose-h2:mb-2 prose-ul:list-disc prose-ul:pl-5 prose-li:my-1 prose-strong:text-slate-900 dark:prose-strong:text-white [&_img]:rounded-xl [&_img]:shadow-sm"
      style={{ overflowWrap: "break-word" }}
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
