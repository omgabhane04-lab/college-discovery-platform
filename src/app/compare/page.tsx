"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { GitCompare, X, Plus, Star, MapPin, TrendingUp } from "lucide-react";
import { useCompare } from "@/hooks/useCompare";
import { apiClient } from "@/services/client";
import { MOCK_COLLEGES, getMockCollege } from "@/data/colleges";
import { College } from "@/types";
import { cn, formatINR, formatLPA } from "@/lib/utils";

export default function ComparePage() {
  const { compareIds, remove, clear } = useCompare();
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (compareIds.length === 0) { setColleges([]); return; }
    async function load() {
      setLoading(true);
      const qs = compareIds.map((id) => `ids=${id}`).join("&");
      const { data } = await apiClient.get<{ colleges: College[] }>(`/compare?${qs}`);
      if (data?.colleges) {
        setColleges(data.colleges);
      } else {
        setColleges(compareIds.map((id) => getMockCollege(id) ?? MOCK_COLLEGES[0]));
      }
      setLoading(false);
    }
    load();
  }, [compareIds]);

  if (compareIds.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <GitCompare className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">No colleges selected</h1>
        <p className="text-slate-500 mb-8">
          Browse colleges and click <strong>Compare</strong> to add up to 3 colleges here.
        </p>
        <Link href="/colleges"
          className="inline-flex items-center gap-2 bg-blue-600 text-white font-medium px-6 py-2.5 rounded-lg hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Browse Colleges
        </Link>
      </div>
    );
  }

  const rows: { label: string; render: (c: College) => React.ReactNode }[] = [
    { label: "Location", render: (c) => (
      <span className="flex items-center gap-1 text-sm"><MapPin className="w-3.5 h-3.5 text-slate-400" />{c.location}, {c.state}</span>
    )},
    { label: "Type", render: (c) => (
      <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full",
        c.type === "Government" ? "bg-green-100 text-green-700"
        : c.type === "Deemed" ? "bg-purple-100 text-purple-700"
        : "bg-orange-100 text-orange-700")}>{c.type}</span>
    )},
    { label: "Rating", render: (c) => (
      <div className="flex items-center gap-1.5">
        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
        <span className="font-semibold">{c.rating.toFixed(1)}</span>
      </div>
    )},
    { label: "Total Fees", render: (c) => <span className="font-semibold text-blue-700">{formatINR(c.totalFees)}</span> },
    { label: "Avg Package", render: (c) => (
      <span className="flex items-center gap-1 font-semibold text-green-700">
        <TrendingUp className="w-3.5 h-3.5" />{formatLPA(c.placements.averagePackage)}
      </span>
    )},
    { label: "Highest Package", render: (c) => <span className="font-medium">{formatLPA(c.placements.highestPackage)}</span> },
    { label: "Placement Rate", render: (c) => (
      <div className="space-y-1">
        <span className="font-semibold">{c.placements.placementRate}%</span>
        <div className="w-full bg-slate-100 rounded-full h-1.5">
          <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${c.placements.placementRate}%` }} />
        </div>
      </div>
    )},
    { label: "Courses", render: (c) => (
      <div className="flex flex-wrap gap-1">
        {c.coursesOffered.slice(0, 3).map((co) => (
          <span key={co} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{co}</span>
        ))}
        {c.coursesOffered.length > 3 && (
          <span className="text-xs text-slate-400">+{c.coursesOffered.length - 3} more</span>
        )}
      </div>
    )},
    { label: "Top Recruiters", render: (c) => (
      <div className="flex flex-wrap gap-1">
        {c.placements.topRecruiters.slice(0, 3).map((r) => (
          <span key={r} className="text-xs bg-slate-900 text-white px-2 py-0.5 rounded">{r}</span>
        ))}
      </div>
    )},
    { label: "Established", render: (c) => <span>{c.established ?? "N/A"}</span> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Compare Colleges</h1>
          <p className="text-slate-500 text-sm mt-1">Comparing {colleges.length} colleges side by side</p>
        </div>
        <div className="flex gap-3">
          {compareIds.length < 3 && (
            <Link href="/colleges"
              className="flex items-center gap-1.5 text-sm font-medium text-blue-600 border border-blue-300 px-3 py-2 rounded-lg hover:bg-blue-50">
              <Plus className="w-4 h-4" /> Add College
            </Link>
          )}
          <button onClick={clear}
            className="flex items-center gap-1.5 text-sm font-medium text-slate-600 border border-slate-300 px-3 py-2 rounded-lg hover:bg-slate-50">
            <X className="w-4 h-4" /> Clear All
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading comparison…</div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {/* College headers */}
          <div className="grid border-b border-slate-200" style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}>
            <div className="p-4 bg-slate-50" />
            {colleges.map((c) => (
              <div key={c.id} className="p-5 border-l border-slate-200">
                <div className="flex items-start justify-between mb-2">
                  <Link href={`/colleges/${c.slug}`} className="font-semibold text-slate-900 hover:text-blue-600 text-sm leading-snug">
                    {c.name}
                  </Link>
                  <button onClick={() => remove(c.id)} className="text-slate-400 hover:text-slate-600 ml-2 shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <Link href={`/colleges/${c.slug}`}
                  className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline mt-1">
                  View Details →
                </Link>
              </div>
            ))}
          </div>

          {/* Comparison rows */}
          {rows.map(({ label, render }, i) => (
            <div key={label}
              className={cn("grid border-b border-slate-100 last:border-0", i % 2 === 0 ? "" : "bg-slate-50/50")}
              style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}>
              <div className="p-4 flex items-center">
                <span className="text-sm font-medium text-slate-600">{label}</span>
              </div>
              {colleges.map((c) => (
                <div key={c.id} className="p-4 border-l border-slate-100 flex items-center">
                  {render(c)}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
