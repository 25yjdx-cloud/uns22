-- أُنْس: Supabase schema (يُشغّل في مشروع Supabase جديد باسم uns22)
create table if not exists public.profiles(id uuid primary key references auth.users on delete cascade, display_name text, created_at timestamptz default now());
create table if not exists public.progress_events(id uuid primary key, user_id uuid not null references auth.users on delete cascade, kind text not null, delta int not null default 0, created_at timestamptz default now());
create table if not exists public.user_progress(user_id uuid primary key references auth.users on delete cascade, last_page int default 1, last_ayah text, updated_at timestamptz default now());
create table if not exists public.quiz_questions(id bigint generated always as identity primary key, day date unique not null, question text not null, choices jsonb not null, correct_index int not null);
create table if not exists public.quiz_answers(id uuid primary key, user_id uuid not null references auth.users on delete cascade, question_id bigint references public.quiz_questions, choice int not null, is_correct boolean, created_at timestamptz default now(), unique(user_id,question_id));
alter table public.profiles enable row level security;
alter table public.progress_events enable row level security;
alter table public.user_progress enable row level security;
alter table public.quiz_answers enable row level security;
create policy "own profile" on public.profiles for all using(auth.uid()=id) with check(auth.uid()=id);
create policy "own events" on public.progress_events for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
create policy "own progress" on public.user_progress for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
create policy "own answers" on public.quiz_answers for select using(auth.uid()=user_id);
-- التصحيح على السيرفر فقط: لا سياسة قراءة لجدول الأسئلة من العميل.
