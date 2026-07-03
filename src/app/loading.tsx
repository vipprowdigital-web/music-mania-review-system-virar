import Image from "next/image";

const eqBars = [0, 150, 300, 150, 0];

export default function Loading() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6">
      <div className="relative h-24 w-24">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand-blue border-r-brand-green" />
        <div className="absolute inset-2 overflow-hidden rounded-full shadow-md">
          <Image
            src="/music-mania-logo.jpeg"
            alt="Music Mania Music Academy logo"
            fill
            sizes="96px"
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="flex h-6 items-end gap-1">
        {eqBars.map((delay, i) => (
          <span
            key={i}
            className="h-full w-1.5 origin-bottom rounded-full bg-linear-to-t from-brand-blue to-brand-green animate-[eq-bounce_0.9s_ease-in-out_infinite]"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>

      <p className="text-sm font-medium text-brand-blue">
        Loading{" "}
        {process.env.NEXT_PUBLIC_APP_NAME || "Music Mania School of Music"}...
      </p>
    </main>
  );
}
