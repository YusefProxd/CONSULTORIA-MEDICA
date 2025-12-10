'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [requiresEmailConfirmation, setRequiresEmailConfirmation] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validaciones
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setLoading(false);
      return;
    }

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      if (data.user) {
        setSuccess(true);
        // Si el email requiere confirmación, mostrar mensaje
        if (data.user && !data.session) {
          setRequiresEmailConfirmation(true);
          setError(null);
          setTimeout(() => {
            router.push('/login');
          }, 3000);
        } else {
          // Si no requiere confirmación, redirigir inmediatamente
          setRequiresEmailConfirmation(false);
          setTimeout(() => {
            router.push('/');
            router.refresh();
          }, 1000);
        }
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
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Mensaje de éxito */}
          {success && (
            <div className="rounded-lg bg-green-500/20 border border-green-500/50 p-3">
              <p className="text-sm text-green-200">
                {requiresEmailConfirmation
                  ? '¡Registro exitoso! Revisa tu correo para confirmar tu cuenta. Redirigiendo al login...'
                  : '¡Registro exitoso! Redirigiendo...'}
              </p>
            </div>
          )}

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
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-8 pr-4 py-3 bg-transparent text-white placeholder-white/60 border-0 border-b-2 border-white/30 focus:outline-none focus:border-white/60 transition-colors"
                placeholder="Password"
              />
            </div>
          </div>

          {/* Campo Confirm Password */}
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
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-8 pr-4 py-3 bg-transparent text-white placeholder-white/60 border-0 border-b-2 border-white/30 focus:outline-none focus:border-white/60 transition-colors"
                placeholder="Confirm Password"
              />
            </div>
          </div>

          {/* Botón SIGN UP con gradiente */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 text-white font-semibold uppercase tracking-wide shadow-lg hover:shadow-xl hover:from-purple-500 hover:via-purple-400 hover:to-blue-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Registrando...' : 'SIGN UP'}
            </button>
          </div>

          {/* Link a login */}
          <div className="text-center text-sm">
            <p className="text-white/80">
              ¿Ya tienes una cuenta?{' '}
              <Link
                href="/login"
                className="text-white hover:text-white/80 font-medium transition-colors"
              >
                Inicia sesión
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

