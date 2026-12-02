CREATE OR REPLACE FUNCTION public.app_maintenance_status()
RETURNS TABLE(maintenance boolean, maintenance_message text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT maintenance, maintenance_message FROM public.app_settings WHERE id = 1 $$;
GRANT EXECUTE ON FUNCTION public.app_maintenance_status() TO anon, authenticated;