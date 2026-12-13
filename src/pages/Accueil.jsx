import { Link } from 'react-router-dom'
import '../styles/accueil.css'

const ETAPES = ['Fichiers', 'Préparation', 'Historique', 'GitHub']

const ATOUTS = [
  {
    titre: "Tu vois avant d'agir",
    texte:
      'Chaque commande est expliquée avant et après, pour éviter la peur de casser le projet.',
  },
  {
    titre: 'Tu restes aux commandes',
    texte: 'Gitwise ne tape jamais à ta place. Tu décides, tu exécutes, tu comprends.',
  },
  {
    titre: 'Tu progresses par niveau',
    texte:
      "Débutant, intermédiaire, avancé\u00a0: chaque leçon s'ouvre quand la précédente est réussie.",
  },
]

export default function Accueil() {
  return (
    <div className="accueil">
      <title>Gitwise, apprendre Git en le voyant</title>

      <header className="accueil__entete">
        <Link to="/" className="logo">
          Gitwise
        </Link>
        <nav className="accueil__nav" aria-label="Navigation principale">
          <a href="#fonctionnement" className="accueil__lien">
            Fonctionnement
          </a>
          <Link to="/niveau" className="accueil__lien">
            Niveaux
          </Link>
          <Link to="/connexion" className="bouton bouton--contour accueil__connexion">
            Se connecter
          </Link>
        </nav>
      </header>

      <main>
        <section className="accroche">
          <div>
            <p className="surtitre">Apprendre Git sans peur</p>
            <h1 className="accroche__titre">Apprends Git en voyant ce qui se passe.</h1>
            <p className="accroche__texte">
              Tu tapes les commandes, Gitwise te montre où vont tes fichiers et ce qui change à
              chaque étape. Tu restes aux commandes, du premier commit jusqu'à GitHub.
            </p>
            <div className="accroche__actions">
              <Link to="/niveau" className="bouton bouton--principal">
                Commencer gratuitement
              </Link>
              {/* Sans action en V1 : la simulation d'exemple viendra dans une autre version. */}
              <button type="button" className="bouton bouton--secondaire">
                Voir un exemple
              </button>
            </div>
          </div>

          <div className="apercu">
            <p className="apercu__titre">Ton dépôt, étape par étape</p>
            <ol className="apercu__etapes">
              {ETAPES.map((etape) => (
                <li key={etape}>
                  <span className="apercu__etape">{etape}</span>
                </li>
              ))}
            </ol>
            <div className="apercu__terminal">
              <code>$ git add README.md</code>
              <p>README.md passe en préparation.</p>
            </div>
          </div>
        </section>

        <section id="fonctionnement" className="atouts" aria-label="Fonctionnement">
          {ATOUTS.map(({ titre, texte }) => (
            <article key={titre} className="atout">
              <h2>{titre}</h2>
              <p>{texte}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="accueil__pied">
        <p>Gitwise, apprendre Git en le voyant.</p>
        <p>Connexion Google et GitHub disponibles.</p>
      </footer>
    </div>
  )
}
