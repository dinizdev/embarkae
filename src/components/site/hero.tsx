import { Plane } from "lucide-react";

export default function Hero() {
  return (
    <section className="container py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Texto principal */}
        <div>
          <span className="text-muted-foreground mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <Plane size={14} className="text-[rgb(var(--primary))]" />
            Viajar junto nunca foi tão fácil
          </span>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl md:leading-[1.1]">
            Planeje <span className="text-[rgb(var(--primary))]">viagens em grupo</span> sem
            planilhas, sem estresse.
          </h1>

          <p className="text-muted-foreground mt-6 max-w-prose text-lg">
            Do roteiro ao rateio: crie a viagem, convide seus amigos, organize o itinerário,
            checklist colaborativo e despesas com divisão automática.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#inscreva" className="btn-primary">
              Quero meu acesso antecipado
            </a>
            <a href="#features" className="btn-ghost">
              Explorar recursos
            </a>
          </div>
        </div>

        {/* Card visual */}
        <div className="card p-6 text-center">
          <div className="flex aspect-[16/10] items-center justify-center rounded-xl bg-gradient-to-br from-blue-200 to-indigo-200 dark:from-slate-800 dark:to-slate-700">
            <span className="text-muted-foreground text-sm font-medium">Preview do app</span>
          </div>
          <p className="text-muted-foreground mt-4 text-sm">
            Viagens, checklists e despesas em um só lugar.
          </p>
        </div>
      </div>
    </section>
  );
}
