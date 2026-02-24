"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Bug, Home, LayoutDashboard, LogIn, LogOut, Menu, UserPlus } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "firebase/auth";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  // Hide header entirely on dashboard & admin routes (they have their own sidebar/header)
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/admin")) {
    return null;
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  // Public nav links (always visible)
  const publicLinks = [
    { href: "/", label: "Home", icon: Home },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* Desktop nav */}
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Bug className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              Debug Master
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname === link.href
                    ? "text-foreground"
                    : "text-foreground/60"
                )}
              >
                {link.label}
              </Link>
            ))}
            {/* Show Dashboard link only when logged in */}
            {!isUserLoading && user && (
              <Link
                href="/dashboard"
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  "text-foreground/60"
                )}
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        {/* Mobile hamburger */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="flex items-center space-x-2">
                <Bug className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline">Debug Master</span>
              </Link>
              <nav className="flex flex-col space-y-2">
                {publicLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium",
                      pathname === link.href
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent/50"
                    )}
                  >
                    <link.icon className="h-5 w-5" />
                    <span>{link.label}</span>
                  </Link>
                ))}
                {/* Show Dashboard or Login/Register based on auth state */}
                {!isUserLoading && user ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent/50"
                    >
                      <LayoutDashboard className="h-5 w-5" />
                      <span>Dashboard</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Log out</span>
                    </button>
                  </>
                ) : !isUserLoading ? (
                  <>
                    <Link
                      href="/login"
                      className={cn(
                        "flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium",
                        pathname === "/login" ? "bg-accent text-accent-foreground" : "hover:bg-accent/50"
                      )}
                    >
                      <LogIn className="h-5 w-5" />
                      <span>Login</span>
                    </Link>
                    <Link
                      href="/register"
                      className={cn(
                        "flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium",
                        pathname === "/register" ? "bg-accent text-accent-foreground" : "hover:bg-accent/50"
                      )}
                    >
                      <UserPlus className="h-5 w-5" />
                      <span>Register</span>
                    </Link>
                  </>
                ) : null}
              </nav>
            </div>
          </SheetContent>
        </Sheet>

        {/* Right side: auth buttons (desktop) */}
        <div className="flex flex-1 items-center justify-end space-x-2">
          {!isUserLoading && user ? (
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </Button>
          ) : !isUserLoading ? (
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register">Register</Link>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
