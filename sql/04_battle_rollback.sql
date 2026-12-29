-- 무한 합성 · 대전 모드: 03_battle_add.sql 로 추가한 것을 모두 지웁니다. 서버에 저장된 정복전 진행도 함께 지워집니다.
-- 무한 모드의 저장(merge_saves)과 다른 게임의 표와 함수는 건드리지 않습니다.
begin;
drop function if exists public.battle_save(jsonb);
drop function if exists public.battle_load();
drop table if exists public.battle_saves;
commit;
