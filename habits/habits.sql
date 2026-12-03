-- T-531 (Dec 3 2026): Student habits dashboard — https://tobiasrugger.github.io/readings/habits/dashboard.html
-- Safe to run twice. Adds: habit_log table (read-only for the site), rpc habit_add (the only way to write it),
-- and student_profiles.read_level (the "Assigned" level Mr. Toby picks on the dashboard).

create table if not exists public.habit_log (
  id        bigserial primary key,
  who       text not null,                       -- username = part of the email before @ (GAL.key)
  email     text,
  page      text not null,                       -- track.js SLUG, e.g. launch-plus/u1-l3, reel-v2/ep03
  kind      text not null check (kind in ('level','chrome_tr')),
  value     text not null default '',            -- level: A/B/C/Easier/Harder; chrome_tr: ''
  n         integer not null default 1,          -- how many times seen
  first_at  timestamptz not null default now(),
  last_at   timestamptz not null default now(),
  detail    jsonb
);
create unique index if not exists habit_log_key on public.habit_log (who, page, kind, value);
create index if not exists habit_log_last on public.habit_log (last_at);

alter table public.habit_log enable row level security;
drop policy if exists habit_log_read on public.habit_log;
create policy habit_log_read on public.habit_log for select to anon, authenticated using (true);
grant select on public.habit_log to anon, authenticated;

create or replace function public.habit_add(p_who text, p_email text, p_page text, p_kind text, p_value text, p_detail jsonb default null)
returns void language sql security definer set search_path = public as $$
  insert into public.habit_log (who, email, page, kind, value, detail)
  values (lower(left(coalesce(p_who,''),80)), lower(left(p_email,120)), left(coalesce(p_page,''),200),
          p_kind, left(coalesce(p_value,''),20), p_detail)
  on conflict (who, page, kind, value) do update
    set n = public.habit_log.n + 1, last_at = now(),
        email = coalesce(excluded.email, public.habit_log.email),
        detail = coalesce(excluded.detail, public.habit_log.detail);
$$;
revoke all on function public.habit_add(text,text,text,text,text,jsonb) from public;
grant execute on function public.habit_add(text,text,text,text,text,jsonb) to anon, authenticated;

alter table public.student_profiles add column if not exists read_level text;

notify pgrst, 'reload schema';

-- check: should show habit_log with 0 rows and read_level in the column list
select 'habit_log' as what, count(*)::text as value from public.habit_log
union all
select 'read_level column', count(*)::text from information_schema.columns where table_name='student_profiles' and column_name='read_level';
