const QA = [
  {
    q: "O app é gratuito?",
    a: "Teremos um beta gratuito. Planos pagos quando lançarmos recursos avançados.",
  },
  {
    q: "Vou poder convidar amigos?",
    a: "Sim. O foco é viagem em grupo: convites e papéis por viagem.",
  },
  { q: "Quando lança?", a: "Estamos finalizando o MVP. A lista de espera recebe primeiro." },
];

export default function FAQ() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {QA.map(({ q, a }) => (
        <div key={q} className="card">
          <h4 className="font-semibold">{q}</h4>
          <p className="mt-2 text-sm opacity-80">{a}</p>
        </div>
      ))}
    </div>
  );
}
