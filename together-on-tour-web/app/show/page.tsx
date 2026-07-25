export default function Show() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white md:px-20">
      <section className="mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold">
          De Show
        </h1>

        <p className="mt-8 text-lg leading-relaxed text-gray-300">
          Together On Tour is een professionele Harry Styles tribute act
          uitgevoerd door Joey. Met een sterke focus op zang, uitstraling,
          herkenbare outfits en de energie van een echte liveshow brengt Joey
          de grootste hits van Harry Styles tot leven.
        </p>

        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          Tijdens de show worden fans meegenomen door de muziek en sfeer die
          Harry Styles wereldwijd bekend heeft gemaakt. Van grote hits tot
          momenten vol interactie met het publiek.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-neutral-900 p-6">
            <h2 className="text-xl font-bold">
              Tribute Performance
            </h2>
            <p className="mt-3 text-gray-300">
              Een solo performance waarbij Joey de uitstraling en energie van
              Harry Styles neerzet.
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-900 p-6">
            <h2 className="text-xl font-bold">
              Publieksbeleving
            </h2>
            <p className="mt-3 text-gray-300">
              Interactie, entertainment en een show waarin fans centraal staan.
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-900 p-6">
            <h2 className="text-xl font-bold">
              Boekbaar voor evenementen
            </h2>
            <p className="mt-3 text-gray-300">
              Geschikt voor festivals, feesten, theaters en privé-evenementen.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-neutral-900 p-8">
          <h2 className="text-3xl font-bold">
            Een complete Harry Styles ervaring
          </h2>

          <p className="mt-4 text-gray-300">
            Together On Tour draait om meer dan alleen muziek. Het gaat om de
            uitstraling, energie en sfeer waarmee fans het gevoel krijgen een
            echte Harry Styles show mee te maken.
          </p>
        </div>
      </section>
    </main>
  );
}