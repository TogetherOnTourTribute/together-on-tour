export default function Contact() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white md:px-20">
      <section className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold">
          Contact & Boekingen
        </h1>

        <p className="mt-8 text-lg leading-relaxed text-gray-300">
          Interesse in Together On Tour voor jouw evenement?
          Neem contact met ons op voor boekingen, beschikbaarheid en
          mogelijkheden.
        </p>

        <div className="mt-10 rounded-2xl bg-neutral-900 p-8">
          <h2 className="text-3xl font-bold">
            Boek Together On Tour
          </h2>

          <p className="mt-4 text-gray-300">
            Together On Tour is beschikbaar voor festivals, evenementen,
            theaters en privéboekingen.
          </p>

          <p className="mt-6 text-gray-300">
            Voor een aanvraag ontvangen wij graag informatie over het
            evenement, de gewenste datum, locatie en verwachtingen.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-neutral-900 p-8">
          <h2 className="text-2xl font-bold">
            Contactgegevens
          </h2>

          <p className="mt-4 text-gray-300">
            E-mail:
          </p>

          <a
            href="mailto:TogetherOnTourTribute@outlook.com"
            className="text-white underline hover:text-gray-300"
          >
            TogetherOnTourTribute@outlook.com
          </a>

          <p className="mt-6 text-gray-300">
            Instagram:
          </p>

          <a
            href="https://www.instagram.com/togetherontourtribute"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline hover:text-gray-300"
          >
            @togetherontourtribute
          </a>
        </div>

        <div className="mt-8 rounded-2xl bg-neutral-900 p-8">
          <h2 className="text-2xl font-bold">
            Aanvraagformulier
          </h2>

          <p className="mt-4 text-gray-300">
            Binnenkort kun je hier direct een boekingsaanvraag versturen.
            Deze aanvragen worden later gekoppeld aan onze medewerkershub.
          </p>
        </div>

      </section>
    </main>
  );
}