"use client";

import { Container } from "@/components/ui/container";
import { useSiteSettings } from "@/components/site/site-settings-provider";
import { useLocale, useT } from "@/i18n/locale-context";
import { getFaq } from "@/lib/faq";

export function FaqSection() {
  const t = useT();
  const { locale } = useLocale();
  const items = getFaq(locale, useSiteSettings());

  return (
    <section className="py-24 sm:py-32 bg-clementina-50">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-clementina-800 leading-tight text-center mb-12">
            {t("home.faq.title")}
          </h2>
          <div className="divide-y divide-clementina-200 border-y border-clementina-200">
            {items.map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-xl md:text-2xl text-clementina-800">
                    {item.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-sans text-2xl leading-none text-clementina-600 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 font-sans text-base text-clementina-900/75 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
