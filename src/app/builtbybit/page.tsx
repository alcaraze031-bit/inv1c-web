import { LaunchCountdown } from "@/components/LaunchCountdown";

export default function BuiltByBitCountdownPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-black px-4 text-white">
      <div className="w-full max-w-4xl [&_.text-2xl]:text-5xl [&_.sm\:text-3xl]:sm:text-7xl [&_.py-3]:py-8 [&_.p-5]:p-8">
        <LaunchCountdown
          targetDate="2027-01-10T18:00:00+01:00"
          pluginName="TeamsPlugin"
        />
      </div>
    </main>
  );
}
