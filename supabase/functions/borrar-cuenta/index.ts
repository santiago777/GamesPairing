// Edge Function de Supabase para borrado completo de cuenta (RGPD / obligatorio MVP).
// La clave SUPABASE_SERVICE_ROLE_KEY se lee exclusivamente en servidor, nunca en la app.

import { createClient } from 'jsr:@supabase/supabase-js@2';

const CABECERAS_CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function respuestaJson(cuerpo: Record<string, unknown>, estado: number): Response {
  return new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: {
      ...CABECERAS_CORS,
      'Content-Type': 'application/json',
    },
  });
}

Deno.serve(async (solicitud: Request): Promise<Response> => {
  if (solicitud.method === 'OPTIONS') {
    return new Response('ok', { headers: CABECERAS_CORS });
  }

  if (solicitud.method !== 'POST') {
    return respuestaJson({ error: 'Metodo no permitido' }, 405);
  }

  const cabeceraAutorizacion = solicitud.headers.get('Authorization');
  if (!cabeceraAutorizacion) {
    return respuestaJson({ error: 'No autenticado' }, 401);
  }

  const urlSupabase = Deno.env.get('SUPABASE_URL');
  const claveAnon = Deno.env.get('SUPABASE_ANON_KEY');
  const claveServicio = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!urlSupabase || !claveAnon || !claveServicio) {
    return respuestaJson({ error: 'Configuracion del servidor incompleta' }, 500);
  }

  // Verificar la sesion real del usuario usando su JWT
  const clienteUsuario = createClient(urlSupabase, claveAnon, {
    global: {
      headers: { Authorization: cabeceraAutorizacion },
    },
  });

  const {
    data: { user: usuario },
    error: errorUsuario,
  } = await clienteUsuario.auth.getUser();

  if (errorUsuario || !usuario) {
    return respuestaJson({ error: 'Token invalido o sesion expirada' }, 401);
  }

  // Usar service_role solo en servidor para limpiar Storage y eliminar auth.users
  const clienteAdmin = createClient(urlSupabase, claveServicio, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data: archivosAvatar } = await clienteAdmin.storage
    .from('avatares')
    .list(usuario.id);

  if (archivosAvatar && archivosAvatar.length > 0) {
    const rutas = archivosAvatar.map((archivo) => `${usuario.id}/${archivo.name}`);
    await clienteAdmin.storage.from('avatares').remove(rutas);
  }

  const { error: errorBorrado } = await clienteAdmin.auth.admin.deleteUser(usuario.id);
  if (errorBorrado) {
    return respuestaJson({ error: 'No se pudo eliminar la cuenta' }, 500);
  }

  return respuestaJson({ eliminada: true }, 200);
});
