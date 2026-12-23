import { createClient } from "@/lib/supabase/server";

export interface PublicCatalogItem {
  id: string;
  name_es: string;
  name_en: string;
  unit_type: string;
  sale_price: number;
  category_es: string | null;
  category_en: string | null;
}

/**
 * Catálogo para la calculadora pública: solo ítems activos, marcados
 * "Visible en cotizador público", vigentes y con precio. Nunca pide
 * `cost_price`: es un dato interno.
 */
export async function getPublicCatalog(): Promise<PublicCatalogItem[]> {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("catalog_items")
    .select(
      "id, name_es, name_en, unit_type, sale_price, valid_from, valid_until, catalog_categories(name_es, name_en, sort_order)",
    )
    .eq("active", true)
    .eq("public_visible", true)
    .gt("sale_price", 0)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[getPublicCatalog]", error);
    return [];
  }

  const today = new Date().toISOString().slice(0, 10);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return ((data ?? []) as any[])
    .filter(
      (i) =>
        (!i.valid_from || i.valid_from <= today) &&
        (!i.valid_until || i.valid_until >= today),
    )
    .sort(
      (a, b) =>
        (a.catalog_categories?.sort_order ?? 999) -
        (b.catalog_categories?.sort_order ?? 999),
    )
    .map((i) => ({
      id: i.id,
      name_es: i.name_es,
      name_en: i.name_en || i.name_es,
      unit_type: i.unit_type,
      sale_price: Number(i.sale_price),
      category_es: i.catalog_categories?.name_es ?? null,
      category_en: i.catalog_categories?.name_en ?? null,
    }));
}
