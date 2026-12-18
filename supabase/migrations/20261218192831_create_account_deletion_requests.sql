-- One open request per account. A request never changes access or clinical records.
-- Support verifies identity separately. Closing the account clears the queue entry.
create table public.account_deletion_requests (
  user_id uuid primary key references auth.users(id) on delete cascade,
  requested_at timestamptz not null default now()
);

alter table public.account_deletion_requests enable row level security;
revoke all on public.account_deletion_requests from public, anon, authenticated;
grant select, insert (user_id) on public.account_deletion_requests to authenticated;

create policy read_own_deletion_request on public.account_deletion_requests
  for select to authenticated using (user_id = (select auth.uid()));
create policy request_own_account_deletion on public.account_deletion_requests
  for insert to authenticated with check (user_id = (select auth.uid()));
