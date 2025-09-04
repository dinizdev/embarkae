"use client";
import { useActionState, useEffect } from "react";
import { subscribe } from "@/actions/subscribe";
import { toast } from "sonner";

export default function CtaForm() {
  const [state, action, pending] = useActionState(subscribe, { ok: false } as any);

  useEffect(() => {
    if (state?.ok) {
      toast.success("Inscrição recebida! 🎉 Em breve você receberá novidades.");
    } else if (state?.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <div id="inscreva" className="card mx-auto max-w-xl">
      <h3 className="text-2xl font-semibold">Entre para a lista de espera</h3>
      <p className="mt-1 opacity-80">Receba o convite quando o Embarkae abrir para teste.</p>

      <form action={action} className="mt-6 grid gap-3">
        <input
          name="name"
          placeholder="Seu nome"
          className="rounded-xl border bg-white/80 px-4 py-3 dark:bg-white/5"
        />
        <input
          required
          name="email"
          type="email"
          placeholder="Seu melhor e-mail"
          className="rounded-xl border bg-white/80 px-4 py-3 dark:bg-white/5"
        />
        <input type="hidden" name="source" value="lp" />
        <button type="submit" className="btn-primary" disabled={pending}>
          {pending ? "Enviando..." : "Quero meu convite"}
        </button>
      </form>
    </div>
  );
}
