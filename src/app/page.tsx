import Link from "next/link";
import { Search, GitCompare, Bookmark, Star, ArrowRight, TrendingUp, GraduationCap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 text-blue-100 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <TrendingUp className="w-4 h-4" />
              India&apos;s College Discovery Platform
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">
              Find Your <span className="text-blue-200">Perfect College</span> in India
            </h1>
            <p className="text-blue-100 text-lg mb-8 max-w-xl leading-relaxed">
              Search, compare, and shortlist colleges across India. Detailed fees, placements,
              courses, and verified student reviews — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/colleges"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <Search className="w-4 h-4" />
                Explore Colleges
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-400 transition-colors"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: "16+", label: "Colleges Listed" },
              { value: "12+", label: "States Covered" },
              { value: "50+", label: "Courses Tracked" },
              { value: "100%", label: "Free to Use" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-blue-600">{s.value}</p>
                <p className="text-sm text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Everything you need to choose wisely</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              All the tools to research, compare, and decide on your college with confidence.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Search, title: "Smart Search & Filters", desc: "Filter by state, fees, rating, type. Find exactly what you need." },
              { icon: GitCompare, title: "Side-by-Side Compare", desc: "Compare up to 3 colleges across fees, placements, and ratings." },
              { icon: Bookmark, title: "Save Your Shortlist", desc: "Bookmark colleges and access your personal list anytime." },
              { icon: Star, title: "Student Reviews", desc: "Read authentic reviews from students and alumni." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Ready to find your dream college?</h2>
          <p className="text-slate-500 mb-8">Browse 16+ top colleges, compare them side by side, and create your shortlist today.</p>
          <Link
            href="/colleges"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse All Colleges <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
