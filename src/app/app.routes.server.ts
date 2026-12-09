import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Páginas sin datos de la API: se generan una sola vez, en el build
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'vender', renderMode: RenderMode.Prerender },
  { path: 'contacto', renderMode: RenderMode.Prerender },

  // El resto (listados y detalle) se renderiza en cada request, con datos al día
  { path: '**', renderMode: RenderMode.Server },
];
