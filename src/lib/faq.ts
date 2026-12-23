import type { Locale } from "@/i18n/messages";
import type { SiteSettings } from "@/lib/data/site-settings-defaults";

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Preguntas frecuentes. Una sola fuente para la portada, los datos
 * estructurados (FAQPage) y /llms.txt, así las tres dicen siempre lo mismo.
 */
export function getFaq(locale: Locale, s: SiteSettings): FaqItem[] {
  if (locale === "en") {
    return [
      {
        q: "Where is Finca La Clementina?",
        a: `At ${s.address_line1}, ${s.address_line2}, in Tulcán, Carchi province, northern Ecuador. We are close to Ipiales and the Colombian border.`,
      },
      {
        q: "How many guests can it host?",
        a: "From small gatherings in the event hall to outdoor celebrations under tents for up to 500 guests. There is parking for about 100 cars.",
      },
      {
        q: "What events do you host?",
        a: "Weddings, quinceañeras, graduations, corporate events, baptisms, first communions, baby showers, anniversaries and family gatherings, indoors or outdoors.",
      },
      {
        q: "What services do you offer?",
        a: "Catering, floral design, decoration, music, photography, video and event coordination. The venue has an event hall, gardens, a lake, a pergola for ceremonies and a backup power generator.",
      },
      {
        q: "How much does an event cost?",
        a: "It depends on the date, the number of guests and the services you choose. Tell us what you have in mind and we will prepare a quote with no obligation.",
      },
      {
        q: "How do I check a date?",
        a: `See the availability calendar on this site or message us on WhatsApp at ${s.whatsapp_display}.`,
      },
    ];
  }
  return [
    {
      q: "¿Dónde queda Finca La Clementina?",
      a: `En ${s.address_line1}, ${s.address_line2}, en Tulcán, provincia del Carchi, al norte del Ecuador. Estamos cerca de Ipiales y de la frontera con Colombia.`,
    },
    {
      q: "¿Para cuántos invitados es el salón de eventos?",
      a: "Recibimos desde reuniones pequeñas en el salón hasta celebraciones al aire libre bajo carpas para 500 invitados. Hay parqueadero para unos 100 autos.",
    },
    {
      q: "¿Qué eventos se pueden hacer?",
      a: "Bodas, quince años, graduaciones, eventos corporativos, bautizos, primeras comuniones, baby showers, aniversarios y reuniones familiares, en salón o al aire libre.",
    },
    {
      q: "¿Qué servicios ofrecen?",
      a: "Catering, flores, decoración, música, fotografía, video y coordinación del evento. La finca tiene salón, jardines, lago, pérgola para ceremonias y planta de energía de respaldo.",
    },
    {
      q: "¿Cuánto cuesta un evento?",
      a: "Depende de la fecha, el número de invitados y los servicios que elijas. Cuéntanos qué tienes en mente y te preparamos una cotización sin compromiso.",
    },
    {
      q: "¿Cómo consulto una fecha?",
      a: `Revisa el calendario de disponibilidad en esta web o escríbenos por WhatsApp al ${s.whatsapp_display}.`,
    },
  ];
}
