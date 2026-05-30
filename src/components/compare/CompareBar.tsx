"use client";
import Link from "next/link";
import { GitCompare, X } from "lucide-react";
import { useCompare } from "@/hooks/useCompare";
import { MOCK_COLLEGES } from "@/data/colleges";

export function CompareBar() {
  const { compareIds, remove, clear, count } = useCompare();
  if (count === 0) return null;

  const colleges = compareIds.map(
    (id) => MOCK_COLLEGES.find((c) => c.id === id) ?? { id, name: "College", slug: "" }
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900 text-white shadow-2xl border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <GitCompare className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-semibold whitespace-nowrap">Compare ({count}/3)</span>
        </div>
        <div className="flex items-center gap-2 flex-1 overflow-x-auto">
          {colleges.map((c) => (
            <div key={c.id} className="flex items-center gap-1.5 bg-slate-700 rounded-lg px-3 py-1.5 shrink-0">
              <span className="text-xs font-medium max-w-[8rem] truncate">{c.name}</span>
              <button onClick={() => remove(c.id)} className="text-slate-400 hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={clear} className="text-xs text-slate-400 hover:text-white">Clear</button>
          <Link href="/compare"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors whitespace-nowrap">
            Compare Now
          </Link>
        </div>
      </div>
    </div>
  );
}
