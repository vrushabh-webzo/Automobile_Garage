// src/components/home/ReviewsSlider.jsx
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useEmblaCarousel from 'embla-carousel-react';
import { toast } from 'sonner';
import { ChevronLeft, ChevronRight, MessageSquarePlus } from 'lucide-react';
import { addReview } from '@/features/reviews/reviewsSlice';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Rating } from '@/components/ui/Rating';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/FormFields';

export function ReviewsSlider() {
  const dispatch = useDispatch();
  const reviews = useSelector((s) => s.reviews.items);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: true });
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [car, setCar] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !car.trim() || comment.trim().length < 10) {
      toast.error('Please fill in your name, car model, and review.');
      return;
    }
    dispatch(
      addReview({
        name,
        city: 'Ahmedabad',
        car,
        service: 'Periodic Maintenance Service',
        rating,
        comment,
      })
    );
    toast.success('Thank you! Your review is now live.');
    setName('');
    setCar('');
    setComment('');
    setModalOpen(false);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="VERIFIED OWNERS"
          title="Trusted Across Ahmedabad"
          description="4.9★ average rating across 1,400+ Google & workshop reviews."
          action={
            <div className="flex items-center gap-2">
              <Button variant="line" size="sm" onClick={() => setModalOpen(true)}>
                <MessageSquarePlus className="h-4 w-4" /> Write Review
              </Button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous review"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] hover:border-amber"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next review"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] hover:border-amber"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          }
        />

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {reviews.map((rev) => (
              <div key={rev.id} className="min-w-0 flex-[0_0_100%] pl-4 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                <Card className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <Rating value={rev.rating} />
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {rev.date}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-primary)]">
                      “{rev.comment}”
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-[var(--border-line)] pt-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-steel-900 font-mono text-xs font-bold text-amber">
                      {rev.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{rev.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {rev.car} • {rev.city}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Share Your Workshop Experience">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase">Your Rating</span>
            <Rating value={rating} interactive onChange={setRating} />
          </div>
          <Input label="Your Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav Mehta" />
          <Input label="Car Model" value={car} onChange={(e) => setCar(e.target.value)} placeholder="Tata Nexon XZ+ (2023)" />
          <Textarea label="Review" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Tell other car owners about our service..." />
          <Button type="submit" className="w-full" size="lg">
            Submit Review
          </Button>
        </form>
      </Modal>
    </section>
  );
}
