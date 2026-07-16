import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-slate-950/60">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          <section className="flex flex-col justify-between bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_40%)] p-8 sm:p-10">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">DesignVault AI</p>
              <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Accede a tu espacio creativo.
              </h1>
              <p className="mt-4 max-w-md text-slate-300">
                Gestiona diseños, organiza bibliotecas y acelera tus flujos de trabajo de sublimación desde un solo lugar.
              </p>
            </div>
            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-400">
              <p className="font-medium text-slate-200">Próximamente</p>
              <ul className="mt-3 space-y-2">
                <li>• Registro con correo y contraseña</li>
                <li>• Recuperación de acceso</li>
                <li>• Integración con Supabase Auth</li>
              </ul>
            </div>
          </section>

          <section className="p-8 sm:p-10">
            <div className="mx-auto max-w-md">
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-white">Iniciar sesión</h2>
                <p className="mt-2 text-sm text-slate-400">Ingresa tus credenciales para continuar</p>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-slate-300" htmlFor="email">
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="tu@correo.com"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300" htmlFor="password">
                    Contraseña
                  </label>
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-500"
                  />
                </div>

                <button
                  type="button"
                  className="w-full rounded-xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Entrar
                </button>
              </form>

              <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
                <Link href="/register" className="text-cyan-300 transition hover:text-cyan-200">
                  Crear cuenta
                </Link>
                <a href="#" className="transition hover:text-slate-200">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
