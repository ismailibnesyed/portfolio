import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { reviews as sampleReviews } from "../data/data";
import Container from "./Container";
import ReviewCard from "./ReviewCard";
import Title from "./Title";

export default function Reviews() {
  const reviews = sampleReviews;
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (reviews.length < 2) return;
    timerRef.current = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % reviews.length);
    }, 5000);
  }, [reviews.length]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const showReview = (index) => {
    setActiveIndex((index + reviews.length) % reviews.length);
    startTimer(); // reset the auto-advance timer on manual selection
  };
  const visibleReviews = [-1, 0, 1].map((offset) => ({
    review: reviews[(activeIndex + offset + reviews.length) % reviews.length],
    offset,
  }));

  return (
    <section id="review" className="section">
      <Container>
        <Title title="Client Reviews" sub="Sample feedback · replace with verified testimonials" />
        {reviews.length ? (
          <div aria-label="Client review carousel">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {visibleReviews.map(({ review, offset }) => (
                <motion.div
                  key={review.id}
                  layout
                  className={`${offset !== 0 ? "hidden sm:block sm:opacity-70" : "opacity-100"} transition-opacity duration-500`}
                  transition={{ layout: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
                  aria-hidden={offset !== 0}
                >
                  <ReviewCard review={review} />
                </motion.div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2" aria-label={`Review ${activeIndex + 1} of ${reviews.length}`}>
              {reviews.map((item, index) => (
                <button
                  key={item.id || index}
                  type="button"
                  onClick={() => showReview(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-6 bg-ac" : "w-2.5 bg-line hover:bg-ac/60"}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-sm text-mu">No reviews to show yet.</p>
        )}
      </Container>
    </section>
  );
}
