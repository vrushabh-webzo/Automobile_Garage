// src/pages/BookPage.jsx
import { useState } from 'react';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { Check, CalendarPlus, Printer, ArrowLeft, ArrowRight, Tag } from 'lucide-react';
import {
  setBookingStep,
  updateVehicleDraft,
  toggleServiceInDraft,
  setPackageInDraft,
  updateScheduleDraft,
  updateContactDraft,
  submitBooking,
  selectDraftSubtotal,
  resetBookingDraft,
} from '@/features/booking/bookingSlice';
import { applyCoupon, removeCoupon } from '@/features/offers/offersSlice';
import {
  vehicleStepSchema,
  scheduleStepSchema,
  contactStepSchema,
} from '@/utils/validators';
import { FUEL_TYPES, TIME_SLOTS, GARAGE_CONFIG } from '@/utils/constants';
import { formatINR } from '@/utils/formatCurrency';
import brandsData from '@/data/brands.json';
import { Stepper } from '@/components/ui/Stepper';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/FormFields';
import { Badge } from '@/components/ui/Badge';

const STEPS = ['Vehicle', 'Services', 'Slot & Pickup', 'Contact & Coupon', 'Confirm'];

export default function BookPage() {
  const dispatch = useDispatch();
  const { step, draft, latestConfirmation, status } = useSelector((s) => s.booking);
  const services = useSelector((s) => s.services.items);
  const packages = useSelector((s) => s.packages.items);
  const subtotal = useSelector(selectDraftSubtotal);
  const { appliedCoupon, couponError } = useSelector((s) => s.offers);

  const [couponInput, setCouponInput] = useState('');

  // Step 1 form
  const vehicleForm = useForm({
    resolver: zodResolver(vehicleStepSchema),
    defaultValues: draft.vehicle,
  });

  // Step 3 form
  const scheduleForm = useForm({
    resolver: zodResolver(scheduleStepSchema),
    defaultValues: {
      date: draft.schedule.date || new Date().toISOString().slice(0, 10),
      timeSlot: draft.schedule.timeSlot || '09:00',
      pickupDrop: draft.schedule.pickupDrop,
      address: draft.schedule.address,
    },
  });

  // Step 4 form
  const contactForm = useForm({
    resolver: zodResolver(contactStepSchema),
    defaultValues: draft.contact,
  });

  const selectedBrand = brandsData.find((b) => b.name === vehicleForm.watch('brand')) || brandsData[0];

  const discountAmount = appliedCoupon
    ? appliedCoupon.discountType === 'percent'
      ? Math.min(appliedCoupon.maxDiscount, Math.round((subtotal * appliedCoupon.value) / 100))
      : appliedCoupon.value
    : 0;

  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleStep1 = (data) => {
    dispatch(updateVehicleDraft(data));
    dispatch(setBookingStep(2));
  };

  const handleStep2 = () => {
    if (draft.selectedServiceIds.length === 0 && !draft.selectedPackageId) {
      toast.error('Please choose at least one service or package.');
      return;
    }
    dispatch(setBookingStep(3));
  };

  const handleStep3 = (data) => {
    dispatch(updateScheduleDraft(data));
    dispatch(setBookingStep(4));
  };

  const handleStep4 = (data) => {
    dispatch(updateContactDraft(data));
    dispatch(setBookingStep(5));
  };

  const handleConfirmBooking = async () => {
    const pkg = packages.find((p) => p.id === draft.selectedPackageId);
    const chosenServices = services
      .filter((s) => draft.selectedServiceIds.includes(s.id))
      .map((s) => s.name);

    const res = await dispatch(
      submitBooking({
        vehicle: draft.vehicle,
        packageName: pkg?.name || chosenServices[0] || 'Custom Service',
        services: chosenServices,
        schedule: draft.schedule,
        contact: draft.contact,
        couponCode: appliedCoupon?.code || null,
        totalAmount: finalTotal,
      })
    );

    if (submitBooking.fulfilled.match(res)) {
      toast.success(`Booking ${res.payload.bookingId} confirmed!`);
      dispatch(removeCoupon());
    }
  };

  const downloadCalendarInvite = () => {
    if (!latestConfirmation) return;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:Car Service at ${GARAGE_CONFIG.name} (${latestConfirmation.bookingId})`,
      `LOCATION:${GARAGE_CONFIG.address}`,
      `DESCRIPTION:Vehicle: ${latestConfirmation.vehicle.brand} ${latestConfirmation.vehicle.model}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\n');
    const blob = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${latestConfirmation.bookingId}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (latestConfirmation) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <title>{`Booking Confirmed | ${GARAGE_CONFIG.name}`}</title>
        <Card className="p-8 space-y-6">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success text-white"
          >
            <Check className="h-8 w-8" />
          </motion.div>
          <div>
            <Badge tone="success">SLOT CONFIRMED</Badge>
            <h1 className="mt-3 font-display text-3xl font-extrabold">
              Booking {latestConfirmation.bookingId}
            </h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {latestConfirmation.vehicle.brand} {latestConfirmation.vehicle.model} (
              {latestConfirmation.vehicle.regNumber}) • Total {formatINR(latestConfirmation.totalAmount)}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={downloadCalendarInvite} variant="line">
              <CalendarPlus className="h-4 w-4" /> Add to Calendar
            </Button>
            <Button onClick={() => window.print()} variant="line">
              <Printer className="h-4 w-4" /> Print Estimate
            </Button>
            <Link to="/track">
              <Button>Track Live Status</Button>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => dispatch(resetBookingDraft())}
            className="cursor-pointer text-xs font-semibold text-[var(--text-muted)] underline"
          >
            Book Another Vehicle
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-16">
      <title>{`Book Car Service | ${GARAGE_CONFIG.name}`}</title>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="mb-8">
          <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-amber-dark dark:text-amber">
            60-SECOND BOOKING WIZARD
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">Schedule Your Service</h1>
        </div>

        <Stepper steps={STEPS} currentStep={step} />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Card className="p-6 md:p-8">
              {step === 1 && (
                <form onSubmit={vehicleForm.handleSubmit(handleStep1)} className="space-y-4">
                  <h2 className="font-display text-2xl font-bold">1. Vehicle Details</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Select
                      label="Car Brand"
                      error={vehicleForm.formState.errors.brand?.message}
                      {...vehicleForm.register('brand')}
                    >
                      <option value="">Select Brand</option>
                      {brandsData.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </Select>
                    <Select
                      label="Model"
                      error={vehicleForm.formState.errors.model?.message}
                      {...vehicleForm.register('model')}
                    >
                      <option value="">Select Model</option>
                      {selectedBrand.models.map((m) => (
                        <option key={m.name} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                    </Select>
                    <Input
                      label="Manufacturing Year"
                      placeholder="2022"
                      error={vehicleForm.formState.errors.year?.message}
                      {...vehicleForm.register('year')}
                    />
                    <Input
                      label="Registration Number"
                      placeholder="GJ-01-KR-4812"
                      error={vehicleForm.formState.errors.regNumber?.message}
                      {...vehicleForm.register('regNumber')}
                    />
                    <Select
                      label="Fuel Type"
                      error={vehicleForm.formState.errors.fuel?.message}
                      {...vehicleForm.register('fuel')}
                    >
                      {FUEL_TYPES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="flex justify-end pt-4">
                    <Button type="submit">
                      Next: Services <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="font-display text-2xl font-bold">2. Select Package or Services</h2>
                  <div>
                    <p className="mb-2 font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                      Periodic Packages (Optional)
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {packages.map((pkg) => {
                        const active = draft.selectedPackageId === pkg.id;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => dispatch(setPackageInDraft(active ? '' : pkg.id))}
                            className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                              active
                                ? 'border-amber bg-amber-tint/50 dark:bg-amber/15'
                                : 'border-[var(--border-line)]'
                            }`}
                          >
                            <div className="flex items-center justify-between font-bold">
                              <span>{pkg.name}</span>
                              <span className="font-mono">{formatINR(pkg.prices.Sedan)}</span>
                            </div>
                            <p className="mt-1 text-xs text-[var(--text-muted)]">{pkg.interval}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                      Individual Services
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {services.map((srv) => {
                        const active = draft.selectedServiceIds.includes(srv.id);
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => dispatch(toggleServiceInDraft(srv.id))}
                            className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 text-left ${
                              active
                                ? 'border-amber bg-amber-tint/50 dark:bg-amber/15'
                                : 'border-[var(--border-line)]'
                            }`}
                          >
                            <div>
                              <p className="text-sm font-semibold">{srv.name}</p>
                              <p className="font-mono text-xs text-[var(--text-muted)]">
                                From {formatINR(srv.priceMin)}
                              </p>
                            </div>
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                                active ? 'bg-amber text-amber-ink' : 'border border-[var(--border-line)]'
                              }`}
                            >
                              {active && <Check className="h-3.5 w-3.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button variant="line" onClick={() => dispatch(setBookingStep(1))}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button onClick={handleStep2}>
                      Next: Date & Pickup <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={scheduleForm.handleSubmit(handleStep3)} className="space-y-5">
                  <h2 className="font-display text-2xl font-bold">3. Date, Slot & Pickup</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      type="date"
                      label="Preferred Date"
                      min={new Date().toISOString().slice(0, 10)}
                      error={scheduleForm.formState.errors.date?.message}
                      {...scheduleForm.register('date')}
                    />
                    <Select
                      label="Time Slot"
                      error={scheduleForm.formState.errors.timeSlot?.message}
                      {...scheduleForm.register('timeSlot')}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot.id} value={slot.id} disabled={!slot.available}>
                          {slot.label} {!slot.available ? '(Booked)' : ''}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-line)] p-4">
                    <input
                      type="checkbox"
                      className="h-5 w-5 accent-amber"
                      {...scheduleForm.register('pickupDrop')}
                    />
                    <div>
                      <p className="text-sm font-bold">Free Doorstep Pickup & Drop (Ahmedabad)</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        Insured driver arrives with digital handover log
                      </p>
                    </div>
                  </label>

                  {scheduleForm.watch('pickupDrop') && (
                    <Textarea
                      label="Pickup Address"
                      placeholder="Flat / Bungalow No, Society, Landmark, Area (e.g. Bodakdev)"
                      error={scheduleForm.formState.errors.address?.message}
                      {...scheduleForm.register('address')}
                    />
                  )}

                  <div className="flex justify-between pt-4">
                    <Button variant="line" onClick={() => dispatch(setBookingStep(2))}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button type="submit">
                      Next: Contact <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}

              {step === 4 && (
                <form onSubmit={contactForm.handleSubmit(handleStep4)} className="space-y-4">
                  <h2 className="font-display text-2xl font-bold">4. Contact & Coupon</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Full Name"
                      placeholder="Aarav Mehta"
                      error={contactForm.formState.errors.name?.message}
                      {...contactForm.register('name')}
                    />
                    <Input
                      label="Mobile Number"
                      placeholder="9825011223"
                      error={contactForm.formState.errors.phone?.message}
                      {...contactForm.register('phone')}
                    />
                  </div>
                  <Input
                    label="Email Address"
                    placeholder="aarav@example.in"
                    error={contactForm.formState.errors.email?.message}
                    {...contactForm.register('email')}
                  />
                  <Textarea
                    label="Special Notes (Optional)"
                    placeholder="Any rattling noise, warning light, or preferred call time..."
                    error={contactForm.formState.errors.notes?.message}
                    {...contactForm.register('notes')}
                  />

                  <div className="rounded-xl border border-[var(--border-line)] p-4">
                    <label className="mb-2 flex items-center gap-1.5 font-mono text-xs font-bold uppercase">
                      <Tag className="h-3.5 w-3.5 text-amber" /> Apply Coupon (Try FIRST10 or WINTER15)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="FIRST10"
                        className="h-11 flex-1 rounded-[12px] border border-[var(--border-line)] bg-[var(--surface-card)] px-4 font-mono text-sm uppercase"
                      />
                      <Button
                        type="button"
                        variant="ink"
                        onClick={() =>
                          dispatch(applyCoupon({ code: couponInput, orderTotal: subtotal }))
                        }
                      >
                        Apply
                      </Button>
                    </div>
                    {couponError && <p className="mt-1.5 text-xs text-danger">{couponError}</p>}
                    {appliedCoupon && (
                      <p className="mt-1.5 text-xs font-semibold text-success">
                        Applied {appliedCoupon.code}: saving {formatINR(discountAmount)}!
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button variant="line" onClick={() => dispatch(setBookingStep(3))}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button type="submit">
                      Review Booking <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="font-display text-2xl font-bold">5. Review & Confirm</h2>
                  <div className="grid gap-4 sm:grid-cols-2 text-sm">
                    <div className="rounded-xl border border-[var(--border-line)] p-4">
                      <p className="font-mono text-xs uppercase text-[var(--text-muted)]">Vehicle</p>
                      <p className="mt-1 font-bold">
                        {draft.vehicle.brand} {draft.vehicle.model} ({draft.vehicle.year})
                      </p>
                      <p className="font-mono text-xs">
                        {draft.vehicle.regNumber} • {draft.vehicle.fuel}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-line)] p-4">
                      <p className="font-mono text-xs uppercase text-[var(--text-muted)]">Schedule</p>
                      <p className="mt-1 font-bold">
                        {draft.schedule.date} • {draft.schedule.timeSlot}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {draft.schedule.pickupDrop ? `Pickup: ${draft.schedule.address}` : 'Self Drop-off'}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between pt-4">
                    <Button variant="line" onClick={() => dispatch(setBookingStep(4))}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button
                      onClick={handleConfirmBooking}
                      disabled={status === 'loading'}
                      size="lg"
                    >
                      {status === 'loading' ? 'Confirming...' : `Confirm Booking (${formatINR(finalTotal)})`}
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Live Summary */}
          <div className="lg:col-span-4">
            <Card dark className="sticky top-28 p-6 space-y-4 bg-workshop-grid">
              <span className="font-mono text-xs font-bold uppercase text-amber">
                LIVE BOOKING SUMMARY
              </span>
              <div className="space-y-2 border-b border-white/10 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-dark">Estimated Subtotal</span>
                  <span className="font-mono font-bold">{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span className="font-mono font-bold">-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-dark">Pickup & Drop</span>
                  <span className="font-mono font-bold text-success">FREE</span>
                </div>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">Estimated Payable</span>
                <span className="font-mono text-2xl font-bold text-amber">
                  {formatINR(finalTotal)}
                </span>
              </div>
              <p className="text-xs text-muted-dark">
                Pay after service completion via UPI, Card, or Cash. No advance required.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
