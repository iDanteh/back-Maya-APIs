-- Agrega la columna venta_id a movimiento_inventario para correlacionar
-- cada salida de inventario con la venta que la originó.
-- Nullable: los movimientos de entrada, transferencia y ajuste no tienen venta asociada.
ALTER TABLE movimiento_inventario
    ADD COLUMN venta_id VARCHAR(30) NULL DEFAULT NULL
    COMMENT 'ID de la venta que originó este movimiento (solo Salida por venta)';
