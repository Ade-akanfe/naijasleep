create table if not exists public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null default 'paystack' check (provider = 'paystack'),
  authorization_signature text not null,
  card_type text,
  last4 text not null,
  exp_month smallint,
  exp_year smallint,
  bank text,
  brand text,
  reusable boolean not null default false,
  is_default boolean not null default false,
  status text not null default 'active'
    check (status in ('active', 'inactive', 'revoked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, provider, authorization_signature)
);

create table if not exists public.payment_method_secrets (
  payment_method_id uuid primary key
    references public.payment_methods(id) on delete cascade,
  authorization_code_ciphertext text not null,
  encryption_nonce text not null,
  encryption_auth_tag text not null,
  encryption_version smallint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists payment_methods_one_default_per_user
  on public.payment_methods (user_id)
  where is_default and status = 'active';

create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  payment_method_id uuid references public.payment_methods(id) on delete set null,
  provider text not null default 'paystack' check (provider = 'paystack'),
  provider_reference text not null unique,
  idempotency_key text not null unique,
  booking_id text,
  kind text not null check (kind in ('authorization', 'charge')),
  amount bigint not null check (amount > 0),
  currency text not null default 'NGN' check (currency = 'NGN'),
  status text not null check (
    status in (
      'initializing',
      'pending',
      'successful',
      'failed',
      'uncertain',
      'authentication_required',
      'abandoned'
    )
  ),
  description text not null,
  failure_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists payment_transactions_active_billing_key
  on public.payment_transactions (user_id, booking_id)
  where booking_id is not null
    and status in (
      'initializing',
      'pending',
      'uncertain',
      'authentication_required',
      'successful'
    );

create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'paystack' check (provider = 'paystack'),
  event_reference text not null,
  event_type text not null,
  processing_status text not null default 'processing'
    check (processing_status in ('processing', 'processed', 'failed')),
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (provider, event_reference, event_type)
);

alter table public.payment_methods enable row level security;
alter table public.payment_method_secrets enable row level security;
alter table public.payment_transactions enable row level security;
alter table public.payment_events enable row level security;

revoke all on public.payment_methods from anon, authenticated;
revoke all on public.payment_method_secrets from anon, authenticated;
revoke all on public.payment_transactions from anon, authenticated;
revoke all on public.payment_events from anon, authenticated;

grant all on public.payment_methods to service_role;
grant all on public.payment_method_secrets to service_role;
grant all on public.payment_transactions to service_role;
grant all on public.payment_events to service_role;

create or replace function public.save_paystack_payment_method(
  p_user_id uuid,
  p_authorization_signature text,
  p_card_type text,
  p_last4 text,
  p_exp_month smallint,
  p_exp_year smallint,
  p_bank text,
  p_brand text,
  p_authorization_code_ciphertext text,
  p_encryption_nonce text,
  p_encryption_auth_tag text,
  p_encryption_version smallint
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_payment_method_id uuid;
begin
  perform 1 from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'Profile not found';
  end if;

  insert into public.payment_methods as existing_method (
    user_id,
    provider,
    authorization_signature,
    card_type,
    last4,
    exp_month,
    exp_year,
    bank,
    brand,
    reusable,
    status
  )
  values (
    p_user_id,
    'paystack',
    p_authorization_signature,
    p_card_type,
    p_last4,
    p_exp_month,
    p_exp_year,
    p_bank,
    p_brand,
    true,
    'active'
  )
  on conflict (user_id, provider, authorization_signature) do update
  set
    card_type = excluded.card_type,
    last4 = excluded.last4,
    exp_month = excluded.exp_month,
    exp_year = excluded.exp_year,
    bank = excluded.bank,
    brand = excluded.brand,
    reusable = true,
    status = 'active',
    updated_at = now()
  returning id into v_payment_method_id;

  insert into public.payment_method_secrets as existing_secret (
    payment_method_id,
    authorization_code_ciphertext,
    encryption_nonce,
    encryption_auth_tag,
    encryption_version
  )
  values (
    v_payment_method_id,
    p_authorization_code_ciphertext,
    p_encryption_nonce,
    p_encryption_auth_tag,
    p_encryption_version
  )
  on conflict (payment_method_id) do update
  set
    authorization_code_ciphertext = excluded.authorization_code_ciphertext,
    encryption_nonce = excluded.encryption_nonce,
    encryption_auth_tag = excluded.encryption_auth_tag,
    encryption_version = excluded.encryption_version,
    updated_at = now();

  if not exists (
    select 1
    from public.payment_methods
    where user_id = p_user_id
      and is_default
      and status = 'active'
  ) then
    update public.payment_methods
    set is_default = true, updated_at = now()
    where id = v_payment_method_id;
  end if;

  return v_payment_method_id;
end;
$$;

create or replace function public.set_paystack_payment_method_default(
  p_user_id uuid,
  p_payment_method_id uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform 1 from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'Profile not found';
  end if;

  if not exists (
    select 1
    from public.payment_methods
    where id = p_payment_method_id
      and user_id = p_user_id
      and status = 'active'
  ) then
    raise exception 'Active payment method not found';
  end if;

  update public.payment_methods
  set is_default = false, updated_at = now()
  where user_id = p_user_id and is_default;

  update public.payment_methods
  set is_default = true, updated_at = now()
  where id = p_payment_method_id;
end;
$$;

create or replace function public.remove_paystack_payment_method(
  p_user_id uuid,
  p_payment_method_id uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_was_default boolean;
  v_next_default_id uuid;
begin
  perform 1 from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'Profile not found';
  end if;

  select is_default
  into v_was_default
  from public.payment_methods
  where id = p_payment_method_id
    and user_id = p_user_id
    and status = 'active'
  for update;

  if not found then
    raise exception 'Active payment method not found';
  end if;

  delete from public.payment_method_secrets
  where payment_method_id = p_payment_method_id;

  update public.payment_methods
  set status = 'revoked', is_default = false, updated_at = now()
  where id = p_payment_method_id;

  if v_was_default then
    select id
    into v_next_default_id
    from public.payment_methods
    where user_id = p_user_id and status = 'active'
    order by created_at desc
    limit 1;

    if v_next_default_id is not null then
      update public.payment_methods
      set is_default = (id = v_next_default_id), updated_at = now()
      where user_id = p_user_id and status = 'active';
    end if;
  end if;
end;
$$;

revoke all on function public.save_paystack_payment_method(
  uuid, text, text, text, smallint, smallint, text, text, text, text, text, smallint
) from public, anon, authenticated;
revoke all on function public.set_paystack_payment_method_default(uuid, uuid)
  from public, anon, authenticated;
revoke all on function public.remove_paystack_payment_method(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.save_paystack_payment_method(
  uuid, text, text, text, smallint, smallint, text, text, text, text, text, smallint
) to service_role;
grant execute on function public.set_paystack_payment_method_default(uuid, uuid)
  to service_role;
grant execute on function public.remove_paystack_payment_method(uuid, uuid)
  to service_role;
