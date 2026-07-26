export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* Hero */}
      <section className="flex min-h-screen items-center justify-center px-6 text-center">
        <div className="max-w-4xl">

          <h1 className="text-5xl font-bold tracking-[0.2em] md:text-7xl">
            TOGETHER ON TOUR
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-yellow-400 md:text-4xl">
            A Tribute to Harry Styles
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-300">
            Beleef de grootste hits van Harry Styles tijdens een energieke
            live show vol muziek, entertainment en interactie met het publiek.
            Joey brengt de sfeer en uitstraling van Harry Styles tot leven in
            een professionele tribute show.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="/contact"
              className="rounded-full bg-yellow-400 px-8 py-3 font-bold text-black transition hover:bg-yellow-300"
            >
              Boek de show
            </a>

            <a
              href="/fotos"
              className="rounded-full border border-white px-8 py-3 transition hover:bg-white hover:text-black"
            >
              Bekijk foto's
            </a>

          </div>

        </div>
      </section>


      {/* Over de show */}
      <section className="mx-auto max-w-6xl px-6 py-20">

        <h2 className="text-center text-3xl font-bold md:text-5xl">
          De show
        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-center text-gray-300">
          Together On Tour brengt een complete tribute-ervaring met de grootste
          hits van Harry Styles. Van energieke performances tot interactie met
          het publiek: iedere show wordt een unieke belevenis.
        </p>

      </section>


      {/* Waarom Together On Tour */}
      <section className="bg-neutral-950 px-6 py-20">

        <div className="mx-auto max-w-6xl">

          <h2 className="text-center text-3xl font-bold md:text-5xl">
            Waarom Together On Tour?
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-4">

            <div className="rounded-xl border border-neutral-800 p-6 text-center">
              <h3 className="font-bold text-yellow-400">
                Live Entertainment
              </h3>
              <p className="mt-3 text-sm text-gray-400">
                Een energieke show vol muziek en beleving.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-800 p-6 text-center">
              <h3 className="font-bold text-yellow-400">
                Professionele Show
              </h3>
              <p className="mt-3 text-sm text-gray-400">
                Een complete tribute-ervaring voor evenementen.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-800 p-6 text-center">
              <h3 className="font-bold text-yellow-400">
                Greatest Hits
              </h3>
              <p className="mt-3 text-sm text-gray-400">
                De bekendste nummers van Harry Styles.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-800 p-6 text-center">
              <h3 className="font-bold text-yellow-400">
                Voor Iedereen
              </h3>
              <p className="mt-3 text-sm text-gray-400">
                Geschikt voor festivals, theaters en privéshows.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* Boekingsblok */}
      <section className="px-6 py-20 text-center">

        <h2 className="text-3xl font-bold md:text-5xl">
          Klaar voor een onvergetelijke show?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-gray-300">
          Neem contact op met Together On Tour voor boekingen en mogelijkheden.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-block rounded-full bg-yellow-400 px-10 py-4 font-bold text-black transition hover:bg-yellow-300"
        >
          Neem contact op
        </a>

      </section>

    </main>
  );
}