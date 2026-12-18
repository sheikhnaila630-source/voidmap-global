import { useState } from 'react';
import { Star } from 'lucide-react';
import type { PlatformReview, ReviewValidationErrors } from '../types/voidmap';
import {
  computeAverageRating,
  createReviewRecord,
  formatUtcTimestamp,
  validateReviewInput,
} from '../utils/voidmapLogic';

interface ReviewsSectionProps {
  reviews: PlatformReview[];
  onAddReview: (review: PlatformReview) => void;
}

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [authorName, setAuthorName] = useState('');
  const [roleOrg, setRoleOrg] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<ReviewValidationErrors>({});

  const avgRating = computeAverageRating(reviews);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateReviewInput({
      authorName,
      roleOrg,
      rating,
      comment,
    });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const record = createReviewRecord(
      { authorName, roleOrg, rating, comment },
      new Date().toISOString(),
    );
    onAddReview(record);
    setAuthorName('');
    setRoleOrg('');
    setRating(5);
    setComment('');
  };

  return (
    <section
      id="reviews-section"
      aria-label="Reviews and Field Feedback"
      className="scroll-mt-24 space-y-10 rounded-3xl bg-obsidian-900/55 border border-white/[0.07] p-7 sm:p-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.06] pb-8">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-champagne-400 uppercase tracking-[0.22em] font-medium">
            <span>04 · Field Reviews</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono tabular-nums text-champagne-300">
              {avgRating.toFixed(1)} / 5.0 ({reviews.length}{' '}
              {reviews.length === 1 ? 'review' : 'reviews'})
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Verified Outcomes &amp; Community Reviews
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Read concrete outcomes from founders, grid researchers, and labs using VOIDMAP, or
            publish your own field review.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Review Submission Form with Interactive Star Picker */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 rounded-3xl bg-obsidian-900/80 border border-white/[0.07] p-7 sm:p-8 space-y-5"
        >
          <h3 className="font-display text-xl font-semibold text-white">Write a Field Review</h3>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-300">Your Star Rating</span>
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Star Rating Picker"
            >
              {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= rating;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} ${star === 1 ? 'star' : 'stars'}`}
                    aria-pressed={rating === star}
                    className={`p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                      active ? 'text-champagne-400' : 'text-slate-600 hover:text-slate-400'
                    }`}
                  >
                    <Star
                      className={`w-6 h-6 ${active ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              <span className="ml-2 font-mono tabular-nums text-xs text-slate-400">
                {rating} / 5
              </span>
            </div>
            {errors.rating ? (
              <p role="alert" className="text-xs text-rose-400">
                {errors.rating}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="review-author" className="block text-xs font-medium text-slate-300">
              Full Name
            </label>
            <input
              id="review-author"
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g. Dr. Tariq Mahmood"
              className="w-full rounded-xl bg-obsidian-950 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-champagne-400"
            />
            {errors.authorName ? (
              <p role="alert" className="text-xs text-rose-400">
                {errors.authorName}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="review-role" className="block text-xs font-medium text-slate-300">
              Role &amp; Organization
            </label>
            <input
              id="review-role"
              type="text"
              value={roleOrg}
              onChange={(e) => setRoleOrg(e.target.value)}
              placeholder="e.g. Energy Systems Lead, Nordic Grid Lab"
              className="w-full rounded-xl bg-obsidian-950 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-champagne-400"
            />
            {errors.roleOrg ? (
              <p role="alert" className="text-xs text-rose-400">
                {errors.roleOrg}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="review-comment" className="block text-xs font-medium text-slate-300">
              Field Outcome &amp; Review
            </label>
            <textarea
              id="review-comment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share what blindspot, blueprint, or registry seal helped your team..."
              className="w-full rounded-xl bg-obsidian-950 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-champagne-400 resize-y"
            />
            {errors.comment ? (
              <p role="alert" className="text-xs text-rose-400">
                {errors.comment}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
          >
            Publish Review
          </button>
        </form>

        {/* Right: Reviews Ledger */}
        <div className="lg:col-span-7 space-y-4" data-testid="reviews-list">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="rounded-2xl bg-obsidian-900/70 border border-white/[0.07] p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= rev.rating ? 'text-champagne-400 fill-current' : 'text-slate-700'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 font-mono tabular-nums text-xs text-champagne-300">
                    {rev.rating}.0
                  </span>
                </div>
                <time
                  dateTime={rev.createdAtIso}
                  className="font-mono tabular-nums text-xs text-slate-500"
                >
                  {formatUtcTimestamp(rev.createdAtIso)}
                </time>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{rev.comment}</p>

              <div className="pt-2 border-t border-white/[0.05] text-xs text-slate-400">
                <span className="font-semibold text-white">{rev.authorName}</span>{' '}
                <span aria-hidden="true">·</span> <span>{rev.roleOrg}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
