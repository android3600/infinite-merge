-- 무한 합성: 저장용 표 1개와 함수 3개를 추가합니다.
-- afg, 타자게임의 기존 표와 함수는 바꾸지 않습니다. 기존 접속 번호(4자리)와 사용자 표를 읽기만 합니다.
-- Supabase SQL Editor에서 한 번만 실행합니다. 되돌리려면 02_db_rollback.sql 을 실행합니다.
begin;

create table public.merge_saves (
  player_id uuid primary key
    references public.players(id) on update restrict on delete restrict,
  n integer not null default 0,
  data jsonb not null,
  updated_at timestamptz not null default pg_catalog.now(),

  constraint merge_saves_n_nonnegative check (n >= 0),
  constraint merge_saves_data_is_save check (
    pg_catalog.jsonb_typeof(data) = 'object'
    and (data ->> 'v') = '2'
    and pg_catalog.jsonb_typeof(data -> 'slots') = 'array'),
  constraint merge_saves_data_size check (pg_catalog.octet_length(data::text) <= 400000)
);

comment on table public.merge_saves is '무한 합성 게임의 사용자별 저장. 함수로만 읽고 씁니다.';

-- 표는 직접 읽거나 쓸 수 없고 아래 함수로만 다룹니다
alter table public.merge_saves enable row level security;
revoke all privileges on table public.merge_saves from public, anon, authenticated;
grant all privileges on table public.merge_saves to service_role;

-- 지금 들어온 사람의 이름과 저장을 돌려줌 (저장이 없으면 data 가 null)
create function public.merge_state(p_player_id uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select pg_catalog.jsonb_build_object(
    'name', player.display_name,
    'n', save.n,
    'at', save.updated_at,
    'data', save.data)
  from public.players as player
  left join public.merge_saves as save on save.player_id = player.id
  where player.id = p_player_id
$$;

-- 4자리 번호로 들어오기: 이 기기를 그 사람에게 연결하고 저장을 돌려줌
create function public.merge_login(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_auth_user_id uuid := (select auth.uid());
  v_player_id uuid;
begin
  if v_auth_user_id is null then
    raise exception using errcode = 'P0001', message = 'LOGIN_REQUIRED';
  end if;

  v_player_id := public.identify_player(v_auth_user_id, p_code);
  return public.merge_state(v_player_id);
end;
$$;

-- 불러오기
create function public.merge_load()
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

  update public.player_devices
  set last_seen_at = pg_catalog.now()
  where auth_user_id = (select auth.uid());

  return public.merge_state(v_player_id);
end;
$$;

-- 저장하기: 그 사람의 저장을 통째로 바꿈
create function public.merge_save(p_n integer, p_data jsonb)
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

  if p_n is null or p_n < 0 or p_data is null then
    raise exception using errcode = '22023', message = 'INVALID_SAVE';
  end if;

  insert into public.merge_saves as save (player_id, n, data)
  values (v_player_id, p_n, p_data)
  on conflict (player_id) do update
    set n = excluded.n, data = excluded.data, updated_at = pg_catalog.now()
  returning save.updated_at into v_at;

  return pg_catalog.jsonb_build_object('n', p_n, 'at', v_at);
end;
$$;

revoke execute on function public.merge_state(uuid) from public, anon, authenticated;
revoke execute on function public.merge_login(text) from public, anon;
revoke execute on function public.merge_load() from public, anon;
revoke execute on function public.merge_save(integer, jsonb) from public, anon;

grant execute on function public.merge_state(uuid) to service_role;
grant execute on function public.merge_login(text) to authenticated, service_role;
grant execute on function public.merge_load() to authenticated, service_role;
grant execute on function public.merge_save(integer, jsonb) to authenticated, service_role;

commit;
