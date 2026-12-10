-- COURSES ESNAULT : liste de courses familiale
-- À exécuter une seule fois dans Supabase > SQL Editor (projet Focus 5 semaines).
-- Les tables sont fermées (RLS sans politique) : tout passe par les fonctions ci-dessous, qui vérifient le code famille.

create table if not exists courses_config (k text primary key, v text not null);
insert into courses_config(k, v) values ('code', 'CADDIE67') on conflict (k) do nothing;

create table if not exists courses_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  emoji text default '',
  rayon text not null default 'divers',
  qty text default '',
  recipe text default '',
  added_by text not null,
  added_at timestamptz not null default now(),
  checked boolean not null default false,
  checked_by text,
  checked_at timestamptz
);

create table if not exists courses_history (
  key text primary key,
  name text not null,
  emoji text default '',
  rayon text not null default 'divers',
  n int not null default 1,
  last_at timestamptz not null default now()
);

alter table courses_config enable row level security;
alter table courses_items enable row level security;
alter table courses_history enable row level security;

create or replace function courses_ok(p_code text) returns boolean
language sql security definer set search_path = public as $$
  select exists(select 1 from courses_config where k = 'code' and upper(v) = upper(trim(p_code)));
$$;

-- Tout l'état en un appel
create or replace function courses_sync(p_code text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  return json_build_object(
    'items', coalesce((select json_agg(i order by i.added_at) from courses_items i), '[]'::json),
    'history', coalesce((select json_agg(h order by h.n desc, h.last_at desc) from (select * from courses_history order by n desc, last_at desc limit 400) h), '[]'::json),
    'now', now()
  );
end $$;

-- Ajout d'un ou plusieurs articles : [{name, emoji, rayon, qty, recipe}]
create or replace function courses_add(p_code text, p_by text, p_items jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare x jsonb; k text;
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  for x in select * from jsonb_array_elements(p_items) loop
    if coalesce(trim(x->>'name'), '') = '' then continue; end if;
    k := lower(trim(x->>'name'));
    -- déjà dans la liste et pas coché : on met juste à jour la quantité
    if exists(select 1 from courses_items where lower(name) = k and not checked) then
      update courses_items set qty = coalesce(nullif(x->>'qty', ''), qty),
        recipe = case when coalesce(x->>'recipe', '') <> '' then x->>'recipe' else recipe end
      where lower(name) = k and not checked;
    else
      insert into courses_items(name, emoji, rayon, qty, recipe, added_by)
      values (trim(x->>'name'), coalesce(x->>'emoji', ''), coalesce(nullif(x->>'rayon', ''), 'divers'),
              coalesce(x->>'qty', ''), coalesce(x->>'recipe', ''), p_by);
    end if;
    insert into courses_history(key, name, emoji, rayon, n, last_at)
    values (k, trim(x->>'name'), coalesce(x->>'emoji', ''), coalesce(nullif(x->>'rayon', ''), 'divers'), 1, now())
    on conflict (key) do update set n = courses_history.n + 1, last_at = now(),
      name = excluded.name, emoji = excluded.emoji, rayon = excluded.rayon;
  end loop;
end $$;

create or replace function courses_toggle(p_code text, p_by text, p_id uuid, p_checked boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  update courses_items set checked = p_checked,
    checked_by = case when p_checked then p_by end,
    checked_at = case when p_checked then now() end
  where id = p_id;
end $$;

create or replace function courses_edit(p_code text, p_id uuid, p_name text, p_emoji text, p_rayon text, p_qty text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  update courses_items set name = trim(p_name), emoji = p_emoji, rayon = p_rayon, qty = p_qty where id = p_id;
  -- on mémorise le rayon / l'emoji choisis pour les prochaines fois
  update courses_history set emoji = p_emoji, rayon = p_rayon, name = trim(p_name) where key = lower(trim(p_name));
end $$;

create or replace function courses_delete(p_code text, p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  delete from courses_items where id = p_id;
end $$;

-- « Courses terminées » : on retire tout ce qui est coché
create or replace function courses_clear(p_code text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  delete from courses_items where checked;
end $$;

-- Retirer une suggestion des habitudes
create or replace function courses_forget(p_code text, p_key text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  delete from courses_history where key = lower(trim(p_key));
end $$;

grant execute on function courses_sync(text), courses_add(text, text, jsonb), courses_toggle(text, text, uuid, boolean),
  courses_edit(text, uuid, text, text, text, text), courses_delete(text, uuid), courses_clear(text), courses_forget(text, text)
  to anon, authenticated;
revoke execute on function courses_ok(text) from public, anon, authenticated;
