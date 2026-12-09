ALTER TABLE public.dossie_subscription_plans ADD COLUMN commitment_months integer NOT NULL DEFAULT 0 CHECK (commitment_months >= 0);
UPDATE public.dossie_subscription_plans SET commitment_months = 12, billing_interval = 'month', amount_cents = 2490, monthly_cents = 2490, updated_at = now() WHERE price_id = 'dossie_anual';

DROP POLICY "Anyone reads dossie plans" ON public.dossie_subscription_plans;
DROP POLICY "Admins read all dossie plans" ON public.dossie_subscription_plans;
CREATE POLICY "Visitors read active dossie plans" ON public.dossie_subscription_plans FOR SELECT TO anon USING (is_active);
CREATE POLICY "Members read dossie plans" ON public.dossie_subscription_plans FOR SELECT TO authenticated USING (is_active OR (SELECT public.is_admin()));