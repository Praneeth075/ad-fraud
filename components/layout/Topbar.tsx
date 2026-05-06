"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Search,
  Sun,
  Moon,
  Monitor,
  ShieldCheck,
  LayoutDashboard,
  FileBarChart2,
  Megaphone,
  AlertCircle,
  Settings,
  Users,
  ShieldCheckIcon,
  ActivitySquare,
  Menu,
  X,
  LogOut,
  UserCircle,
  KeyRound,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useThemeContext } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

// ─── Per-module nav definitions ──────────────────────────────────────────────

type NavItem = { label: string; href: string; icon: React.ElementType };

const fraudNav: NavItem[] = [
  { label: "Dashboard", href: "/fraud", icon: LayoutDashboard },
  { label: "Users", href: "/identity", icon: AlertCircle },
  { label: "Settings", href: "/fraud/settings", icon: Settings },
];

const identityNav: NavItem[] = [
  { label: "Dashboard", href: "/fraud", icon: LayoutDashboard },
  { label: "Users", href: "/identity", icon: Users },
  { label: "Settings", href: "/identity/settings", icon: Settings },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function Topbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useThemeContext();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const isIdentity = pathname.startsWith("/identity");
  const navItems = isIdentity ? identityNav : fraudNav;
  const appName = isIdentity ? "IdentityGuard" : "FraudShield";

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur-sm">
      {/* ── Main bar ── */}
      <div className="flex h-14 items-center gap-2 px-4">
        {/* Logo */}
        <Link
          href={isIdentity ? "/identity" : "/fraud"}
          className="flex shrink-0 items-center gap-2 pr-3"
        >
          <ShieldCheck className="size-5 text-primary" />
          <span className="hidden font-heading text-sm font-semibold tracking-tight sm:block">
            {appName}
          </span>
        </Link>

        {/* Divider */}
        <div className="hidden h-5 w-px bg-border sm:block" />

        {/* Horizontal nav — desktop */}
        <nav className="hidden items-center gap-0.5 sm:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/fraud" &&
                item.href !== "/identity" &&
                pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="size-3.5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Module switcher — always visible, right of nav */}
        <div className="ml-auto hidden items-center gap-1 rounded-lg border border-border bg-muted/40 p-0.5 md:flex">
          <Link
            href="/fraud"
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
              !isIdentity
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Ad Fraud
          </Link>
          <Link
            href="/identity"
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
              isIdentity
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            User Identity
          </Link>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 md:ml-3">
          {/* Search */}
          <div className="relative hidden lg:block">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              className="h-8 w-44 rounded-lg border border-border bg-muted/50 pl-8 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
            />
          </div>

          {/* Theme toggle */}
          <div className="flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
            {(
              [
                { value: "light", icon: Sun },
                { value: "system", icon: Monitor },
                { value: "dark", icon: Moon },
              ] as const
            ).map(({ value, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setTheme(value)}
                aria-label={`${value} theme`}
                className={cn(
                  "rounded-md p-1.5 transition-colors",
                  resolvedTheme === value
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="size-3.5" />
              </button>
            ))}
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="icon-sm" aria-label="Notifications">
            <Bell />
          </Button>

          {/* Admin dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring/30"
                aria-label="User menu"
              >
                <Avatar size="sm">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                    AD
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium lg:block">Admin</span>
                <ChevronDown className="hidden size-3 text-muted-foreground lg:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>
                <p className="font-medium">Admin</p>
                <p className="text-xs font-normal text-muted-foreground">
                  admin@fraudshield.io
                </p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <UserCircle className="size-4" />
                My Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <KeyRound className="size-4" />
                Change Password
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="size-4" />
                Preferences
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOut className="size-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile hamburger */}
          <Button
            variant="ghost"
            size="icon-sm"
            className="sm:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* ── Mobile nav drawer ── */}
      {mobileOpen && (
        <nav
          className="border-t border-border bg-card px-3 pb-3 pt-2 sm:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/fraud" &&
                  item.href !== "/identity" &&
                  pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <item.icon className="size-4 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {/* Module switcher in mobile */}
            <li className="pt-2">
              <div className="flex gap-2">
                <Link
                  href="/fraud"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex-1 rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors",
                    !isIdentity
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:bg-muted"
                  )}
                >
                  Ad Fraud
                </Link>
                <Link
                  href="/identity"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex-1 rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors",
                    isIdentity
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:bg-muted"
                  )}
                >
                  User Identity
                </Link>
              </div>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
