ALTER TABLE public.doctor_orientations
  ADD COLUMN report_id uuid REFERENCES public.daily_reports(id) ON DELETE SET NULL,
  ADD COLUMN severity text CHECK (severity IN ('critical', 'warning'));

-- This older permissive policy also allowed patients to write orientations.
-- Keep the existing dedicated doctor-write and patient-read policies.
DROP POLICY IF EXISTS "Doctors can manage their orientations" ON public.doctor_orientations;

CREATE OR REPLACE FUNCTION public.validate_orientation_report()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.report_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.daily_reports r
    WHERE r.id = NEW.report_id AND r.surgery_id = NEW.surgery_id
  ) THEN
    RAISE EXCEPTION 'O relatório deve pertencer à cirurgia da orientação.';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_orientation_report
BEFORE INSERT OR UPDATE OF report_id, surgery_id ON public.doctor_orientations
FOR EACH ROW EXECUTE FUNCTION public.validate_orientation_report();
