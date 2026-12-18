// src/pages/AuthPages.jsx
import { Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import {
  loginUser,
  registerUser,
  demoLoginAsCustomer,
} from '@/features/auth/authSlice';
import { loginSchema, registerSchema } from '@/utils/validators';
import { GARAGE_CONFIG } from '@/utils/constants';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormFields';

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((s) => s.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data) => {
    const res = await dispatch(loginUser(data));
    if (loginUser.fulfilled.match(res)) {
      toast.success(`Welcome back, ${res.payload.user.name}`);
      navigate('/dashboard');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <title>{`Sign In | ${GARAGE_CONFIG.name}`}</title>
      <Card className="p-8 space-y-6">
        <div>
          <span className="font-mono text-xs font-bold uppercase text-amber-dark dark:text-amber">
            CUSTOMER & ADMIN ACCESS
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold">Sign In</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Email" placeholder="you@example.in" error={errors.email?.message} {...register('email')} />
          <Input label="Password" type="password" placeholder="••••••" error={errors.password?.message} {...register('password')} />
          <Button type="submit" className="w-full" size="lg" disabled={status === 'loading'}>
            {status === 'loading' ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>

        <div className="space-y-2 border-t border-[var(--border-line)] pt-4">
          <p className="font-mono text-[11px] uppercase text-[var(--text-muted)] text-center">
            Quick Demo Access
          </p>
          <Button
            variant="line"
            size="sm"
            className="w-full"
            onClick={() => {
              dispatch(demoLoginAsCustomer());
              navigate('/dashboard');
            }}
          >
            Continue as Demo Car Owner
          </Button>
        </div>

        <p className="text-center text-xs text-[var(--text-muted)]">
          New to {GARAGE_CONFIG.shortName}?{' '}
          <Link to="/register" className="font-bold text-amber-dark dark:text-amber underline">
            Create an account
          </Link>
        </p>
      </Card>
    </div>
  );
}

export function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((s) => s.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data) => {
    const res = await dispatch(registerUser(data));
    if (registerUser.fulfilled.match(res)) {
      toast.success('Account created!');
      navigate('/dashboard');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <title>{`Register | ${GARAGE_CONFIG.name}`}</title>
      <Card className="p-8 space-y-6">
        <div>
          <span className="font-mono text-xs font-bold uppercase text-amber-dark dark:text-amber">
            CREATE ACCOUNT
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold">Register</h1>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" placeholder="Aarav Mehta" error={errors.name?.message} {...register('name')} />
          <Input label="Mobile Number" placeholder="9825011223" error={errors.phone?.message} {...register('phone')} />
          <Input label="Email" placeholder="you@example.in" error={errors.email?.message} {...register('email')} />
          <Input label="Password" type="password" placeholder="••••••" error={errors.password?.message} {...register('password')} />
          <Button type="submit" className="w-full" size="lg" disabled={status === 'loading'}>
            {status === 'loading' ? 'Creating...' : 'Create Account'}
          </Button>
        </form>
        <p className="text-center text-xs text-[var(--text-muted)]">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-amber-dark dark:text-amber underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
