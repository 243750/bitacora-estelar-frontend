# todu-apod-frontend

Interfaz de usuario en Next.js (App Router + Tailwind). Consume **exclusivamente**
al gateway, nunca al backend ni a la API de NASA directamente.

## Funcionalidad
- Buscar la imagen astronómica de una fecha específica
- Ver una galería aleatoria
- Manejo explícito de estados: loading (spinner), success (tarjetas), error (mensaje amigable)
- Guardar imágenes como favoritas (persistidas en el backend) — funcionalidad
  extra más allá de solo consumir y listar datos
- Ver y eliminar favoritos guardados

## Cómo correrlo

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Corre por defecto en `http://localhost:3000`. Asegúrate de tener el gateway
y el backend corriendo primero.

## Despliegue sugerido
Vercel. Configura `NEXT_PUBLIC_GATEWAY_URL` en las variables de entorno del
proyecto, apuntando a la URL pública de tu gateway desplegado.
