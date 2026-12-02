-- Bhasha Sikho schema (run in Supabase SQL Editor)
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text, preferred_ui_language text default 'Hindi',
 created_at timestamptz default now()
);
create table if not exists public.subscriptions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 razorpay_subscription_id text unique,
 status text not null default 'inactive',
 current_period_start timestamptz, current_period_end timestamptz,
 created_at timestamptz default now()
);
create table if not exists public.ai_usage (
 id bigint generated always as identity primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 usage_date date not null default current_date,
 request_count integer not null default 0,
 unique(user_id,usage_date)
);
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.ai_usage enable row level security;
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles for select to authenticated using(auth.uid()=id);
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update to authenticated using(auth.uid()=id) with check(auth.uid()=id);
drop policy if exists "Users read own subscription" on public.subscriptions;
create policy "Users read own subscription" on public.subscriptions for select to authenticated using(auth.uid()=user_id);
drop policy if exists "Users read own AI usage" on public.ai_usage;
create policy "Users read own AI usage" on public.ai_usage for select to authenticated using(auth.uid()=user_id);
-- Atomic daily quota. Only service role should invoke this function from Edge Function.
create or replace function public.consume_ai_quota(p_user_id uuid, p_daily_limit integer default 10)
returns boolean language plpgsql security definer set search_path=public as $$
declare n integer;
begin
 insert into public.ai_usage(user_id,usage_date,request_count) values(p_user_id,current_date,1)
 on conflict(user_id,usage_date) do update set request_count=ai_usage.request_count+1
 returning request_count into n;
 if n>p_daily_limit then
   update public.ai_usage set request_count=request_count-1 where user_id=p_user_id and usage_date=current_date;
   return false;
 end if;
 return true;
end; $$;
revoke all on function public.consume_ai_quota(uuid,integer) from public, anon, authenticated;
grant execute on function public.consume_ai_quota(uuid,integer) to service_role;
