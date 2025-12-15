export default function CGUPage() {
  return (
    <main className="bg-white text-text mt-6 py-16 px-6 md:px-12 max-w-5xl mx-auto leading-relaxed">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Conditions Générales d’Utilisation
        </h1>
        <p className="text-gray-600">
          En utilisant ce site, vous acceptez les conditions décrites ci-dessous.
        </p>
      </header>

      <section className="space-y-6">
        <article>
          <h2 className="text-2xl font-semibold mb-2">Objet</h2>
          <p>
            Les présentes CGU encadrent l’accès et l’utilisation du site web de Zafira Vestiaire Solidaire,
            destiné à présenter les actions de l’association et à permettre aux bénéficiaires
            d’interagir avec l’équipe.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Accès au service</h2>
          <p>
            Le site est accessible gratuitement, sous réserve de disposer d’un accès internet.
            Certains espaces (dashboard bénéficiaire) nécessitent une authentification.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Comportement de l’utilisateur</h2>
          <p>
            L’utilisateur s’engage à fournir des informations exactes, à respecter les autres membres
            et à ne pas détourner le site de sa finalité associative.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Responsabilités</h2>
          <p>
            Zafira Vestiaire Solidaire met tout en œuvre pour assurer l’accessibilité du site mais ne peut garantir
            l’absence totale d’interruptions. L’association ne saurait être tenue responsable pour un usage non conforme.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Évolution des conditions</h2>
          <p>
            Les CGU peuvent être mises à jour à tout moment. La poursuite de la navigation vaut acceptation
            des nouvelles dispositions.
          </p>
        </article>
      </section>
    </main>
  );
}
