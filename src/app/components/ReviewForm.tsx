"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitReview, type ReviewState } from "../actions";

const initialState: ReviewState = { success: false, message: "" };

export default function ReviewForm() {
  const [state, formAction, pending] = useActionState(
    submitReview,
    initialState,
  );
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [showThanksModal, setShowThanksModal] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const [handledState, setHandledState] = useState(state);
  if (state !== handledState) {
    setHandledState(state);
    if (state.success) {
      setRating(0);
      setShowThanksModal(true);
    }
  }

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state]);

  useEffect(() => {
    const googleReviewUrl = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL;
    if (rating > 3 && googleReviewUrl) {
      window.location.href = googleReviewUrl;
    }
  }, [rating]);

  const handleStarClick = (star: number) => {
    setRating(star);
  };

  return (
    <>
      <form
        ref={formRef}
        action={formAction}
        className="w-full max-w-md space-y-6 rounded-2xl border border-brand-blue/15 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-brand-blue/20 dark:bg-black/20"
      >
        <div>
          <span className="mb-2 block text-sm font-medium">Your Rating</span>
          <input type="hidden" name="rating" value={rating} />
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                onClick={() => handleStarClick(star)}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
                className="text-3xl leading-none transition-transform hover:scale-110"
              >
                <span
                  className={
                    (hovered || rating) >= star
                      ? "text-brand-green"
                      : "text-gray-300 dark:text-gray-600"
                  }
                >
                  ★
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="review" className="mb-2 block text-sm font-medium">
            Your Review
          </label>
          <textarea
            id="review"
            name="review"
            rows={5}
            required
            placeholder="Tell us about your experience at Music Mania Music Academy..."
            className="w-full resize-none rounded-lg border border-brand-blue/20 bg-transparent p-3 text-sm outline-none focus:border-brand-blue dark:border-brand-blue/30"
          />
        </div>

        {state.message && !state.success && (
          <p role="status" className="text-sm text-red-500">
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Submitting..." : "Submit Review"}
        </button>
      </form>

      {showThanksModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={() => setShowThanksModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-lg dark:bg-neutral-900"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-3xl">🎵</p>
            <h2 className="mt-2 text-lg font-semibold text-brand-blue">
              Thank you for your review!
            </h2>
            <p className="mt-1 text-sm text-black/60 dark:text-white/60">
              We appreciate you taking the time to share your feedback with
              Music Mania Music Academy.
            </p>
            <button
              type="button"
              onClick={() => setShowThanksModal(false)}
              className="mt-4 w-full rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
