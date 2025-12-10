'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      if (data.user) {
        // Redirigir a la página principal después del login exitoso
        router.push('/');
        router.refresh();
      }
    } catch (err) {
      setError('Ocurrió un error inesperado. Por favor, intenta de nuevo.');
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Fondo con gradiente y blur */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#8B1A3D] via-[#5A1F4E] to-[#1A1F5A]">
        <div className="absolute inset-0 backdrop-blur-3xl"></div>
      </div>

      {/* Card con glassmorphism */}
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-gradient-to-b from-purple-900/30 via-purple-800/30 to-blue-900/30 p-8 backdrop-blur-xl backdrop-saturate-150 border border-white/20 shadow-2xl">
        {/* Avatar circular */}
        <div className="flex justify-center mb-8">
          <div className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-white/70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Mensaje de error */}
          {error && (
            <div className="rounded-lg bg-red-500/20 border border-red-500/50 p-3">
              <p className="text-sm text-red-200">{error}</p>
            </div>
          )}

          {/* Campo Email */}
          <div className="space-y-2">
            <div className="relative flex items-center">
              <svg
                className="absolute left-0 w-5 h-5 text-white/70"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-8 pr-4 py-3 bg-transparent text-white placeholder-white/60 border-0 border-b-2 border-white/30 focus:outline-none focus:border-white/60 transition-colors"
                placeholder="Email ID"
              />
            </div>
          </div>

          {/* Campo Password */}
          <div className="space-y-2">
            <div className="relative flex items-center">
              <svg
                className="absolute left-0 w-5 h-5 text-white/70"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-8 pr-4 py-3 bg-transparent text-white placeholder-white/60 border-0 border-b-2 border-white/30 focus:outline-none focus:border-white/60 transition-colors"
                placeholder="Password"
              />
            </div>
          </div>

          {/* Remember me y Forgot Password */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-white/30 bg-white/10 text-white focus:ring-white/50 focus:ring-2"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 text-sm text-white/80 cursor-pointer"
              >
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a
                href="#"
                className="text-white/80 hover:text-white transition-colors"
              >
                Forgot Password?
              </a>
            </div>
          </div>

          {/* Botón LOGIN con gradiente */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 text-white font-semibold uppercase tracking-wide shadow-lg hover:shadow-xl hover:from-purple-500 hover:via-purple-400 hover:to-blue-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Iniciando sesión...' : 'LOGIN'}
            </button>
          </div>

          {/* Link a signup */}
          <div className="text-center text-sm pt-2">
            <p className="text-white/80">
              ¿No tienes una cuenta?{' '}
              <a
                href="/signup"
                className="text-white hover:text-white/80 font-medium transition-colors"
              >
                Regístrate
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

