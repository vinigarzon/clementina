-- =====================================================================
-- Finca La Clementina · Migración 0013
-- El costo interno (cost_price) deja de ser legible para visitantes.
-- =====================================================================
-- La policy `catalog_items_read_public` filtra filas, no columnas: un
-- visitante podía leer también el costo de los ítems visibles en el
-- cotizador. Se limita el rol `anon` a las columnas públicas. El panel
-- admin usa el rol `authenticated` y no cambia.
-- Aplicar ANTES de marcar ítems como "Visible en cotizador público".
-- =====================================================================

revoke select on public.catalog_items from anon;

grant select (
  id, category_id, slug, name_es, name_en, description_es, description_en,
  unit_type, sale_price, active, public_visible, sort_order,
  valid_from, valid_until, image_url
) on public.catalog_items to anon;
