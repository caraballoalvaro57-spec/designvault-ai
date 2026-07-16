export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Panel principal</h1>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Diseños subidos</p>
            <p className="mt-3 text-3xl font-semibold text-white">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Usuarios activos</p>
            <p className="mt-3 text-3xl font-semibold text-white">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Estado</p>
            <p className="mt-3 text-3xl font-semibold text-cyan-300">En desarrollo</p>
          </div>
        </div>
      </div>
    </main>
  );
}
