"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { useSiteSettings } from "@/components/site/site-settings-provider";
import { useLocale } from "@/i18n/locale-context";
import type { PublicCatalogItem } from "@/lib/data/public-catalog";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";

const MIN_GUESTS = 10;
const MAX_GUESTS = 500;

const COPY = {
  es: {
    eyebrow: "Calculadora de eventos",
    title: "Arma el presupuesto de tu evento",
    description:
      "Elige el tipo de evento, los invitados y los servicios. Al final nos envías el resumen por WhatsApp y te confirmamos la cotización.",
    type: "¿Qué vas a celebrar?",
    guests: "¿Cuántos invitados?",
    guestsUnit: "invitados",
    date: "¿Tienes fecha?",
    dateHint: "Opcional. Puede ser aproximada.",
    services: "¿Qué necesitas?",
    other: "Otros servicios",
    units: {
      persona: "por persona",
      hora: "por hora",
      unidad: "por unidad",
      paquete: "paquete",
      servicio: "por evento",
    } as Record<string, string>,
    hours: "horas",
    quantity: "cantidad",
    less: "Quitar uno",
    more: "Agregar uno",
    summary: "Tu presupuesto",
    empty: "Elige los servicios para ver tu presupuesto.",
    total: "Total estimado",
    perGuest: "por invitado",
    disclaimer:
      "Valor referencial. La cotización final depende de la fecha, el montaje y los impuestos.",
    noPrice: "Elige lo que necesitas y te enviamos el precio por WhatsApp.",
    send: "Pedir cotización por WhatsApp",
    calendar: "Ver fechas disponibles",
    hello: "Hola, quiero una cotización para un evento en Finca La Clementina.",
    mType: "Evento",
    mGuests: "Invitados",
    mDate: "Fecha",
    mServices: "Servicios",
    costTitle: "¿Cuánto cuesta una boda o una fiesta de quince años en Tulcán?",
    costBody: [
      "Lo que más pesa es el número de invitados, porque la comida y la bebida se calculan por persona. Después vienen la decoración, la música y las horas de evento.",
      "La fecha también cuenta. Si puedes mover el día, dínoslo y buscamos la opción que más te convenga.",
    ],
    services_list: [
      "Salón",
      "Carpas al aire libre",
      "Catering",
      "Torta y mesa dulce",
      "Decoración y flores",
      "Música o DJ",
      "Fotografía y video",
      "Coordinación del evento",
    ],
  },
  en: {
    eyebrow: "Event calculator",
    title: "Build your event budget",
    description:
      "Choose the type of event, the guests and the services. Then send us the summary on WhatsApp and we will confirm your quote.",
    type: "What are you celebrating?",
    guests: "How many guests?",
    guestsUnit: "guests",
    date: "Do you have a date?",
    dateHint: "Optional. It can be approximate.",
    services: "What do you need?",
    other: "Other services",
    units: {
      persona: "per person",
      hora: "per hour",
      unidad: "per unit",
      paquete: "package",
      servicio: "per event",
    } as Record<string, string>,
    hours: "hours",
    quantity: "quantity",
    less: "Remove one",
    more: "Add one",
    summary: "Your budget",
    empty: "Choose services to see your budget.",
    total: "Estimated total",
    perGuest: "per guest",
    disclaimer:
      "Reference value. The final quote depends on the date, the setup and taxes.",
    noPrice: "Choose what you need and we will send you the price on WhatsApp.",
    send: "Request a quote on WhatsApp",
    calendar: "See available dates",
    hello: "Hi, I would like a quote for an event at Finca La Clementina.",
    mType: "Event",
    mGuests: "Guests",
    mDate: "Date",
    mServices: "Services",
    costTitle: "How much does a wedding or quinceañera cost in Tulcán?",
    costBody: [
      "The number of guests matters most, because food and drinks are priced per person. Decoration, music and event hours come next.",
      "The date counts too. If yours is flexible, tell us and we will look for the option that suits you best.",
    ],
    services_list: [
      "Event hall",
      "Outdoor tents",
      "Catering",
      "Cake and dessert table",
      "Decoration and flowers",
      "Music or DJ",
      "Photography and video",
      "Event coordination",
    ],
  },
};

interface EventCalculatorProps {
  eventTypes: { slug: string; title_es: string; title_en: string }[];
  catalog: PublicCatalogItem[];
}

const STEPPER_UNITS = ["hora", "unidad"];

export function EventCalculator({ eventTypes, catalog }: EventCalculatorProps) {
  const { locale } = useLocale();
  const { whatsapp_number } = useSiteSettings();
  const c = COPY[locale];
  const isEn = locale === "en";

  const [type, setType] = useState(eventTypes[0]?.slug ?? "");
  const [guests, setGuests] = useState(100);
  const [date, setDate] = useState("");
  /** id → cantidad elegida (para ítems por hora o unidad). */
  const [selected, setSelected] = useState<Record<string, number>>({});

  const hasPrices = catalog.length > 0;

  const groups = useMemo(() => {
    const map = new Map<string, PublicCatalogItem[]>();
    for (const item of catalog) {
      const key = (isEn ? item.category_en : item.category_es) ?? c.other;
      map.set(key, [...(map.get(key) ?? []), item]);
    }
    return [...map.entries()];
  }, [catalog, isEn, c.other]);

  const lines = catalog
    .filter((i) => selected[i.id])
    .map((i) => {
      const quantity = i.unit_type === "persona" ? guests : selected[i.id];
      return {
        id: i.id,
        name: isEn ? i.name_en : i.name_es,
        quantity,
        amount: quantity * i.sale_price,
      };
    });
  const total = lines.reduce((sum, l) => sum + l.amount, 0);

  const chosenNames = hasPrices
    ? lines.map((l) => l.name)
    : c.services_list.filter((_, i) => selected[`s${i}`]);

  const currentType = eventTypes.find((e) => e.slug === type);
  const typeName = currentType
    ? isEn
      ? currentType.title_en
      : currentType.title_es
    : null;

  const message = [
    c.hello,
    "",
    typeName && `${c.mType}: ${typeName}`,
    `${c.mGuests}: ${guests}`,
    date && `${c.mDate}: ${date}`,
    chosenNames.length > 0 &&
      `${c.mServices}:\n${
        hasPrices
          ? lines
              .map(
                (l) => `- ${l.name} (x${l.quantity}): ${formatMoney(l.amount)}`,
              )
              .join("\n")
          : chosenNames.map((n) => `- ${n}`).join("\n")
      }`,
    total > 0 && `${c.total}: ${formatMoney(total)}`,
  ]
    .filter((l) => l !== false && l !== null && l !== undefined)
    .filter((l, i) => l !== "" || i === 1)
    .join("\n");

  function clampGuests(value: number) {
    if (Number.isNaN(value)) return;
    setGuests(Math.min(MAX_GUESTS, Math.max(1, Math.round(value))));
  }

  function setQuantity(id: string, quantity: number) {
    setSelected((s) => {
      const next = { ...s };
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  const toggle = (id: string) => setQuantity(id, selected[id] ? 0 : 1);

  const sectionTitle =
    "font-display text-2xl md:text-3xl text-clementina-800 leading-tight mb-6";
  const optionClass = (active: boolean) =>
    cn(
      "flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-colors",
      active
        ? "border-clementina-700 bg-clementina-50"
        : "border-clementina-100 bg-white hover:border-clementina-300",
    );
  const check = (active: boolean) => (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs",
        active
          ? "border-clementina-700 bg-clementina-700 text-cream-50"
          : "border-clementina-300 text-transparent",
      )}
    >
      ✓
    </span>
  );

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        image={{ src: "/real/aire-libre.webp", alt: "Finca La Clementina" }}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-3 space-y-14">
              <fieldset>
                <legend className={sectionTitle}>{c.type}</legend>
                <div className="flex flex-wrap gap-2.5">
                  {eventTypes.map((e) => (
                    <button
                      key={e.slug}
                      type="button"
                      aria-pressed={type === e.slug}
                      onClick={() => setType(e.slug)}
                      className={cn(
                        "px-5 py-2.5 rounded-full border font-sans text-sm transition-colors",
                        type === e.slug
                          ? "bg-clementina-800 border-clementina-800 text-cream-50"
                          : "bg-white border-clementina-200 text-clementina-800 hover:border-clementina-500",
                      )}
                    >
                      {isEn ? e.title_en : e.title_es}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="guests" className={cn(sectionTitle, "block")}>
                  {c.guests}
                </label>
                <div className="flex items-center gap-6">
                  <input
                    type="range"
                    aria-label={c.guests}
                    min={MIN_GUESTS}
                    max={MAX_GUESTS}
                    step={10}
                    value={guests}
                    onChange={(e) => clampGuests(Number(e.target.value))}
                    className="flex-1 accent-clementina-700"
                  />
                  <input
                    id="guests"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={MAX_GUESTS}
                    value={guests}
                    onChange={(e) => clampGuests(Number(e.target.value))}
                    className="w-24 px-3 py-2.5 rounded-lg border border-clementina-200 bg-white font-sans text-lg text-center focus:outline-none focus:border-clementina-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="date"
                  className={cn(sectionTitle, "block mb-2")}
                >
                  {c.date}
                </label>
                <p className="font-sans text-sm text-clementina-900/65 mb-4">
                  {c.dateHint}
                </p>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full sm:w-64 px-4 py-3 rounded-lg border border-clementina-200 bg-white font-sans text-base focus:outline-none focus:border-clementina-600"
                />
              </div>

              <div>
                <h2 className={sectionTitle}>{c.services}</h2>
                {hasPrices ? (
                  <div className="space-y-10">
                    {groups.map(([category, items]) => (
                      <div key={category}>
                        <h3 className="font-sans text-sm font-medium text-clementina-700 mb-3">
                          {category}
                        </h3>
                        <div className="space-y-3">
                          {items.map((item) => {
                            const quantity = selected[item.id] ?? 0;
                            const active = quantity > 0;
                            return (
                              <div key={item.id}>
                                <button
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => toggle(item.id)}
                                  className={optionClass(active)}
                                >
                                  {check(active)}
                                  <span className="flex-1 font-sans text-base text-clementina-900">
                                    {isEn ? item.name_en : item.name_es}
                                  </span>
                                  <span className="text-right font-sans text-sm text-clementina-900/70">
                                    <span className="block text-base font-medium text-clementina-800">
                                      {formatMoney(item.sale_price)}
                                    </span>
                                    {c.units[item.unit_type] ?? item.unit_type}
                                  </span>
                                </button>
                                {active &&
                                  STEPPER_UNITS.includes(item.unit_type) && (
                                    <div className="mt-2 flex items-center justify-end gap-3 font-sans text-sm text-clementina-900/70">
                                      <button
                                        type="button"
                                        aria-label={c.less}
                                        onClick={() =>
                                          setQuantity(item.id, quantity - 1)
                                        }
                                        className="h-10 w-10 rounded-full border border-clementina-200 bg-white text-lg text-clementina-800 hover:border-clementina-500"
                                      >
                                        −
                                      </button>
                                      <span className="min-w-20 text-center">
                                        {quantity}{" "}
                                        {item.unit_type === "hora"
                                          ? c.hours
                                          : c.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        aria-label={c.more}
                                        onClick={() =>
                                          setQuantity(item.id, quantity + 1)
                                        }
                                        className="h-10 w-10 rounded-full border border-clementina-200 bg-white text-lg text-clementina-800 hover:border-clementina-500"
                                      >
                                        +
                                      </button>
                                    </div>
                                  )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {c.services_list.map((name, i) => {
                      const active = Boolean(selected[`s${i}`]);
                      return (
                        <button
                          key={name}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggle(`s${i}`)}
                          className={optionClass(active)}
                        >
                          {check(active)}
                          <span className="font-sans text-base text-clementina-900">
                            {name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <aside className="lg:col-span-2">
              <div className="lg:sticky lg:top-28 rounded-2xl bg-clementina-800 text-cream-50 p-8">
                <h2 className="font-display text-2xl mb-2">{c.summary}</h2>
                <p className="font-sans text-sm text-cream-100/80 mb-6">
                  {[typeName, `${guests} ${c.guestsUnit}`, date]
                    .filter(Boolean)
                    .join(" · ")}
                </p>

                <div aria-live="polite">
                  {hasPrices ? (
                    lines.length === 0 ? (
                      <p className="font-sans text-base text-cream-100/85">
                        {c.empty}
                      </p>
                    ) : (
                      <>
                        <ul className="space-y-3 font-sans text-sm">
                          {lines.map((l) => (
                            <li
                              key={l.id}
                              className="flex justify-between gap-4"
                            >
                              <span className="text-cream-100/85">
                                {l.name}
                              </span>
                              <span className="tabular-nums">
                                {formatMoney(l.amount)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 pt-6 border-t border-cream-100/20">
                          <p className="font-sans text-sm text-cream-100/80">
                            {c.total}
                          </p>
                          <p className="font-display text-4xl tabular-nums">
                            {formatMoney(total)}
                          </p>
                          <p className="font-sans text-sm text-cream-100/80 mt-1">
                            {formatMoney(total / guests)} {c.perGuest}
                          </p>
                        </div>
                        <p className="font-sans text-xs text-cream-100/75 leading-relaxed mt-5">
                          {c.disclaimer}
                        </p>
                      </>
                    )
                  ) : (
                    <>
                      <p className="font-sans text-base text-cream-100/85">
                        {c.noPrice}
                      </p>
                      {chosenNames.length > 0 && (
                        <ul className="mt-5 space-y-2 font-sans text-sm">
                          {chosenNames.map((n) => (
                            <li key={n}>{n}</li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </div>

                <a
                  href={`https://wa.me/${whatsapp_number}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex w-full items-center justify-center rounded-full bg-cream-50 px-6 py-4 font-sans text-sm font-medium text-clementina-800 hover:bg-cream-100 transition-colors"
                >
                  {c.send}
                </a>
                <Link
                  href="/calendario"
                  className="mt-3 flex w-full items-center justify-center rounded-full border border-cream-50/40 px-6 py-4 font-sans text-sm font-medium hover:bg-cream-50/10 transition-colors"
                >
                  {c.calendar}
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-clementina-50">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl md:text-4xl text-clementina-800 leading-tight mb-6">
              {c.costTitle}
            </h2>
            {c.costBody.map((p) => (
              <p
                key={p}
                className="font-sans text-base text-clementina-900/75 leading-relaxed mb-4"
              >
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
