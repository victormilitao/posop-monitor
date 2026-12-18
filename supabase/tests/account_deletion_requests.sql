-- Local Supabase only. All fixtures and requests are discarded at the end.
begin;
set local plpgsql.check_asserts = on;
do $test$
declare
  first_user uuid := gen_random_uuid();
  second_user uuid := gen_random_uuid();
  submitted timestamptz;
begin
  insert into auth.users (id, email, raw_user_meta_data)
    select id, id::text || '@example.invalid', '{}'::jsonb
    from unnest(array[first_user, second_user]) as id;

  set local role anon;
  begin
    perform 1 from public.account_deletion_requests;
    raise exception 'Anonymous read was allowed';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.account_deletion_requests(user_id) values(first_user);
    raise exception 'Anonymous write was allowed';
  exception when insufficient_privilege then null; end;
  reset role;

  perform set_config('request.jwt.claims', jsonb_build_object('sub', first_user, 'role', 'authenticated')::text, true);
  set local role authenticated;
  insert into public.account_deletion_requests(user_id) values(first_user)
    returning requested_at into submitted;
  assert submitted = now(), 'Missing server timestamp';
  begin
    insert into public.account_deletion_requests(user_id) values(second_user);
    raise exception 'Request for another account was allowed';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.account_deletion_requests(user_id) values(first_user);
    raise exception 'Duplicate request was allowed';
  exception when unique_violation then null; end;
  begin
    update public.account_deletion_requests set requested_at = now();
    raise exception 'Changing the request was allowed';
  exception when insufficient_privilege then null; end;
  begin
    delete from public.account_deletion_requests where user_id = first_user;
    raise exception 'Deleting the request from the app was allowed';
  exception when insufficient_privilege then null; end;
  reset role;

  perform set_config('request.jwt.claims', jsonb_build_object('sub', second_user, 'role', 'authenticated')::text, true);
  set local role authenticated;
  assert not exists (select 1 from public.account_deletion_requests), 'Request leaked to another account';
  begin
    insert into public.account_deletion_requests(user_id, requested_at) values(second_user, now());
    raise exception 'A caller was allowed to set their own timestamp';
  exception when insufficient_privilege then null; end;
  insert into public.account_deletion_requests(user_id) values(second_user);
  assert (select count(*) = 1 from public.account_deletion_requests where user_id = second_user);
  reset role;
  assert (select count(*) = 2 from auth.users where id in (first_user, second_user));
  assert (select count(*) = 2 from public.account_deletion_requests where user_id in (first_user, second_user));
  raise notice 'PASS account deletion queue, ownership, permissions and duplicate handling';
end $test$;
rollback;
