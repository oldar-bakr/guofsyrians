DROP POLICY "Anyone reads app settings" ON public.app_settings;
REVOKE SELECT ON public.app_settings FROM anon;
CREATE POLICY "Signed-in users read the app status row" ON public.app_settings FOR SELECT TO authenticated USING (id = 1 AND auth.uid() IS NOT NULL);