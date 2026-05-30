"use client";
import { useState, useEffect, use } from "react";
import Link from "next/link";
import {
  MapPin, Bookmark, BookmarkCheck, GitCompare, ExternalLink,
  TrendingUp, DollarSign, BookOpen, MessageSquare, Info, ChevronRight, Users, Calendar,
} from "lucide-react";
import { CompareBar } from "@/components/compare/CompareBar";
import { StarRating } from "@/components/ui/StarRating";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useCompare } from "@/hooks/useCompare";
import { apiClient } from "@/services/client";
import { getMockCollege } from "@/data/colleges";
import { College, Review } from "@/types";
import { cn, formatINR, formatLPA, formatDate } from "@/lib/utils";
import { useRouter } from "next/navigation";

type Tab = "overview" | "fees" | "placements" | "courses" | "reviews";
const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: Info },
  { id: "fees", label: "Fees", icon: DollarSign },
  { id: "placements", label: "Placements", icon: TrendingUp },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "reviews", label: "Reviews", icon: MessageSquare },
];

export default function CollegeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { isAuthenticated } = useAuth();
  const { isIn, toggle } = useCompare();
  const router = useRouter();

  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("overview");
  const [isSaved, setIsSaved] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewErr, setReviewErr] = useState("");
  const [reviewDone, setReviewDone] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data } = await apiClient.get<{ college: College }>(`/colleges/${slug}`);
      if (data?.college) {
        setCollege(data.college);
        setIsSaved(data.college.isSaved ?? false);
        setReviews(data.college.reviews ?? []);
      } else {
        const mock = getMockCollege(slug);
        if (mock) { setCollege(mock); setIsSaved(false); setReviews([]); }
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  const handleSave = async () => {
    if (!isAuthenticated) { router.push("/login"); return; }
    if (!college) return;
    setSaveLoading(true);
    const { data } = await apiClient.post<{ saved: boolean }>(`/colleges/${college.id}/save`, {});
    if (data) setIsSaved(data.saved);
    setSaveLoading(false);
  };

  const handleReview = async () => {
    if (!isAuthenticated) { router.push("/login"); return; }
    if (!college) return;
    if (reviewRating === 0) { setReviewErr("Please select a rating."); return; }
    if (reviewText.trim().length < 20) { setReviewErr("Review must be at least 20 characters."); return; }
    setReviewLoading(true); setReviewErr("");
    const { data, error } = await apiClient.post<{ review: Review }>(`/colleges/${college.id}/reviews`, {
      content: reviewText, rating: reviewRating,
    });
    if (error) {
      setReviewErr(error);
    } else if (data?.review) {
      setReviews((prev) => [data.review, ...prev]);
      setReviewDone(true); setReviewText(""); setReviewRating(0);
    }
    setReviewLoading(false);
  };

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-4">
      <Skeleton className="h-8 w-2/3" /><Skeleton className="h-5 w-1/3" />
      <div className="flex gap-2">{[1,2,3,4,5].map(i => <Skeleton key={i} className="h-10 w-24" />)}</div>
      <Skeleton className="h-64" />
    </div>
  );

  if (!college) return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <p className="text-lg text-slate-700 mb-4">College not found.</p>
      <Link href="/colleges" className="text-blue-600 underline">Back to colleges</Link>
    </div>
  );

  const p = college.placements;

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm text-slate-500 mb-6">
          <Link href="/colleges" className="hover:text-slate-700">Colleges</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-800 font-medium">{college.name}</span>
        </nav>

        {/* Header card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={cn("text-xs font-medium px-2.5 py-0.5 rounded-full",
                  college.type === "Government" ? "bg-green-100 text-green-700"
                  : college.type === "Deemed" ? "bg-purple-100 text-purple-700"
                  : "bg-orange-100 text-orange-700")}>
                  {college.type}
                </span>
                {college.established && (
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar className="w-3 h-3" /> Est. {college.established}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{college.name}</h1>
              <p className="flex items-center gap-1.5 text-slate-500 text-sm">
                <MapPin className="w-4 h-4" />{college.location}, {college.state}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <StarRating rating={college.rating} size="md" />
                <span className="font-semibold text-slate-800">{college.rating.toFixed(1)}</span>
                <span className="text-sm text-slate-400">({college._count?.reviews ?? reviews.length} reviews)</span>
              </div>
            </div>
            <div className="flex flex-wrap sm:flex-col gap-2">
              <button onClick={handleSave} disabled={saveLoading}
                className={cn("flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border transition-colors",
                  isSaved ? "bg-blue-600 text-white border-blue-600" : "border-slate-300 text-slate-700 hover:bg-slate-50")}>
                {saveLoading ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  : isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                {isSaved ? "Saved" : "Save"}
              </button>
              <button onClick={() => toggle(college.id)}
                className={cn("flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border transition-colors",
                  isIn(college.id) ? "bg-slate-800 text-white border-slate-800" : "border-slate-300 text-slate-700 hover:bg-slate-50")}>
                <GitCompare className="w-4 h-4" />{isIn(college.id) ? "In Compare" : "Compare"}
              </button>
              {college.website && (
                <a href={college.website} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50">
                  <ExternalLink className="w-4 h-4" /> Website
                </a>
              )}
            </div>
          </div>
          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100 text-center">
            {[
              { label: "Total Fees", val: formatINR(college.totalFees) },
              { label: "Avg Package", val: formatLPA(p.averagePackage) },
              { label: "Placement", val: `${p.placementRate}%` },
              { label: "Courses", val: `${college.courses.length}` },
            ].map(({ label, val }) => (
              <div key={label}>
                <p className="text-xs text-slate-500">{label}</p>
                <p className="font-bold text-slate-900 mt-0.5">{val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl border border-slate-200 p-1 mb-6 overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={cn("flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                tab === id ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100")}>
              <Icon className="w-4 h-4" />{label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          {tab === "overview" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-3">About {college.name}</h2>
                <p className="text-slate-600 leading-relaxed">{college.overview}</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Facilities</h3>
                <div className="flex flex-wrap gap-2">
                  {college.facilities.map((f) => (
                    <span key={f} className="bg-slate-100 text-slate-700 text-sm px-3 py-1.5 rounded-lg">{f}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Courses Offered</h3>
                <div className="flex flex-wrap gap-2">
                  {college.coursesOffered.map((c) => (
                    <span key={c} className="bg-blue-50 text-blue-700 text-sm px-3 py-1.5 rounded-lg border border-blue-200">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "fees" && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Fee Structure</h2>
              <div className="bg-blue-50 rounded-xl p-4 mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 font-medium">Total Programme Fee</p>
                  <p className="text-2xl font-bold text-blue-800 mt-0.5">{formatINR(college.totalFees)}</p>
                </div>
                <DollarSign className="w-8 h-8 text-blue-300" />
              </div>
              <div className="space-y-3">
                {college.courses.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-4 rounded-lg border border-slate-200">
                    <div>
                      <p className="font-medium text-slate-800">{c.name}</p>
                      <p className="text-sm text-slate-500">{c.duration}{c.seats ? ` · ${c.seats} seats` : ""}</p>
                    </div>
                    <p className="font-semibold text-slate-900">{formatINR(c.fees)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "placements" && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Placement Statistics</h2>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                {[
                  { label: "Placement Rate", val: `${p.placementRate}%`, color: "green" },
                  { label: "Average Package", val: formatLPA(p.averagePackage), color: "blue" },
                  { label: "Highest Package", val: formatLPA(p.highestPackage), color: "purple" },
                ].map(({ label, val, color }) => (
                  <div key={label} className={`bg-${color}-50 rounded-xl p-5 text-center`}>
                    <p className={`text-2xl font-bold text-${color}-700`}>{val}</p>
                    <p className={`text-sm text-${color}-600 mt-1`}>{label}</p>
                  </div>
                ))}
              </div>
              <h3 className="font-semibold text-slate-900 mb-3">Top Recruiters</h3>
              <div className="flex flex-wrap gap-2">
                {p.topRecruiters.map((r) => (
                  <span key={r} className="bg-slate-900 text-white text-sm px-4 py-2 rounded-lg font-medium">{r}</span>
                ))}
              </div>
            </div>
          )}

          {tab === "courses" && (
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Available Courses</h2>
              {college.courses.length === 0 ? (
                <p className="text-slate-500 text-sm">No course details available.</p>
              ) : (
                <div className="space-y-3">
                  {college.courses.map((c) => (
                    <div key={c.id} className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-slate-300">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{c.name}</p>
                          <div className="flex items-center gap-3 mt-0.5 text-sm text-slate-500">
                            <span>{c.duration}</span>
                            {c.seats && <span className="flex items-center gap-1"><Users className="w-3 h-3" />{c.seats} seats</span>}
                          </div>
                        </div>
                      </div>
                      <p className="font-semibold text-slate-900 shrink-0">{formatINR(c.fees)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "reviews" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-900">Student Reviews</h2>
                <div className="flex items-center gap-2">
                  <StarRating rating={college.rating} size="sm" />
                  <span className="text-sm font-medium text-slate-700">{college.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Write review */}
              {isAuthenticated && !reviewDone ? (
                <div className="mb-8 p-5 bg-slate-50 rounded-xl border border-slate-200">
                  <h3 className="font-medium text-slate-800 mb-4">Write a Review</h3>
                  <div className="mb-4">
                    <p className="text-sm text-slate-600 mb-2">Your rating</p>
                    <StarRating rating={reviewRating} size="lg" interactive onChange={setReviewRating} />
                  </div>
                  <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share your experience (min. 20 characters)…" rows={4}
                    className="w-full p-3 text-sm border border-slate-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  {reviewErr && <p className="mt-1.5 text-sm text-red-500">{reviewErr}</p>}
                  <button onClick={handleReview} disabled={reviewLoading}
                    className="mt-3 flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                    {reviewLoading && <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    Submit Review
                  </button>
                </div>
              ) : isAuthenticated && reviewDone ? (
                <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700 font-medium">
                  ✓ Thank you for your review!
                </div>
              ) : (
                <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-700">
                  <Link href="/login" className="font-medium underline">Log in</Link> to write a review.
                </div>
              )}

              {reviews.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                  <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No reviews yet. Be the first!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((r) => (
                    <div key={r.id} className="p-4 rounded-xl border border-slate-200">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-700">
                            {r.user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-800">{r.user.name}</p>
                            <p className="text-xs text-slate-400">{formatDate(r.createdAt)}</p>
                          </div>
                        </div>
                        <StarRating rating={r.rating} size="sm" />
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{r.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <CompareBar />
    </>
  );
}
