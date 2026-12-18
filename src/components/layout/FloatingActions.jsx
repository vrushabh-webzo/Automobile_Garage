// src/components/layout/FloatingActions.jsx
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ArrowUp, MessageCircle, PhoneCall, MapPin, ShieldAlert } from 'lucide-react';
import { GARAGE_CONFIG } from '@/utils/constants';
import { rsaFormSchema } from '@/utils/validators';
import { setRsaModalOpen } from '@/features/ui/uiSlice';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/FormFields';
import { Button } from '@/components/ui/Button';

export function FloatingActions() {
  const dispatch = useDispatch();
  const rsaOpen = useSelector((s) => s.ui.rsaModalOpen);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(rsaFormSchema),
  });

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
      setScrollPct(pct);
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setValue(
          'location',
          `GPS: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`
        );
        toast.success('GPS coordinates captured!');
      },
      () => toast.error('Unable to fetch GPS. Please type your nearest landmark.')
    );
  };

  const onSubmitRsa = (data) => {
    toast.success(`SOS Dispatch confirmed for ${data.name}. Recovery van will call in 3 mins!`);
    reset();
    dispatch(setRsaModalOpen(false));
  };

  const circumference = 2 * Math.PI * 18;
  const dashOffset = circumference - (scrollPct / 100) * circumference;

  return (
    <>
      {/* Floating WhatsApp & SOS */}
      <div className="fixed right-4 bottom-5 z-30 flex flex-col items-end gap-3 no-print">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-card)] text-[var(--text-primary)] shadow-lg border border-[var(--border-line)]"
          >
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44">
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="#FFB21A"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => dispatch(setRsaModalOpen(true))}
          aria-label="Emergency Roadside Assistance"
          className="flex h-12 items-center gap-2 rounded-full bg-danger px-4 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
        >
          <ShieldAlert className="h-4 w-4" />
          <span className="hidden sm:inline">Emergency SOS</span>
        </button>

        <a
          href={`https://wa.me/${GARAGE_CONFIG.whatsappNumber}?text=Hi%20Samarth%20Autocare%2C%20I%20need%20help%20with%20car%20service.`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex h-13 w-13 items-center justify-center rounded-full bg-success text-white shadow-xl transition-transform hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-success/40" />
          <MessageCircle className="relative h-6 w-6" />
        </a>
      </div>

      {/* Emergency RSA Modal */}
      <Modal
        open={rsaOpen}
        onClose={() => dispatch(setRsaModalOpen(false))}
        title="24x7 Roadside Assistance (Ahmedabad)"
      >
        <div className="mb-4 flex items-center justify-between rounded-xl bg-danger/10 p-3 text-xs text-danger">
          <span className="font-semibold">Immediate Breakdown? Call Dispatch:</span>
          <a href={GARAGE_CONFIG.phoneHref} className="inline-flex items-center gap-1 font-mono font-bold underline">
            <PhoneCall className="h-3.5 w-3.5" /> {GARAGE_CONFIG.phone}
          </a>
        </div>
        <form onSubmit={handleSubmit(onSubmitRsa)} className="space-y-4">
          <Input label="Your Name" placeholder="Rohan Patel" error={errors.name?.message} {...register('name')} />
          <Input
            label="Mobile Number"
            placeholder="9825011223"
            error={errors.phone?.message}
            {...register('phone')}
          />
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase">Location / Landmark</span>
              <button
                type="button"
                onClick={detectLocation}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-amber-dark dark:text-amber hover:underline"
              >
                <MapPin className="h-3.5 w-3.5" /> Use GPS
              </button>
            </div>
            <Input
              placeholder="Near Iskcon Cross Road, SG Highway"
              error={errors.location?.message}
              {...register('location')}
            />
          </div>
          <Textarea
            label="Breakdown Issue"
            placeholder="Dead battery, flat tyre, overheating, or towing needed..."
            error={errors.issue?.message}
            {...register('issue')}
          />
          <Button type="submit" className="w-full" size="lg">
            Dispatch Recovery Van
          </Button>
        </form>
      </Modal>
    </>
  );
}
