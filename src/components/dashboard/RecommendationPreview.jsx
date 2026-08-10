import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import Skeleton from "../common/Skeleton.jsx";
import ErrorState from "../common/ErrorState.jsx";
import { ROUTES } from "../../lib/routes.js";

// The one deliberately bold moment on the page: reserves the amber "spark"
// token exclusively for this card so it reads as the AI's voice, distinct
// from every neutral data card around it.
export default function RecommendationPreview({ recommendation, status, error, onRetry }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink-400/20 bg-white p-4 sm:p-6 shadow-sm mt-4 sm:mt-6">
      <div className="mb-3 sm:mb-4 flex items-center gap-2">
        <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <Sparkles size={15} aria-hidden="true" />
        </div>
        <h3 className="font-bold text-ink-900 text-[13px] sm:text-[15px]">AI Recommendation</h3>
      </div>

      {status === "loading" && (
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4 bg-ink-400/10" />
          <Skeleton className="h-4 w-full bg-ink-400/10" />
        </div>
      )}

      {status === "error" && <ErrorState message="Unable to load your recommendation." onRetry={onRetry} />}

      {status === "success" && !recommendation && (
        <p className="text-sm text-ink-600">
          Complete more learning activities to receive personalized recommendations.
        </p>
      )}

      {status === "success" && recommendation && (
        <div className="pl-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
            {recommendation.weakTopic}
          </p>
          <p className="mt-1.5 text-[13px] text-ink-600 leading-relaxed">{recommendation.suggestion}</p>
          <Link
            to={ROUTES.recommendations}
            className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold text-brand-600 hover:text-brand-700 transition-colors"
          >
            {recommendation.recommendedAction || "View recommendations"} <ArrowRight size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}
