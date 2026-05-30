"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { GraduationCap, GitCompare, Bookmark, LogOut, Menu, X, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCompare } from "@/hooks/useCompare";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { count } = useCompare();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
    setOpen(false);
  };

  const isActive = (href: string) =>
    pathname === href
      ? "text-blue-600 font-medium"
      : "text-slate-600 hover:text-slate-900";

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900 shrink-0">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          CampusIQ
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          <Link href="/colleges" className={cn("text-sm transition-colors", isActive("/colleges"))}>
            Colleges
          </Link>
          {count > 0 && (
            <Link
              href="/compare"
              className="flex items-center gap-1.5 text-sm text-blue-600 font-medium hover:text-blue-700"
            >
              <GitCompare className="w-4 h-4" />
              Compare
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center">
                {count}
              </span>
            </Link>
          )}
          {isAuthenticated && (
            <Link href="/saved" className={cn("flex items-center gap-1.5 text-sm", isActive("/saved"))}>
              <Bookmark className="w-4 h-4" />
              Saved
            </Link>
          )}
        </div>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-slate-700">
                  {user?.name.split(" ")[0]}
                </span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="outline" size="sm">Log in</Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Sign up</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-slate-500 hover:text-slate-800"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <Link
            href="/colleges"
            onClick={() => setOpen(false)}
            className="block py-2 text-sm text-slate-700 hover:text-slate-900"
          >
            Colleges
          </Link>
          {count > 0 && (
            <Link
              href="/compare"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 py-2 text-sm text-blue-600 font-medium"
            >
              <GitCompare className="w-4 h-4" />
              Compare ({count})
            </Link>
          )}
          {isAuthenticated && (
            <Link
              href="/saved"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 py-2 text-sm text-slate-700"
            >
              <Bookmark className="w-4 h-4" />
              Saved
            </Link>
          )}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {isAuthenticated ? (
              <Button variant="outline" size="sm" onClick={handleLogout} className="w-full">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">Log in</Button>
                </Link>
                <Link href="/signup" onClick={() => setOpen(false)}>
                  <Button size="sm" className="w-full">Sign up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
