import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { getPublicPlayerTarget, getPublicArchiveTarget } from "@/lib/data";
import { archiveEnabled, resultsCardsEnabled } from "@/lib/featureFlags";

// Refresca el token de Supabase Auth en cada request para que los Server
// Components (que no pueden escribir cookies) siempre vean una sesion
// valida. Patron estandar de @supabase/ssr.
export async function proxy(request) {
  const pathname = request.nextUrl.pathname;
  if (
    (!archiveEnabled && /^\/(?:archivo|admin\/archivo|api\/admin\/archivo)(?:\/|$)/.test(pathname)) ||
    (!resultsCardsEnabled && /^\/api\/cards(?:\/|$)/.test(pathname))
  ) {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const archivePath = pathname.match(/^\/archivo\/([^/]+)$/);
  if (archivePath && !await getPublicArchiveTarget(archivePath[1])) {
    return NextResponse.rewrite(new URL("/__archive-not-found", request.url), { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  const profilePath = pathname.match(/^\/competidores\/([^/]+)$/);
  if (profilePath) {
    // Resolve before the loading boundary streams headers: missing profiles
    // need a real HTTP 404; absorbed identities get a normal 308 redirect.
    const target = await getPublicPlayerTarget(profilePath[1]);
    if (!target) return NextResponse.rewrite(new URL("/__player-not-found", request.url), { status: 404 });
    if (target !== profilePath[1]) {
      const canonical = request.nextUrl.clone();
      canonical.pathname = `/competidores/${target}`;
      return NextResponse.redirect(canonical, 308);
    }
  }
  let response = NextResponse.next({ request });

  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    // Modo mock sin Supabase configurado: no hay sesion que refrescar.
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // No borrar: dispara el refresh del access token si expiro.
  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: [
    // Keep disabled routes behind the proxy even if a slug or ID looks like a static file.
    "/archivo/:path*",
    "/admin/archivo/:path*",
    "/api/admin/archivo/:path*",
    "/api/cards/:path*",
    "/((?!_next/static|_next/image|favicon.ico|images|fonts|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ttf|otf|woff2?)$).*)",
  ],
};
