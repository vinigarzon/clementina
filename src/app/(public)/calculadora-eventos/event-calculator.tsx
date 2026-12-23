"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { useSiteSettings } from "@/components/site/site-settings-provider";
import { useLocale } from "@/i18n/locale-context";
import { cn } from "@/lib/cn";

const MIN_GUESTS = 10;
const MAX_GUESTS = 500;

const COPY = {
  es: {
    eyebrow: "Sin compromiso",
    title: "Cotiza tu evento",
    description:
      "Elige el tipo de evento, los invitados y los servicios. Nos llega tu resumen por WhatsApp y te respondemos con la cotización.",
    type: "¿Qué vas a celebrar?",
    guests: "¿Cuántos invitados?",
    guestsUnit: "invitados",
    date: "¿Tienes fecha?",
    dateHint: "Opcional. Puede ser aproximada.",
    services: "¿Qué necesitas?",
    summary: "Tu evento",
    hint: "Elige lo que necesitas y te enviamos el precio por WhatsApp.",
    send: "Pedir cotización por WhatsApp",
    calendar: "Ver fechas disponibles",
    form: "Prefiero dejar mis datos",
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
    serviceList: [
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
    eyebrow: "No obligation",
    title: "Get a quote for your event",
    description:
      "Choose the type of event, the guests and the services. We get your summary on WhatsApp and reply with a quote.",
    type: "What are you celebrating?",
    guests: "How many guests?",
    guestsUnit: "guests",
    date: "Do you have a date?",
    dateHint: "Optional. It can be approximate.",
    services: "What do you need?",
    summary: "Your event",
    hint: "Choose what you need and we will send you the price on WhatsApp.",
    send: "Request a quote on WhatsApp",
    calendar: "See available dates",
    form: "I would rather leave my details",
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
    serviceList: [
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
  initialType?: string;
  eventTypes: { slug: string; title_es: string; title_en: string }[];
}

export function EventCalculator({
  initialType,
  eventTypes,
}: EventCalculatorProps) {
  const { locale } = useLocale();
  const { whatsapp_number } = useSiteSettings();
  const c = COPY[locale];
  const isEn = locale === "en";

  const [type, setType] = useState(
    (eventTypes.find((e) => e.slug === initialType) ?? eventTypes[0])?.slug ??
      "",
  );
  const [guests, setGuests] = useState(100);
  const [date, setDate] = useState("");
  const [chosen, setChosen] = useState<number[]>([]);

  const chosenNames = c.serviceList.filter((_, i) => chosen.includes(i));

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
      `${c.mServices}:\n${chosenNames.map((n) => `- ${n}`).join("\n")}`,
  ]
    .filter((l) => l !== false && l !== null && l !== undefined)
    .filter((l, i) => l !== "" || i === 1)
    .join("\n");

  function clampGuests(value: number) {
    if (Number.isNaN(value)) return;
    setGuests(Math.min(MAX_GUESTS, Math.max(1, Math.round(value))));
  }

  function toggle(index: number) {
    setChosen((list) =>
      list.includes(index) ? list.filter((i) => i !== index) : [...list, index],
    );
  }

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
                <div className="grid sm:grid-cols-2 gap-3">
                  {c.serviceList.map((name, i) => {
                    const active = chosen.includes(i);
                    return (
                      <button
                        key={name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggle(i)}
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
                  <p className="font-sans text-base text-cream-100/85">
                    {c.hint}
                  </p>
                  {chosenNames.length > 0 && (
                    <ul className="mt-5 space-y-2 font-sans text-sm">
                      {chosenNames.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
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
                <Link
                  href="/contacto"
                  className="mt-5 block text-center font-sans text-sm text-cream-100/85 underline underline-offset-4 hover:text-cream-50"
                >
                  {c.form}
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
