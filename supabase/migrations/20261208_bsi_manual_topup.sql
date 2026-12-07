-- ============================================================================
-- Pembayaran Manual Transfer Bank BSI & Penonaktifan Self-Approve Dummy Top-Up
-- Aman dijalankan ulang (idempotent) di Supabase Dashboard -> SQL Editor.
-- ============================================================================

create or replace function public.create_dummy_topup_order(
  p_package_id text,
  p_payment_method text default 'TRANSFER_BSI'
)
returns public.coin_topup_orders
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_pkg_name text;
  v_coins integer;
  v_price integer;
  v_order_code text;
  v_snap_token text;
  v_method text := coalesce(nullif(trim(p_payment_method), ''), 'TRANSFER_BSI');
  v_order public.coin_topup_orders%rowtype;
begin
  if v_uid is null then
    raise exception 'Silakan login terlebih dahulu.';
  end if;

  case p_package_id
    when 'starter' then
      v_pkg_name := 'Paket Starter 50 Coin';
      v_coins := 50;
      v_price := 10000;
    when 'pejuang' then
      v_pkg_name := 'Paket Pejuang 120 Coin';
      v_coins := 120;
      v_price := 20000;
    when 'intensif' then
      v_pkg_name := 'Paket Intensif 300 Coin';
      v_coins := 300;
      v_price := 45000;
    when 'juara' then
      v_pkg_name := 'Paket Juara 700 Coin';
      v_coins := 700;
      v_price := 95000;
    else
      raise exception 'Paket coin tidak dikenal.';
  end case;

  if v_method not in (
    'TRANSFER_BSI',
    'QRIS',
    'VA_BCA',
    'VA_BRI',
    'EWALLET_GOPAY',
    'EWALLET_OVO'
  ) then
    raise exception 'Metode pembayaran tidak valid.';
  end if;

  v_order_code :=
    'NSY-' ||
    to_char(now(), 'YYYYMMDDHH24MISS') ||
    '-' ||
    upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
  v_snap_token := 'BSI-MANUAL-' || replace(gen_random_uuid()::text, '-', '');

  insert into public.coin_topup_orders (
    order_code,
    user_id,
    package_id,
    package_name,
    coins,
    price_idr,
    payment_method,
    status,
    snap_token
  )
  values (
    v_order_code,
    v_uid,
    p_package_id,
    v_pkg_name,
    v_coins,
    v_price,
    v_method,
    'pending',
    v_snap_token
  )
  returning * into v_order;

  return v_order;
end;
$$;

revoke all on function public.create_dummy_topup_order(text, text) from public, anon;
grant execute on function public.create_dummy_topup_order(text, text) to authenticated;

-- Cegah user mengonfirmasi top-up sendiri tanpa verifikasi bukti transfer oleh Admin
revoke all on function public.complete_dummy_topup_order(uuid) from public, anon, authenticated;
grant execute on function public.complete_dummy_topup_order(uuid) to service_role;
