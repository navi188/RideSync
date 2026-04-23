import { useState } from 'react';
import { ArrowRight, CarFront, ShieldCheck, UsersRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const roleContent = {
  rider: {
    title: 'Find a nearby ride in seconds',
    copy: 'See active drivers around you, request a pickup, and follow ride status in real time.',
  },
  driver: {
    title: 'Turn empty seats into shared savings',
    copy: 'Go online, share your live location, and accept nearby riders while you are already on the road.',
  },
};

function AuthPage() {
  const navigate = useNavigate();
  const { login, register, authError, clearAuthError } = useAuth();
  const [mode, setMode] = useState('login');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    city: 'New Delhi',
    role: 'rider',
  });

  const currentRole = roleContent[form.role];

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormError('');
    clearAuthError();

    if (mode === 'register' && !form.name.trim()) {
      setFormError('Please enter your full name to create an account.');
      return;
    }

    try {
      setIsSubmitting(true);

      if (mode === 'login') {
        await login({
          email: form.email,
          password: form.password,
        });
      } else {
        await register({
          name: form.name.trim(),
          email: form.email,
          password: form.password,
          city: form.city,
          role: form.role,
        });
      }

      navigate('/dashboard');
    } catch (error) {
      setFormError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-panel backdrop-blur">
          <div className="max-w-xl space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-100">
              <CarFront className="h-4 w-4" />
              RideSync Frontend
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
                Real-time ride sharing that feels effortless.
              </h1>
              <p className="max-w-lg text-base leading-7 text-slate-300 md:text-lg">
                A clean rider and driver dashboard with live location readiness, nearby matching, and a minimal ride flow.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4">
                <ShieldCheck className="mb-3 h-5 w-5 text-teal-300" />
                <p className="text-sm font-semibold text-white">Role-based access</p>
                <p className="mt-2 text-sm text-slate-400">Choose rider or driver at signup and land in the right dashboard.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4">
                <UsersRound className="mb-3 h-5 w-5 text-orange-300" />
                <p className="text-sm font-semibold text-white">Nearby matching</p>
                <p className="mt-2 text-sm text-slate-400">See drivers in a fixed radius and trigger ride requests quickly.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-4">
                <CarFront className="mb-3 h-5 w-5 text-blue-300" />
                <p className="text-sm font-semibold text-white">Live-ready flow</p>
                <p className="mt-2 text-sm text-slate-400">Socket structure is already prepared for backend integration.</p>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-500/15 via-transparent to-teal-500/10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{form.role}</p>
              <h2 className="mt-3 text-2xl font-bold text-white">{currentRole.title}</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">{currentRole.copy}</p>
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-slate-950/60 p-6 shadow-panel backdrop-blur sm:p-8">
          <div className="mb-6 flex rounded-full border border-white/10 bg-white/5 p-1">
            {['login', 'register'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setMode(item);
                  setFormError('');
                  clearAuthError();
                }}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                  mode === item ? 'bg-white text-slate-950' : 'text-slate-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm text-slate-300">Full name</span>
                <input
                  required={mode === 'register'}
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Riya Sharma"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-blue-400/40"
                />
              </label>

              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm text-slate-300">Email</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-400/40"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm text-slate-300">Password</span>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-400/40"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm text-slate-300">City</span>
                <input
                  value={form.city}
                  onChange={(event) => setForm((current) => ({ ...current, city: event.target.value }))}
                  placeholder="New Delhi"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-400/40"
                />
              </label>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-slate-300">Select your role</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {['rider', 'driver'].map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setForm((current) => ({ ...current, role }))}
                    className={`rounded-3xl border px-4 py-4 text-left transition ${
                      form.role === role
                        ? 'border-blue-400/60 bg-blue-500/10'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <p className="font-semibold capitalize text-white">{role}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {role === 'driver' ? 'Go online and receive nearby requests.' : 'Search nearby drivers and request a ride.'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {(formError || authError) && (
              <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                {formError || authError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-slate-950 transition hover:scale-[0.99]"
            >
              {isSubmitting ? 'Please wait...' : mode === 'login' ? 'Enter dashboard' : 'Create account'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default AuthPage;
