-- Riwayat organisasi (ditampilkan di bawah Pendidikan di Home).
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) > 0),
  position_id text not null,
  position_en text,
  description_id text,
  description_en text,
  start_date date not null,
  end_date date,                      -- null = masih berjalan
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date is null or end_date >= start_date)
);

create trigger organizations_set_updated_at
  before update on public.organizations
  for each row execute function public.set_updated_at();

revoke all on public.organizations from anon, authenticated;
grant select on public.organizations to anon, authenticated;
grant insert, update, delete on public.organizations to authenticated;

alter table public.organizations enable row level security;

create policy "Public can read" on public.organizations
  for select to anon, authenticated using (true);
create policy "Admin can insert" on public.organizations
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admin can update" on public.organizations
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admin can delete" on public.organizations
  for delete to authenticated using ((select public.is_admin()));
