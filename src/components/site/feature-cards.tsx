import { Users, CheckSquare, Wallet, Images, CalendarClock } from "lucide-react";

const FEATURES = [
  {
    icon: Users,
    title: "Convide a galera",
    desc: "Link de convite e papéis (owner, editor, viewer).",
  },
  {
    icon: CalendarClock,
    title: "Itinerário por dia",
    desc: "Voo, hotel e passeios com horários e notas.",
  },
  { icon: CheckSquare, title: "Checklist", desc: "O que levar e o que comprar, com responsáveis." },
  { icon: Wallet, title: "Rateio simples", desc: "Registre gastos e veja saldos por pessoa." },
  {
    icon: Images,
    title: "Galeria compartilhada",
    desc: "Suba e veja fotos da viagem num só lugar.",
  },
];

export default function FeatureCards() {
  return (
    <div id="features" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {FEATURES.map(({ icon: Icon, title, desc }) => (
        <div key={title} className="card">
          <Icon className="h-5 w-5 opacity-70" />
          <h3 className="mt-3 text-lg font-semibold">{title}</h3>
          <p className="mt-1 text-sm opacity-80">{desc}</p>
        </div>
      ))}
    </div>
  );
}
