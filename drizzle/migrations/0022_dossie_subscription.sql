CREATE TABLE public.dossie_subscription_plans (
  price_id text PRIMARY KEY,
  name text NOT NULL,
  billing_interval text NOT NULL CHECK (billing_interval IN ('month','year')),
  amount_cents integer NOT NULL CHECK (amount_cents > 0),
  monthly_cents integer NOT NULL CHECK (monthly_cents > 0),
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.dossie_subscription_plans TO anon, authenticated;
GRANT UPDATE ON public.dossie_subscription_plans TO authenticated;
GRANT ALL ON public.dossie_subscription_plans TO service_role;
ALTER TABLE public.dossie_subscription_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads dossie plans" ON public.dossie_subscription_plans FOR SELECT TO anon, authenticated USING (is_active);
CREATE POLICY "Admins read all dossie plans" ON public.dossie_subscription_plans FOR SELECT TO authenticated USING ((SELECT public.is_admin()));
CREATE POLICY "Admins update dossie plans" ON public.dossie_subscription_plans FOR UPDATE TO authenticated USING ((SELECT public.is_admin())) WITH CHECK ((SELECT public.is_admin()));
INSERT INTO public.dossie_subscription_plans (price_id, name, billing_interval, amount_cents, monthly_cents, sort_order) VALUES
  ('dossie_mensal', 'Plano mensal', 'month', 3990, 3990, 1),
  ('dossie_anual', 'Plano anual', 'year', 29880, 2490, 2);

CREATE TABLE public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  stripe_subscription_id text NOT NULL UNIQUE,
  stripe_customer_id text NOT NULL,
  product_id text NOT NULL,
  price_id text NOT NULL,
  status text NOT NULL DEFAULT 'active',
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean NOT NULL DEFAULT false,
  environment text NOT NULL DEFAULT 'sandbox' CHECK (environment IN ('sandbox','live')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX subscriptions_user_id_idx ON public.subscriptions (user_id, environment, created_at DESC);
GRANT SELECT ON public.subscriptions TO authenticated;
GRANT ALL ON public.subscriptions TO service_role;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners and admins read subscriptions" ON public.subscriptions FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT public.is_admin()));

CREATE OR REPLACE FUNCTION public.has_dossie_access(_user_id uuid, _env text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.subscriptions s
    WHERE s.user_id = _user_id
      AND s.environment = _env
      AND s.price_id IN (SELECT price_id FROM public.dossie_subscription_plans)
      AND (
        (s.status IN ('active','trialing','past_due') AND (s.current_period_end IS NULL OR s.current_period_end > now()))
        OR (s.status = 'canceled' AND s.current_period_end > now())
      )
  )
  OR EXISTS (SELECT 1 FROM public.service_bookings b WHERE b.client_id = _user_id AND b.payment_status = 'paid')
  OR private.has_role(_user_id, 'admin');
$$;
REVOKE EXECUTE ON FUNCTION public.has_dossie_access(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_dossie_access(uuid, text) TO service_role;

REVOKE SELECT ON public.diagnosticos FROM authenticated, anon;
GRANT SELECT (id, user_id, project_id, tipo_ambiente, imagem_original_url, respostas, status, nivel, indice_regeneracao, created_at, updated_at) ON public.diagnosticos TO authenticated;