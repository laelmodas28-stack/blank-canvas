import { useEffect, useState, type ReactNode } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { initListingWorkspace } from './client';

export function ListingSession({ children }: { children: (userId: string) => ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setError('');
    void initListingWorkspace()
      .then(credentials => { if (active) setUserId(credentials.workspaceId); })
      .catch(() => { if (active) setError('Não foi possível abrir o criador agora. Tente novamente.'); });
    return () => { active = false; };
  }, [attempt]);

  if (userId) return <>{children(userId)}</>;

  return (
    <section className="py-12 flex flex-col items-center justify-center gap-3 text-center" aria-live="polite">
      {error ? (
        <>
          <p className="text-sm text-destructive" role="alert">{error}</p>
          <Button variant="outline" onClick={() => setAttempt(value => value + 1)}>
            <RefreshCw className="h-4 w-4" />Tentar novamente
          </Button>
        </>
      ) : (
        <>
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Abrindo o criador...</p>
        </>
      )}
    </section>
  );
}
