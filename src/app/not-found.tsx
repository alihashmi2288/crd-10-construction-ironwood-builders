import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-start justify-center px-6 py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-5xl font-bold tracking-tight text-[#15181B]">
        Drawing Sheet Not Found
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#4A5056]">
        The page you requested has moved or does not exist in the current Ironwood Builders index.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center justify-center rounded-[2px] bg-[#15181B] px-6 py-3 text-sm font-semibold text-[#F4F3F0] transition-colors hover:bg-[#2B3036]"
      >
        Return to Ironwood Home
      </Link>
    </main>
  );
}
