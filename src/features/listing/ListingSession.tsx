import { useEffect, useState, type ReactNode } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';

export function ListingSession({ children }: { children: (userId: string) => ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    const openSession = async () => {
      setError('');
      const { data: sessionData } = await supabase.auth.getSession();
      let id = sessionData.session?.user.id ?? null;

      if (!id) {
        const { data, error: sessionError } = await supabase.auth.signInAnonymously();
        if (sessionError) {
          if (active) setError('Não foi possível abrir o criador agora. Tente novamente.');
          return;
        }
        id = data.session?.user.id ?? data.user?.id ?? null;
      }

      if (active) {
        if (id) setUserId(id);
        else setError('Não foi possível iniciar o acesso automático. Tente novamente.');
      }
    };

    void openSession();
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
