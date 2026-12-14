#!/bin/bash
# Adapta el dump del proyecto (base facturacion_ecuador) al nombre que espera
# backend/api.php (factura_sexto) y lo importa en MySQL.
set -e

ORIGEN=/respaldo/facturacion_ecuador.sql

if [ ! -f "$ORIGEN" ]; then
  echo "No se encontró el dump en $ORIGEN"
  exit 1
fi

echo "Importando $(basename "$ORIGEN") en la base $MYSQL_DATABASE..."
sed 's/facturacion_ecuador/factura_sexto/g' "$ORIGEN" | mysql -uroot -p"$MYSQL_ROOT_PASSWORD"
echo "Base importada correctamente."
