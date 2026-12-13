"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpen,
  Compass,
  Cpu,
  Globe,
  Languages,
  Menu,
  Swords,
  X,
} from "lucide-react";
import { computeLevelFromXp, useAcademyStore } from "@/store/useAcademyStore";
import { getT } from "@/lib/i18n/translations";
import { BrandLogoMark } from "@/components/layout/BrandLogo";
import { ThemePicker } from "@/components/layout/ThemePicker";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { xp, locale, setLocale } = useAcademyStore();
  const t = getT(locale);
  const levelInfo = computeLevelFromXp(xp);
  const [open, setOpen] = React.useState(false);

  const navItems = [
    { href: "/", label: t.nav.world, icon: Compass },
    { href: "/learn", label: t.nav.academy, icon: BookOpen },
    { href: "/train", label: t.nav.train, icon: Swords },
    { href: "/play", label: t.nav.play, icon: Cpu },
    { href: "/multiplayer", label: t.nav.online, icon: Globe },
    { href: "/dashboard", label: t.nav.progress, icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 shrink-0 border-b border-foreground/10 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 group">
          <BrandLogoMark className="h-9 w-9 shrink-0 transition group-hover:scale-105" />
          <div className="whitespace-nowrap">
            <div className="font-serif text-base font-semibold tracking-wide text-foreground">
              CHESS ACADEMY <span className="text-gold">3D</span>
            </div>
            <div className="hidden text-[10px] uppercase tracking-[0.14em] text-muted 2xl:block">
              {t.brand.tagline}
            </div>
          </div>
        </Link>

        {/* Desktop Nav (>= 1280px keeps all 6 links on a single crisp line) */}
        <nav className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[5px] px-2.5 py-1.5 text-[13px] font-medium transition ${
                  active
                    ? "bg-surface text-gold border border-gold/30"
                    : "text-muted hover:bg-surface/70 hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Theme Picker + Language Toggle + Level / XP Badge + Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemePicker />

          <div
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-[5px] border border-foreground/12 bg-surface p-0.5 text-xs font-mono"
            role="group"
            aria-label="Language switcher"
          >
            <Languages className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-muted sm:block" />
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-[4px] px-2 py-1 transition ${
                locale === "en"
                  ? "bg-gold font-semibold text-gold-contrast"
                  : "text-muted hover:text-foreground"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("vi")}
              className={`rounded-[4px] px-2 py-1 transition ${
                locale === "vi"
                  ? "bg-gold font-semibold text-gold-contrast"
                  : "text-muted hover:text-foreground"
              }`}
            >
              VI
            </button>
          </div>

          <Link
            href="/dashboard"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-[5px] border border-foreground/10 bg-surface px-2.5 py-1.5 text-xs transition hover:border-gold/40 sm:flex"
          >
            <span className="font-mono font-semibold text-gold">
              LV.{levelInfo.level}
            </span>
            <span className="text-muted">|</span>
            <span className="font-mono text-foreground">{xp} XP</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-foreground/10 bg-surface text-foreground xl:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Drawer (< 1280px) */}
      {open && (
        <div className="border-t border-foreground/10 bg-inset px-4 py-3 xl:hidden">
          <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-2 sm:grid-cols-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 rounded-[5px] px-3 py-2.5 text-sm ${
                    active
                      ? "bg-elevated text-gold border border-gold/30"
                      : "bg-surface text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
