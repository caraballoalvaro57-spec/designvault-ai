import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),_transparent_45%)] px-6 py-12">
      <div className="w-full max-w-5xl rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/60 backdrop-blur">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <section>
            <p className="mb-4 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300">
              DesignVault AI · Fase 1
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Tu biblioteca de diseños con IA, lista para crecer.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Crea, organiza y explora diseños para sublimación con una experiencia moderna, limpia y preparada para añadir módulos de IA en las siguientes fases.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="rounded-xl bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
                Iniciar sesión
              </Link>
              <Link href="/dashboard" className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800">
                Ver panel
              </Link>
            </div>
          </section>

          <aside className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                <p className="text-sm text-slate-400">Módulos activos</p>
                <div className="mt-3 space-y-2 text-sm text-slate-200">
                  <div className="flex items-center justify-between rounded-lg bg-slate-800/70 px-3 py-2">
                    <span>Autenticación</span>
                    <span className="text-emerald-400">Listo</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-800/70 px-3 py-2">
                    <span>Biblioteca</span>
                    <span className="text-emerald-400">Listo</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-800/70 px-3 py-2">
                    <span>Panel</span>
                    <span className="text-amber-400">En progreso</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
