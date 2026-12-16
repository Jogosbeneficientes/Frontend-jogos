-- Execute no SQL Editor do projeto Supabase antes de habilitar o módulo.
create extension if not exists pgcrypto;
create table if not exists public.bingo_sessions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  short_name text not null,
  description text not null,
  card_price numeric(12,2) not null check (card_price > 0),
  board_size integer not null check (board_size between 1 and 10000),
  draw_date date not null,
  draw_time time not null,
  image text,
  prizes text not null default '',
  rules text not null default '',
  status text not null default 'Aberto' check (status in ('Aberto','Encerrado','Finalizado')),
  created_at timestamptz not null default now()
);
create table if not exists public.bingo_cards (
  id uuid primary key default gen_random_uuid(),
  bingo_id uuid not null references public.bingo_sessions(id) on delete cascade,
  card_number integer not null,
  participant_name text not null,
  email text not null,
  participant_token text not null,
  status text not null default 'reserved' check (status in ('reserved','confirmed','paid','expired')),
  created_at timestamptz not null default now(),
  unique (bingo_id, card_number)
);
create index if not exists bingo_cards_bingo_id_idx on public.bingo_cards(bingo_id);
-- RPC: a inserção em lote é atômica. A constraint UNIQUE impede dupla reserva concorrente.
create or replace function public.reserve_bingo_cards(
  p_bingo_id uuid, p_numbers integer[], p_participant_name text, p_email text, p_participant_token text
) returns jsonb language plpgsql security definer set search_path = public as $$
declare v_size integer; v_status text; v_count integer;
begin
  select board_size, status into v_size, v_status from bingo_sessions where id=p_bingo_id for update;
  if not found then raise exception 'Bingo não encontrado.'; end if;
  if v_status <> 'Aberto' then raise exception 'Este bingo não está aberto.'; end if;
  if cardinality(p_numbers)=0 or exists(select 1 from unnest(p_numbers) n where n<1 or n>v_size) then
    raise exception 'Número de cartão inválido.';
  end if;
  if (select count(distinct n) from unnest(p_numbers) n) <> cardinality(p_numbers) then
    raise exception 'Existem cartões repetidos na seleção.';
  end if;
  insert into bingo_cards(bingo_id,card_number,participant_name,email,participant_token,status)
  select p_bingo_id,n,p_participant_name,p_email,p_participant_token,'reserved' from unnest(p_numbers) n;
  get diagnostics v_count = row_count;
  return jsonb_build_object('reserved',v_count);
exception when unique_violation then
  raise exception 'Um ou mais cartões acabaram de ser escolhidos por outra pessoa. Atualize a grade e tente novamente.';
end; $$;
revoke all on function public.reserve_bingo_cards(uuid,integer[],text,text,text) from public, anon, authenticated;
grant execute on function public.reserve_bingo_cards(uuid,integer[],text,text,text) to service_role;

alter table public.bingo_sessions enable row level security;
alter table public.bingo_cards enable row level security;
