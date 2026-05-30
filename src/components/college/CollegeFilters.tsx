"use client";
import { SlidersHorizontal, X } from "lucide-react";
import { STATES, COLLEGE_TYPES } from "@/lib/utils";
import type { Filters } from "@/types";

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  onReset: () => void;
  total: number;
}

const SORT_OPTIONS = [
  { value: "rating", label: "Highest Rated" },
  { value: "fees_asc", label: "Fees: Low to High" },
  { value: "fees_desc", label: "Fees: High to Low" },
  { value: "name", label: "Name A–Z" },
];

const FEE_OPTIONS = [
  { value: "", label: "Any" },
  { value: "100000", label: "₹1L" },
  { value: "500000", label: "₹5L" },
  { value: "1000000", label: "₹10L" },
  { value: "2000000", label: "₹20L" },
  { value: "5000000", label: "₹50L" },
];

const RATING_OPTIONS = [
  { value: "", label: "Any rating" },
  { value: "3", label: "3+ ★" },
  { value: "3.5", label: "3.5+ ★" },
  { value: "4", label: "4+ ★" },
  { value: "4.5", label: "4.5+ ★" },
];

const fieldClass = "w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500";

const isActive = (f: Filters) => f.state || f.type || f.minFees || f.maxFees || f.minRating;

export function CollegeFilters({ filters, onChange, onReset, total }: Props) {
  const set = (key: keyof Filters, val: string) => onChange({ ...filters, [key]: val });

  return (
    <aside className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          <span className="font-semibold text-slate-800 text-sm">Filters</span>
        </div>
        {isActive(filters) && (
          <button onClick={onReset} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium">
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>
      <p className="text-xs text-slate-500 -mt-3">{total} colleges found</p>

      <div className="border-t border-slate-100 pt-4 space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Sort by</label>
          <select className={fieldClass} value={filters.sortBy} onChange={(e) => set("sortBy", e.target.value)}>
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">State</label>
          <select className={fieldClass} value={filters.state} onChange={(e) => set("state", e.target.value)}>
            <option value="">All States</option>
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">College Type</label>
          <select className={fieldClass} value={filters.type} onChange={(e) => set("type", e.target.value)}>
            <option value="">All Types</option>
            {COLLEGE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Min Fees</label>
          <select className={fieldClass} value={filters.minFees} onChange={(e) => set("minFees", e.target.value)}>
            {FEE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Max Fees</label>
          <select className={fieldClass} value={filters.maxFees} onChange={(e) => set("maxFees", e.target.value)}>
            {FEE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Min Rating</label>
          <select className={fieldClass} value={filters.minRating} onChange={(e) => set("minRating", e.target.value)}>
            {RATING_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>
    </aside>
  );
}
