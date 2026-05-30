"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { Search, X, AlertCircle } from "lucide-react";
import { CollegeCard } from "@/components/college/CollegeCard";
import { CollegeFilters } from "@/components/college/CollegeFilters";
import { Pagination } from "@/components/college/Pagination";
import { CompareBar } from "@/components/compare/CompareBar";
import { CollegeCardSkeleton } from "@/components/ui/Skeleton";
import { useCompare } from "@/hooks/useCompare";
import { useAuth } from "@/hooks/useAuth";
import { apiClient } from "@/services/client";
import { filterMockColleges } from "@/data/colleges";
import { CollegeListItem, Filters } from "@/types";
import { useRouter } from "next/navigation";

const DEFAULT_FILTERS: Filters = {
  search: "", state: "", type: "", minFees: "", maxFees: "", minRating: "", sortBy: "rating",
};

export default function CollegesPage() {
  const { isAuthenticated } = useAuth();
  const { isIn, toggle, canAdd } = useCompare();
  const router = useRouter();

  const [colleges, setColleges] = useState<CollegeListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [usingMock, setUsingMock] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetch = useCallback(async (pg: number, f: Filters) => {
    setLoading(true);
    const qs = new URLSearchParams();
    if (f.search) qs.set("search", f.search);
    if (f.state) qs.set("state", f.state);
    if (f.type) qs.set("type", f.type);
    if (f.minFees) qs.set("minFees", f.minFees);
    if (f.maxFees) qs.set("maxFees", f.maxFees);
    if (f.minRating) qs.set("minRating", f.minRating);
    if (f.sortBy) qs.set("sortBy", f.sortBy);
    qs.set("page", String(pg));
    qs.set("limit", "12");

    const { data } = await apiClient.get<{ colleges: CollegeListItem[]; total: number; page: number; totalPages: number }>(
      `/colleges?${qs.toString()}`
    );

    if (data) {
      setColleges(data.colleges);
      setTotal(data.total);
      setTotalPages(data.totalPages);
      setUsingMock(false);
    } else {
      const result = filterMockColleges({
        search: f.search || undefined, state: f.state || undefined, type: f.type || undefined,
        minFees: f.minFees ? Number(f.minFees) : undefined, maxFees: f.maxFees ? Number(f.maxFees) : undefined,
        minRating: f.minRating ? Number(f.minRating) : undefined, sortBy: f.sortBy, page: pg, limit: 12,
      });
      setColleges(result.colleges);
      setTotal(result.total);
      setTotalPages(result.totalPages);
      setUsingMock(true);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetch(1, DEFAULT_FILTERS); }, [fetch]);

  const handleFilters = (f: Filters) => {
    setFilters(f);
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(() => { setPage(1); fetch(1, f); }, 350);
  };

  const handleReset = () => { setFilters(DEFAULT_FILTERS); setPage(1); fetch(1, DEFAULT_FILTERS); };

  const handlePage = (p: number) => { setPage(p); fetch(p, filters); window.scrollTo({ top: 0 }); };

  const handleSave = async (id: string) => {
    if (!isAuthenticated) { router.push("/login"); return; }
    setSavingId(id);
    const { data } = await apiClient.post<{ saved: boolean }>(`/colleges/${id}/save`, {});
    if (data) setColleges((prev) => prev.map((c) => c.id === id ? { ...c, isSaved: data.saved } : c));
    setSavingId(null);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-slate-900">Colleges in India</h1>
          <p className="text-slate-500 text-sm mt-1">Explore top engineering, management, science and law colleges</p>
        </div>

        {/* Search */}
        <div className="relative mb-7">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search college name, city, or state…"
            value={filters.search}
            onChange={(e) => handleFilters({ ...filters, search: e.target.value })}
            className="w-full pl-10 pr-10 py-3 border border-slate-300 rounded-xl bg-white text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          {filters.search && (
            <button onClick={() => handleFilters({ ...filters, search: "" })}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {usingMock && (
          <div className="mb-5 flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-700">
            <AlertCircle className="w-4 h-4 shrink-0" />
            Showing demo data — connect your database for live results.
          </div>
        )}

        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-24 bg-white rounded-xl border border-slate-200 p-5">
              <CollegeFilters filters={filters} onChange={handleFilters} onReset={handleReset} total={total} />
            </div>
          </div>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {/* Mobile quick filters */}
            <div className="lg:hidden flex gap-2 mb-5 overflow-x-auto pb-1">
              {[
                { key: "sortBy", opts: [["rating","Top Rated"],["fees_asc","Fees ↑"],["fees_desc","Fees ↓"],["name","A–Z"]] },
                { key: "type", opts: [["","All Types"],["Government","Government"],["Private","Private"],["Deemed","Deemed"]] },
              ].map(({ key, opts }) => (
                <select key={key} value={(filters as unknown as Record<string,string>)[key]}
                  onChange={(e) => handleFilters({ ...filters, [key]: e.target.value })}
                  className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white shrink-0">
                  {(opts as [string, string][]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              ))}
            </div>

            {loading ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => <CollegeCardSkeleton key={i} />)}
              </div>
            ) : colleges.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🎓</div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">No colleges found</h3>
                <p className="text-slate-500 text-sm mb-5">Try adjusting your search or filters</p>
                <button onClick={handleReset} className="text-blue-600 text-sm font-medium hover:underline">
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {colleges.map((c) => (
                    <CollegeCard key={c.id} college={c}
                      isInCompare={isIn(c.id)} canAddToCompare={canAdd}
                      onToggleCompare={toggle} onToggleSave={handleSave}
                      saveLoading={savingId === c.id} />
                  ))}
                </div>
                <div className="mt-10">
                  <Pagination page={page} totalPages={totalPages} onPageChange={handlePage} />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <CompareBar />
    </>
  );
}
