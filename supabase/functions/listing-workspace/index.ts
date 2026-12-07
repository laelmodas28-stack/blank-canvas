import { createAdminClient } from '../_shared/adminClient.ts';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { factsSchema, contentSchema } from '../_shared/listingDomain.ts';
import { hashWorkspaceSecret, verifyWorkspace, workspaceCredentialsSchema } from '../_shared/listingWorkspace.ts';

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { ...corsHeaders, 'Content-Type': 'application/json' },
});
const must = <T>(result: { data: T; error: { message: string } | null }): NonNullable<T> => {
  if (result.error || result.data === null) {
    const status = (result as { status?: number }).status;
    throw new Error(result.error ? `Database request failed (${status ?? 'no status'}): ${JSON.stringify(result.error).slice(0, 400)}` : 'Registro não encontrado.');
  }
  return result.data as NonNullable<T>;
};
const ok = (result: { error: { message: string } | null }) => {
  if (result.error) throw new Error(result.error.message);
};
const ruleSchema = z.object({
  marketplace: z.string().min(1).max(50),
  title_limit: z.number().int().min(1).max(1000),
  description_limit: z.number().int().min(100).max(50000),
  source: z.string().max(500),
  verified_at: z.string().nullable(),
  rules: z.string().max(5000),
  version: z.number().int().min(1).max(100000),
});
const credentials = workspaceCredentialsSchema;
const newSecret = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
};
const ownedListing = async (admin: any, listingId: string, userId: string) => must(await admin
  .from('intelligent_listings').select('*').eq('id', listingId).eq('user_id', userId).single());
const signed = async (admin: any, path: string) => must(await admin.storage
  .from('intelligent-listings').createSignedUrl(path, 3600)).signedUrl;

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Método não permitido.' }, 405);
  const admin = createAdminClient();
  try {
    const envelope = z.object({
      action: z.enum(['init', 'bootstrap', 'save', 'open', 'photos', 'rules', 'upload', 'sign', 'approvePhoto']),
      workspaceId: z.string().uuid().optional(),
      workspaceSecret: z.string().min(43).max(128).optional(),
    }).passthrough().parse(await req.json());

    if (envelope.action === 'init' && !envelope.workspaceId && !envelope.workspaceSecret) {
      const workspaceSecret = newSecret();
      const row = must(await admin.from('listing_workspaces').insert({ secret_hash: await hashWorkspaceSecret(workspaceSecret) }).select('id').single());
      return json({ workspaceId: row.id, workspaceSecret });
    }

    const auth = credentials.parse(envelope);
    const userId = await verifyWorkspace(admin, auth.workspaceId, auth.workspaceSecret);
    if (!userId) return json({ error: 'O acesso deste navegador não é mais válido.' }, 401);
    if (envelope.action === 'init') return json(auth);

    if (envelope.action === 'bootstrap') {
      const [listings, products, rules] = await Promise.all([
        admin.from('intelligent_listings').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(100),
        admin.from('listing_products').select('id,name').eq('user_id', userId),
        admin.from('listing_marketplace_rules').select('*').eq('user_id', userId),
      ]);
      const listingRows = must(listings);
      const productRows = must(products);
      return json({
        library: listingRows.map((listing: any) => ({ ...listing, name: productRows.find((product: any) => product.id === listing.product_id)?.name ?? 'Produto' })),
        rules: must(rules),
      });
    }

    if (envelope.action === 'save') {
      const input = z.object({
        listingId: z.string().uuid().nullable().optional(),
        productId: z.string().uuid().nullable().optional(),
        variationId: z.string().uuid().nullable().optional(),
        name: z.string().min(1).max(300),
        facts: z.unknown(),
        color: z.string().min(1).max(100),
        referencePaths: z.array(z.string()).min(1).max(6),
        marketplace: z.string().min(1).max(50),
        studio: z.enum(['professional', 'modern']),
        imageCount: z.union([z.literal(6), z.literal(7), z.literal(8)]),
        content: z.unknown(),
        rule: ruleSchema,
      }).parse(envelope);
      const facts = factsSchema.parse({ ...input.facts as object, name: input.name });
      const content = contentSchema.parse(input.content);
      if (input.referencePaths.some(path => !path.startsWith(`${userId}/references/`))) throw new Error('Referência inválida.');

      let productId = input.productId ?? null;
      if (productId) {
        must(await admin.from('listing_products').update({ name: input.name, facts }).eq('id', productId).eq('user_id', userId).select('id').single());
      } else {
        productId = must(await admin.from('listing_products').insert({ user_id: userId, name: input.name, facts }).select('id').single()).id;
      }
      let variationId = input.variationId ?? null;
      if (variationId) {
        must(await admin.from('listing_variations').update({ label: input.color, reference_paths: input.referencePaths }).eq('id', variationId).eq('product_id', productId).eq('user_id', userId).select('id').single());
      } else {
        variationId = must(await admin.from('listing_variations').insert({ user_id: userId, product_id: productId, label: input.color, reference_paths: input.referencePaths }).select('id').single()).id;
      }
      const row = { user_id: userId, product_id: productId, variation_id: variationId, marketplace: input.marketplace, studio: input.studio, image_count: input.imageCount, content, rule_snapshot: input.rule, status: 'draft' };
      const listing = input.listingId
        ? must(await admin.from('intelligent_listings').update(row).eq('id', input.listingId).eq('user_id', userId).select().single())
        : must(await admin.from('intelligent_listings').insert(row).select().single());
      return json({ listing });
    }

    if (envelope.action === 'open') {
      const { listingId } = z.object({ listingId: z.string().uuid() }).parse(envelope);
      const listing = await ownedListing(admin, listingId, userId);
      const product = must(await admin.from('listing_products').select('*').eq('id', listing.product_id).eq('user_id', userId).single());
      const variation = must(await admin.from('listing_variations').select('*').eq('id', listing.variation_id).eq('product_id', product.id).eq('user_id', userId).single());
      const photos = must(await admin.from('listing_generated_images').select('*').eq('listing_id', listing.id).eq('user_id', userId).order('position'));
      const paths = z.array(z.string()).parse(variation.reference_paths);
      return json({
        listing, product, variation, photos: await Promise.all(photos.map(async (photo: any) => ({ ...photo, url: await signed(admin, photo.path) }))),
        references: await Promise.all(paths.map(async path => ({ path, url: await signed(admin, path) }))),
      });
    }

    if (envelope.action === 'photos') {
      const { listingId } = z.object({ listingId: z.string().uuid() }).parse(envelope);
      await ownedListing(admin, listingId, userId);
      const photos = must(await admin.from('listing_generated_images').select('*').eq('listing_id', listingId).eq('user_id', userId).order('position'));
      return json({ photos: await Promise.all(photos.map(async (photo: any) => ({ ...photo, url: await signed(admin, photo.path) }))) });
    }

    if (envelope.action === 'rules') {
      const { rule } = z.object({ rule: ruleSchema }).parse(envelope);
      ok(await admin.from('listing_marketplace_rules').upsert({ ...rule, user_id: userId }, { onConflict: 'user_id,marketplace' }));
      return json({ success: true });
    }

    if (envelope.action === 'upload') {
      const input = z.object({ contentType: z.enum(['image/png', 'image/jpeg', 'image/webp']), data: z.string().max(14_000_000) }).parse(envelope);
      const binary = atob(input.data);
      if (binary.length < 1 || binary.length > 10 * 1024 * 1024) throw new Error('A foto deve ter até 10 MB.');
      const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
      const extension = input.contentType === 'image/jpeg' ? 'jpg' : input.contentType === 'image/webp' ? 'webp' : 'png';
      const path = `${userId}/references/${crypto.randomUUID()}.${extension}`;
      must(await admin.storage.from('intelligent-listings').upload(path, bytes, { contentType: input.contentType, upsert: false }));
      return json({ path, url: await signed(admin, path) });
    }

    if (envelope.action === 'sign') {
      const { path } = z.object({ path: z.string().startsWith(`${userId}/`).max(1000) }).parse(envelope);
      return json({ url: await signed(admin, path) });
    }

    const input = z.object({ imageId: z.string().uuid(), approved: z.boolean() }).parse(envelope);
    must(await admin.from('listing_generated_images').update({ approved: input.approved }).eq('id', input.imageId).eq('user_id', userId).select('id').single());
    return json({ success: true });
  } catch (error) {
    console.error('listing-workspace failure', error instanceof Error ? `${error.name}: ${error.message}` : 'unknown');
    const status = error instanceof z.ZodError ? 400 : 500;
    return json({ error: error instanceof z.ZodError ? 'Dados incompletos ou inválidos. Revise o anúncio.' : 'Não foi possível concluir. Tente novamente.' }, status);
  }
});
