export default function MentionsLegalesPage() {
  return (
    <main className="bg-white text-text mt-6 py-16 px-6 md:px-12 max-w-5xl mx-auto leading-relaxed">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Mentions légales
        </h1>
        <p className="text-gray-600">
          Toutes les informations officielles concernant l’association Zafira Vestiaire Solidaire.
        </p>
      </header>

      <section className="space-y-6">
        <article>
          <h2 className="text-2xl font-semibold mb-2">Identification</h2>
          <ul className="space-y-1 list-disc pl-6">
            <li>Dénomination : Zafira Vestiaire Solidaire</li>
            <li>Forme juridique : Association déclarée (loi du 1er juillet 1901)</li>
            <li>Date de création : 13 mai 2022 (JOAFE du 24/05/2022)</li>
            <li>Code APE/NAF : 94.99Z – Autres organisations fonctionnant par adhésion volontaire</li>
          </ul>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Informations légales</h2>
          <ul className="space-y-1 list-disc pl-6">
            <li>SIREN : 913 925 210</li>
            <li>SIRET (siège) : 913 925 210 00019</li>
            <li>RNA : W932012281</li>
            <li>ESS – Économie Sociale et Solidaire (mise à jour 14/12/2025)</li>
          </ul>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Siège social et contact</h2>
          <p>
            18 rue Charles Gouppy, 93600 Aulnay-sous-Bois – France
          </p>
          <p className="mt-2">
            Téléphone :{' '}
            <a className="text-primary underline" href="tel:+33628721631">
              +33 6 28 72 16 31
            </a>{' '}
            – Email :{' '}
            <a
              className="text-primary underline"
              href="mailto:contact@zafiravestiairesolidaire.org"
            >
              contact@zafiravestiairesolidaire.org
            </a>
          </p>
          <p className="mt-2">
            Site web officiel :{' '}
            <a
              className="text-primary underline"
              href="https://www.helloasso.com/associations/zafira-vestiaire-solidaire"
              target="_blank"
              rel="noreferrer"
            >
              helloasso.com/associations/zafira-vestiaire-solidaire
            </a>
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Gouvernance</h2>
          <p>
            L’association est administrée par son bureau et son conseil d’administration.
            Les représentants légaux sont désignés lors de l’assemblée générale.
            Pour toute demande officielle, veuillez utiliser les coordonnées ci-dessus.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Hébergement</h2>
          <p>
            Ce site est hébergé sur l’infrastructure cloud exploitée par Zafira Vestiaire Solidaire.
            En cas de dysfonctionnement technique, merci de nous contacter à l’adresse mentionnée ci-dessus.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Propriété intellectuelle</h2>
          <p>
            Les textes, images, illustrations et logos du site sont la propriété de Zafira Vestiaire Solidaire
            ou de leurs ayants droit. Toute reproduction, représentation ou adaptation, même partielle,
            doit faire l’objet d’une autorisation préalable écrite.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-semibold mb-2">Sources officielles</h2>
          <p>
            Les données administratives présentées proviennent de l’INSEE, du Répertoire National des Associations,
            du JOAFE, de la DILA et des services DJEPVA. Dernière mise à jour : 14 décembre 2025.
          </p>
        </article>
      </section>
    </main>
  );
}
