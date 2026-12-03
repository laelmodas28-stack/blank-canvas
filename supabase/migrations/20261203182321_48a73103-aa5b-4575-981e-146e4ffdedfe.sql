CREATE TABLE public.listing_workspaces (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  secret_hash text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.listing_workspaces TO service_role;
ALTER TABLE public.listing_workspaces ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER listing_workspace_touch BEFORE UPDATE ON public.listing_workspaces FOR EACH ROW EXECUTE FUNCTION public.listing_touch_updated_at();
COMMENT ON TABLE public.listing_workspaces IS E'@graphql({"omit": true})';