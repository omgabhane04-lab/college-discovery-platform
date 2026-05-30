"use client";

import Link from "next/link";
import { MapPin, Star, Bookmark, BookmarkCheck, GitCompare, TrendingUp } from "lucide-react";
import { CollegeListItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { cn, formatINR, formatLPA } from "@/lib/utils";

interface Props {
  college: CollegeListItem;
  isInCompare: boolean;
  canAddToCompare: boolean;
  onToggleCompare: (id: string) => void;
  onToggleSave: (id: string) => void;
  saveLoading?: boolean;
}

export function CollegeCard({
  college,
  isInCompare,
  canAddToCompare,
  onToggleCompare,
  onToggleSave,
  saveLoading,
}: Props) {
  const placements = college.placements;

  return (
    <div className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col">
      <div className="p-5 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full",
                  college.type === "Government"
                    ? "bg-green-100 text-green-700"
                    : college.type === "Deemed"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-orange-100 text-orange-700"
                )}
              >
                {college.type}
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-sm font-semibold text-slate-800">
                  {college.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <Link href={`/colleges/${college.slug}`}>
              <h3 className="font-semibold text-slate-900 hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                {college.name}
              </h3>
            </Link>

            <p className="flex items-center gap-1 mt-1 text-sm text-slate-500">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              {college.location}, {college.state}
            </p>
          </div>

          <button
            onClick={() => onToggleSave(college.id)}
            disabled={saveLoading}
            className={cn(
              "p-1.5 rounded-lg transition-colors shrink-0",
              college.isSaved
                ? "text-blue-600 bg-blue-50 hover:bg-blue-100"
                : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
            )}
            title={college.isSaved ? "Remove from saved" : "Save college"}
          >
            {college.isSaved ? (
              <BookmarkCheck className="w-4 h-4" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Total Fees</p>
            <p className="text-sm font-semibold text-slate-800">{formatINR(college.totalFees)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Avg Package</p>
            <p className="text-sm font-semibold text-slate-800">
              {formatLPA(placements.averagePackage)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Placement</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-green-500" />
              <p className="text-sm font-semibold text-slate-800">{placements.placementRate}%</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Courses</p>
            <p className="text-sm font-semibold text-slate-800">{college.coursesOffered.length}+</p>
          </div>
        </div>

        {/* Course tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {college.coursesOffered.slice(0, 3).map((c) => (
            <span
              key={c}
              className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md"
            >
              {c}
            </span>
          ))}
          {college.coursesOffered.length > 3 && (
            <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
              +{college.coursesOffered.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-4 pt-3 border-t border-slate-100 flex gap-2">
        <Link href={`/colleges/${college.slug}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">
            View Details
          </Button>
        </Link>
        <button
          onClick={() => onToggleCompare(college.id)}
          disabled={!isInCompare && !canAddToCompare}
          title={!isInCompare && !canAddToCompare ? "Maximum 3 colleges" : ""}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg border transition-colors",
            isInCompare
              ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
              : canAddToCompare
              ? "border-slate-300 text-slate-600 hover:border-blue-400 hover:text-blue-600"
              : "border-slate-200 text-slate-300 cursor-not-allowed"
          )}
        >
          <GitCompare className="w-3.5 h-3.5" />
          {isInCompare ? "Added" : "Compare"}
        </button>
      </div>
    </div>
  );
}
