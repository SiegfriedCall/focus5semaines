-- COURSES ESNAULT : cartes de fidélité partagées
create table if not exists courses_cards (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  number text not null,
  format text not null default 'auto',
  color text not null default '#3DA2FF',
  note text default '',
  added_by text default '',
  created_at timestamptz not null default now()
);
alter table courses_cards enable row level security;

create or replace function courses_cards_get(p_code text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  return coalesce((select json_agg(c order by lower(c.name)) from courses_cards c), '[]'::json);
end $$;

create or replace function courses_cards_save(p_code text, p_id uuid, p_name text, p_number text, p_format text, p_color text, p_note text, p_by text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v uuid;
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  if p_id is null then
    insert into courses_cards(name, number, format, color, note, added_by)
    values (trim(p_name), trim(p_number), coalesce(p_format, 'auto'), coalesce(p_color, '#3DA2FF'), coalesce(p_note, ''), coalesce(p_by, ''))
    returning id into v;
  else
    update courses_cards set name = trim(p_name), number = trim(p_number), format = coalesce(p_format, 'auto'),
      color = coalesce(p_color, color), note = coalesce(p_note, '') where id = p_id;
    v := p_id;
  end if;
  return v;
end $$;

create or replace function courses_cards_delete(p_code text, p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not courses_ok(p_code) then raise exception 'code'; end if;
  delete from courses_cards where id = p_id;
end $$;

grant execute on function courses_cards_get(text), courses_cards_save(text, uuid, text, text, text, text, text, text),
  courses_cards_delete(text, uuid) to anon, authenticated;
