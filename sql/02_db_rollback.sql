-- 무한 합성: 01_db_add.sql 로 추가한 것을 모두 지웁니다. 이 게임의 서버 저장도 함께 지워집니다.
-- afg, 타자게임의 표와 함수는 건드리지 않습니다.
begin;
drop function if exists public.merge_save(integer, jsonb);
drop function if exists public.merge_load();
drop function if exists public.merge_login(text);
drop function if exists public.merge_state(uuid);
drop table if exists public.merge_saves;
commit;
