"use client";

import {
  BookOpen,
  Calculator,
  CircleHelp,
  GitCompareArrows,
  LayoutGrid,
  ListChecks,
  LogIn,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Sparkles,
  Sun,
  Tag,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { LINE_ADD_FRIEND_URL } from "@/components/brand/LineAddFriendButton";
import { MORE_LINKS } from "@/lib/siteLinks";
import { useTheme } from "@/lib/theme";

import { AudienceSwitch } from "./app/AudienceSwitch";
import { FinLensLogo, FinLensMark, FinLensWordmark } from "./Logo";

type NavItem = { href: string; label: string; icon: LucideIcon };

/** Promo page: jump to sections of the home page. */
const NAV_LANDING: NavItem[] = [
  { href: "/#features", label: "ฟีเจอร์", icon: Sparkles },
  { href: "/#try", label: "ลองคำนวณ", icon: Calculator },
  { href: "/#how", label: "วิธีใช้", icon: ListChecks },
  { href: "/#pricing", label: "ราคา", icon: Tag },
  { href: "/#faq", label: "ถามบ่อย", icon: CircleHelp },
  { href: "/#glossary", label: "ความหมาย", icon: BookOpen },
];

/** Dashboard (signed in): the app pages. */
const NAV_APP: NavItem[] = [
  { href: "/funds", label: "เมนู", icon: LayoutGrid },
  { href: "/compare", label: "เทียบกองทุน", icon: GitCompareArrows },
  { href: "/explain", label: "ดูทีละกอง", icon: Search },
  { href: "/calculator", label: "คำนวณเป็นบาท", icon: Calculator },
  { href: "/chat", label: "ถาม Lensy", icon: MessageCircle },
];

async function logout() {
  // load the LINE SDK only when needed, so the promo page stays light
  const { signOut } = await import("@/lib/liff");
  await signOut(); // our session cookie and LINE (liff.logout)
  window.location.assign("/");
}

/** Light / dark as two halves of one switch, for the phone menu. */
function ThemeSwitch() {
  const { resolved, setMode } = useTheme();
  const half = (mode: "light" | "dark", Icon: LucideIcon, label: string) => {
    const on = resolved === mode;
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => setMode(mode)}
        className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-btn text-[14px] font-semibold transition ${
          on
            ? "bg-surface text-ink shadow-[0_4px_12px_-6px_rgb(var(--shadow)/.4)]"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <Icon size={17} />
        {label}
      </button>
    );
  };
  return (
    <div
      role="group"
      aria-label="ธีม"
      className="flex gap-1 rounded-2xl bg-brand-tint p-1"
    >
      {half("light", Sun, "สว่าง")}
      {half("dark", Moon, "มืด")}
    </div>
  );
}

/**
 * The phone menu: a full screen with the brand, a greeting, the main page as one big
 * button, the other pages as icon tiles, the theme switch, and sign in / sign out at the bottom.
 */
function MobileMenu({
  nav,
  signedIn,
  current,
  onClose,
}: {
  nav: NavItem[];
  signedIn: boolean;
  current: (href: string) => "page" | undefined;
  onClose: () => void;
}) {
  const [main, ...rest] = signedIn ? nav : [];
  const tiles = signedIn ? rest : nav;

  return (
    <div className="pointer-events-auto fixed inset-0 z-[60] md:hidden">
      <nav
        id="mobile-nav"
        aria-label="เมนูหลัก"
        className="absolute inset-0 flex flex-col gap-4 overflow-y-auto bg-surface px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-[max(16px,env(safe-area-inset-top))]"
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="rounded-full no-underline"
            aria-label="FinLens AI หน้าแรก"
          >
            <FinLensLogo height={30} />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดเมนู"
            className="flex h-11 w-11 items-center justify-center rounded-btn bg-brand-tint text-ink-body hover:bg-brand-soft"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-brand-tint p-3">
          <FinLensMark size={48} />
          <span className="flex min-w-0 flex-col">
            <b className="text-[16px] text-ink">
              {signedIn ? "สวัสดีค่ะ" : "ยินดีต้อนรับค่ะ"}
            </b>
            <span className="text-[13px] text-ink-muted">
              {signedIn
                ? "เข้าสู่ระบบแล้ว · น้อง Lensy พร้อมช่วย"
                : "เข้าใช้งานด้วยบัญชี LINE ได้เลย"}
            </span>
          </span>
        </div>

        <AudienceSwitch className="inline-flex self-start" />

        {main && (
          <Link
            href={main.href}
            onClick={onClose}
            aria-current={current(main.href)}
            className="flex min-h-[56px] items-center justify-center gap-2.5 rounded-btn bg-brand text-[16px] font-bold text-white no-underline hover:bg-brand-dark"
          >
            <main.icon size={20} />
            {main.label}
          </Link>
        )}

        <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0">
          {tiles.map((n) => {
            const on = current(n.href) === "page";
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={onClose}
                  aria-current={on ? "page" : undefined}
                  className={`flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-2xl border text-center text-[16px] font-semibold no-underline transition ${
                    on
                      ? "border-ink bg-ink/[0.06] text-ink"
                      : "border-line bg-surface text-ink-body hover:border-ink/40 hover:bg-brand-tint"
                  }`}
                >
                  <n.icon size={24} className="text-ink" />
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="หน้าอื่น ๆ">
          {MORE_LINKS.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={onClose}
                aria-current={current(n.href)}
                className="inline-flex min-h-[44px] items-center rounded-full border border-line px-3.5 text-[14px] font-semibold text-ink-body no-underline hover:border-ink/40 hover:text-ink aria-[current=page]:border-ink aria-[current=page]:text-ink"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/menu" onClick={onClose} className="self-start text-[14.5px] font-bold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
          ดูเมนูทั้งหมด พร้อมสถานะของแต่ละหน้า →
        </Link>

        {/* theme and sign in / out sit at the bottom of the screen */}
        <div className="mt-auto flex flex-col gap-3 pt-2">
          <ThemeSwitch />
          <Link href="/privacy" onClick={onClose} className="self-center text-[14px] font-semibold text-ink-muted no-underline hover:text-ink">
            ความเป็นส่วนตัว
          </Link>

          {signedIn ? (
            <button
              type="button"
              onClick={logout}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-btn border border-danger-line bg-danger-soft text-[16px] font-bold text-danger-ink hover:brightness-95"
            >
              <LogOut size={19} />
              ออกจากระบบ
            </button>
          ) : (
            <Link
              href="/funds"
              onClick={onClose}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-btn bg-brand text-[16px] font-bold text-white no-underline hover:bg-brand-dark"
            >
              <LogIn size={19} />
              เข้าใช้งาน
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}

export function LandingHeader({
  signedIn = false,
  inApp = false,
  overlay = false,
}: {
  signedIn?: boolean;
  inApp?: boolean;
  /** home page: the bar lies clear over the hero and fills in once the page scrolls */
  overlay?: boolean;
} = {}) {
  const path = usePathname();
  // inside the app the menu lists the app's pages, whether or not the visitor has signed in
  const nav = signedIn || inApp ? NAV_APP : NAV_LANDING;
  // phones: the links open as a menu card over the page
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);
  const clear = overlay && !scrolled && !open;
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
    };
  }, [open]);
  const current = (href: string) =>
    signedIn && (path === href || path.startsWith(`${href}/`))
      ? "page"
      : undefined;

  return (
    // full-width dark bar with a thin gold rule along its bottom edge; on the home page it starts clear over the hero
    <header
      className={`theme-dark sticky top-0 ${open ? "z-[60]" : "z-20"} transition-colors duration-slow ${
        clear ? "bg-transparent" : "bg-obsidian/90 backdrop-blur"
      } ${overlay ? "-mb-[68px]" : ""}`}
    >
      {!clear && <span aria-hidden="true" className="gold-rule absolute inset-x-0 bottom-0 h-px" />}
      {/* in the app the bar spans the full width, so the logo lines up with the left menu */}
      <div className={`relative mx-auto flex h-[68px] items-center justify-between gap-2 px-4 md:px-6 ${signedIn || inApp ? "max-w-none lg:pl-7" : "max-w-[1200px]"}`}>
        <Link
          href="/"
          className="shrink-0 rounded-btn no-underline"
          aria-label="FinLens AI หน้าแรก"
        >
          <FinLensWordmark />
        </Link>
        <nav
          aria-label="เมนูหลัก"
          className={`hidden items-center gap-6 text-[13px] md:flex ${signedIn || inApp ? "lg:hidden" : "lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-10"}`}
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={current(n.href)}
              className="relative inline-flex min-h-[44px] items-center whitespace-nowrap font-medium tracking-[0.04em] text-ink-body no-underline transition duration-base after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-cloud after:opacity-0 after:transition hover:text-ink hover:after:opacity-60 aria-[current=page]:text-ink aria-[current=page]:after:opacity-100"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          {(signedIn || inApp) && <AudienceSwitch className="hidden lg:absolute lg:left-1/2 lg:inline-flex lg:-translate-x-1/2" />}
          {(signedIn || inApp) &&
            [
              ["/pricing", "ราคา"],
              ["/account", "บัญชี"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="hidden min-h-[44px] items-center rounded-full border border-line px-4 text-[14px] font-semibold text-ink-body no-underline transition duration-base hover:border-ink/40 hover:text-ink lg:inline-flex"
              >
                {label}
              </Link>
            ))}
          {signedIn && (
            <button
              type="button"
              onClick={logout}
              className="hidden min-h-[44px] items-center rounded-btn border border-line px-3.5 text-[14px] font-semibold text-ink-muted transition hover:border-gold/60 hover:text-ink md:inline-flex"
            >
              ออกจากระบบ
            </button>
          )}
          {/* phones: no button in the header (the ☰ menu has the way in), so the bar stays uncluttered */}
          {signedIn || inApp ? (
            // signed in, or already inside the app ("เข้าใช้งาน" would lead back to /funds): straight to
            // น้อง Lensy's LINE account (add friend), in a new tab
            <a
              href={LINE_ADD_FRIEND_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-2 rounded-btn bg-brand px-5 text-[14px] font-bold tracking-[0.02em] text-white no-underline transition hover:bg-brand-dark sm:inline-flex"
            >
              คุยกับ Lensy
            </a>
          ) : (
            // outlined, so the hero's red button stays the one main action on the page
            <Link
              href="/funds"
              className="hidden min-h-[44px] items-center rounded-full border border-cloud/60 px-7 text-[13px] font-semibold tracking-[0.04em] text-ink no-underline transition duration-base hover:border-cloud hover:bg-cloud hover:text-obsidian sm:inline-flex"
            >
              เข้าใช้งาน
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="เปิดเมนู"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-ink transition duration-base hover:bg-cloud/5 md:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
      {open && (
        <MobileMenu
          nav={nav}
          signedIn={signedIn}
          current={current}
          onClose={() => setOpen(false)}
        />
      )}
    </header>
  );
}
