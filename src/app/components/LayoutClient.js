"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import { Footer } from "./Footer";
import { ThemeProvider } from "../context/ThemeContext";

export default function LayoutClient({ children }) {
  const pathname = usePathname();
  const hideNavbarFooter = ["/login", "/register", "/dashboard", "/seek-experts", "/profile-expert", "/expert-register", "/user-profile", "/chat"].includes(pathname);

  return (
    <ThemeProvider>
      {!hideNavbarFooter && <Navbar />}
      <main>{children}</main>
      {!hideNavbarFooter && <Footer />}
    </ThemeProvider>
  );
}
