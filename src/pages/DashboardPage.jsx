// src/pages/DashboardPage.jsx
import { useState } from 'react';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { Car, Calendar, Printer, Plus, LogOut, Bell } from 'lucide-react';
import { addUserCar, removeUserCar } from '@/features/cars/carsSlice';
import { logout } from '@/features/auth/authSlice';
import { formatINR } from '@/utils/formatCurrency';
import { GARAGE_CONFIG } from '@/utils/constants';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/FormFields';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const cars = useSelector((s) => s.cars.garage);
  const bookings = useSelector((s) => s.booking.submittedBookings);

  const [addOpen, setAddOpen] = useState(false);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('2023');
  const [regNumber, setRegNumber] = useState('');
  const [odometerKm, setOdometerKm] = useState('15000');

  const handleAddCar = (e) => {
    e.preventDefault();
    if (!brand || !model || !regNumber) {
      toast.error('Please fill in brand, model, and registration number.');
      return;
    }
    dispatch(addUserCar({ brand, model, year, regNumber, fuel: 'Petrol', odometerKm }));
    toast.success(`${brand} ${model} added to your garage!`);
    setAddOpen(false);
    setBrand('');
    setModel('');
    setRegNumber('');
  };

  return (
    <div className="py-12 md:py-16">
      <title>{`Customer Portal | ${GARAGE_CONFIG.name}`}</title>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase text-amber-dark dark:text-amber">
              CUSTOMER PORTAL
            </span>
            <h1 className="mt-1 font-display text-3xl font-extrabold">
              Welcome, {user?.name || 'Car Owner'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="line" size="sm" onClick={() => setAddOpen(true)}>
              <Plus className="h-4 w-4" /> Add Car
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                dispatch(logout());
                toast.success('Signed out');
              }}
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </div>
        </div>

        {/* My Garage & Service Reminders */}
        <div>
          <h2 className="font-display text-xl font-bold mb-4">My Vehicles & Reminders</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {cars.map((car) => (
              <Card key={car.id} className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber text-amber-ink">
                      <Car className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        {car.brand} {car.model} ({car.year})
                      </h3>
                      <p className="font-mono text-xs text-[var(--text-muted)]">
                        {car.regNumber} • {Number(car.odometerKm).toLocaleString('en-IN')} km
                      </p>
                    </div>
                  </div>
                  <Badge tone="success">Score {car.healthScore}/100</Badge>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-[var(--surface-subtle)]/60 px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Bell className="h-4 w-4 text-amber" />
                    Next Service Due: {car.nextServiceDate} or{' '}
                    {Number(car.nextServiceKm).toLocaleString('en-IN')} km
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch(removeUserCar(car.id))}
                    className="cursor-pointer text-danger hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bookings & Invoices */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold">Bookings & Invoices</h2>
            <Link to="/book">
              <Button size="sm">New Booking</Button>
            </Link>
          </div>
          <div className="space-y-4">
            {bookings.map((b) => (
              <Card key={b.bookingId} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-amber-dark dark:text-amber">
                      {b.bookingId}
                    </span>
                    <Badge tone="amber">{b.status}</Badge>
                  </div>
                  <p className="mt-1 font-semibold">
                    {b.vehicle?.brand} {b.vehicle?.model} — {b.packageName}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <Calendar className="h-3.5 w-3.5" /> {b.schedule?.date} •{' '}
                    {b.schedule?.pickupDrop ? 'Pickup & Drop' : 'Workshop Drop'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg font-bold">{formatINR(b.totalAmount)}</span>
                  <Button variant="line" size="sm" onClick={() => window.print()}>
                    <Printer className="h-4 w-4" /> Invoice
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Vehicle to Garage">
        <form onSubmit={handleAddCar} className="space-y-4">
          <Input label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Maruti Suzuki" />
          <Input label="Model" value={model} onChange={(e) => setModel(e.target.value)} placeholder="Swift ZXi" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Year" value={year} onChange={(e) => setYear(e.target.value)} />
            <Input label="Odometer (km)" value={odometerKm} onChange={(e) => setOdometerKm(e.target.value)} />
          </div>
          <Input label="Registration No." value={regNumber} onChange={(e) => setRegNumber(e.target.value)} placeholder="GJ-01-AB-1234" />
          <Button type="submit" className="w-full">Save Vehicle</Button>
        </form>
      </Modal>
    </div>
  );
}
