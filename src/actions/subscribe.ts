"use server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";

const FormSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(80).optional(),
  source: z.string().default("lp"),
});

export async function subscribe(_prevState: any, formData: FormData) {
  const parsed = FormSchema.safeParse({
    email: String(formData.get("email") || ""),
    name: String(formData.get("name") || ""),
    source: String(formData.get("source") || "lp"),
  });

  if (!parsed.success) {
    return { ok: false, message: "Dados inválidos" };
  }

  const supabase = supabaseAdmin();
  const { error } = await supabase.from("waitlist_leads").insert({
    email: parsed.data.email,
    name: parsed.data.name,
    source: parsed.data.source,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  return { ok: true };
}
