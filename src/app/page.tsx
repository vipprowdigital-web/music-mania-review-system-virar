import Image from "next/image";
import ReviewForm from "./components/ReviewForm";

async function getAcademyIntro() {
  // Simulated delay so the loading UI is visible on navigation.
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return {
    tagline: "Share your experience and help other students find their sound.",
    appName: process.env.NEXT_PUBLIC_APP_NAME,
  };
}

export default async function Home() {
  const { tagline, appName } = await getAcademyIntro();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-16">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative h-24 w-24 overflow-hidden rounded-full shadow-md ring-2 ring-brand-blue ring-offset-2">
          <Image
            src="/music-mania-logo.jpeg"
            alt="Music Mania Music Academy logo"
            fill
            sizes="96px"
            className="object-cover"
            priority
          />
        </div>
        <h1 className="text-2xl font-bold text-brand-blue sm:text-3xl">
          {appName}
        </h1>
        <p className="max-w-sm text-sm text-black/60 dark:text-white/60">
          {tagline}
        </p>
      </div>

      <ReviewForm />
    </main>
  );
}
