"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Bug, Home, LogIn, Menu, Trophy, UserPlus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/login", label: "Login", icon: LogIn },
  { href: "/register", label: "Register", icon: UserPlus },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Bug className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              Debug Master
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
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
             <Link
                href="/leaderboard"
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname.startsWith('/leaderboard')
                    ? "text-foreground"
                    : "text-foreground/60"
                )}
              >
                Leaderboard
              </Link>
             <Link
                href="/dashboard"
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname.startsWith('/dashboard')
                    ? "text-foreground"
                    : "text-foreground/60"
                )}
              >
                Dashboard
              </Link>
               <Link
                href="/admin"
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname.startsWith('/admin')
                    ? "text-foreground"
                    : "text-foreground/60"
                )}
              >
                Admin
              </Link>
          </nav>
        </div>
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
                {navLinks.map((link) => (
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
                 <Link
                  href="/leaderboard"
                   className={cn(
                      "flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium",
                      pathname.startsWith('/leaderboard')
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent/50"
                    )}
                >
                  <Trophy className="h-5 w-5" />
                  <span>Leaderboard</span>
                </Link>
                <Link
                  href="/dashboard"
                   className={cn(
                      "flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium",
                      pathname.startsWith('/dashboard')
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent/50"
                    )}
                >
                  Dashboard
                </Link>
                <Link
                  href="/admin"
                  className={cn(
                      "flex items-center space-x-2 rounded-md px-3 py-2 text-sm font-medium",
                      pathname.startsWith('/admin')
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent/50"
                    )}
                >
                  Admin
                </Link>
              </nav>
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          {/* Future auth-related buttons can go here */}
        </div>
      </div>
    </header>
  );
}
