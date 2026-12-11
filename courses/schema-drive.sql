-- COURSES ESNAULT : mémoire des produits Auchan Drive (article de la liste -> produit habituel chez Auchan)
create table if not exists courses_drive_map (
  key text primary key,          -- nom de l'article en minuscules (ex. « lait »)
  product text not null,         -- libellé exact chez Auchan
  url text default '',           -- lien de la fiche produit Auchan
  note text default '',          -- précision utile (ex. « pack de 6 », « bio »)
  updated_at timestamptz not null default now()
);
alter table courses_drive_map enable row level security;

create or replace function courses_drive_get(p_code text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  return coalesce((select json_agg(m order by m.key) from courses_drive_map m), '[]'::json);
end $$;

create or replace function courses_drive_set(p_code text, p_key text, p_product text, p_url text, p_note text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  insert into courses_drive_map(key, product, url, note) values (lower(trim(p_key)), p_product, coalesce(p_url, ''), coalesce(p_note, ''))
  on conflict (key) do update set product = excluded.product, url = excluded.url, note = excluded.note, updated_at = now();
end $$;

grant execute on function courses_drive_get(text), courses_drive_set(text, text, text, text, text) to anon, authenticated;
