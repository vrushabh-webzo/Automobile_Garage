// src/pages/TrackPage.jsx
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { Search, Check, Wrench, Clock, Camera, ShieldCheck } from 'lucide-react';
import { lookupJobByQuery, approveJobEstimate } from '@/features/jobs/jobsSlice';
import { JOB_STATUS_STEPS, GARAGE_CONFIG } from '@/utils/constants';
import { formatINR } from '@/utils/formatCurrency';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GaugeMeter } from '@/components/ui/GaugeMeter';

export default function TrackPage() {
  const dispatch = useDispatch();
  const { activeJob, lookupStatus, error } = useSelector((s) => s.jobs);
  const [query, setQuery] = useState('AT-2026-4812');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    dispatch(lookupJobByQuery(query));
  };

  const handleApprove = () => {
    if (!activeJob) return;
    dispatch(approveJobEstimate(activeJob.jobId));
    toast.success('Estimate approved! Technician has been notified.');
  };

  return (
    <div className="py-12 md:py-20">
      <title>{`Live Job Tracker | ${GARAGE_CONFIG.name}`}</title>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHeader
          eyebrow="LIVE WORKSHOP TELEMETRY"
          title="Track Your Vehicle"
          description="Enter your Job ID (try AT-2026-4812 or AT-2026-4799) or registered phone number."
        />

        <form onSubmit={handleSearch} className="mt-8 flex max-w-xl flex-wrap gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job ID or 10-digit Phone"
              className="h-12 w-full rounded-full border border-[var(--border-line)] bg-[var(--surface-card)] pr-4 pl-11 font-mono text-sm focus:border-amber focus:outline-none"
            />
          </div>
          <Button type="submit" size="lg" disabled={lookupStatus === 'loading'}>
            {lookupStatus === 'loading' ? 'Searching...' : 'Track Job'}
          </Button>
        </form>

        {error && (
          <p className="mt-3 text-sm font-semibold text-danger">{error}</p>
        )}

        {activeJob && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <Card dark className="p-6 md:p-8 bg-workshop-grid">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <Badge tone="amber">{activeJob.jobId}</Badge>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white">
                      {activeJob.vehicle}
                    </h2>
                    <p className="font-mono text-xs text-muted-dark">
                      {activeJob.regNumber} • {activeJob.packageOrService}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-muted-dark">Estimated Delivery</span>
                    <span className="font-mono text-base font-bold text-success">{activeJob.eta}</span>
                  </div>
                </div>

                {/* Progress steps */}
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
                  {JOB_STATUS_STEPS.map((label, idx) => {
                    const done = idx < activeJob.statusIndex;
                    const current = idx === activeJob.statusIndex;
                    return (
                      <div key={label} className="flex flex-col gap-2">
                        <span
                          className={`relative flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold ${
                            done
                              ? 'bg-success text-white'
                              : current
                                ? 'bg-amber text-amber-ink'
                                : 'border border-white/20 text-white/50'
                          }`}
                        >
                          {current && (
                            <span className="absolute inset-0 animate-ping rounded-full bg-amber/50" />
                          )}
                          {done ? <Check className="h-4 w-4" /> : idx + 1}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            current ? 'text-amber' : done ? 'text-white' : 'text-muted-dark'
                          }`}
                        >
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 grid gap-4 border-t border-white/10 pt-5 text-xs sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-amber" />
                    <span>Mechanic: {activeJob.mechanic}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber" />
                    <span>{activeJob.bay}</span>
                  </div>
                  <div className="font-mono font-bold text-amber sm:text-right">
                    Running Total: {formatINR(activeJob.estimatedTotal)}
                  </div>
                </div>
              </Card>

              {/* Cost Approval Card */}
              {activeJob.approvalPending && !activeJob.approvalPending.approved && (
                <Card className="border-amber bg-amber-tint/40 p-6 dark:bg-amber/10">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <Badge tone="warning">APPROVAL REQUESTED</Badge>
                      <h3 className="mt-2 font-display text-lg font-bold">
                        {activeJob.approvalPending.item} ({formatINR(activeJob.approvalPending.cost)})
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        {activeJob.approvalPending.reason}
                      </p>
                    </div>
                    <Button onClick={handleApprove} className="shrink-0">
                      <ShieldCheck className="h-4 w-4" /> Approve Part
                    </Button>
                  </div>
                </Card>
              )}

              {/* Activity Feed */}
              <Card className="p-6">
                <h3 className="font-display text-xl font-bold">Workshop Bay Log</h3>
                <div className="mt-4 space-y-4">
                  {activeJob.updates.map((u, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-4 border-b border-[var(--border-line)] pb-3 last:border-0"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-amber-dark dark:text-amber">
                          {u.time}
                        </span>
                        <p className="mt-0.5 text-sm">{u.text}</p>
                      </div>
                      {u.photo && (
                        <Badge tone="neutral">
                          <Camera className="h-3 w-3" /> Photo Logged
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="lg:col-span-4">
              <Card className="p-6 text-center">
                <span className="font-mono text-xs font-bold uppercase text-amber-dark dark:text-amber">
                  40-POINT HEALTH SCORE
                </span>
                <div className="mt-4">
                  <GaugeMeter score={activeJob.healthScore} label="Overall Score" />
                </div>
                <p className="mt-3 text-xs text-[var(--text-muted)]">
                  Calculated from engine telemetry, battery CCA, brake pad mm, tyres, and fluids.
                </p>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
