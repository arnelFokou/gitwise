import { Link } from 'react-router-dom'
import '../styles/choix-niveau.css'

const NIVEAUX_A_VENIR = [
  { nom: 'Intermédiaire', texte: 'Branches, fusion et résolution de conflits.' },
  { nom: 'Avancé', texte: "Rebase, reset et réécriture d'historique." },
]

export default function ChoixNiveau() {
  return (
    <div className="niveau">
      <title>Choix du niveau · Gitwise</title>

      <header className="niveau__entete">
        <Link to="/" className="logo">
          Gitwise
        </Link>
        <p>Étape 2 sur 3</p>
      </header>

      <main>
        <h1>Quel est ton niveau&nbsp;?</h1>
        <p className="niveau__intro">
          Tu pourras changer de niveau à tout moment. Pour commencer, le niveau débutant est le plus
          adapté.
        </p>

        <div className="niveau__cartes">
          <article className="carte-niveau carte-niveau--ouvert">
            <p className="carte-niveau__badge">Recommandé pour toi</p>
            <h2>Débutant</h2>
            <p className="carte-niveau__texte">
              Les bases&nbsp;: créer un dépôt, enregistrer un premier commit, l'envoyer sur GitHub.
            </p>
            <p className="carte-niveau__info">4 leçons · environ 40 min</p>
            <Link to="/apprendre" className="bouton bouton--principal">
              Choisir ce niveau
            </Link>
          </article>

          {NIVEAUX_A_VENIR.map(({ nom, texte }) => (
            <article key={nom} className="carte-niveau">
              <p className="carte-niveau__badge">Bientôt</p>
              <h2>{nom}</h2>
              <p className="carte-niveau__texte">{texte}</p>
              <p className="carte-niveau__info">Disponible prochainement</p>
              <button type="button" className="bouton" disabled>
                Bientôt disponible
              </button>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}
