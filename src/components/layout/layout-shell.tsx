"use client";

import { usePathname } from "next/navigation";
import Header from "./header";
import Footer from "./footer";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Dashboard and Admin have their own full layouts with sidebars
  const hasOwnLayout =
    pathname.startsWith("/dashboard") || pathname.startsWith("/admin");

  if (hasOwnLayout) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
