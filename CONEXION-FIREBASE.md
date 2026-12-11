# ALALAY · conectado a Firebase

| Dato | Valor |
|---|---|
| Proyecto | `alalay-ca6d1` |
| Sitio publicado | https://alalay-ca6d1-3de57.web.app |
| Panel privado | https://alalay-ca6d1-3de57.web.app/admin.html |
| Firestore | base `(default)` en `southamerica-east1` |
| Authentication | Correo electrónico/contraseña **habilitado** |
| Usuario del panel | `alalayclothingclub@gmail.com` (contraseña que elegiste) |
| WhatsApp de ventas | 59161102060 |
| Correo autorizado en reglas | alalayclothingclub@gmail.com |

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `firebase-config.js` | Datos del proyecto + WhatsApp + redes sociales |
| `firebase.json` | Hosting y reglas de Firestore |
| `.firebaserc` | Proyecto por defecto de la CLI |
| `firestore.rules` | Reglas reales (catálogo público de lectura, lo demás solo tu correo) |
| `publicar.cmd` | Doble clic para volver a publicar cambios |
| `index.html` / `catalogo.html` | Sitio público (leen la colección `catalogo`) |
| `admin.html` | Panel privado (piezas, ventas, ingresos y egresos) |

## Cómo usar el panel

1. Entra a https://alalay-ca6d1-3de57.web.app/admin.html
2. **Nueva pieza**: nombre, categoría, costo, precio, descripción y foto.
   - Se guarda como **borrador** y el costo se registra como **egreso**.
3. Pulsa **Publicar** para que aparezca en el catálogo.
4. Cuando la vendas, pulsa **Vendida** y escribe el precio final.
5. Las pestañas **Historial de ventas** e **Ingresos y egresos** calculan ganancia y utilidad.

## Publicar cambios en el futuro

Doble clic en **`publicar.cmd`** (o desde PowerShell):

```powershell
cd "C:\Users\abner\Downloads\ALALAY"
firebase deploy --only hosting:alalay-ca6d1-3de57,firestore:rules
```

> Si PowerShell dice que no puede cargar `firebase.ps1`, usa `firebase.cmd deploy ...`
> (o simplemente `publicar.cmd`, que ya evita ese problema).

## Cosas que puedes cambiar cuando quieras

- **Número de WhatsApp / redes**: en `firebase-config.js`, luego vuelve a publicar.
- **Cambiar la contraseña del panel**: consola de Firebase → Authentication → Usuarios.
- **Agregar otro correo administrador**: Authentication → Usuarios (crea la cuenta) y añade ese
  correo en `firestore.rules` (por ejemplo `|| request.auth.token.email == 'otro@correo.com'`),
  después publica.
- **Dominio propio** (ej. alalay.bo): Hosting → Agregar dominio personalizado.

## GitHub (respaldo / otros dispositivos)

Esta carpeta ya es un repositorio Git con el primer commit hecho. Solo falta conectarla
a GitHub (requiere tener cuenta, es gratis):

1. Crea un repositorio **vacío** (sin README) en https://github.com/new — nombre sugerido `alalay-web`.
2. Doble clic en **`subir-github.cmd`** y pega la URL del repo
   (ej. `https://github.com/tu-usuario/alalay-web.git`).
3. La primera vez GitHub pedirá iniciar sesión en el navegador: acepta y repite el paso 2.

Después, para guardar cambios:

```
git add -A
git commit -m "lo que cambiaste"
git push
```

O simplemente doble clic otra vez en `subir-github.cmd`.

> Los archivos que **no** se suben (por `.gitignore`): `.firebase/`, `node_modules/`
> y cualquier clave de cuenta de servicio. El `apiKey` de `firebase-config.js` sí se sube:
> es público por diseño, la seguridad real está en `firestore.rules`.

## Dos carpetas: ¿cuál uso?

- `Downloads\ALALAY` → copia original publicada.
- `Downloads\ALALAY2` → copia **versionada** (Git). **Recomendado trabajar aquí de ahora en adelante.**
  Para publicar cambios: doble clic en `publicar.cmd` (funciona desde cualquier carpeta).

## Notas técnicas

- Las fotos se comprimen en el navegador y se guardan como texto (data URL) en Firestore,
  así no hace falta Firebase Storage. Cada pieza pesa ~40–150 KB.
- El catálogo público solo puede **leer** `catalogo` y `fotos`.
- `piezas`, `movimientos` y cualquier escritura requieren sesión con el correo autorizado.
- El panel no se indexa en Google (`noindex`) y no está enlazado desde el sitio público.
