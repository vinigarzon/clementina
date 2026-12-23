-- =====================================================================
-- Finca La Clementina · Migración 0013
-- El catálogo (precios y costos) deja de ser legible para visitantes.
-- =====================================================================
-- La web no muestra precios al público, pero la policy
-- `catalog_items_read_public` permitía leer por la API los ítems activos
-- marcados como visibles, incluido su costo interno. El panel admin usa
-- el rol `authenticated` y no cambia.
-- =====================================================================

revoke select on public.catalog_items from anon;
