'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({ reset, error }: { reset: () => void; error: Error & { digest?: string } }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto mb-4 mt-top-spacing flex max-w-xl flex-col rounded-lg border border-border bg-white p-8 md:p-12">
      <h2 className="text-xl font-bold">Oh no!</h2>
      <p className="my-2">
        There was an issue with our storefront. This could be a temporary issue, please try your action again.
      </p>
      {process.env.NODE_ENV === 'development' && (
        <div className="mt-4 max-h-64 overflow-auto rounded bg-neutral-100 p-4 text-xs text-red-600">
          <p className="font-bold">{error.message}</p>
          <pre className="mt-2">{error.stack}</pre>
          {error.digest && <p className="mt-2 text-neutral-500">Digest: {error.digest}</p>}
        </div>
      )}
      <Button size="lg" className="mt-4" onClick={() => reset()}>
        Try Again
      </Button>
    </div>
  );
}
