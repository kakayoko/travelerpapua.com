import React, { useState, useEffect } from 'react';
import { ReviewItem, Language } from '../types';
import { initialReviews } from '../data/reviews';
import { translations } from '../data/translations';
import {
  Star,
  MessageSquarePlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Send,
  X,
} from 'lucide-react';

interface ReviewsSectionProps {
  lang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang }) => {
  const t = translations[lang];

  // Load reviews from localStorage or fallback to initialReviews
  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem('travelerspapua_reviews');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return initialReviews;
  });

  const [formOpen, setFormOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    origin: '',
    packageTaken: 'City Tour Sorong + Dokumentasi',
    rating: 5,
    comment: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/reviews')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Keep local fallback when API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('travelerspapua_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  // Determine items per page based on responsive screen width
  // In pure React state, we slide 1 by 1 or calculate indices
  const maxIndex = Math.max(0, reviews.length - 1);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim()) return;

    const fallbackRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      name: formData.name.trim(),
      origin: formData.origin.trim() || (lang === 'id' ? 'Wisatawan' : 'Traveler'),
      packageTaken: formData.packageTaken,
      rating: formData.rating,
      date: new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      comment: formData.comment.trim(),
      avatarSeed: formData.name.trim(),
    };

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          origin: formData.origin.trim(),
          packageTaken: formData.packageTaken,
          rating: formData.rating,
          comment: formData.comment.trim(),
          lang,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        } else {
          setReviews([data.review || fallbackRev, ...reviews]);
        }
      } else {
        setReviews([fallbackRev, ...reviews]);
      }
    } catch {
      setReviews([fallbackRev, ...reviews]);
    }

    setCurrentIndex(0);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormOpen(false);
      setFormData({
        name: '',
        origin: '',
        packageTaken: 'City Tour Sorong + Dokumentasi',
        rating: 5,
        comment: '',
      });
    }, 1800);
  };

  const avgRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <section id="ulasan" className="py-16 sm:py-20 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Score Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">
              Verified Guest Testimonials · Slide System
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-['Outfit']">
              {t.reviews.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Score pill */}
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-lg">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-extrabold text-white tabular-nums">{avgRating}</span>
                <span className="text-[10px] text-slate-400">/ 5.0 ({reviews.length})</span>
              </div>
            </div>

            {/* Write Review CTA */}
            <button
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white transition-colors whitespace-nowrap shadow-sm"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>{t.reviews.writeReviewBtn}</span>
            </button>

            {/* Slider Navigation Arrows */}
            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={handlePrev}
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Ulasan Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Ulasan Selanjutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Compact Reviews Slide System (Kotak-Kotak Kecil & Slide) */}
        <div className="relative overflow-hidden">
          {/* Slider track showing compact cards */}
          <div
            className="flex gap-4 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / Math.min(reviews.length, 3))}%)`,
            }}
          >
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] shrink-0 bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-xl p-4 flex flex-col justify-between transition-all"
              >
                <div>
                  {/* Compact Header: Name, Origin, Rating */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-teal-950 border border-teal-700/60 flex items-center justify-center font-bold text-teal-300 text-[11px] shrink-0">
                        {rev.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white truncate max-w-[130px]">
                          {rev.name}
                        </h4>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400">
                          <MapPin className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                          <span className="truncate">{rev.origin}</span>
                        </div>
                      </div>
                    </div>

                    {/* Compact Stars */}
                    <div className="flex items-center text-amber-400 shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < rev.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Service Package Tag */}
                  <div className="text-[11px] text-teal-400 font-medium truncate mb-2">
                    {rev.packageTaken}
                  </div>

                  {/* Compact Comment */}
                  <p className="text-xs text-slate-300 leading-relaxed italic line-clamp-3">
                    “{rev.comment}”
                  </p>
                </div>

                {/* Date & Verified Stamp */}
                <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
                  <span>{rev.date}</span>
                  <span className="flex items-center gap-1 text-teal-400 font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{lang === 'id' ? 'Terverifikasi' : 'Verified'}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-6">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                currentIndex === idx ? 'w-6 bg-teal-400' : 'w-1.5 bg-slate-700 hover:bg-slate-500'
              }`}
              aria-label={`Slide ke-${idx + 1}`}
            />
          ))}
        </div>

        {/* Write Review Modal */}
        {formOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100">
              <button
                onClick={() => setFormOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-bold text-white mb-1 font-['Outfit']">
                {t.reviews.formTitle}
              </h3>
              <p className="text-xs text-slate-400 mb-5">
                {lang === 'id'
                  ? 'Masukan Anda sangat berharga untuk peningkatan mutu layanan wisata Kota Sorong.'
                  : 'Your feedback helps improve tour guides and guest satisfaction in Sorong.'}
              </p>

              {submitted ? (
                <div className="p-4 rounded-xl bg-teal-950/80 border border-teal-600 text-teal-200 flex items-center gap-3 text-xs">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
                  <span>{t.reviews.successMsg}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      {t.reviews.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.reviews.namePlaceholder}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      {t.reviews.originLabel}
                    </label>
                    <input
                      type="text"
                      value={formData.origin}
                      onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                      placeholder={t.reviews.originPlaceholder}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      {t.reviews.packageLabel}
                    </label>
                    <select
                      value={formData.packageTaken}
                      onChange={(e) => setFormData({ ...formData, packageTaken: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                    >
                      <option value="Open Trip Raja Ampat">
                        {lang === 'id' ? '1. Open Trip Raja Ampat' : '1. Raja Ampat Open Trip'}
                      </option>
                      <option value="Sorong Kepulauan / Hopping Island">
                        {lang === 'id' ? '2. Sorong Kepulauan / Hopping Island' : '2. Sorong Island Hopping'}
                      </option>
                      <option value="City Tour Sorong + Dokumentasi">
                        {lang === 'id' ? '3. City Tour Sorong + Dokumentasi' : '3. Sorong City Tour + Documentation'}
                      </option>
                      <option value="Fun Fishing / Mancing">
                        {lang === 'id' ? '4. Fun Fishing / Mancing' : '4. Fun Fishing / Sea Angling'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      {t.reviews.ratingLabel}
                    </label>
                    <div className="flex items-center gap-1.5 py-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              formData.rating >= star
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-700'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs text-amber-400 font-semibold ml-2">
                        {formData.rating} / 5
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      {t.reviews.commentLabel} *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                      placeholder={t.reviews.commentPlaceholder}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white focus:border-teal-500 focus:outline-none text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                    >
                      {lang === 'id' ? 'Batal' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{t.reviews.submitBtn}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
