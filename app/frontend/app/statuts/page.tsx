export default function StatutsPage() {
  return (
    <main className="bg-white text-text mt-6 py-16 px-6 md:px-12 max-w-5xl mx-auto leading-relaxed">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Statuts de l’association
        </h1>
        <p className="text-gray-600">
          Synthèse des principales dispositions régissant Zafira Vestiaire Solidaire.
        </p>
      </header>

      <section className="space-y-6">
        <article>
          <h2 className="text-2xl font-semibold mb-2">Article 1 — Dénomination</h2>
          <p>
            L’association prend la dénomination <strong>Zafira Vestiaire Solidaire</strong>.
            Elle est régie par les dispositions de la loi du 1er juillet 1901 et domiciliée
            en France métropolitaine.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Article 2 — Objet</h2>
          <p>
            Zafira Vestiaire Solidaire a pour mission de soutenir les personnes en insertion ou
            réinsertion professionnelle en travaillant l’image de soi, l’estime et la confiance.
            L’association met à disposition un vestiaire complet (tenues, chaussures, accessoires)
            et anime des ateliers (maquillage naturel, posture, entretien) afin de lutter contre
            les discriminations liées à l’apparence.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Article 3 — Siège social</h2>
          <p>
            Le siège social est fixé au 18 rue Charles Gouppy, 93600 Aulnay-sous-Bois.
            Il peut être transféré sur simple décision du bureau avec ratification
            par la prochaine assemblée générale.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Article 4 — Membres</h2>
          <p>
            L’association se compose de membres actifs, bienfaiteurs et d’un bureau constitué
            d’au moins un·e président·e, un·e secrétaire et un·e trésorier·e. L’adhésion suppose
            l’acceptation des statuts et du règlement intérieur. Les membres s’engagent à respecter
            les valeurs solidaires et la charte d’accueil.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Article 5 — Ressources</h2>
          <p>
            Les ressources proviennent notamment des cotisations, dons manuels, subventions
            publiques ou privées, produits des événements, partenariats et, plus largement,
            de toute ressource autorisée par la législation en vigueur.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Article 6 — Assemblées</h2>
          <p>
            L’assemblée générale ordinaire se réunit au moins une fois par an pour valider
            les rapports moral et financier, approuver les comptes, fixer les orientations
            et renouveler les mandats. Des assemblées extraordinaires peuvent être convoquées
            pour modifier les statuts ou prononcer la dissolution.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Article 7 — Informations administratives</h2>
          <ul className="space-y-1 list-disc pl-6">
            <li>Date de création : 13/05/2022</li>
            <li>RNA : W932012281</li>
            <li>SIREN : 913 925 210 – SIRET : 913 925 210 00019</li>
            <li>Code NAF/APE : 94.99Z</li>
            <li>Statut ESS : Oui (mise à jour 14/12/2025)</li>
          </ul>
          <p className="mt-3">
            Ces informations sont publiées au Répertoire National des Associations et au registre
            de l’INSEE. L’association dispose d’un seul établissement actif au siège social.
          </p>
        </article>
      </section>
    </main>
  );
}
