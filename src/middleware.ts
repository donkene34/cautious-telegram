import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // Si l'utilisateur n'est pas connecté ET qu'il n'essaie pas d'accéder à la page de login,
  // on le redirige vers la page de login.
  if (!token && pathname !== '/auth/login') {
    const loginUrl = new URL('/auth/login', req.url);
    return NextResponse.redirect(loginUrl);
  }

  // Si l'utilisateur EST connecté ET qu'il essaie d'aller sur la page de login,
  // on le redirige vers le tableau de bord pour éviter qu'il se reconnecte pour rien.
  if (token && pathname === '/auth/login') {
    const dashboardUrl = new URL('/dashboard', req.url); // ou '/' si c'est votre page d'accueil
    return NextResponse.redirect(dashboardUrl);
  }

  // Si aucune des conditions ci-dessus n'est remplie, on laisse la requête passer.
  // C'est l'étape que beaucoup de gens oublient !
  return NextResponse.next();
}

// Le `matcher` définit quelles routes seront interceptées par le middleware.
// Ici, on protège tout sauf les fichiers statiques, l'API et les images.
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|auth/login).*)',
    '/' // Inclure la racine si elle est protégée
  ],
}
