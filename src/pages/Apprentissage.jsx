import { Link } from 'react-router-dom'
import FichierChip from '../components/FichierChip.jsx'
import PanneauLecon from '../components/PanneauLecon.jsx'
import Terminal from '../components/Terminal.jsx'
import Zone from '../components/Zone.jsx'
import { leconPreparer as lecon, NOMBRE_LECONS } from '../lecons/debutant.js'
import '../styles/apprentissage.css'

export default function Apprentissage() {
  return (
    <div className="apprentissage">
      <title>{`${lecon.titre} · Gitwise`}</title>

      <header className="apprentissage__entete">
        <Link to="/" className="logo">
          Gitwise
        </Link>
        <p>
          Niveau débutant · Leçon {lecon.numero} sur {NOMBRE_LECONS}
        </p>
        <div
          className="progression"
          role="progressbar"
          aria-label="Progression du niveau"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={lecon.progression}
        >
          <span style={{ width: `${lecon.progression}%` }} />
        </div>
      </header>

      <main className="apprentissage__contenu">
        <PanneauLecon lecon={lecon} />

        <section className="simulation">
          <h2>Simulation de ton dépôt</h2>
          <div className="simulation__zones">
            <Zone titre="Fichiers">
              {lecon.fichiers.map((fichier) => (
                <FichierChip key={fichier.nom} nom={fichier.nom} etat={fichier.etat} />
              ))}
            </Zone>
            <Zone titre="Préparation" messageVide="Aucun fichier préparé" />
            <Zone titre="Historique local">
              {lecon.commits.map(({ id, message }) => (
                <li key={id} className="commit">
                  <code>{id}</code>
                  <span>{message}</span>
                </li>
              ))}
            </Zone>
            <Zone titre="GitHub" messageVide="Rien n'est encore envoyé" />
          </div>

          <ul className="legende" aria-label="États possibles d'un fichier">
            <li className="legende--modifie">modifié</li>
            <li className="legende--non-suivi">non suivi</li>
            <li className="legende--prepare">préparé</li>
            <li className="legende--enregistre">enregistré</li>
          </ul>

          <Terminal commande={lecon.commande} resultat={lecon.resultat} />
        </section>
      </main>
    </div>
  )
}
