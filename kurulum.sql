create table public.operatorler (email text primary key);
alter table public.operatorler enable row level security;
grant select on public.operatorler to authenticated;
create policy "kendini gor" on public.operatorler for select to authenticated
  using (email = auth.jwt() ->> 'email');

create table public.oyunlar (
  id bigint generated always as identity primary key,
  isim text not null,
  dosya text not null
);
alter table public.oyunlar enable row level security;
grant select on public.oyunlar to anon, authenticated;
grant insert on public.oyunlar to authenticated;
create policy "herkes gorur" on public.oyunlar for select using (true);
create policy "operator ekler" on public.oyunlar for insert to authenticated
  with check (exists (select 1 from public.operatorler));

insert into storage.buckets (id, name, public) values ('oyunlar', 'oyunlar', true);
create policy "operator yukler" on storage.objects for insert to authenticated
  with check (bucket_id = 'oyunlar' and exists (select 1 from public.operatorler));

-- Operatör e-postaları (küçük harfle). Kendi e-postanı yaz:
insert into public.operatorler values ('seninmailin@gmail.com');
