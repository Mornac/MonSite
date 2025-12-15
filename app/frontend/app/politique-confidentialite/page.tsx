export default function PolitiqueConfidentialitePage() {
  return (
    <main className="bg-white text-text mt-6 py-16 px-6 md:px-12 max-w-5xl mx-auto leading-relaxed">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Politique de confidentialité
        </h1>
        <p className="text-gray-600">
          Comprenez comment nous collectons, utilisons et protégeons vos données personnelles.
        </p>
      </header>

      <section className="space-y-6">
        <article>
          <h2 className="text-2xl font-semibold mb-2">Responsable du traitement</h2>
          <p>
            Zafira Vestiaire Solidaire, 18 rue Charles Gouppy, 93600 Aulnay-sous-Bois, France.
            Contact : contact@zafiravestiairesolidaire.org
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Finalités</h2>
          <p>
            Nous collectons les données nécessaires à la gestion des comptes bénéficiaires,
            aux demandes de contact, aux inscriptions aux événements et à l’envoi d’informations liées à nos actions.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Base légale</h2>
          <p>
            Le traitement repose sur votre consentement ou sur l’exécution d’un contrat
            (adhésion, accompagnement, partenariat).
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Durée de conservation</h2>
          <p>
            Les données sont conservées pendant la durée nécessaire à la finalité poursuivie,
            puis archivées pour la durée légale applicable.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Vos droits</h2>
          <p>
            Conformément au RGPD, vous pouvez accéder, rectifier, supprimer vos données
            ou limiter leur traitement en nous contactant. Vous pouvez également introduire
            une réclamation auprès de la CNIL.
          </p>
        </article>
      </section>
    </main>
  );
}
