'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F4F3F0] text-[#15181B] antialiased">
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
            System Notice
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">Something interrupted this page.</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#4A5056]">
            {error.message || 'An unexpected rendering issue occurred.'}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-[2px] bg-[#C77D20] px-5 py-3 text-sm font-semibold text-[#15181B] transition-colors hover:bg-[#D88C2C]"
          >
            Reload View
          </button>
        </main>
      </body>
    </html>
  );
}
