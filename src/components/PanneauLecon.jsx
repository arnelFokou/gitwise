export default function PanneauLecon({ lecon }) {
  return (
    <section className="panneau">
      <p className="surtitre">Leçon {lecon.numero}</p>
      <h1>{lecon.titre}</h1>
      <p className="panneau__texte">{lecon.texte}</p>

      <div className="mission">
        <h2>Ta mission</h2>
        <p>
          {lecon.mission.map(({ texte, important }) =>
            important ? <strong key={texte}>{texte}</strong> : texte,
          )}
        </p>
        <code>{lecon.commande}</code>
      </div>

      {/* Ces boutons seront branchés avec le moteur de simulation. */}
      <div className="panneau__actions">
        <button type="button" className="bouton bouton--secondaire">
          Voir l'explication
        </button>
        <button type="button" className="bouton bouton--principal">
          Vérifier ma mission
        </button>
      </div>
    </section>
  )
}
