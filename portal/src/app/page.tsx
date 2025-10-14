import SearchForm from "./components/SearchForm";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 pb-20 sm:p-20">
      <main className="mx-auto max-w-6xl">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">B2B Company Portal</h1>
        <p className="mt-2 text-sm text-black/60 dark:text-white/60">
          Search companies from OpenCorporates and view legal status, jurisdiction and more.
        </p>

        <div className="mt-8">
          <SearchForm />
        </div>
      </main>
    </div>
  );
}
