import { createClient } from 'npm:@supabase/supabase-js@2';

// Gateway statuses returned before a request reaches the project (e.g. Cloudflare 526);
// replaying them cannot duplicate a write.
const UNREACHED_STATUSES = new Set([502, 503, 520, 521, 522, 523, 524, 525, 526, 527, 530]);
const RETRY_DELAYS_MS = [300, 900, 2000];

export const isGatewayOutage = (status: number | undefined) => status !== undefined && UNREACHED_STATUSES.has(status);

const retryingFetch: typeof fetch = async (input, init) => {
  for (let attempt = 0; ; attempt += 1) {
    const request = input instanceof Request ? input.clone() : input;
    const lastAttempt = attempt >= RETRY_DELAYS_MS.length;
    try {
      const response = await fetch(request, init);
      if (!UNREACHED_STATUSES.has(response.status) || lastAttempt) return response;
      await response.body?.cancel();
    } catch (error) {
      if (lastAttempt) throw error;
    }
    await new Promise(resolve => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
  }
};

export const createAdminClient = () => createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: retryingFetch } },
);
