import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/connexion.css'

// Maquette : aucune saisie n'est lue, enregistrée ni envoyée.
export default function Connexion() {
  const [messageVisible, setMessageVisible] = useState(false)
  const afficherMessage = () => setMessageVisible(true)

  function bloquerEnvoi(evenement) {
    evenement.preventDefault()
    afficherMessage()
  }

  return (
    <div className="connexion">
      <title>Connexion · Gitwise</title>

      <aside className="connexion__accroche">
        <Link to="/" className="logo connexion__logo">
          Gitwise
        </Link>
        <div>
          <p className="connexion__slogan">Vois ce que fait chaque commande avant de la lancer.</p>
          <p className="connexion__texte">
            Apprends Git pas à pas, à ton niveau. Tu tapes les commandes, l'outil te montre ce qui
            se passe.
          </p>
        </div>
        <p className="connexion__note">
          Ton niveau et ta progression sont enregistrés sur ton compte.
        </p>
      </aside>

      <main className="connexion__contenu">
        <form className="connexion__formulaire" onSubmit={bloquerEnvoi} noValidate>
          <h1>Connexion</h1>

          <button type="button" className="bouton bouton--secondaire" onClick={afficherMessage}>
            Continuer avec Google
          </button>
          <button type="button" className="bouton bouton--secondaire" onClick={afficherMessage}>
            Continuer avec GitHub
          </button>

          <p className="connexion__separateur">ou</p>

          <div className="champ">
            <label htmlFor="email">Adresse e-mail</label>
            <input id="email" type="email" placeholder="toi@exemple.fr" autoComplete="off" />
          </div>
          <div className="champ">
            <label htmlFor="mot-de-passe">Mot de passe</label>
            <input id="mot-de-passe" type="password" autoComplete="off" />
          </div>

          <button type="submit" className="bouton bouton--principal connexion__envoyer">
            Se connecter
          </button>

          <p className="connexion__inscription">
            Pas encore de compte&nbsp;?{' '}
            <button type="button" className="connexion__lien" onClick={afficherMessage}>
              Créer un compte
            </button>
          </p>

          <p className="connexion__message" role="status">
            {messageVisible && 'Bientôt disponible'}
          </p>
        </form>
      </main>
    </div>
  )
}
