import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "CampusIQ — Find Your Perfect College in India",
  description: "Discover, compare, and shortlist top colleges across India. Ratings, fees, placements, and student reviews.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
              <p className="text-sm text-slate-500">© 2025 CampusIQ. All rights reserved.</p>
              <p className="text-sm text-slate-400">Next.js · Prisma · PostgreSQL · Vercel</p>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
