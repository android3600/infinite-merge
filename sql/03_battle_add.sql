-- 무한 합성 · 대전 모드: 정복전 진행(도시별 별)을 저장하는 표 1개와 함수 2개를 추가합니다.
-- 01_db_add.sql 을 먼저 실행해 둔 상태여야 합니다(같은 4자리 번호와 사용자 표, merge_login 을 그대로 씁니다).
-- 기존 표와 함수는 바꾸지 않습니다. Supabase SQL Editor에서 한 번만 실행합니다. 되돌리려면 04_battle_rollback.sql 을 실행합니다.
begin;

create table public.battle_saves (
  player_id uuid primary key
    references public.players(id) on update restrict on delete restrict,
  data jsonb not null,
  updated_at timestamptz not null default pg_catalog.now(),

  constraint battle_saves_data_is_save check (
    pg_catalog.jsonb_typeof(data) = 'object'
    and (data ->> 'v') = '1'
    and pg_catalog.jsonb_typeof(data -> 'stars') = 'object'),
  constraint battle_saves_data_size check (pg_catalog.octet_length(data::text) <= 4000)
);

comment on table public.battle_saves is '무한 합성 대전 모드의 사용자별 정복전 진행. 함수로만 읽고 씁니다.';

-- 표는 직접 읽거나 쓸 수 없고 아래 함수로만 다룹니다
alter table public.battle_saves enable row level security;
revoke all privileges on table public.battle_saves from public, anon, authenticated;
grant all privileges on table public.battle_saves to service_role;

-- 불러오기: 지금 들어온 사람의 이름과 정복전 진행을 돌려줌 (저장이 없으면 data 가 null)
create function public.battle_load()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_player_id uuid := public.current_player_id();
begin
  if v_player_id is null then
    raise exception using errcode = 'P0001', message = 'LOGIN_REQUIRED';
  end if;

  return (
    select pg_catalog.jsonb_build_object(
      'name', player.display_name,
      'at', save.updated_at,
      'data', save.data)
    from public.players as player
    left join public.battle_saves as save on save.player_id = player.id
    where player.id = v_player_id);
end;
$$;

-- 저장하기: 그 사람의 정복전 진행을 통째로 바꿈 (기기의 별과 서버의 별을 합치는 일은 게임 쪽에서 함)
create function public.battle_save(p_data jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_player_id uuid := public.current_player_id();
  v_at timestamptz;
begin
  if v_player_id is null then
    raise exception using errcode = 'P0001', message = 'LOGIN_REQUIRED';
  end if;

  if p_data is null then
    raise exception using errcode = '22023', message = 'INVALID_SAVE';
  end if;

  insert into public.battle_saves as save (player_id, data)
  values (v_player_id, p_data)
  on conflict (player_id) do update
    set data = excluded.data, updated_at = pg_catalog.now()
  returning save.updated_at into v_at;

  return pg_catalog.jsonb_build_object('at', v_at);
end;
$$;

revoke execute on function public.battle_load() from public, anon;
revoke execute on function public.battle_save(jsonb) from public, anon;

grant execute on function public.battle_load() to authenticated, service_role;
grant execute on function public.battle_save(jsonb) to authenticated, service_role;

commit;
