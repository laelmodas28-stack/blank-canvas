import { z } from 'npm:zod@3';

export const workspaceCredentialsSchema = z.object({
  workspaceId: z.string().uuid(),
  workspaceSecret: z.string().min(43).max(128),
});

export async function hashWorkspaceSecret(secret: string) {
  const bytes = new TextEncoder().encode(secret);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function verifyWorkspace(admin: any, workspaceId: string, workspaceSecret: string) {
  const secretHash = await hashWorkspaceSecret(workspaceSecret);
  const { data, error } = await admin
    .from('listing_workspaces')
    .select('id')
    .eq('id', workspaceId)
    .eq('secret_hash', secretHash)
    .maybeSingle();
  if (error) throw new Error('Não foi possível validar o espaço de trabalho.');
  return data?.id as string | null;
}
