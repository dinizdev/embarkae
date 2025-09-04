# ✈️ Embarkae

Landing Page do projeto **Embarkae**, construída com **Next.js (App Router)**, **Tailwind v4**, **shadcn/ui** e **Supabase**.  
O objetivo é captar leads de usuários interessados em testar o app (lista de espera).

---

## 🚀 Tecnologias

- [Next.js 15](https://nextjs.org/) (App Router + Server Actions)  
- [Tailwind CSS v4](https://tailwindcss.com/)  
- [shadcn/ui](https://ui.shadcn.com/)  
- [Sonner](https://sonner.emilkowal.ski/) (toasts)  
- [Supabase](https://supabase.com/) (auth, banco, storage)  
- [TypeScript](https://www.typescriptlang.org/)  

---

## 📂 Estrutura do Projeto

src/
├─ app/
│ ├─ layout.tsx # Layout global + Toaster
│ ├─ page.tsx # Landing Page
│ └─ thanks/page.tsx # Página de obrigado (opcional)
│
├─ actions/
│ └─ subscribe.ts # Server Action para salvar leads
│
├─ components/
│ ├─ brand/logo.tsx
│ └─ site/
│ ├─ header.tsx
│ ├─ footer.tsx
│ ├─ hero.tsx
│ ├─ feature-cards.tsx
│ ├─ cta-form.tsx
│ └─ faq.tsx
│
├─ theme/
│ └─ mode-toggle.tsx
│
└─ lib/
└─ supabase/
├─ client.ts
└─ server.ts

yaml
Copiar código

---

## ⚙️ Instalação

1. Clone o repositório:

```bash
git clone https://github.com/seuuser/embarkae.git
cd embarkae
Instale as dependências:

bash
Copiar código
pnpm install
Configure variáveis de ambiente (.env.local):

env
Copiar código
NEXT_PUBLIC_SUPABASE_URL=### sua-url-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=### sua-anon-key
SUPABASE_SERVICE_ROLE_KEY=### sua-service-role-key
Crie a tabela de leads no Supabase:

sql
Copiar código
create extension if not exists citext;

create table public.waitlist_leads (
  id uuid primary key default gen_random_uuid(),
  email citext unique not null,
  name text,
  source text default 'lp',
  created_at timestamptz default now()
);

alter table public.waitlist_leads enable row level security;
🖥️ Rodando localmente
bash
Copiar código
pnpm dev
Acesse: http://localhost:3000

📦 Deploy
O deploy recomendado é na Vercel.
Não esqueça de configurar as variáveis .env no painel da Vercel.

✨ Funcionalidades
Hero section com CTA

Cards de features

Formulário de inscrição integrado ao Supabase (Server Action)

Toasts com Sonner

Tema claro/escuro

Página de obrigado

📄 Licença
MIT © 2025 - Embarkae

markdown
Copiar código

Quer que eu já adapte esse `README.md` para ter **badges no topo** (ex: Next.js, Supabase, Vercel deploy) para dei