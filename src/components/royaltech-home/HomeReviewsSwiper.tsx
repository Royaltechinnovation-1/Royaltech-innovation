"use client";

import { useEffect, useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";

type ReviewItem = {
  name: string;
  position?: string;
  details: string;
  rating: number;
  reviewText: string;
};

const clientReviews: ReviewItem[] = [
  {
    name: "Abhi",
    position: "Founder, Digital Ventures",
    details: "2 hours ago · New",
    rating: 5,
    reviewText:
      "I had a great experience with Royal Tech Innovation for IT consultancy services. Their team demonstrated strong technical knowledge, professionalism, and a clear understanding of business requirements. They provided valuable guidance, practical recommendations, and effective technology solutions. Communication was smooth, and the overall experience was excellent.",
  },
  {
    name: "Michael Thompson",
    position: "Founder, NextGen Enterprises · Australia",
    details: "1 review · a week ago",
    rating: 5,
    reviewText:
      "RoyalTech Innovation demonstrated outstanding technical expertise from planning to implementation. They understood our business vision and delivered a reliable digital solution. Their professionalism, attention to detail, and timely delivery exceeded our expectations.",
  },
  {
    name: "Sophia Williams",
    position: "Operations Head, Global Business Group · UAE",
    details: "1 review · new",
    rating: 5,
    reviewText:
      "RoyalTech Innovation transformed the way we manage our business operations. Their team delivered excellent technical solutions with great communication and professionalism. We truly appreciate their dedication, quality of work, and commitment to delivering results.",
  },
  {
    name: "Sarah Mitchell",
    position: "Managing Director, TechVision Inc. · USA",
    details: "2 reviews · a week ago",
    rating: 5,
    reviewText:
      "Working with RoyalTech Innovation was a wonderful experience. Their software solution streamlined our workflow and significantly improved productivity. The team understood our requirements perfectly and provided outstanding support throughout the project.",
  },
  {
    name: "James Anderson",
    position: "CEO, Anderson Digital Solutions · UK",
    details: "1 review · a week ago",
    rating: 5,
    reviewText:
      "Their CRM and ERP solutions helped us simplify complex business operations and improve efficiency. The team was highly professional, responsive, and supportive throughout the process. RoyalTech Innovation has become a trusted technology partner.",
  },
  {
    name: "Mohit Sankhyan",
    position: "Founder, Healthcare Solutions",
    details: "1 review · a week ago",
    rating: 5,
    reviewText:
      "I had Royal Tech Innovation develop an ERP for my healthcare business, and honestly, they did a great job. They understood my business requirements very well and developed an excellent ERP accordingly. Highly recommended!",
  },
  {
    name: "Rohit Verma",
    position: "Business Development Professional",
    details: "3 reviews · 2 hours ago",
    rating: 5,
    reviewText:
      "Excellent experience with Royal Tech Innovation! The team is highly professional, supportive, and dedicated. They provide quality services with great attention to detail. Highly recommended for anyone looking for reliable and innovative solutions.",
  },
  {
    name: "Vk",
    position: "Marketing Consultant",
    details: "1 review · 2 hours ago",
    rating: 5,
    reviewText:
      "I had a great experience with Royaltech Innovation. Their team was professional, supportive, and helpful throughout the website development process. They understood my requirements and delivered a website that exceeded my expectations.",
  },
  {
    name: "Ashman Momi",
    position: "Business Consultant",
    details: "2 hours ago · New",
    rating: 5,
    reviewText:
      "Really happy with my experience at Royal Tech Innovation. The staff is friendly, knowledgeable, and always ready to help. Their dedication and professionalism make them stand out.",
  },
  {
    name: "Vikram Singh",
    position: "Business Professional",
    details: "2 hours ago · New",
    rating: 5,
    reviewText:
      "I had a wonderful experience with Royal Tech Innovation for their digital marketing services. Their team is highly professional, creative, and knowledgeable about the latest trends. They took the time to understand my business goals and delivered amazing results.",
  },
  {
    name: "Diya",
    position: "Founder, Growth Marketing",
    details: "2 hours ago · New",
    rating: 5,
    reviewText:
      "I had a great experience with Royaltech Innovation. Their IT consulting services were really helpful and professional. The team understood my requirements, provided useful guidance, and helped me with the right solutions. Highly recommended!",
  },
  {
    name: "Adab Bawa",
    position: "Operations Manager",
    details: "1 review · 2 hours ago · New",
    rating: 5,
    reviewText:
      "I had a great experience with Royal Tech Innovation for their web development services. The management is highly professional, supportive, and understanding. They have a clear vision, excellent coordination, and a very positive approach towards client requirements.",
  },
  {
    name: "Dhamu",
    position: "Technology Consultant",
    details: "2 hours ago · New",
    rating: 5,
    reviewText:
      "I had an excellent experience with Royal Tech Innovation for their web development services. Their team is highly skilled, professional, and dedicated to delivering quality solutions. They transformed ideas into a modern, user-friendly website.",
  },
];

export default function HomeReviewsSwiper() {
  const swiperRef = useRef<SwiperType | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] =
    useState<SwiperType | null>(null);

  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!swiperInstance || isPaused || swiperInstance.destroyed) {
      return;
    }

    const interval = window.setInterval(() => {
      if (!swiperInstance.destroyed) {
        swiperInstance.slideNext();
      }
    }, 4000);

    return () => window.clearInterval(interval);
  }, [swiperInstance, isPaused]);

  return (
    <section id="reviews" className="section-y overflow-hidden">
      <div className="page-wrap">
        <div className="home-reviews-layout">
          {/* Left Column: Heading, Badge, Description & Navigation */}
          <div className="home-reviews-info">
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.22em] text-accent uppercase pb-1.5 border-b-2 border-accent/70 sm:text-sm">
                TESTIMONIALS
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[2.85rem] lg:leading-[1.18]">
              What Our Clients Say About{" "}
              <span className="text-accent">RoyalTech Innovation</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg sm:leading-relaxed">
              Explore genuine client reviews and experiences with RoyalTech Innovation. Discover how our website development, custom software development, mobile app development, and digital solutions help businesses build a stronger digital presence and achieve their goals.
            </p>

            {/* Navigation buttons */}
            {/* <div className="mt-8 flex items-center gap-4 sm:mt-10">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur transition hover:border-accent hover:bg-accent/15 hover:text-accent active:scale-95 cursor-pointer"
                aria-label="Previous review"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur transition hover:border-accent hover:bg-accent/15 hover:text-accent active:scale-95 cursor-pointer"
                aria-label="Next review"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>

              <span className="text-xs tracking-wider text-white/50 uppercase font-medium">
                Review {activeIndex + 1} of {clientReviews.length} · Swipe to explore
              </span>
            </div> */}
          </div>

          {/* Right Column: Swiper Cards Effect with Dark Glass Cards */}
          <div className="home-reviews-deck"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}>
            <Swiper
              effect="cards"
              grabCursor={true}
              modules={[EffectCards]}
              cardsEffect={{
                perSlideOffset: 12,
                perSlideRotate: 2.8,
                rotate: true,
                slideShadows: false,
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                setSwiperInstance(swiper);
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
              }}
              className="home-reviews-swiper"
            >
              {clientReviews.map((review, idx) => (
                <SwiperSlide key={idx} className="!bg-transparent !border-0 !overflow-visible">
                  <div className="review-glass-card">
                    <div>
                      {/* 5 Stars Rating */}
                      <div
                        className="flex items-center gap-1.5 text-amber-300 text-lg sm:text-xl"
                        role="img"
                        aria-label={`${review.rating || 5} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }, (_, i) => (
                          <span
                            key={i}
                            aria-hidden="true"
                            className={i < (review.rating || 5) ? "text-amber-300" : "text-white/25"}
                          >
                            ★
                          </span>
                        ))}
                      </div>

                      {/* Review text */}
                      <p className="mt-5 text-[0.95rem] leading-[1.75] text-white/85 sm:text-[1rem]">
                        “{review.reviewText}”
                      </p>
                    </div>

                    {/* Author Info */}
                    <div className="mt-6 pt-5 border-t border-white/10">
                      <p className="font-semibold text-white text-base sm:text-lg">{review.name}</p>
                      {review.position && (
                        <p className="text-xs sm:text-sm text-accent font-medium mt-0.5">
                          {review.position}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-white/50">{review.details}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .home-reviews-layout {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          width: 100%;
        }
        @media (min-width: 1024px) {
          .home-reviews-layout {
            flex-direction: row;
            align-items: center;
            // justify-content: space-between;
            gap: 10rem;
          }
          .home-reviews-info {
            flex: 1 1 54%;
            max-width: 640px;
          }
          .home-reviews-deck {
            flex: 0 0 410px;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        }

        .home-reviews-swiper {
          width: 100%;
          max-width: 330px;
          height: 500px;
          padding: 20px 0;
          overflow: visible !important;
        }
        @media (min-width: 640px) {
          .home-reviews-swiper {
            max-width: 360px;
            height: 520px;
          }
        }
        @media (min-width: 1024px) {
          .home-reviews-swiper {
            max-width: 380px;
            height: 530px;
          }
        }
        .home-reviews-swiper .swiper-slide {
          border-radius: 1.75rem !important;
          background: transparent !important;
          overflow: visible !important;
        }
        .home-reviews-swiper .swiper-slide-shadow {
          border-radius: 1.75rem !important;
          background: rgba(0, 0, 0, 0.45) !important;
        }
        .review-glass-card {
          position: relative;
          width: 100%;
          height: 100%;
          padding: 2.2rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-radius: 1.75rem;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.03)),
            rgba(10, 18, 32, 0.94);
          border: 1px solid rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(24px) saturate(140%);
          -webkit-backdrop-filter: blur(24px) saturate(140%);
          box-shadow: 0 35px 85px -25px rgba(0, 0, 0, 0.85),
            inset 0 1px 0 rgba(255, 255, 255, 0.15);
          overflow: hidden;
          box-sizing: border-box;
          transition: border-color 0.4s ease;
        }
        .review-glass-card:hover {
          border-color: rgba(103, 232, 249, 0.45);
        }
      `}</style>
    </section>
  );
}
