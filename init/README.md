# Inicialización de la base de datos

Al levantar el contenedor por primera vez, MySQL ejecuta
`init/01-importar-base.sh`, que importa el dump
`backend/base/facturacion_ecuador.sql` renombrando la base a `factura_sexto`
(el nombre que espera `backend/api.php`).

## Pasos

1. Levanta la base:

   ```powershell
   docker compose up -d
   ```

2. Verifica que cargó los datos:

   ```powershell
   docker exec -it factura-base-datos mysql -uroot -proot -e "USE factura_sexto; SHOW TABLES; SELECT COUNT(*) FROM facturas;"
   ```

## Si necesitas reinicializar

Los scripts de `init/` no se vuelven a ejecutar mientras exista el volumen. Para
empezar de cero (¡se borran los datos del contenedor!):

```powershell
docker compose down -v
docker compose up -d
```

Si actualizas el dump original, reinicia con esos dos comandos para volver a
importarlo.
