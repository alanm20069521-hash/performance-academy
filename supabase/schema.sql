-- Performance Academy — banco de dados do login (rode uma vez no Supabase: SQL Editor → New query → Run)
-- Uma linha por aluno com todo o progresso (aulas, projetos, casos, provas) em JSON.

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  state      jsonb not null,
  updated_at timestamptz not null default now()
);

-- Segurança: cada aluno só lê e grava o próprio progresso.
alter table public.progress enable row level security;

drop policy if exists "progresso: ler o proprio" on public.progress;
create policy "progresso: ler o proprio" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "progresso: criar o proprio" on public.progress;
create policy "progresso: criar o proprio" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "progresso: atualizar o proprio" on public.progress;
create policy "progresso: atualizar o proprio" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "progresso: apagar o proprio" on public.progress;
create policy "progresso: apagar o proprio" on public.progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Visitantes sem login não acessam nada.
revoke all on public.progress from anon;
grant select, insert, update, delete on public.progress to authenticated;
