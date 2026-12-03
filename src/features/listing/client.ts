import { supabase } from '@/integrations/supabase/client';
import { zipSync } from 'fflate';

const WORKSPACE_KEY = 'precificapro.listing.workspace.v1';
type WorkspaceCredentials = { workspaceId: string; workspaceSecret: string };

function storedWorkspace(): WorkspaceCredentials | null {
  try {
    const value = JSON.parse(localStorage.getItem(WORKSPACE_KEY) ?? 'null');
    return value && typeof value.workspaceId === 'string' && typeof value.workspaceSecret === 'string' ? value : null;
  } catch {
    return null;
  }
}

async function invoke(functionName: string, body: Record<string, unknown>) {
  const { data, error } = await supabase.functions.invoke(functionName, { body });
  if (error) {
    let message = error.message;
    if ('context' in error && error.context instanceof Response) {
      try { const response = await error.context.json(); message = response.error ?? message; } catch { /* preserve transport error */ }
    }
    throw new Error(message);
  }
  if (data?.error) throw new Error(data.error);
  return data;
}

export async function initListingWorkspace(): Promise<WorkspaceCredentials> {
  const existing = storedWorkspace();
  const data = await invoke('listing-workspace', { action: 'init', ...existing });
  const credentials = { workspaceId: data.workspaceId, workspaceSecret: data.workspaceSecret };
  localStorage.setItem(WORKSPACE_KEY, JSON.stringify(credentials));
  return credentials;
}

export async function workspaceCall(action: string, payload: Record<string, unknown> = {}) {
  const credentials = storedWorkspace();
  if (!credentials) throw new Error('Acesso do criador não iniciado. Recarregue a página.');
  return invoke('listing-workspace', { action, ...payload, ...credentials });
}

export async function callListing(action: 'analyze'|'text'|'image'|'approve'|'duplicate'|'delete', listingId: string, revision?: string, position?: number) {
  const credentials = storedWorkspace();
  if (!credentials) throw new Error('Acesso do criador não iniciado. Recarregue a página.');
  return invoke('intelligent-listing', { action, listingId, revision, position, ...credentials });
}

export async function uploadReference(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return workspaceCall('upload', { contentType: file.type, data: btoa(binary) }) as Promise<{ path: string; url: string }>;
}

export async function signedPhoto(path: string) {
  const data = await workspaceCall('sign', { path });
  return data.url as string;
}

export async function photoBlob(path: string, format: 'png'|'jpg') {
  const response = await fetch(await signedPhoto(path));
  if (!response.ok) throw new Error('Não foi possível abrir a foto.');
  const data = await response.blob();
  const bitmap = await createImageBitmap(data);
  const canvas = document.createElement('canvas');
  canvas.width = 1200; canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Não foi possível exportar a imagem.');
  ctx.drawImage(bitmap, 0, 0, 1200, 1200); bitmap.close();
  return new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Falha ao exportar a foto.')), format === 'jpg' ? 'image/jpeg' : 'image/png', .95));
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function zipPhotos(images: {path:string;position:number}[], name: string) {
  const files: Record<string, Uint8Array> = {};
  for (const image of images) files[`${image.position+1}.png`] = new Uint8Array(await (await photoBlob(image.path, 'png')).arrayBuffer());
  saveBlob(new Blob([zipSync(files).buffer as ArrayBuffer], { type: 'application/zip' }), `${name}.zip`);
}
