import { NextResponse } from "next/server";
import { auth } from "@/auth"; 

const AUTH_PAGES = ['/login', '/register'];

export default auth((req) => {
    const { nextUrl } = req;
  
    const isLoggedIn = !!req.auth; 

    const isAuthPage = AUTH_PAGES.some(path => nextUrl.pathname.startsWith(path));

    const isProtectedRoute = 
      nextUrl.pathname.startsWith('/dashboard') || 
      nextUrl.pathname.startsWith('/profile') || 
      nextUrl.pathname.startsWith('/chat');

    if (isLoggedIn && isAuthPage) {
        return NextResponse.redirect(new URL('/dashboard', nextUrl.origin));
    }
    

    if (!isLoggedIn && isProtectedRoute) {
        const loginUrl = new URL('/login', nextUrl.origin);

        loginUrl.searchParams.set('callbackUrl', nextUrl.pathname);

        return NextResponse.redirect(loginUrl); 
    }

    return NextResponse.next();
});

export const config = {
 
    matcher: [
        '/dashboard/:path*', 
        '/profile/:path*', 
        '/chat/:path*', 
        '/login', 
        '/register',
    ],
};