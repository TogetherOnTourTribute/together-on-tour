export default function Galerij() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white md:px-20">
      <section className="mx-auto max-w-5xl">
        <h1 className="text-5xl font-bold">
          Galerij
        </h1>

        <p className="mt-8 max-w-3xl text-lg text-gray-300">
          Bekijk binnenkort foto's en video's van Together On Tour.
          Hier delen we momenten van optredens, shows, outfits en de
          volledige tribute beleving.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="flex h-64 items-center justify-center rounded-2xl bg-neutral-900">
            <p className="text-gray-400">
              Showfoto's
            </p>
          </div>

          <div className="flex h-64 items-center justify-center rounded-2xl bg-neutral-900">
            <p className="text-gray-400">
              Backstage
            </p>
          </div>

          <div className="flex h-64 items-center justify-center rounded-2xl bg-neutral-900">
            <p className="text-gray-400">
              Evenementen
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-neutral-900 p-8">
          <h2 className="text-3xl font-bold">
            Foto's toevoegen
          </h2>

          <p className="mt-4 text-gray-300">
            Zodra de eerste professionele foto's en video's beschikbaar zijn,
            kunnen deze hier worden toegevoegd om bezoekers een beter beeld te
            geven van de show.
          </p>
        </div>
      </section>
    </main>
  );
}