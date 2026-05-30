"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Bookmark, BookmarkX } from "lucide-react";
import { CollegeCard } from "@/components/college/CollegeCard";
import { CollegeCardSkeleton } from "@/components/ui/Skeleton";
import { CompareBar } from "@/components/compare/CompareBar";
import { useAuth } from "@/hooks/useAuth";
import { useCompare } from "@/hooks/useCompare";
import { apiClient } from "@/services/client";
import { CollegeListItem } from "@/types";

export default function SavedPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { isIn, toggle, canAdd } = useCompare();
  const [colleges, setColleges] = useState<CollegeListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) { setLoading(false); return; }
    async function load() {
      const { data } = await apiClient.get<{ colleges: CollegeListItem[] }>("/saved");
      if (data?.colleges) setColleges(data.colleges);
      setLoading(false);
    }
    load();
  }, [isAuthenticated, authLoading]);

  const handleUnsave = async (id: string) => {
    setSavingId(id);
    const { data } = await apiClient.post<{ saved: boolean }>(`/colleges/${id}/save`, {});
    if (data && !data.saved) setColleges((prev) => prev.filter((c) => c.id !== id));
    setSavingId(null);
  };

  if (authLoading || (isAuthenticated && loading)) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse mb-8" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => <CollegeCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Bookmark className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Your saved colleges</h1>
        <p className="text-slate-500 mb-8">Log in to save and view your shortlisted colleges.</p>
        <Link href="/login"
          className="inline-flex items-center gap-2 bg-blue-600 text-white font-medium px-6 py-2.5 rounded-lg hover:bg-blue-700">
          Log in to continue
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Saved Colleges</h1>
            <p className="text-slate-500 text-sm mt-1">
              {colleges.length} college{colleges.length !== 1 ? "s" : ""} in your shortlist
            </p>
          </div>
        </div>

        {colleges.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookmarkX className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No saved colleges yet</h3>
            <p className="text-slate-500 text-sm mb-6">Browse colleges and click the bookmark icon to save them here.</p>
            <Link href="/colleges"
              className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-blue-700">
              Browse Colleges
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {colleges.map((c) => (
              <CollegeCard key={c.id} college={c}
                isInCompare={isIn(c.id)} canAddToCompare={canAdd}
                onToggleCompare={toggle} onToggleSave={handleUnsave}
                saveLoading={savingId === c.id} />
            ))}
          </div>
        )}
      </div>
      <CompareBar />
    </>
  );
}
